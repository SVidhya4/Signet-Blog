import config from "../conf/config";
import { Client, TablesDB, Query, ID } from "appwrite";

class CommentsService {
    client = new Client();
    database;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);

        this.database = new TablesDB(this.client);
    }

    async createComment({
        article,
        author,
        content,
    }) {
        try {
            return await this.database.createRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCommentsTableId,
                rowId: ID.unique(),
                data: {
                    article,
                    author,
                    content,
                },
            });
        } catch (error) {
            console.error("Error creating comment:", error);
            throw error;
        }
    }

    async getComments(articleId) {
        try {
            return await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCommentsTableId,
                queries: [
                    Query.equal("article", articleId),
                ],
            });
        } catch (error) {
            console.error("Error getting comments:", error);
            throw error;
        }
    }

    async updateComment({
        commentId,
        content,
    }) {
        try {
            return await this.database.updateRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCommentsTableId,
                rowId: commentId,
                data: {
                    content,
                },
            });
        } catch (error) {
            console.error("Error updating comment:", error);
            throw error;
        }
    }

    async deleteComment(commentId) {
        try {
            return await this.database.deleteRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteCommentsTableId,
                rowId: commentId,
            });
        } catch (error) {
            console.error("Error deleting comment:", error);
            throw error;
        }
    }
}

export const commentsService = new CommentsService();
export default commentsService;