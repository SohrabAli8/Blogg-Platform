import conf from "../conf/conf.js";
import { Client, ID, Databases, Storage } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId)

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, authorId }) {
    return await this.databases.createDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      ID.unique(),
      {
        title,
        slug,
        content,
        featuredImage,
        status,
        authorId: authorId
        
      }
    );
  }

  async updatePost(id, data) {
    return await this.databases.updateDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      id,
      data
    );
  }

  async deletePost(id) {
    await this.databases.deleteDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      id
    );
    return true;
  }

  async getPost(id) {
    return await this.databases.getDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      id
    );
  }

  async getPosts() {
    return await this.databases.listDocuments(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId
    );
  }

 
  async uploadFile(file) {
  return await this.bucket.createFile(
    conf.appwriteBucketId,
    ID.unique(),
    file,
    
  );
}


  async deleteFile(fileId) {
    await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
    return true;
  }

  getFilePreview(fileId) {
//     console.log(
//   'inside the preview img   '+ this.bucket.getFilePreview(conf.appwriteBucketId, fileId)
// )
 if (!fileId) return null; 

  return this.bucket.getFileView(conf.appwriteBucketId, fileId);
  }
}

const service = new Service();
export default service;
