import * as A from "radix-ui/accordion";
export function Accordion({ items, multiple, value, defaultValue, onValueChange }) {
  return (
    <A.Root type={multiple ? "multiple" : "single"} collapsible={multiple ? undefined : true} value={value} defaultValue={defaultValue} onValueChange={onValueChange}>
      {items.map((o) => (
        <A.Item key={o.id} value={o.id}>
          <A.Header><A.Trigger className="dugme">{o.title}</A.Trigger></A.Header>
          <A.Content className="acilan">{o.content}</A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
