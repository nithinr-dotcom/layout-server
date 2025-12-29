import { User } from "../model/user.model";
import { Request, Response } from "express";
const userController = {
  getUsers: async (req: Request, res: Response): Promise<Response | void> => {
    try {
      // Fetch users from the database
      const users = await User.find({});

      // Send the users as a response
      res.status(200).json({
        message: "Users fetched successfully",
        users: users,
      });
    } catch (error) {
      console.error("Failed to fetch users:", error);
      const message =
        error instanceof Error ? error.message : "Failed to fetch users";
      res.status(500).json({ message });
    }
  },
};
export default userController;
