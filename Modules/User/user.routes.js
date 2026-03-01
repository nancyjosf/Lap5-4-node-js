import express from "express";
import {
  signup,
  signin,
  verifyEmail,
  getAllUsers,
  deleteUser,
} from "./user.controller.js";
import validation from "../../Middleware/validation.js";
import {
  signinSchema,
  signupSchema,
  verifyEmailSchema,
} from "./user.validation.js";

const userRouter = express.Router();

userRouter.post("/signup", validation(signupSchema), signup);

userRouter.post("/signin", validation(signinSchema), signin);
userRouter.get("/verify/:token", validation(verifyEmailSchema), verifyEmail);
userRouter.get("/users", getAllUsers);
userRouter.delete("/users/:id", deleteUser);

export default userRouter;
