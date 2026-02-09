import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf";

export class AuthService {
  client;
  account;

  constructor() {
    this.client = new Client()
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId)
        
    this.account = new Account(this.client);
  }


  async createAccount({ email, password, name }) {
    try {
      const user = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );

      return user;
    } catch (error) {
      throw error; 
    }
  }

 
  async login(email, password) {
    try {
      return await this.account.createEmailPasswordSession(
        email,
        password
      );
    } catch (error) {
      throw error; 
    }
  }

 
  async logout() {
    try {
      return await this.account.deleteSession("current");
    } catch (error) {
      throw error;
    }
  }

async getCurrentUser() {
  try {
    return await this.account.get()
  } catch (error) {
    if (error?.code === 401) {
      // user not logged in – totally normal
      return null
    }
    throw error // real error → still visible
  }
}



}

const authService = new AuthService();
export default authService;
