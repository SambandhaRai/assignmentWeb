
import { Request, Response } from "express";
import { CreateUserDTO } from "../dtos/user.dto";
import { UserService } from "../services/user.service";
import { User } from "../types/user.types";

let userService: UserService = new UserService();

export class UserController{
    createUsers = (req: Request, res: Response) => {
        try{
            const validation = CreateUserDTO.safeParse(req.body);
            if(!validation.success){
                return res.status(400).json({errors: validation.error})
            }
            const { id, username, email, name, age } = validation.data
            const newUser: User = userService.createUser({ id, username, email, name, age });
            return res.status(200).json(newUser);
        } catch(error: Error | any) {
            return res.status(400).json({ message: error.message })
        }
    }
    getAllUsers = (req: Request, res: Response) => {
        let response = userService.getAllUser();
        res.status(200).json(response);
    }
    getSingleUser = (req: Request, res: Response) => {
        try{
            let response = userService.getSingleUser(req.params.id);
            res.status(200).json(response);
        } catch (error: Error | any){
            return res.status(400).json({ message: error.message })
        }
    }
    updateUser = (req: Request, res: Response) => {
        try{
            // Validate request body
            const validation = CreateUserDTO.safeParse(req.body);
            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            // Update the user
            const updatedUser = userService.updateUser(req.params.id, validation.data);
            res.status(200).json(updatedUser);

        } catch (error: any) {
            res.status(404).json({ message: error.message });
        }
    }
    deleteUser = (req: Request, res: Response) => {
    try {
        const deletedUser = userService.deleteUser(req.params.id); 
        res.status(200).json({ message: "User deleted successfully", user: deletedUser });

    } catch (error: any) {
        res.status(404).json({ message: error.message });
    }
}

}