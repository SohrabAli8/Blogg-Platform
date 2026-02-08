import { Client, Databases, Storage, ID, Query } from "appwrite";
import conf from "../conf/conf";

export class Service {
  client;
  databases;
  storage;

  constructor() {
    this.client = new Client()
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.databases = new Databases(this.client);
    this.storage = new Storage(this.client);
  }

  // ✅ Create Post
  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug, // documentId
        {
          title,
          content,
          featuredImage,
          status,
          userId,
        }
      );
    } catch (error) {
      console.error("Appwrite :: createPost error", error);
      throw error;
    }
  }

  // ✅ Update Post
  async updatePost(slug, data) {
    try {
      return await databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        data
      );
    } catch (error) {
      console.error("Appwrite :: updatePost error", error);
      throw error;
    }
  }

  // ✅ Delete Post
  async deletePost(slug) {
    try {
      return await databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
    } catch (error) {
      console.error("Appwrite :: deletePost error", error);
      throw error;
    }
  }

  // ✅ Get Single Post
  async getPost(slug) {
    try {
      return await databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
    } catch (error) {
      console.error("Appwrite :: getPost error", error);
      throw error;
    }
  }

  // ✅ Get All Posts
  async createPost(data) {
  try {
    return await this.databases.createDocument(
      conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
      
      ID.unique(),        // 🔥 REQUIRED
      data
    );
  } catch (error) {
    console.error("CREATE POST ERROR:", error);
    throw error;
  }
}


  // ✅ Upload File
  async uploadFile(file) {
    try {
      return await storage.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      );
    } catch (error) {
      console.error("Appwrite :: uploadFile error", error);
      throw error;
    }
  }

  // ✅ Delete File
  async deleteFile(fileId) {
    try {
      return await storage.deleteFile(
        conf.appwriteBucketId,
        fileId
      );
    } catch (error) {
      console.error("Appwrite :: deleteFile error", error);
      throw error;
    }
  }

  // ✅ Get File (BEST for images)
  getFilePreview(fileId) {
    return storage.getFileView(
      conf.appwriteBucketId,
      fileId
    );
  }
}

const service = new Service();
export default service;
