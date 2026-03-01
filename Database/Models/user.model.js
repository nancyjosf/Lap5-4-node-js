import mongoose from "mongoose";
import { timeLog, timeStamp } from "node:console";
import { type } from "node:os";
import postModel from "./post.model.js";
import commentModel from "./comment.model.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      min: 18,
      max: 50,
      required: true,
    },
    isConfirmed: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

userSchema.pre("deleteOne", { document: true }, async function (next) {
  await postModel.deleteMany({ user: this._id });
  await commentModel.deleteMany({ user: this._id });
  next();
});
const userModel = mongoose.model("User", userSchema);

export default userModel;
