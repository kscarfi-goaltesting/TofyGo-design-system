# Çalışma ağacını konu konu commit'ler. Bayraksız: yalnızca döker. --yaz: commit'ler.
#   python3 -I bol.py [--yaz]
import json, re, subprocess, sys
R = '/home/user/tofygo-design-system'
END = '\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01DUkCuwCh7JiNUiabz7hNQY\n'
def git(*a, inp=None): return subprocess.run(['git', *a], cwd=R, input=inp, capture_output=True, text=True, check=True).stdout
raw = git('-c', 'core.quotepath=off', 'status', '--porcelain', '-z', '-uall', '--no-renames').split('\0')
paths = sorted({e[3:] for e in raw if e})
m = json.load(open(R + '/docs/bilesen-matrisi.json'))
comps = {c['name']: c for c in (m['components'] if isinstance(m, dict) else m)}
kebab = lambda n: re.sub(r'([a-z0-9])([A-Z])', r'\1-\2', re.sub(r'([A-Z]+)([A-Z][a-z])', r'\1-\2', n)).lower()
tokens = {}
for n in comps:
    for k in {kebab(n), kebab(n).replace('-', ''), n.lower()}: tokens[k] = n
known = set(git('ls-tree', '-r', '--name-only', 'HEAD').split('\n'))
fresh = [n for n in comps if f'packages/react/src/{n}/{n}.tsx' not in known and f'packages/react-native/src/{n}/{n}.tsx' not in known]
MESSAGES = json.load(open('/tmp/claude-0/s/845220281294/scratchpad/commit/mesajlar.json'))
def owner(p):
    for r in (r'packages/react/src/([A-Z]\w+)/', r'packages/react-native/src/([A-Z]\w+)/', r'apps/docs/src/components/([A-Z]\w+)/'):
        f = re.match(r, p)
        if f and f[1] in comps: return f[1]
    f = re.match(r'packages/tokens/tokens/component/([a-z0-9-]+)\.json$', p)
    return tokens.get(f[1]) if f else None
def group(p):
    c = owner(p)
    if c: return f'yeni:{c}' if c in fresh else f"aile:{comps[c]['group']}"
    for key, rule in RULES:
        if re.match(rule, p): return key
    return '??'
RULES = [
 ('kerte', r'brands/kerte/'), ('pirpir', r'brands/pirpir/'),
 ('oynatici', r'packages/(player|motion)/|apps/mobile/|brands/[^/]+/(sounds|music|haptics|tools)/'),
 ('marka', r'packages/brand/|brands/'),
 ('token', r'packages/tokens/'), ('core', r'packages/core/'),
 ('ikon', r'packages/(icons|art)/'),
 ('ortak', r'packages/(react|react-native|lint)/'),
 ('ekran', r'apps/docs/src/screens/'),
 ('belge', r'apps/(docs|docs-native)/'),
 ('kitap', r'apps/kitap/|kitap/|docs/gorsel/'),
 ('kilavuz', r'docs/|README\.md|AGENTS\.md|DESIGN\.md|CLAUDE\.md|llms[^/]*\.txt|packages/mcp-server/'),
 ('kapi', r'scripts/|\.github/|package\.json|pnpm-|[^/]+\.(mjs|cjs|js|ts|json|yaml|yml)$|\.[a-z]+'),
]
out = {}
for p in paths: out.setdefault(group(p), []).append(p)
order = ['marka', 'token', 'core', 'ikon', 'oynatici', 'ortak'] + sorted(k for k in out if k.startswith('aile:')) + sorted(k for k in out if k.startswith('yeni:')) + ['ekran', 'belge', 'kitap', 'kilavuz', 'kapi', 'kerte', 'pirpir']
missing = [k for k in out if k not in order]
print('toplam', len(paths), '| yeni bileşen', len(fresh), '| sahipsiz', out.get('??', []), missing)
for k in order:
    if k in out: print(f'{len(out[k]):5}  {k:28} {MESSAGES.get(k, ["(ileti yok)"])[0][:110]}')
if '--yaz' in sys.argv:
    gaps = [k for k in out if k not in MESSAGES]
    if missing or gaps: sys.exit(f'eksik: {missing} {gaps}')
    git('reset', '-q')
    for k in order:
        if k not in out: continue
        git('add', '-A', '--pathspec-from-file=-', '--pathspec-file-nul', inp='\0'.join(out[k]))
        title, *body = MESSAGES[k]
        git('commit', '-q', '-F', '-', inp=title + ('\n\n' + '\n'.join(body) if body else '') + END)
    print(git('status', '--short')[:500] or 'ağaç temiz')
