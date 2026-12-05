import { useState } from "react";
import Button from "./components/ui/Button";
import Badge from "./components/ui/Badge";
import Avatar from "./components/ui/Avatar";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./components/ui/Card";
import ProgressBar from "./components/ui/ProgressBar";
import Spinner from "./components/ui/Spinner";
import Skeleton from "./components/ui/Skeleton";
import Input from "./components/ui/Input";
import Textarea from "./components/ui/Textarea";
import Select from "./components/ui/Select";
import Checkbox from "./components/ui/Checkbox";
import RadioGroup from "./components/ui/RadioGroup";
import Switch from "./components/ui/Switch";
import Alert from "./components/ui/Alert";
import Toast from "./components/ui/Toast";
import Tooltip from "./components/ui/Tooltip";
import Tabs from "./components/ui/Tabs";
import Accordion from "./components/ui/Accordion";
import Modal from "./components/ui/Modal";
import DropdownMenu from "./components/ui/DropdownMenu";
import DataTable from "./components/ui/DataTable";
import type { DataTableColumn } from "./components/ui/DataTable";

const tabItems = [
  {
    value: "overview",
    label: "Overview",
    content: (
      <div className="space-y-2">
        <h4 className="font-semibold text-primary">
          Account overview
        </h4>
        <p className="text-sm text-ink">
          View your account information and
          recent updates.
        </p>
        <Badge variant="success">Active</Badge>
      </div>
    ),
  },
  {
    value: "settings",
    label: "Settings",
    content: (
      <div className="space-y-4">
        <Switch
          label="Enable notifications"
          defaultChecked
        />
        <Switch label="Automatic updates" />
      </div>
    ),
  },
  {
    value: "activity",
    label: "Activity",
    content: (
      <Alert variant="info">
        No recent activity.
      </Alert>
    ),
  },
];

const accordionItems = [
  {
    value: "general",
    title: "What is a component library?",
    content:
      "A collection of reusable UI components for building consistent user interfaces.",
  },
  {
    value: "technology",
    title: "Which technologies are used?",
    content:
      "React, TypeScript, Tailwind CSS, Vite and Vitest.",
  },
  {
    value: "accessibility",
    title: "Are components accessible?",
    content:
      "Components use semantic HTML, keyboard navigation and appropriate ARIA attributes.",
  },
];


interface DemoUser {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
}

const demoUsers: DemoUser[] = [
  {
    id: 1,
    name: "Emma Wilson",
    email: "emma@example.com",
    role: "Developer",
    active: true,
  },
  {
    id: 2,
    name: "James Miller",
    email: "james@example.com",
    role: "Designer",
    active: true,
  },
  {
    id: 3,
    name: "Olivia Brown",
    email: "olivia@example.com",
    role: "Tester",
    active: false,
  },
  {
    id: 4,
    name: "Noah Davis",
    email: "noah@example.com",
    role: "Developer",
    active: true,
  },
  {
    id: 5,
    name: "Sofia Taylor",
    email: "sofia@example.com",
    role: "Manager",
    active: true,
  },
  {
    id: 6,
    name: "Lucas Smith",
    email: "lucas@example.com",
    role: "Tester",
    active: false,
  },
  {
    id: 7,
    name: "Isabella Clark",
    email: "isabella@example.com",
    role: "Developer",
    active: true,
  },
  {
    id: 8,
    name: "Ethan Lewis",
    email: "ethan@example.com",
    role: "Designer",
    active: true,
  },
];

const userColumns: DataTableColumn<DemoUser>[] = [
  {
    id: "name",
    header: "Name",
    accessor: (user) => user.name,
    sortable: true,
    render: (user) => (
      <div className="flex items-center gap-3">
        <Avatar name={user.name} size="sm" />
        <span className="font-medium">
          {user.name}
        </span>
      </div>
    ),
  },
  {
    id: "email",
    header: "Email",
    accessor: (user) => user.email,
    sortable: true,
  },
  {
    id: "role",
    header: "Role",
    accessor: (user) => user.role,
    sortable: true,
  },
  {
    id: "status",
    header: "Status",
    accessor: (user) =>
      user.active ? "Active" : "Inactive",
    sortable: true,
    render: (user) => (
      <Badge
        variant={user.active ? "success" : "neutral"}
      >
        {user.active ? "Active" : "Inactive"}
      </Badge>
    ),
  },
];


