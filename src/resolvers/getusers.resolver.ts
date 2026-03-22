import { User } from "../models/user.js";
import { GetUserToken } from "../models/userToken.js";
import { UserService } from "../services/user.service.js";

export const getUserResolver = {
    Query: {
        getUsers: async (): Promise<User[]> => await UserService.getAllUsers(),

        getUser: async (_: unknown, { email }: { email: string }): Promise<User | null> => await UserService.getUserByEmail(email),

        getUserToken: async (_: unknown, userTokenPayload: GetUserToken): Promise<string> => await UserService.getUserToken(userTokenPayload),

        getCurrentLoggedInUser: async (_: unknown, params: any, context: any): Promise<User | null> => {
            if (context && context.user) {
                const { email } = context.user;
                const user = await UserService.getUserByEmail(email);
                return user;
            }
            else
                return null;
        }
    }
}