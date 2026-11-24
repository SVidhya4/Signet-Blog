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
    userId,
    author,
    publishedAt = null,
    featuredImage = "",
    status,
  }) {
    try {
      return await this.database.createRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteArticlesTableId,
        rowId: slug,
        data: {
          title,
          excerpt,
          content,
          category,
          userId,
          author,
          publishedAt,
          featuredImage,
          status,
          likes: 0,
          views: 0,
        },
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
    userId,
    author,
    publishedAt,
    featuredImage = "",
    status,
    likes,
    views,
  }) {
    try {
      const data = {
        ...(title !== undefined && { title }),
        ...(excerpt !== undefined && { excerpt }),
        ...(content !== undefined && { content }),
        ...(category !== undefined && { category }),
        ...(userId !== undefined && { userId }),
        ...(author !== undefined && { author }),
        ...(featuredImage !== undefined && { featuredImage }),
        ...(status !== undefined && { status }),
        ...(publishedAt !== undefined && { publishedAt }),
        ...(likes !== undefined && { likes }),
        ...(views !== undefined && { views }),
      };

      return await this.database.updateRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteArticlesTableId,
        rowId: slug,
        data,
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

  async getPublishedPosts(authorId) {
    try {
      return await this.database.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteArticlesTableId,
        queries: [Query.equal("author", authorId),
          Query.orderDesc("publishedAt"),
          Query.equal("status", "public"),
        ],
      });
    } catch (error) {
      console.error("Error getting posts by author:", error);
      throw error;
    }
  }

  async getPrivatePosts(authorId) {
    try {
      return await this.database.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteArticlesTableId,
        queries: [Query.equal("author", authorId),
          Query.orderDesc("updatedAt"),
          Query.equal("status", "private"),
        ],
      });
    } catch (error) {
      console.error("Error getting posts by author:", error);
      throw error;
    }
  }

  async getAllPostsByAuthor(userId) {
    try {
      return await this.database.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteArticlesTableId,
        queries: [Query.equal("userId", userId),
          Query.orderDesc("$updatedAt")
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
          Query.equal("status", "public"),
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
        queries: [Query.equal("status", status)],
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
          Query.orderDesc("publishedAt"),
        ],
      });
    } catch (error) {
      console.error("Error getting all posts:", error);
      throw error;
    }
  }

  async getLatestPosts(limit = 6) {
    try {
      return await this.database.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteArticlesTableId,
        queries: [
          Query.equal("status", "public"),
          Query.orderDesc("publishedAt"),
          Query.limit(limit),
        ],
      });
    } catch (error) {
      console.error("Error getting latest posts:", error);
      throw error;
    }
  }
}

export const postService = new PostService();

export default postService;
