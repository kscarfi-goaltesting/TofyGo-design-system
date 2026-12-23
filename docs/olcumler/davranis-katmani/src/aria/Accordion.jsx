import { DisclosureGroup } from "react-aria-components/DisclosureGroup";
import { Button, Disclosure, DisclosurePanel, Heading } from "react-aria-components/Disclosure";
const kume = (v) => (v === undefined ? undefined : [v].flat());
export function Accordion({ items, multiple, value, defaultValue, onValueChange }) {
  return (
    <DisclosureGroup allowsMultipleExpanded={multiple} expandedKeys={kume(value)} defaultExpandedKeys={kume(defaultValue)} onExpandedChange={(k) => onValueChange?.(multiple ? [...k] : ([...k][0] ?? ""))}>
      {items.map((o) => (
        <Disclosure key={o.id} id={o.id}>
          <Heading level={3}><Button slot="trigger" className="dugme">{o.title}</Button></Heading>
          <DisclosurePanel className="acilan">{o.content}</DisclosurePanel>
        </Disclosure>
      ))}
    </DisclosureGroup>
  );
}
