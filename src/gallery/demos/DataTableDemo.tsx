import Badge from "../../components/ui/Badge";
import Avatar from "../../components/ui/Avatar";
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import DataTable from "../../components/ui/DataTable";
import type { DataTableColumn } from "../../components/ui/DataTable";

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


export default function DataTableDemo() {
  return (
    <div className="space-y-6">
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
    </div>
  );
}
