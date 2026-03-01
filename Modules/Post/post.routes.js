import express from "express";
import {
  createPost,
  getPost,
  deletePost,
  updatePost,
} from "./post.controller.js";
import { verifyToekn } from "../../Middleware/verifyToken.js";
import validation from "../../Middleware/validation.js";
import {
  createPostSchema,
  postIdSchema,
  updatePostSchema,
} from "./post.validation.js";
const postRouter = express.Router();

postRouter.use(verifyToekn);
postRouter.post("/posts", validation(createPostSchema), createPost);
postRouter.get("/posts", getPost);
postRouter.delete("/posts/:id", validation(postIdSchema), deletePost);
postRouter.put("/posts/:id", validation(updatePostSchema), updatePost);

export default postRouter;
