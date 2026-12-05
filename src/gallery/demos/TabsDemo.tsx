import Badge from "../../components/ui/Badge";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Switch from "../../components/ui/Switch";
import Alert from "../../components/ui/Alert";
import Tabs from "../../components/ui/Tabs";

const tabItems = [
  {
    value: "overview",
    label: "Overview",
    content: (
      <div className="space-y-2">
        <h4 className="font-semibold text-primary">
          Account overview
        </h4>
        <p className="text-sm text-ink">
          View your account information and
          recent updates.
        </p>
        <Badge variant="success">Active</Badge>
      </div>
    ),
  },
  {
    value: "settings",
    label: "Settings",
    content: (
      <div className="space-y-4">
        <Switch
          label="Enable notifications"
          defaultChecked
        />
        <Switch label="Automatic updates" />
      </div>
    ),
  },
  {
    value: "activity",
    label: "Activity",
    content: (
      <Alert variant="info">
        No recent activity.
      </Alert>
    ),
  },
];

export default function TabsDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Underline tabs</CardTitle>
              <CardDescription>
                Default horizontal navigation.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Tabs
                items={tabItems}
                label="Account overview"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pill tabs</CardTitle>
              <CardDescription>
                Alternative visual style.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Tabs
                items={tabItems}
                variant="pills"
                defaultValue="settings"
                label="Account settings"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vertical tabs</CardTitle>
            </CardHeader>

            <CardContent>
              <Tabs
                items={tabItems}
                orientation="vertical"
                label="Vertical navigation"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Disabled tabs</CardTitle>
            </CardHeader>

            <CardContent>
              <Tabs
                label="Available features"
                items={[
                  ...tabItems,
                  {
                    value: "advanced",
                    label: "Advanced",
                    content: "Advanced settings",
                    disabled: true,
                  },
                ]}
              />
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
