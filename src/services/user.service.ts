import { IUserRepository, UserRepository } from "../repositories/user.repository";
import { User } from "../types/user.types";

let userRepository: IUserRepository = new UserRepository();

export class UserService{
    getAllUser = () => {
        let response = userRepository.getAllUser().map((user) => {
            return {...userRepository, name: user.name.toUpperCase()};
        });
        return response;
    }
    getSingleUser = (id: string) => {
        let exist = userRepository.getSingleUser(id);
        if(!exist){
            throw new Error ("User with this ID doesn't exist");
        }
        return exist;
    }
    createUser = (user: User) => {
        let exist = userRepository.getSingleUser(user.id);
        if(!exist){
            throw new Error ("User with this ID doesn't exist");
        }
        return userRepository.createUser(user);
    }
    updateUser = (id: string, newUser: User) => {
        let exist = userRepository.getSingleUser(id);
        if(!exist){
            throw new Error ("User with this ID doesn't exist");
        }
        return userRepository.updateUser(id, newUser);
    }
    deleteUser = (id: string) => {
        let exist = userRepository.getSingleUser(id);
        if(!exist){
            throw new Error ("User with this ID doesn't exist");
        }
        return userRepository.deleteUser(id);
    }
}