import Card, { CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import Checkbox from "../../components/ui/Checkbox";

export default function CheckboxDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Checkbox states</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <Checkbox label="Unchecked" />

              <Checkbox
                label="Checked"
                defaultChecked
              />

              <Checkbox
                label="Partially selected"
                indeterminate
              />

              <Checkbox
                label="Disabled"
                disabled
              />

              <Checkbox
                label="Disabled and checked"
                disabled
                defaultChecked
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Form examples</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <Checkbox
                label="Subscribe to newsletter"
                helperText="Receive monthly updates."
              />

              <Checkbox
                label="Accept terms and conditions"
                required
                error="You must accept the terms."
              />
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
