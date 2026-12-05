import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Switch from "../../components/ui/Switch";

export default function SwitchDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>
                Manage application preferences.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <Switch
                label="Enable notifications"
                defaultChecked
                helperText="Receive desktop notifications."
              />

              <Switch label="Dark mode" />

              <Switch
                label="Automatic updates"
                defaultChecked
              />

              <Switch
                label="Unavailable setting"
                disabled
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Switch sizes</CardTitle>
            </CardHeader>

            <CardContent className="space-y-5">
              <Switch label="Small" size="sm" />

              <Switch
                label="Medium"
                size="md"
                defaultChecked
              />

              <Switch label="Large" size="lg" />

              <Switch
                label="Disabled and enabled"
                defaultChecked
                disabled
              />
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
