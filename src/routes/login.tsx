import { createFileRoute, redirect } from "@tanstack/react-router";
import { LoginPage } from "@/modules/auth/pages/LoginPage";
import { meQueryOptions } from "@/modules/auth/api/queries.auth";
import z from "zod";

export const Route = createFileRoute("/login")({
	validateSearch: z.object({
		redirect: z.string().optional(),
	}),
	beforeLoad: async ({ context, search }) => {
		const user = await context.queryClient.query(meQueryOptions).catch(() => null);
		if (user) {
			throw search.redirect ? redirect({ href: search.redirect }) : redirect({ to: "/" });
		}
	},
	component: LoginPage,
});
