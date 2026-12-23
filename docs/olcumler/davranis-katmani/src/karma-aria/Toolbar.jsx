import { useState } from "react";
import { Group } from "react-aria-components/Group";
import { Separator } from "react-aria-components/Separator";
import { Toolbar as T } from "react-aria-components/Toolbar";
import { Button } from "../yerel/Button.jsx";
// ToggleButtonGroup, role=group üstüne aria-orientation yazıyor (axe: aria-allowed-attr). Açık kapalı düğmeler yerel, gezinme kütüphaneden.
export function Toolbar({ label, actions, toggles, onAction, onTogglesChange }) {
  const [acik, setAcik] = useState([]);
  const degis = (id) => { const y = acik.includes(id) ? acik.filter((x) => x !== id) : [...acik, id]; setAcik(y); onTogglesChange?.(y); };
  return (
    <T aria-label={label} className="sira">
      {actions.map((o) => <Button key={o.id} onPress={() => onAction?.(o.id)}>{o.label}</Button>)}
      <Separator orientation="vertical" className="ayrac" />
      <Group aria-label={toggles.label} className="sira">{toggles.items.map((o) => <Button key={o.id} aria-pressed={acik.includes(o.id)} onPress={() => degis(o.id)}>{o.label}</Button>)}</Group>
    </T>
  );
}
