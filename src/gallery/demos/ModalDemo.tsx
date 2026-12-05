import { useState } from "react";
import Button from "../../components/ui/Button";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Alert from "../../components/ui/Alert";
import Toast from "../../components/ui/Toast";
import Modal from "../../components/ui/Modal";

export default function ModalDemo() {
  const [toastId, setToastId] = useState(0);
  const [showToast, setShowToast] = useState(false);
  function handleShowToast() { setToastId(n => n + 1); setShowToast(true); }
  function handleDismissToast() { setShowToast(false); }
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  return (
    <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Modal dialogs</CardTitle>
            <CardDescription>
              Accessible dialogs with focus management.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-wrap gap-3">
            <Button onClick={() => setModalOpen(true)}>
              Edit profile
            </Button>

            <Button
              variant="danger"
              onClick={() => setDeleteModalOpen(true)}
            >
              Delete item
            </Button>
          </CardContent>
        </Card>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Edit profile"
          description="Update your personal information."
          footer={
            <>
              <Button
                variant="outline"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>

              <Button
                onClick={() => {
                  setModalOpen(false);
                  handleShowToast();
                }}
              >
                Save changes
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <Input
              label="Full name"
              defaultValue="Emma Wilson"
            />

            <Input
              label="Email"
              type="email"
              defaultValue="emma@example.com"
            />

            <Textarea
              label="Biography"
              placeholder="Tell us about yourself..."
            />
          </div>
        </Modal>

        <Modal
          open={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          title="Delete item?"
          description="This action cannot be undone."
          size="sm"
          closeOnBackdrop={false}
          footer={
            <>
              <Button
                variant="outline"
                onClick={() => setDeleteModalOpen(false)}
              >
                Cancel
              </Button>

              <Button
                variant="danger"
                onClick={() => setDeleteModalOpen(false)}
              >
                Delete
              </Button>
            </>
          }
        >
          <Alert variant="warning">
            Are you sure you want to permanently delete
            this item?
          </Alert>
        </Modal>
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
