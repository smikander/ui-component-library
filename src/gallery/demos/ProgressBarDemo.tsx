import ProgressBar from "../../components/ui/ProgressBar";

export default function ProgressBarDemo() {
  return (
    <div className="space-y-6">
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
    </div>
  );
}
