// src/models/user.model.ts
import { ObjectId } from "mongodb";

export interface IUser {
  _id?: ObjectId;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User {
  private static readonly collection = "users";

  static async findOne(query: Partial<IUser>) {
    const { getDB } = await import("../config/database");
    const db = getDB();
    return db.collection<IUser>(this.collection).findOne(query);
  }

  static async find(query: Partial<IUser> | {}) {
    const { getDB } = await import("../config/database");
    const db = getDB();
    return db.collection<IUser>(this.collection).find(query).toArray();
  }

  static async create(userData: Omit<IUser, "_id">) {
    const { getDB } = await import("../config/database");
    const db = getDB();
    const result = await db.collection<IUser>(this.collection).insertOne({
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return result;
  }

  static async findById(id: string | ObjectId) {
    const { getDB } = await import("../config/database");
    const db = getDB();
    return db.collection<IUser>(this.collection).findOne({
      _id: new ObjectId(id),
    });
  }
}
