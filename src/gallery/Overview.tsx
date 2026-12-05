import { groups } from "./registry";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import ProgressBar from "../components/ui/ProgressBar";
import Alert from "../components/ui/Alert";
export default function Overview() {
  return <div className="gallery-overview"><p className="gallery-eyebrow">React / TypeScript / Tailwind CSS</p><h1>Build better interfaces.</h1><p className="gallery-intro">A collection of reusable, customizable React components with a focus on accessibility and testing.</p><div className="flex flex-wrap gap-2 gallery-technologies">{["React", "TypeScript", "Tailwind CSS", "Vite", "Vitest"].map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}</div><div className="gallery-stats"><div><strong>21</strong><span>Components</span></div><div><strong>524</strong><span>Passing component tests</span></div></div><h2>Component preview</h2><div className="gallery-preview space-y-5"><div className="flex flex-wrap gap-3"><Button>Primary</Button><Button variant="outline">Outline</Button><Badge variant="success">Active</Badge></div><ProgressBar value={75} showLabel label="Progress"/><Alert variant="success">All component tests passed.</Alert></div><h2>Explore the library</h2><div className="gallery-groups">{Object.entries(groups).map(([group,names]) => <section key={group}><h3>{group}</h3><div className="flex flex-wrap gap-2">{names.map(name => <a key={name} href={`#${name}`}>{name}</a>)}</div></section>)}</div></div>;
}
