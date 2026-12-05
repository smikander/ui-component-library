import Select from "../../components/ui/Select";

export default function SelectDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Select
            label="Country"
            placeholder="Select country"
            options={[
              { value: "fi", label: "Finland" },
              { value: "se", label: "Sweden" },
              { value: "no", label: "Norway" },
            ]}
            required
          />

          <Select
            label="Language"
            defaultValue="en"
            options={[
              { value: "fi", label: "Finnish" },
              { value: "en", label: "English" },
              { value: "sv", label: "Swedish" },
            ]}
          />

          <Select
            label="Subscription"
            options={[
              { value: "free", label: "Free" },
              { value: "pro", label: "Pro" },
              {
                value: "enterprise",
                label: "Enterprise (unavailable)",
                disabled: true,
              },
            ]}
            helperText="Choose your subscription."
          />

          <Select
            label="Category"
            placeholder="Select category"
            options={[
              { value: "frontend", label: "Frontend" },
              { value: "backend", label: "Backend" },
            ]}
            error="Please select a category."
          />

          <Select
            label="Disabled select"
            options={[
              { value: "default", label: "Default option" },
            ]}
            disabled
          />
        </div>
    </div>
  );
}
