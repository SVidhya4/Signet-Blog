import config from "../conf/config";
import { Client, TablesDB, Query } from "appwrite";

class DatabaseService {
    client = new Client();
    database;

    constructor() {
        this.client.setEndpoint(config.appwriteUrl).setProject(config.appwriteProjectId);
        this.database = new TablesDB(this.client);
    }

    async createPost({ slug, title, content, userId, featuredImage, status }) {
        try{
            return await this.database.createRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
                data: {
                    title: title,
                    content: content,
                    userId: userId,
                    featuredImage: featuredImage,
                    status: status
                }
            });

        } catch (error) {
            console.error("Error creating post:", error);
            throw error;
        }
    }

    async updatePost({ slug, title, content, userId, featuredImage, status }) {
        try {

            return await this.database.updateRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
                data: { 
                    title: title,
                    content: content,
                    userId: userId,
                    featuredImage: featuredImage,
                    status: status
                 }
            });

        } catch (error) {
            console.error("Error updating post:", error);
            throw error;
        }
    }

    async deletePost( slug) {
        try{
            return await this.database.deleteRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
            });

        } catch (error) {
            console.error("Error deleting post:", error);
            throw error;
        }
    }

    async getPost( slug ) {
        try{
            return await this.database.getRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                rowId: slug,
            });

        } catch (error) {
            console.error("Error getting post:", error);
            throw error;
        }
    }
    

    async getAllPosts() {
        try{
            return await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteTableId,
                queries: [
                    Query.equal('status', 'public'),
                ],
            });

        } catch (error) {
            console.error("Error getting all posts:", error);
            throw error;
        }
    }
}

export const databaseService = new DatabaseService();

export default databaseService;