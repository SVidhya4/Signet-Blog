import config from "../conf/config";
import { Client, TablesDB } from "appwrite";

class UserService {
  client = new Client();
  database;

  constructor() {
    this.client
      .setEndpoint(config.appwriteUrl)
      .setProject(config.appwriteProjectId);

    this.database = new TablesDB(this.client);
  }

  async createUser({ userId, email, name, avatar = null, bio = null }) {
    try {
      return await this.database.createRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,

        rowId: userId,

        data: {
          userId,
          email,
          name,
          avatar,
          bio,
        },
      });
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  }

  async getUser(userId) {
    try {
      return await this.database.getRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,
        rowId: userId,
      });
    } catch (error) {
      console.error("Error getting user:", error);
      throw error;
    }
  }

  async updateUser({ userId, email, avatar, bio }) {
    try {
      return await this.database.updateRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,
        rowId: userId,
        data: {
          email,
          avatar,
          bio,
        },
      });
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  }

  async deleteUser(userId) {
    try {
      return await this.database.deleteRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,
        rowId: userId,
      });
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  }

  async ensureProfile(authUser) {
    try {
      return await this.getUser(authUser.$id);
    } catch (error) {
      const isMissingProfile =
        error?.code === 404 && error?.type === "document_not_found";

      if (!isMissingProfile) {
        throw error;
      }
    }
    return this.createUser({
      userId: authUser.$id,
      name: authUser.name,
      email: authUser.email,
      avatar: "",
    });
  }
}

export const userService = new UserService();
export default userService;
