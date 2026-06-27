import { Router } from "express";
import * as blogController from "../controllers/blog.controller.js"; //apppel des methodes du blog

const router = Router(); 

//definitions des routes
router.get("/",blogController.findAllBlog); 
router.get("/:id",blogController.getBlogById);
router.post("/",blogController.createBlog);
router.put("/:id",blogController.updateBlog); 
router.delete("/:id",blogController.deleteBlog); 

export default router; 