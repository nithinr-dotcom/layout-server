import { Router } from "express";
import permissionController from "../controller/permission.controller";

const permissionRouter = Router();
permissionRouter.get("/", permissionController.getModulePermissions);
export default permissionRouter;
