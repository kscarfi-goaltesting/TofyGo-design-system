export * from "../radix/Accordion.jsx"; export * from "../radix/Button.jsx"; export * from "../radix/Calendar.jsx"; export * from "../radix/Checkbox.jsx"; export * from "../radix/CheckboxGroup.jsx";
export * from "../radix/Combobox.jsx"; export * from "../radix/ContextMenu.jsx"; export * from "../radix/DatePicker.jsx"; export * from "../radix/Dialog.jsx"; export * from "../radix/DropdownMenu.jsx";
export * from "../radix/FileUpload.jsx"; export * from "../radix/IconButton.jsx"; export * from "../radix/NumberInput.jsx"; export * from "../radix/PinInput.jsx"; export * from "../radix/Popover.jsx";
export * from "../radix/RadioGroup.jsx"; export * from "../radix/RangeSlider.jsx"; export * from "../radix/SegmentedControl.jsx"; export * from "../radix/Select.jsx"; export * from "../radix/Sheet.jsx";
export * from "../radix/Slider.jsx"; export * from "../radix/Switch.jsx"; export * from "../radix/Table.jsx"; export * from "../radix/Tabs.jsx"; export * from "../radix/TagInput.jsx"; export * from "../radix/TextField.jsx";
export * from "../radix/TimePicker.jsx"; export * from "../radix/Toast.jsx"; export * from "../radix/Toolbar.jsx"; export * from "../radix/Tooltip.jsx";
import { DilBaglami } from "../ortak/dil.jsx";
export const Saglayici = ({ dil, children }) => <DilBaglami value={dil}>{children}</DilBaglami>;
// Kaydırma çubuğu kalkınca sabit şerit kaymasın: Radix bu işi bu sınıfla yapar. Örnek sayfanın kurulumudur, ek değildir.
export const sabitSinifi = "sabit right-scroll-bar-position";
