import { createFileRoute } from "@tanstack/react-router";
import { ApiConnectionsView } from "@/components/admin/ApiConnections";

export const Route = createFileRoute("/admin/api-hub/hotels")({
  head: () => ({ meta: [{ title: "Hotel APIs | BooyahGo Admin" }] }),
  component: () => <ApiConnectionsView product="Hotel" />,
});
