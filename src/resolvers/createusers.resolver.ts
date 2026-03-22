import { User } from "../models/user.js";
import { UserService } from "../services/user.service.js";


export const createUserResolver = {
    Mutation: {
        createUser: async (parent: unknown, user: User): Promise<string> => {
            const resp = await UserService.createUser(user);
            return resp.id;
        }
    }
}