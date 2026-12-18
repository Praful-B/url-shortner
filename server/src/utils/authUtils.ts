import bcrypt from 'bcrypt';
import 'dotenv/config';

const SALT_ROUNDS : number = 10;

export async function hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, userPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, userPassword);
}