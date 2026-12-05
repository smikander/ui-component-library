import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Card, { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card";

export default function CardDemo() {
  return (
    <div className="space-y-6">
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
    </div>
  );
}
