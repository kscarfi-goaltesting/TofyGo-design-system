import { Tab, TabList, TabPanel, Tabs as T } from "react-aria-components/Tabs";
export function Tabs({ label, items, value, defaultValue, onValueChange }) {
  return (
    <T selectedKey={value} defaultSelectedKey={defaultValue ?? items[0].id} onSelectionChange={onValueChange}>
      <TabList aria-label={label} className="sira">{items.map((o) => <Tab key={o.id} id={o.id} isDisabled={o.disabled} className="dugme">{o.label}</Tab>)}</TabList>
      {items.map((o) => <TabPanel key={o.id} id={o.id}>{o.content}</TabPanel>)}
    </T>
  );
}
