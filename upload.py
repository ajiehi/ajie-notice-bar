#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
把 github-upload/ 下的版本文件与更新内容上传到 GitHub 新仓库（仅用 api.github.com）。
用法（任一）：
  GITHUB_TOKEN=ghp_xxx python upload.py
  python upload.py --token ghp_xxx
  python upload.py            # 交互式隐藏输入 token
可选：--repo 仓库名（默认 ajie-notice-bar）、--private 设为私有（默认公开）
不读取、不打印 token 明文。
"""
import sys, os, json, base64, getpass, mimetypes, argparse
import urllib.request, urllib.error, urllib.parse

API = 'https://api.github.com'
HERE = os.path.dirname(os.path.abspath(__file__))


def call(method, path, token, body=None, timeout=60):
    url = path if path.startswith('http') else API + path
    data = json.dumps(body).encode('utf-8') if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header('Authorization', 'Bearer ' + token)
    req.add_header('Accept', 'application/vnd.github+json')
    req.add_header('X-GitHub-Api-Version', '2022-11-28')
    req.add_header('User-Agent', 'ajie-notice-bar-uploader')
    if data is not None:
        req.add_header('Content-Type', 'application/json; charset=utf-8')
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            raw = r.read().decode('utf-8', 'replace')
            return r.status, (json.loads(raw) if raw.strip() else {}), dict(r.headers)
    except urllib.error.HTTPError as e:
        raw = e.read().decode('utf-8', 'replace')
        try:
            j = json.loads(raw)
        except Exception:
            j = {'message': raw[:300]}
        return e.code, j, dict(e.headers)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--token', default=os.environ.get('GITHUB_TOKEN') or os.environ.get('GH_TOKEN') or '')
    ap.add_argument('--repo', default='ajie-notice-bar')
    ap.add_argument('--private', action='store_true')
    ap.add_argument('--dir', default=HERE)
    args = ap.parse_args()

    token = (args.token or '').strip()
    if not token:
        token = getpass.getpass('粘贴 GitHub Personal Access Token（输入不回显）: ').strip()
    if not token:
        print('未提供 token'); sys.exit(2)

    # 1) 校验身份
    st, me, _ = call('GET', '/user', token)
    if st != 200:
        print('token 校验失败:', st, me.get('message'))
        sys.exit(3)
    owner = me['login']
    print('已认证账号:', owner)

    # 2) 创建仓库（若已存在则复用）
    repo = args.repo
    st, info, _ = call('POST', '/user/repos', token, {
        'name': repo,
        'description': '阿杰公告栏 通用网页版 · 版本文件与更新内容',
        'private': bool(args.private),
        'auto_init': False,
        'has_issues': True,
        'has_wiki': False,
    })
    if st == 201:
        print('仓库已创建:', info.get('html_url'))
        full = info['full_name']
        default_branch = info.get('default_branch') or 'main'
    elif st == 422:
        st2, info2, _ = call('GET', '/repos/%s/%s' % (owner, repo), token)
        if st2 != 200:
            print('创建失败且无法读取:', st, info.get('message')); sys.exit(4)
        print('仓库已存在，复用:', info2.get('html_url'))
        full = info2['full_name']
        default_branch = info2.get('default_branch') or 'main'
    else:
        print('创建仓库失败:', st, me.get('message') if not info else info.get('message'))
        sys.exit(4)

    # 3) 收集文件（仅正式文件，不含图片/临时文件）
    files = []
    for name in sorted(os.listdir(args.dir)):
        p = os.path.join(args.dir, name)
        if not os.path.isfile(p):
            continue
        ext = os.path.splitext(name)[1].lower()
        if ext in ('.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp', '.ico', '.mp4'):
            continue
        files.append((name, p))
    if not files:
        print('没有可上传的文件'); sys.exit(5)

    # 4) 逐个文件提交（Contents API：对空仓库也有效；首个文件自动建立默认分支）
    totals = 0
    for idx, (name, p) in enumerate(files):
        raw = open(p, 'rb').read()
        path_enc = urllib.parse.quote(name)
        st, info_f, _ = call('GET', '/repos/%s/contents/%s' % (full, path_enc), token)
        body = {
            'message': '上传 %s' % name,
            'content': base64.b64encode(raw).decode('ascii'),
        }
        if st == 200 and info_f.get('sha'):
            body['sha'] = info_f['sha']  # 更新已存在文件
        if idx > 0:
            body['branch'] = default_branch
        st, res, _ = call('PUT', '/repos/%s/contents/%s' % (full, path_enc), token, body)
        if st not in (200, 201):
            print('上传失败:', name, st, res.get('message')); sys.exit(6)
        totals += len(raw)
        print('  ok %-32s %7d B  %s' % (name, len(raw),
              (res.get('commit') or {}).get('sha', '')[:10]))

    print('上传完成: https://github.com/%s' % full, '| 文件数:', len(files), '| 总字节:', totals)


if __name__ == '__main__':
    main()
