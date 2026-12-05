import Button from "../../components/ui/Button";
import Spinner from "../../components/ui/Spinner";

export default function SpinnerDemo() {
  return (
    <div className="space-y-6">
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
    </div>
  );
}
