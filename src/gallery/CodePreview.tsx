import { useState } from "react";
import type { DemoName } from "./registry";
import AccordionSource from "./demos/AccordionDemo.tsx?raw";
import TooltipSource from "./demos/TooltipDemo.tsx?raw";
import SpinnerSource from "./demos/SpinnerDemo.tsx?raw";
import InputSource from "./demos/InputDemo.tsx?raw";
import ButtonSource from "./demos/ButtonDemo.tsx?raw";
import CardSource from "./demos/CardDemo.tsx?raw";
import DropdownMenuSource from "./demos/DropdownMenuDemo.tsx?raw";
import SwitchSource from "./demos/SwitchDemo.tsx?raw";
import SelectSource from "./demos/SelectDemo.tsx?raw";
import RadioGroupSource from "./demos/RadioGroupDemo.tsx?raw";
import ToastSource from "./demos/ToastDemo.tsx?raw";
import AvatarSource from "./demos/AvatarDemo.tsx?raw";
import AlertSource from "./demos/AlertDemo.tsx?raw";
import SkeletonSource from "./demos/SkeletonDemo.tsx?raw";
import CheckboxSource from "./demos/CheckboxDemo.tsx?raw";
import DataTableSource from "./demos/DataTableDemo.tsx?raw";
import ProgressBarSource from "./demos/ProgressBarDemo.tsx?raw";
import TextareaSource from "./demos/TextareaDemo.tsx?raw";
import ModalSource from "./demos/ModalDemo.tsx?raw";
import TabsSource from "./demos/TabsDemo.tsx?raw";
import BadgeSource from "./demos/BadgeDemo.tsx?raw";
const samples = { Accordion: AccordionSource, Tooltip: TooltipSource, Spinner: SpinnerSource, Input: InputSource, Button: ButtonSource, Card: CardSource, DropdownMenu: DropdownMenuSource, Switch: SwitchSource, Select: SelectSource, RadioGroup: RadioGroupSource, Toast: ToastSource, Avatar: AvatarSource, Alert: AlertSource, Skeleton: SkeletonSource, Checkbox: CheckboxSource, DataTable: DataTableSource, ProgressBar: ProgressBarSource, Textarea: TextareaSource, Modal: ModalSource, Tabs: TabsSource, Badge: BadgeSource };
export default function CodePreview({name}: {name: DemoName}) {
  const [message,setMessage] = useState("");
  async function copy() { try { await navigator.clipboard.writeText(samples[name]); setMessage("Copied!"); } catch { setMessage("Select the code to copy manually."); } }
  return <details className="gallery-code" onToggle={() => setMessage("")}><summary>Example source code</summary><div className="flex items-center justify-between gap-2"><span role="status">{message}</span><button type="button" onClick={copy}>Copy code</button></div><pre tabIndex={0}><code>{samples[name]}</code></pre></details>;
}
