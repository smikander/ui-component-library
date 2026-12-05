import Textarea from "../../components/ui/Textarea";

export default function TextareaDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Textarea
            label="Description"
            placeholder="Write your description..."
            helperText="Maximum 500 characters."
            maxLength={500}
          />

          <Textarea
            label="Message"
            required
            error="Message is required."
          />

          <Textarea
            label="Disabled textarea"
            defaultValue="This content cannot be edited."
            disabled
          />

          <Textarea
            label="Fixed size"
            resize="none"
            rows={4}
          />
        </div>
    </div>
  );
}
