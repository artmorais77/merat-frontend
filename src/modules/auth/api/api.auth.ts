import { api } from "@/shared/lib/api";
import type { SignFormData } from "../schemas/sign-in.schema";

export interface IUser {
	id: string;
	company_id: string;
	role_id: string;
	full_name: string | null;
	cpf: string | null;
	email: string;
	phone: string;
	secondary_phone: string | null;
	country: string | null;
	state: string | null;
	city: string | null;
	street: string | null;
	house_number: string | null;
	zip_code: string | null;
	is_active: boolean;
	created_at: Date;
	updated_at: Date | null;
}

export interface IAuthResponse {
	user: IUser;
}

export async function signIn(data: SignFormData) {
	return (await api.post<IAuthResponse>("/auth/sign-in", data)).data;
}

export async function me() {
	return (await api.get<IAuthResponse>("/auth/me")).data.user;
}
