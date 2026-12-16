import config from "../conf/config";
import { Client, Storage, ID } from "appwrite";

class StorageService {
  client = new Client();
  storage;

  constructor() {
    this.client
      .setEndpoint(config.appwriteUrl)
      .setProject(config.appwriteProjectId);
    this.storage = new Storage(this.client);
  }

  async uploadFile(file) {
    try {
      return await this.storage.createFile({
        bucketId: config.appwriteBucketId,
        fileId: ID.unique(),
        file: file,
      });
    } catch (error) {
      console.error("Error uploading file:", error);
      throw error;
    }
  }

  getFileView(fileId) {
    return this.storage.getFileView({
      bucketId: config.appwriteBucketId,
      fileId,
    });
  }

  extractFileIdFromUrl(url) {
    if (!url || typeof url !== "string") return null;
    const match = url.match(/\/files\/([^/]+)\//);
    return match ? match[1] : null;
  }

  async getFile(fileId) {
    try {
      return await this.storage.getFileDownload({
        bucketId: config.appwriteBucketId,
        fileId: fileId,
      });
    } catch (error) {
      console.error("Error getting file:", error);
      throw error;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.storage.deleteFile({
        bucketId: config.appwriteBucketId,
        fileId: fileId,
      });
    } catch (error) {
      console.error("Error deleting file:", error);
      throw error;
    }
  }

  async getFilePreview(fileId, width = 200, height = 150) {
    try {
      return await this.storage.getFilePreview({
        bucketId: config.appwriteBucketId,
        fileId: fileId,
        width: width,
        height: height,
      });
    } catch (error) {
      console.error("Error getting file preview:", error);
      throw error;
    }
  }
}

export const storageService = new StorageService();
export default StorageService;
