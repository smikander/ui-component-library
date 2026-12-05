import Card, { CardContent } from "../../components/ui/Card";
import RadioGroup from "../../components/ui/RadioGroup";

export default function RadioGroupDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="pt-6">
              <RadioGroup
                label="Preferred theme"
                defaultValue="system"
                options={[
                  { value: "light", label: "Light" },
                  { value: "dark", label: "Dark" },
                  { value: "system", label: "System" },
                ]}
                helperText="Choose your appearance."
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <RadioGroup
                label="Language"
                orientation="horizontal"
                defaultValue="fi"
                options={[
                  { value: "fi", label: "Finnish" },
                  { value: "en", label: "English" },
                  {
                    value: "sv",
                    label: "Swedish",
                    disabled: true,
                  },
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <RadioGroup
                label="Contact method"
                required
                error="Please select a contact method."
                options={[
                  { value: "email", label: "Email" },
                  { value: "phone", label: "Phone" },
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <RadioGroup
                label="Disabled group"
                disabled
                defaultValue="basic"
                options={[
                  { value: "basic", label: "Basic" },
                  { value: "advanced", label: "Advanced" },
                ]}
              />
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
