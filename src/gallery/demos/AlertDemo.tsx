import Alert from "../../components/ui/Alert";

export default function AlertDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Alert variant="info" title="Information">
            A new version is available.
          </Alert>

          <Alert variant="success" title="Success">
            Your changes have been saved.
          </Alert>

          <Alert variant="warning" title="Warning">
            Your session will expire soon.
          </Alert>

          <Alert variant="error" title="Error">
            Unable to save your changes.
          </Alert>

          <Alert
            variant="info"
            title="Dismissible alert"
            dismissible
          >
            You can close this notification.
          </Alert>

          <Alert variant="success" showIcon={false}>
            An alert without an icon.
          </Alert>
        </div>
    </div>
  );
}
