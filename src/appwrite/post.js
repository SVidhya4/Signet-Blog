import config from "../conf/config";
import { Client, TablesDB, Query } from "appwrite";

class PostService {
    client = new Client();
    database;

    constructor() {
        this.client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);

        this.database = new TablesDB(this.client);
    }

    async createPost({
        slug,
        title,
        excerpt,
        content,
        category,
        author,
        featuredImage,
        status
    }) {
        try {
            return await this.database.createRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                rowId: slug,
                data: {
                    title: title,
                    excerpt: excerpt,
                    content: content,
                    category: category,
                    author: author,
                    featuredImage: featuredImage,
                    status: status,
                    likes: 0,
                    comments: 0,
                    views: 0,
                    shares: 0
                }
            });

        } catch (error) {
            console.error("Error creating post:", error);
            throw error;
        }
    }

    async updatePost({
        slug,
        title,
        excerpt,
        content,
        category,
        author,
        featuredImage,
        status
    }) {
        try {
            return await this.database.updateRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                rowId: slug,
                data: {
                    title: title,
                    excerpt: excerpt,
                    content: content,
                    category: category,
                    author: author,
                    featuredImage: featuredImage,
                    status: status
                }
            });

        } catch (error) {
            console.error("Error updating post:", error);
            throw error;
        }
    }

    async deletePost(slug) {
        try {
            return await this.database.deleteRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                rowId: slug,
            });

        } catch (error) {
            console.error("Error deleting post:", error);
            throw error;
        }
    }

    async getPost(slug) {
        try {
            return await this.database.getRow({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                rowId: slug,
            });

        } catch (error) {
            console.error("Error getting post:", error);
            throw error;
        }
    }

    async getPostsByAuthor(authorId) {
        try {
            return await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                queries: [
                    Query.equal("author", authorId),
                ],
            });

        } catch (error) {
            console.error("Error getting posts by author:", error);
            throw error;
        }
    }

    async getPostsByCategory(category) {
        try {
            return await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                queries: [
                    Query.equal("category", category),
                ],
            });

        } catch (error) {
            console.error("Error getting posts by category:", error);
            throw error;
        }
    }

    async getPostsByStatus(status) {
        try {
            return await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                queries: [
                    Query.equal("status", status),
                ],
            });

        } catch (error) {
            console.error("Error getting posts by status:", error);
            throw error;
        }
    }

    async getAllPosts() {
        try {
            return await this.database.listRows({
                databaseId: config.appwriteDatabaseId,
                tableId: config.appwriteArticlesTableId,
                queries: [
                    Query.equal("status", "public"),
                ],
            });

        } catch (error) {
            console.error("Error getting all posts:", error);
            throw error;
        }
    }
}

export const postService = new PostService();

export default postService;