function App() {
  const [toastId, setToastId] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  function handleShowToast() {
    setToastId((previous) => previous + 1);
    setShowToast(true);
  }

  function handleDismissToast() {
    setShowToast(false);
  }

  return (
    <main className="min-h-screen bg-soft p-8">
      <h1 className="text-4xl font-bold text-primary">
        UI Component Library
      </h1>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-primary">
          Buttons
        </h2>

        <div className="mt-4 flex flex-wrap gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button variant="outline" size="sm">Small</Button>
          <Button variant="secondary" size="md">Medium</Button>
          <Button variant="danger" size="lg">Large</Button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Button onClick={() => alert("Button clicked!")}>
            Click me
          </Button>

          <Button title="This is a tooltip" variant="outline">
            Hover me
          </Button>

          <Button className="w-full">
            Full width button
          </Button>

          <Button disabled onClick={() => alert("Should not happen")}>
            Disabled button
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Badge
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          <Badge>Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="neutral">Neutral</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge size="sm">Small</Badge>
          <Badge size="md">Medium</Badge>
          <Badge size="lg">Large</Badge>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Card
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Outlined card</CardTitle>
              <CardDescription>Default card variant</CardDescription>
            </CardHeader>

            <CardContent>
              <p>A simple card with a border.</p>
            </CardContent>

            <CardFooter>
              <Button size="sm">View details</Button>
            </CardFooter>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Elevated card</CardTitle>
              <CardDescription>Card with a shadow</CardDescription>
            </CardHeader>

            <CardContent>
              <Badge variant="success">Active</Badge>
            </CardContent>

            <CardFooter>
              <Button variant="outline" size="sm">Edit</Button>
            </CardFooter>
          </Card>

          <Card variant="filled">
            <CardHeader>
              <CardTitle>Filled card</CardTitle>
              <CardDescription>Soft theme background</CardDescription>
            </CardHeader>

            <CardContent>
              <p>Card components can be combined freely.</p>
            </CardContent>

            <CardFooter>
              <Button variant="secondary" size="sm">Continue</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Avatar
        </h2>

        <div className="flex flex-wrap items-center gap-4">
          <Avatar name="Maija Virtanen" size="sm" />
          <Avatar name="Maija Virtanen" size="md" />
          <Avatar name="Maija Virtanen" size="lg" />
          <Avatar name="Maija Virtanen" size="xl" />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Avatar name="Matti Meikäläinen" size="lg" />
          <Avatar name="Matti Meikäläinen" size="lg" shape="square" />
          <Avatar size="lg" />
          <Avatar
            src="/missing-avatar.jpg"
            name="Maija Virtanen"
            size="lg"
          />
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          ProgressBar
        </h2>

        <div className="max-w-xl space-y-5">
          <ProgressBar value={25} showLabel label="Download" />

          <ProgressBar
            value={75}
            variant="success"
            showLabel
            label="Completed tasks"
          />

          <ProgressBar
            value={60}
            variant="warning"
            showLabel
            label="Storage usage"
          />

          <ProgressBar
            value={95}
            variant="danger"
            showLabel
            label="Capacity"
          />

          <ProgressBar value={50} size="sm" />
          <ProgressBar value={50} size="md" />
          <ProgressBar value={50} size="lg" />
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Spinner
        </h2>

        <div className="flex flex-wrap items-center gap-6">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
          <Spinner size="xl" />
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Spinner showLabel label="Loading..." />
          <Spinner variant="secondary" />

          <Button disabled>
            <span className="inline-flex items-center gap-2">
              <Spinner size="sm" variant="white" />
              Saving...
            </span>
          </Button>
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Skeleton
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Skeleton variant="circle" />

                <div className="flex-1 space-y-2">
                  <Skeleton width="50%" />
                  <Skeleton width="75%" height="0.75rem" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <Skeleton variant="rectangle" height="8rem" />
              <Skeleton />
              <Skeleton width="85%" />
              <Skeleton width="60%" />
            </CardContent>

            <CardFooter>
              <Skeleton width={100} height={32} />
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Static skeleton</CardTitle>
              <CardDescription>
                Animation disabled
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <Skeleton variant="rectangle" animated={false} />
              <Skeleton animated={false} />
              <Skeleton width="70%" animated={false} />
              <Skeleton width="40%" animated={false} />
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Input
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Textarea
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Select
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Checkbox
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          RadioGroup
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Switch
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Alert
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Toast
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Tooltip
        </h2>

        <Card>
          <CardHeader>
            <CardTitle>Tooltip placements</CardTitle>
            <CardDescription>
              Hover or focus the buttons to display tooltips.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="flex flex-wrap justify-center gap-8 py-16">
              <Tooltip content="Tooltip above">
                <Button variant="outline">Top</Button>
              </Tooltip>

              <Tooltip
                content="Tooltip below"
                placement="bottom"
              >
                <Button variant="outline">Bottom</Button>
              </Tooltip>

              <Tooltip
                content="Tooltip on the left"
                placement="left"
              >
                <Button variant="outline">Left</Button>
              </Tooltip>

              <Tooltip
                content="Tooltip on the right"
                placement="right"
              >
                <Button variant="outline">Right</Button>
              </Tooltip>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tooltip behaviour</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-wrap gap-6 py-8">
            <Tooltip content="No delay" delay={0}>
              <Button>Immediate</Button>
            </Tooltip>

            <Tooltip
              content="One second delay"
              delay={1000}
            >
              <Button>Delayed</Button>
            </Tooltip>

            <Tooltip content="Not displayed" disabled>
              <Button variant="secondary">
                Disabled tooltip
              </Button>
            </Tooltip>

            <Tooltip content="Press Escape to dismiss">
              <Button variant="ghost">
                Keyboard support
              </Button>
            </Tooltip>
          </CardContent>
        </Card>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Tabs
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Underline tabs</CardTitle>
              <CardDescription>
                Default horizontal navigation.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Tabs
                items={tabItems}
                label="Account overview"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pill tabs</CardTitle>
              <CardDescription>
                Alternative visual style.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Tabs
                items={tabItems}
                variant="pills"
                defaultValue="settings"
                label="Account settings"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vertical tabs</CardTitle>
            </CardHeader>

            <CardContent>
              <Tabs
                items={tabItems}
                orientation="vertical"
                label="Vertical navigation"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Disabled tabs</CardTitle>
            </CardHeader>

            <CardContent>
              <Tabs
                label="Available features"
                items={[
                  ...tabItems,
                  {
                    value: "advanced",
                    label: "Advanced",
                    content: "Advanced settings",
                    disabled: true,
                  },
                ]}
              />
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Accordion
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Single mode</CardTitle>
              <CardDescription>
                One section can be open at a time.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Accordion
                items={accordionItems}
                defaultValue={["general"]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Multiple mode</CardTitle>
              <CardDescription>
                Multiple sections can remain open.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Accordion
                items={accordionItems}
                mode="multiple"
                defaultValue={[
                  "general",
                  "technology",
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Separated variant</CardTitle>
            </CardHeader>

            <CardContent>
              <Accordion
                items={accordionItems}
                variant="separated"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Non-collapsible</CardTitle>
              <CardDescription>
                At least one section remains open.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Accordion
                items={[
                  ...accordionItems,
                  {
                    value: "disabled",
                    title: "Unavailable section",
                    content: "Unavailable content",
                    disabled: true,
                  },
                ]}
                collapsible={false}
              />
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          Modal
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          DropdownMenu
        </h2>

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
      </section>

      <section className="mt-8 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          DataTable
        </h2>

        <Card>
          <CardHeader>
            <CardTitle>User management</CardTitle>
            <CardDescription>
              Search, sort and browse user data.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <DataTable
              caption="User management"
              columns={userColumns}
              data={demoUsers}
              getRowId={(user) => user.id}
              searchable
              paginated
              striped
              pageSize={5}
              pageSizeOptions={[3, 5, 10]}
            />
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Empty state</CardTitle>
            </CardHeader>

            <CardContent>
              <DataTable
                caption="Empty users table"
                columns={userColumns}
                data={[]}
                getRowId={(user) => user.id}
                emptyMessage="No users available."
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Loading state</CardTitle>
            </CardHeader>

            <CardContent>
              <DataTable
                caption="Loading users table"
                columns={userColumns}
                data={[]}
                getRowId={(user) => user.id}
                loading
              />
            </CardContent>
          </Card>
        </div>
      </section>

    </main>
  );
}

export default App;
