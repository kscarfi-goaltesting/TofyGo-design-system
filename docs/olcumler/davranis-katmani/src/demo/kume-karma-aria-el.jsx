// Ara yol: React Aria, ama Radix yolunda elle yazılan beş bileşen burada da elle yazılır.
export * from "../aria/Accordion.jsx"; export * from "../yerel/Button.jsx"; export * from "../aria-el-yazimi/Calendar.jsx"; export * from "../yerel/Checkbox.jsx"; export * from "../yerel/CheckboxGroup.jsx";
export * from "../aria-el-yazimi/Combobox.jsx"; export * from "../aria/ContextMenu.jsx"; export * from "../aria-el-yazimi/DatePicker.jsx";  
export * from "../el-yazimi/FileUpload.jsx"; export * from "../yerel/IconButton.jsx"; export * from "../el-yazimi/NumberInput.jsx"; export * from "../el-yazimi/PinInput.jsx"; 
export * from "../yerel/RadioGroup.jsx"; export * from "../karma-aria/RangeSlider.jsx"; export * from "../yerel/SegmentedControl.jsx"; export * from "../karma-aria/Select.jsx"; 
export * from "../karma-aria/Slider.jsx"; export * from "../yerel/Switch.jsx"; export * from "../yerel/Table.jsx"; export * from "../aria/Tabs.jsx"; export * from "../aria-el-yazimi/TagInput.jsx"; export * from "../yerel/TextField.jsx";
export * from "../aria-el-yazimi/TimePicker.jsx"; export * from "../karma-aria/Toast.jsx"; export * from "../karma-aria/Toolbar.jsx"; 
import { I18nProvider } from "react-aria-components/I18nProvider";
import { DilBaglami } from "../ortak/dil.jsx";
export const Saglayici = ({ dil, children }) => <I18nProvider locale={dil === "tr" ? "tr-TR" : "en-US"}><DilBaglami value={dil}>{children}</DilBaglami></I18nProvider>;
import { Pressable } from "react-aria-components/Pressable";
import { Dialog as D } from "../aria/Dialog.jsx"; import { Sheet as S } from "../karma-aria/Sheet.jsx"; import { DropdownMenu as M } from "../aria/DropdownMenu.jsx"; import { Popover as P } from "../aria/Popover.jsx";
const sar = (B) => ({ trigger, ...p }) => <B {...p} trigger={trigger && <Pressable>{trigger}</Pressable>} />;
export const Dialog = sar(D), Sheet = sar(S), DropdownMenu = sar(M), Popover = sar(P);
export { Tooltip } from "../karma-aria/Tooltip.jsx";
export const SheetKaydirmali = Sheet;
