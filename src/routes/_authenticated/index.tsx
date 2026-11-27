import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/")({
	component: DashboardHome,
});

function DashboardHome() {
	return (
		<div>
			<h1>Hello World!</h1>
		</div>
	);
}
