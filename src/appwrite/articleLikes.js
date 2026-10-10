import config from "../conf/config";
import { Client, TablesDB, Query, ID } from "appwrite";

class ArticleLikesService {
    client = new Client();
    database;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);

        this.database = new TablesDB(this.client);
    }

    async likeArticle({
        article,
        user,
    }) {
        try {
            return await this.database.createRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticleLikesTableId,
                rowId: ID.unique(),
                data: {
                    article,
                    user,
                },
            });
        } catch (error) {
            console.error("Error liking article:", error);
            throw error;
        }
    }

    async unlikeArticle(likeId) {
        try {
            return await this.database.deleteRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticleLikesTableId,
                rowId: likeId,
            });
        } catch (error) {
            console.error("Error unliking article:", error);
            throw error;
        }
    }

    async getArticleLikes(articleId) {
        try {
            return await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticleLikesTableId,
                queries: [
                    Query.equal("article", articleId),
                ],
            });
        } catch (error) {
            console.error("Error getting article likes:", error);
            throw error;
        }
    }

    async getUserLike(articleId, userId) {
        try {
            const result = await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticleLikesTableId,
                queries: [
                    Query.equal("article", articleId),
                    Query.equal("user", userId),
                ],
            });

            return result.rows[0] ?? null;
        } catch (error) {
            console.error("Error checking article like:", error);
            throw error;
        }
    }
}

export const articleLikesService = new ArticleLikesService();
export default articleLikesService;