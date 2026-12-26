import re
p='/home/user/tofygo-design-system/packages/react/build/.pay.ts'
s=open(p).read()
s=s.replace("console.log([...group]","console.log([...files].filter(([f]) => /core\\/dist\\/logic|react\\/dist\\/internal|core\\/dist\\/messages|react\\/dist\\/vendor|icons\\/generated/.test(f)).sort((a, b) => b[1] - a[1]).slice(0, 70).map(([f, b]) => `${b} ${f.replace(/^.*packages\\//, '')}`).join('\\n'));\nif (process.argv[3]) console.log([...group]")
open(p,'w').write(s)
