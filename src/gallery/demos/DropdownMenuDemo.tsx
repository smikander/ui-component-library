import { useState } from "react";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Alert from "../../components/ui/Alert";
import DropdownMenu from "../../components/ui/DropdownMenu";

export default function DropdownMenuDemo() {
  const [selectedAction, setSelectedAction] = useState("");
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Action menu</CardTitle>
              <CardDescription>
                Select an action from the menu.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <DropdownMenu
                align="left"
                onSelect={setSelectedAction}
                items={[
                  { value: "edit", label: "Edit" },
                  { value: "duplicate", label: "Duplicate" },
                  { value: "download", label: "Download" },
                  {
                    value: "archive",
                    label: "Archive",
                    disabled: true,
                  },
                  {
                    value: "delete",
                    label: "Delete",
                    variant: "danger",
                    separatorBefore: true,
                  },
                ]}
              />

              {selectedAction && (
                <Alert variant="info">
                  Selected action: {selectedAction}
                </Alert>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Menu states</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-wrap justify-between gap-4">
              <DropdownMenu
                label="Options"
                align="left"
                items={[
                  { value: "profile", label: "Profile" },
                  { value: "settings", label: "Settings" },
                ]}
              />

              <DropdownMenu
                label="Disabled"
                items={[]}
                disabled
              />
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
