# Hazır metinlerden hiçbir bileşenin okumadığı anahtarlar: `messages.anahtar` ya da ayrıştırma `{ anahtar }` olarak geçmeyenler.
import re,subprocess,os
R='/home/user/tofygo-design-system/'
s=open(R+'packages/core/src/messages/en.ts').read()
groups={}
for m in re.finditer(r'^export const (\w+)(?::[^=]+)? = (?:/\* @__PURE__ \*/ )?\{(.*?)\n?\};?$',s,re.M|re.S):
    body=m.group(2)
    keys=[k.strip("'") for k in re.findall(r"(?:^|\n|,|\{)\s*('?[\w-]+'?):",body)]
    groups[m.group(1)]=list(dict.fromkeys(keys))
files=[]
for base in ('packages/core/src','packages/react/src','packages/react-native/src'):
    for d,_,fs in os.walk(R+base):
        for f in fs:
            if f.endswith(('.ts','.tsx')) and '.test.' not in f and '/messages/' not in d+'/': files.append(open(d+'/'+f).read())
code='\n'.join(files)
for g,keys in groups.items():
    dead=[k for k in keys if not re.search(r'(?:\.|\?\.)'+re.escape(k)+r'\b|\[[^\]]*'+re.escape(k)+r'|[{,]\s*'+re.escape(k)+r'\b|\''+re.escape(k)+r"'",code)]
    if dead: print(g,dead)
print(len(groups),'öbek')
