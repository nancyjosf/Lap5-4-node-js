import express from "express";
import {
  createComment,
  getComments,
  updateComment,
  deleteComment,
} from "./comment.controller.js";
import { verifyToekn } from "../../Middleware/verifyToken.js";
import validation from "../../Middleware/validation.js";
import {
  commentIdSchema,
  createCommentSchema,
  updateCommentSchema,
} from "./comment.validation.js";

const commentRouter = express.Router();

commentRouter.use(verifyToekn);
commentRouter.post("/comments", validation(createCommentSchema), createComment);
commentRouter.get("/comments", getComments);
commentRouter.put(
  "/comments/:id",
  validation(updateCommentSchema),
  updateComment,
);
commentRouter.delete(
  "/comments/:id",
  validation(commentIdSchema),
  deleteComment,
);

export default commentRouter;
