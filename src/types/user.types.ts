import { z } from "zod"

export const userSchema = z.object({
    id: z.string().min(1, "User ID is required"),
    username: z.string().min(1, "Username is required"),
    email: z.string().min(1, "Email is required"),
    name: z.string().min(1, "Name is required"),
    age: z.int()
})

export type User = z.infer<typeof userSchema>;