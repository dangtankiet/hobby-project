import type { User } from "./user.type";
import type { ResponseApi } from "./utils.type";

export type AuthResponse = ResponseApi<{
    acess_token: string
    expire: string
    user: User
}>