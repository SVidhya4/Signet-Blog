import config from "../conf/config";
import { Client, Account, ID } from "appwrite";

class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectId);
        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }) {
        try {
            await this.account.create({
                userId: ID.unique(),
                email,
                password,
                name,
            });

            return this.login({ email, password });

        } catch (error) {
            console.error("Error creating account:", error);
            throw error;
        }
    }
    
    async login({email, password}) {
        try {
            return await this.account.createEmailPasswordSession({
                email: email, 
                password: password
            });

        } catch (error) {
            console.error("Error logging in:", error);
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            const user = await this.account.get();
            return user;
        } catch (err) {
            console.error("Error getting current user:", err);
            throw err;
        }
    }

    async logout() {
        try {
            await this.account.deleteSession({
                sessionId: "current"
            });
        } catch (error) {
            console.error("Error logging out:", error);
            throw error;
        }
    }
}

export const authService = new AuthService();
export default AuthService;