import z from "zod";
import { userSchema } from "../types/user.types";

export const CreateUserDTO = userSchema.pick({id: true, username: true, email: true, name: true, age: true})
export type CreateUserDTO = z.infer<typeof CreateUserDTO>;