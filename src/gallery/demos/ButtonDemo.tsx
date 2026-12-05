import Button from "../../components/ui/Button";

export default function ButtonDemo() {
  return (
    <div className="space-y-6">
        <div className="mt-4 flex flex-wrap gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button variant="outline" size="sm">Small</Button>
          <Button variant="secondary" size="md">Medium</Button>
          <Button variant="danger" size="lg">Large</Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button onClick={() => alert("Button clicked!")}>
            Click me
          </Button>

          <Button title="This is a tooltip" variant="outline">
            Hover me
          </Button>

          <Button className="w-full">
            Full width button
          </Button>

          <Button disabled onClick={() => alert("Should not happen")}>
            Disabled button
          </Button>
        </div>
    </div>
  );
}
