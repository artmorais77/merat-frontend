import { z } from "zod";

export const signInSchema = z.object({
	email: z.email(),
	password: z.string().min(1, "Informe sua senha"),
});

export type SignFormData = z.infer<typeof signInSchema>;
