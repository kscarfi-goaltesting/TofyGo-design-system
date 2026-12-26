p='/home/user/tofygo-design-system/packages/react-native/src/DatePicker/DatePicker.test.tsx'
s=open(p).read()
s=s.replace("    await fireEvent(container.queryAll((node) => node.type === 'RCTScrollView')[0]!, 'layout'","    process.stderr.write(JSON.stringify([container.queryAll((node) => node.type === 'RCTScrollView').length, view.mock.calls.length, day.mock.calls.length, scrollTo.mock.calls]) + '\\n');\n    await fireEvent(container.queryAll((node) => node.type === 'RCTScrollView')[0]!, 'layout'")
s=s.replace("    // Panelin 100-300 arası görünür","    process.stderr.write(JSON.stringify([view.mock.calls.length, day.mock.calls.length, scrollTo.mock.calls, container.queryAll((node) => node.type === 'RCTScrollView').length]) + '\\n');\n    // Panelin 100-300 arası görünür")
open(p,'w').write(s)
