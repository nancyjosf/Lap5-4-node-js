import express from "express";
import { dbConnection } from "./Database/dbConnection.js";
import userRouter from "./Modules/User/user.routes.js";
import userModel from "./Database/Models/user.model.js";
import postModel from "./Database/Models/post.model.js";
import commentModel from "./Database/Models/comment.model.js";
import postRouter from "./Modules/Post/post.routes.js";
import commentRouter from "./Modules/Comment/comment.routes.js";
import AppError from "./Utils/appError.js";
import globalErrorHandler from "./Middleware/globalErrorHandler.js";
const app = express();

app.use(express.json());
app.use(userRouter);
app.use(postRouter);
app.use(commentRouter);

app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

app.use(globalErrorHandler);

dbConnection;
userModel;
postModel;
commentModel;

app.listen(9000, () => {
  console.log("Server running in Port 9000");
});
