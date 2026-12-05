import Card, { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../../components/ui/Card";
import Skeleton from "../../components/ui/Skeleton";

export default function SkeletonDemo() {
  return (
    <div className="space-y-6">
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
    </div>
  );
}
