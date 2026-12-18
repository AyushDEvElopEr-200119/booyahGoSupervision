import { createFileRoute } from "@tanstack/react-router";
import { ApiConnectionsView } from "@/components/admin/ApiConnections";

export const Route = createFileRoute("/admin/api-hub/activities")({
  head: () => ({ meta: [{ title: "Activity APIs | BooyahGo Admin" }] }),
  component: () => <ApiConnectionsView product="Activity" />,
});
