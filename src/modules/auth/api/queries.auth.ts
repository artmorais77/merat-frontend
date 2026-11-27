import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { me, signIn } from "./api.auth";

export const meQueryOptions = queryOptions({
	queryKey: ["me"],
	queryFn: me,
	retry: false,
	staleTime: 1000 * 60 * 5,
});

export function useSignIn() {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	return useMutation({
		mutationFn: signIn,
		onSuccess: (data) => {
			queryClient.setQueryData(meQueryOptions.queryKey, data.user);
			void navigate({ to: "/" });
		},
	});
}

export function useMe() {
	return useQuery(meQueryOptions);
}
