import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { useForm } from "react-hook-form";
import meratIcon from "@/assets/merat.png";
import { signInSchema, type SignFormData } from "../schemas/sign-in.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignIn } from "../api/queries.auth";
import { isAxiosError } from "axios";

export function LoginPage() {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<SignFormData>({ resolver: zodResolver(signInSchema), defaultValues: { email: "", password: "" } });
	const { mutate, isPending, error } = useSignIn();

	function onSubmit(data: SignFormData) {
		mutate(data);
	}

	const apiError = isAxiosError(error) ? (error.response?.data?.message ?? "Não foi possível entrar") : undefined;

	return (
		<div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<div className="flex items-center gap-2 self-center font-medium">
					<div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
						<img src={meratIcon} alt="Ícone da logo da empresa Merat" className="size-6" />
					</div>
					Merat
				</div>
				<div className="flex flex-col gap-6">
					<Card>
						<CardHeader className="text-center">
							<CardTitle className="text-xl">Bem-vindo de volta</CardTitle>
							<CardDescription>Entre com seu e-mail e senha</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit(onSubmit)}>
								<FieldGroup>
									<Field data-invalid={!!errors.email}>
										<FieldLabel htmlFor="email">E-mail</FieldLabel>
										<Input
											id="email"
											type="email"
											placeholder="voce@exemplo.com"
											aria-invalid={!!errors.email}
											{...register("email")}
										/>
										<FieldError errors={[errors.email]} />
									</Field>
									<Field data-invalid={!!errors.password}>
										<div className="flex items-center">
											<FieldLabel htmlFor="password">Senha</FieldLabel>
											{/* 
                        <a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
												  Esqueceu sua senha?
											  </a> 
                      */}
										</div>
										<Input
											id="password"
											type="password"
											placeholder="********"
											aria-invalid={!!errors.password}
											{...register("password")}
										/>
										<FieldError errors={[errors.password]} />
									</Field>
									<Field>
										{apiError && <FieldError>{apiError}</FieldError>}
										<Button type="submit" disabled={isPending}>
											{isPending ? "Entrando..." : "Entrar"}
										</Button>
									</Field>
								</FieldGroup>
							</form>
						</CardContent>
					</Card>
					{/* 
            <FieldDescription className="px-6 text-center">
						Ao continuar, você concorda com nossos <a href="#">Termos de Serviço</a> e{" "}
						<a href="#">Política de Privacidade</a>.
					  </FieldDescription> 
          */}
				</div>
			</div>
		</div>
	);
}
