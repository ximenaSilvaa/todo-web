import api from "@/services/api";
import { RegisterUserDto, User } from "@/services/types";

// El alta va por POST /user (sin auth): crea el usuario en Firebase (Admin SDK)
// Y en la BD del backend. Es obligatorio: un usuario de Firebase que no esté en
// la BD recibe 401 en todo endpoint protegido (gotcha del backend).
export async function register(data: RegisterUserDto): Promise<User> {
  const response = await api.post<User>("/user", data);
  return response.data;
}
