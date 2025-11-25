import { User } from "../types/user.types";

const users: User[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export interface IUserRepository {
    getAllUser(): User[];
    getSingleUser(id: string): User | undefined; 
    createUser(user: User): User;
    updateUser(id: string, user: User): User;
    deleteUser(id: string): User;
}

export class UserRepository implements IUserRepository {
    getAllUser(): User[] {
        return users;
    }
    getSingleUser(id: string): User | undefined {
        return users.find(user => user.id === id);
    }
    createUser(user: User): User {
        users.push(user);
        return user;
    }
    updateUser(id: string, user: User): User {
        const existingUser: number = users.findIndex(user => user.id === id);
        if (existingUser === -1) {
            throw new Error ("User not found");
            
        }

        const { email, username, name } = user;

        if (!email || !username || !name) {
            throw new Error("Username, email, and name are required");
        }

        const emailIndex = users.findIndex(u => u.email === email && u.id !== id);
        if (emailIndex !== -1) {
            throw new Error("Email already exists");
        }

        const usernameIndex = users.findIndex(u => u.username === username && u.id !== id);
        if (usernameIndex !== -1) {
            throw new Error("Username already exists");
        }

        users[existingUser] = user;
        return user;
    }
    deleteUser(id: string): User {
        const userIndex = users.findIndex(u => u.id === id);
        
        if (userIndex === -1) {
            throw new Error("User not found");
            
        }
        const deletedUser = users[userIndex] 
        users.splice(userIndex, 1);
        return deletedUser;
    }

}