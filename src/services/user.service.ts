import { createHmac, randomBytes } from 'crypto';
import jwt from 'jsonwebtoken';
import { prismaClient } from "../lib/db.js";
import { User } from "../models/user.js";
import { GetUserToken } from '../models/userToken.js';

const JWT_Secret = process.env.JWTSECRET || '@spider@';

export class UserService {
    public static createUser = async (user: User) => {
        const { firstName, lastName, email, password } = user;
        const salt = randomBytes(32).toString('hex');
        const hashedPassword = this.generateHash(salt, password);
        const newUser = await prismaClient.user.create({
            data: {
                firstName, lastName, email, password: hashedPassword, salt
            }
        });
        return newUser;
    }

    public static getAllUsers = async (): Promise<User[]> => {
        const users = await prismaClient.user.findMany();
        return users;
    }

    private static generateHash(salt: string, password: string): string {
        const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');
        return hashedPassword;
    }

    public static async getUserByEmail(email: string): Promise<User | null> {
        return await prismaClient.user.findUnique({ where: { email } });
    }

    public static getUserToken = async (payload: GetUserToken) => {
        const { email, password } = payload;
        const user = await this.getUserByEmail(email);
        if (!user) throw new Error('user not found!');
        const userSalt = user.salt;
        const userHashedPassword = this.generateHash(userSalt, password);
        if (userHashedPassword !== user.password)
            throw new Error('Incorrect password!');
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_Secret, { expiresIn: '1h' });
        return token;
    }

    public static decodeJWTToken = (token: string) => jwt.verify(token, JWT_Secret)
}

