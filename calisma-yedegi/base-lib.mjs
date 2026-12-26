const {rawValues}=await import('/home/user/tofygo-design-system/scripts/lib/raw-values.ts');const {checkDocs}=await import('/home/user/tofygo-design-system/scripts/lib/docs-check.ts');const {components}=await import('/home/user/tofygo-design-system/scripts/lib/components.ts');
const names=components.map(c=>c.name);const t=Date.now();
console.log((await rawValues(names)).join('\n'));console.log('--docs');console.log((await checkDocs(components)).join('\n'));console.error(Date.now()-t,'ms');
