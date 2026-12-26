#!/usr/bin/env python3
"""Tek girdiden çok dosya yazar:  python3 -I yaz.py < girdi
=== w/Grid.tsx      packages/react/src/Grid/Grid.tsx          (w: web, n: native, d: belge; .css ve .test.tsx de)
=== t/grid Başlık   packages/tokens/tokens/component/grid.json (kısa biçim)
=== yol/dosya.ts    depoya göre yol
Token satırı:  tür yol[!] [ad=değer[~"açıklama"] …] ["açıklama"]   ya da   tür yol=değer ["açıklama"]
  tür: dim col typ num tra dur; '!' = boy verilmezse kitle belirler; değer: {takma.ad} ya da sayı
"""
import sys, re, json, os
root = '/home/user/tofygo-design-system/'
types = {'dim': 'dimension', 'col': 'color', 'typ': 'typography', 'num': 'number', 'tra': 'transition', 'dur': 'duration'}
def path_of(key):
    m = re.match(r'^([wnd])/([A-Za-z]+)(\..+)$', key)
    if not m: return key
    kind, name, ext = m.groups()
    folder = {'w': f'packages/react/src/{name}/', 'n': f'packages/react-native/src/{name}/', 'd': f'apps/docs/src/components/{name}/'}[kind]
    return folder + name + ext
def value(raw, type_):
    if raw.startswith('{'): return raw
    n = float(raw); n = int(n) if n.is_integer() else n
    return {'value': n, 'unit': 'px'} if type_ == 'dimension' else {'value': n, 'unit': 'ms'} if type_ == 'duration' else n
def tokens(name, title, body):
    tree = {}
    for line in body.splitlines():
        line = line.strip()
        if not line or line.startswith('#'): continue
        desc = None
        m = re.search(r'\s"([^"]*)"$', line)
        if m: desc = m.group(1); line = line[:m.start()]
        kind, rest = line.split(None, 1)
        t = types[kind]
        # Satırda bileşenin adı da yazılabilir: iki kez geçmesin.
        if rest.startswith(name + '.'): rest = rest[len(name) + 1:]
        parts = re.findall(r'(?:[^\s"~]+(?:~"[^"]*")?)', rest)
        def put(node, dotted, leaf):
            keys = dotted.split('.')
            for k in keys[:-1]: node = node.setdefault(k, {})
            node.setdefault(keys[-1], {}).update(leaf) if isinstance(node.get(keys[-1]), dict) else node.__setitem__(keys[-1], leaf)
        def leaf(raw):
            m = re.match(r'^([^~]+)(?:~"([^"]*)")?$', raw); out = {'$value': value(m.group(1), t)}
            if m.group(2): out['$description'] = m.group(2)
            return out
        head = parts[0]
        if '=' in head and len(parts) == 1:
            p, v = head.split('=', 1)
            out = {'$type': t, **leaf(v)}
            if desc: out['$description'] = desc
            put(tree, p, out)
        else:
            size = head.endswith('!'); p = head.rstrip('!')
            group = {'$type': t}
            if desc: group['$description'] = desc
            if size: group['$extensions'] = {'com.tofygo.default-size': True}
            for part in parts[1:]:
                k, v = part.split('=', 1); group[k] = leaf(v)
            put(tree, p, group)
    return json.dumps({'$description': title or name, name: tree}, ensure_ascii=False, indent=2) + '\n'
data = sys.stdin.read()
chunks = re.split(r'^=== (.+)$', data, flags=re.M)
for head, body in zip(chunks[1::2], chunks[2::2]):
    head = head.strip()
    if head.startswith('t/'):
        name, _, title = head[2:].partition(' ')
        path, text = f'packages/tokens/tokens/component/{name}.json', tokens(name, title, body)
    else:
        path, text = path_of(head), body.strip('\n') + '\n'
    full = root + path
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, 'w', encoding='utf-8').write(text)
    print(path, len(text))
