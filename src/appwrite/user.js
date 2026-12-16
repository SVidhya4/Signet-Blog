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

  async createUser({ $id, userId, name, email, avatar = null, bio = null }) {
    try {
      return await this.database.createRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,
        rowId: $id,
        data: {
          userId,
          name,
          email,
          avatar,
          bio,
          views: 0,
        },
      });
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  }

  async getUser($id) {
    try {
      return await this.database.getRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,
        rowId: $id,
      });
    } catch (error) {
      console.error("Error getting user:", error);
      throw error;
    }
  }

  async updateUser({ $id, username, name, email, avatar, bio, views }) {
    try {
      const data = {
        ...(username !== undefined && { userId: username }),
        ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),
        ...(avatar !== undefined && { avatar }),
        ...(bio !== undefined && { bio }),
        ...(views !== undefined && { views }),
      };

      return await this.database.updateRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,
        rowId: $id,
        data,
      });
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  }

  async deleteUser($id) {
    try {
      return await this.database.deleteRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteUsersTableId,
        rowId: $id,
      });
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  }

  async ensureProfile({ authUser }) {
    try {
      return await this.getUser(authUser.$id);
    } catch (error) {
      const isMissingProfile =
        error?.code === 404 &&
        (error?.type === "document_not_found" ||
          error?.type === "row_not_found");

      if (!isMissingProfile) {
        throw error;
      }

      return await this.createUser({
        $id: authUser.$id,
        userId: authUser.$id,
        name: authUser.name || "Writer",
        email: authUser.email,
      });
    }
  }
}

export const userService = new UserService();
export default UserService;
