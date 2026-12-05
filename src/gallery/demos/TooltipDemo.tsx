import Button from "../../components/ui/Button";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Tooltip from "../../components/ui/Tooltip";

export default function TooltipDemo() {
  return (
    <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Tooltip placements</CardTitle>
            <CardDescription>
              Hover or focus the buttons to display tooltips.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="flex flex-wrap justify-center gap-8 py-16">
              <Tooltip content="Tooltip above">
                <Button variant="outline">Top</Button>
              </Tooltip>

              <Tooltip
                content="Tooltip below"
                placement="bottom"
              >
                <Button variant="outline">Bottom</Button>
              </Tooltip>

              <Tooltip
                content="Tooltip on the left"
                placement="left"
              >
                <Button variant="outline">Left</Button>
              </Tooltip>

              <Tooltip
                content="Tooltip on the right"
                placement="right"
              >
                <Button variant="outline">Right</Button>
              </Tooltip>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tooltip behaviour</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-wrap gap-6 py-8">
            <Tooltip content="No delay" delay={0}>
              <Button>Immediate</Button>
            </Tooltip>

            <Tooltip
              content="One second delay"
              delay={1000}
            >
              <Button>Delayed</Button>
            </Tooltip>

            <Tooltip content="Not displayed" disabled>
              <Button variant="secondary">
                Disabled tooltip
              </Button>
            </Tooltip>

            <Tooltip content="Press Escape to dismiss">
              <Button variant="ghost">
                Keyboard support
              </Button>
            </Tooltip>
          </CardContent>
        </Card>
    </div>
  );
}
