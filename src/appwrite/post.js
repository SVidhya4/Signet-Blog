import config from "../conf/config";
import { Client, TablesDB, Query, ID } from "appwrite";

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
        tableId: config.appwritePostsTableId,
        rowId: ID.unique(),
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
          slug,
        },
      });
    } catch (error) {
      console.error("Error creating post:", error);
      throw error;
    }
  }

  async updatePost({
    $id,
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
        ...(slug !== undefined && { slug }),
        ...(title !== undefined && { title }),
        ...(excerpt !== undefined && { excerpt }),
        ...(content !== undefined && { content }),
        ...(category !== undefined && { category }),
        ...(userId !== undefined && { userId }),
        ...(author !== undefined && { author }),
        ...(featuredImage !== undefined && { featuredImage: featuredImage || "" }),
        ...(status !== undefined && { status }),
        ...(publishedAt !== undefined && { publishedAt }),
        ...(likes !== undefined && { likes }),
        ...(views !== undefined && { views }),
      };

      return await this.database.updateRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwritePostsTableId,
        rowId: $id,
        data,
      });
    } catch (error) {
      console.error("Error updating post:", error);
      throw error;
    }
  }

  async deletePost($id) {
    try {
      return await this.database.deleteRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwritePostsTableId,
        rowId: $id,
      });
    } catch (error) {
      console.error("Error deleting post:", error);
      throw error;
    }
  }

  async getPost($id) {
    try {
      return await this.database.getRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwritePostsTableId,
        rowId: $id,
      });
    } catch (error) {
      console.error("Error getting post:", error);
      throw error;
    }
  }

  async getPostBySlug(slug) {
    try {
      const response = await this.database.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwritePostsTableId,
        queries: [Query.equal("slug", slug), Query.limit(1)],
      });

      return response.rows[0] ?? null;
    } catch (error) {
      console.error("Error getting post:", error);
      throw error;
    }
  }

  async getPublishedPostBySlug(slug) {
    try {
      const response = await this.database.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwritePostsTableId,
        queries: [
          Query.equal("slug", slug),
          Query.equal("status", "public"),
          Query.limit(1),
        ],
      });

      return response.rows[0] ?? null;
    } catch (error) {
      console.error("Error getting post:", error);
      throw error;
    }
  }

  async getAllPostsByUser(userId) {
    try {
      return await this.database.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwritePostsTableId,
        queries: [Query.equal("userId", userId), Query.orderDesc("$updatedAt")],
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
        tableId: config.appwritePostsTableId,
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
        tableId: config.appwritePostsTableId,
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
        tableId: config.appwritePostsTableId,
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
        tableId: config.appwritePostsTableId,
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

  // add searchPosts methods to search posts by title or content or author name or id
}

export const postService = new PostService();

export default postService;
