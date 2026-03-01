import mongoose from "mongoose";
import { create } from "node:domain";
import { type } from "node:os";
import { title } from "node:process";
import commentModel from "./comment.model.js";

const postShema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

postShema.pre("findOneAndDelete", async function (next) {
  const deletedPost = await this.model.findOne(this.getFilter());
  if (deletedPost) {
    await commentModel.deleteMany({ post: deletedPost._id });
  }
  next();
});

const postModel = mongoose.model("post", postShema);

export default postModel;
