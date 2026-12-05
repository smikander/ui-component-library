import Avatar from "../../components/ui/Avatar";

export default function AvatarDemo() {
  return (
    <div className="space-y-6">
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
            src="data:image/png;base64,invalid"
            name="Maija Virtanen"
            size="lg"
          />
        </div>
    </div>
  );
}
