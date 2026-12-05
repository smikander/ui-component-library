import Input from "../../components/ui/Input";

export default function InputDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Input
            label="Full name"
            placeholder="Enter your name"
            required
          />

          <Input
            label="Email address"
            type="email"
            placeholder="name@example.com"
            helperText="We'll never share your email."
          />

          <Input
            label="Password"
            type="password"
            defaultValue="12345"
            error="Password must contain at least 8 characters."
          />

          <Input
            label="Disabled input"
            defaultValue="Not editable"
            disabled
          />

          <Input
            label="Read-only input"
            defaultValue="Read-only value"
            readOnly
          />

          <Input
            label="Search"
            type="search"
            placeholder="Search..."
          />

          <Input label="Small" size="sm" />
          <Input label="Medium" size="md" />
          <Input label="Large" size="lg" />
        </div>
    </div>
  );
}
