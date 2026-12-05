import ButtonDemo from "./demos/ButtonDemo";
import BadgeDemo from "./demos/BadgeDemo";
import CardDemo from "./demos/CardDemo";
import AvatarDemo from "./demos/AvatarDemo";
import ProgressBarDemo from "./demos/ProgressBarDemo";
import SpinnerDemo from "./demos/SpinnerDemo";
import SkeletonDemo from "./demos/SkeletonDemo";
import InputDemo from "./demos/InputDemo";
import TextareaDemo from "./demos/TextareaDemo";
import SelectDemo from "./demos/SelectDemo";
import CheckboxDemo from "./demos/CheckboxDemo";
import RadioGroupDemo from "./demos/RadioGroupDemo";
import SwitchDemo from "./demos/SwitchDemo";
import AlertDemo from "./demos/AlertDemo";
import ToastDemo from "./demos/ToastDemo";
import TooltipDemo from "./demos/TooltipDemo";
import TabsDemo from "./demos/TabsDemo";
import AccordionDemo from "./demos/AccordionDemo";
import ModalDemo from "./demos/ModalDemo";
import DropdownMenuDemo from "./demos/DropdownMenuDemo";
import DataTableDemo from "./demos/DataTableDemo";

export const groups = {"General": ["Button", "Badge", "Card", "Avatar"], "Forms": ["Input", "Textarea", "Select", "Checkbox", "RadioGroup", "Switch"], "Feedback": ["Alert", "Toast", "Tooltip", "Spinner", "ProgressBar", "Skeleton"], "Navigation": ["Tabs", "Accordion", "DropdownMenu"], "Advanced": ["Modal", "DataTable"]};
export const demos = {
  Button: ButtonDemo,
  Badge: BadgeDemo,
  Card: CardDemo,
  Avatar: AvatarDemo,
  ProgressBar: ProgressBarDemo,
  Spinner: SpinnerDemo,
  Skeleton: SkeletonDemo,
  Input: InputDemo,
  Textarea: TextareaDemo,
  Select: SelectDemo,
  Checkbox: CheckboxDemo,
  RadioGroup: RadioGroupDemo,
  Switch: SwitchDemo,
  Alert: AlertDemo,
  Toast: ToastDemo,
  Tooltip: TooltipDemo,
  Tabs: TabsDemo,
  Accordion: AccordionDemo,
  Modal: ModalDemo,
  DropdownMenu: DropdownMenuDemo,
  DataTable: DataTableDemo,
};
export type DemoName = keyof typeof demos;
