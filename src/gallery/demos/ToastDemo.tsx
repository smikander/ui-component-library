import { useState } from "react";
import Button from "../../components/ui/Button";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Toast from "../../components/ui/Toast";

export default function ToastDemo() {
  const [toastId, setToastId] = useState(0);
  const [showToast, setShowToast] = useState(false);
  function handleShowToast() { setToastId(n => n + 1); setShowToast(true); }
  function handleDismissToast() { setShowToast(false); }
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Toast variants</CardTitle>
              <CardDescription>
                Persistent notification examples.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <Toast
                variant="info"
                title="Information"
                duration={0}
              >
                A new version is available.
              </Toast>

              <Toast
                variant="success"
                title="Changes saved"
                duration={0}
              >
                Your profile has been updated.
              </Toast>

              <Toast
                variant="warning"
                title="Warning"
                duration={0}
              >
                Your session will expire soon.
              </Toast>

              <Toast
                variant="error"
                title="Error"
                duration={0}
              >
                Something went wrong.
              </Toast>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Interactive notification</CardTitle>
              <CardDescription>
                Automatically disappears after five seconds.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Button onClick={handleShowToast}>
                Show notification
              </Button>
            </CardContent>
          </Card>
        </div>

        {showToast && (
          <div
            className="
                fixed bottom-6 right-6 z-50
                w-[calc(100%-3rem)] max-w-sm
            "
          >
            <Toast
              key={toastId}
              variant="success"
              title="Changes saved"
              duration={5000}
              onDismiss={handleDismissToast}
            >
              Your changes have been saved successfully.
            </Toast>
          </div>
        )}
    </div>
  );
}
