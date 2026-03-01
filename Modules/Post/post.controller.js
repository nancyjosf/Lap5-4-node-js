import postModel from "../../Database/Models/post.model.js";
import catchError from "../../Utils/catchError.js";
import AppError from "../../Utils/appError.js";

const createPost = catchError(async (req, res) => {
  req.body.user = req.user._id;
  const addedPost = await postModel.create(req.body);
  res.status(201).json({ message: "Created", data: addedPost });
});

const getPost = catchError(async (req, res) => {
  const posts = await postModel
    .find({ user: req.user._id })
    .select(["title", "content", "user"])
    .populate("user", "name email");

  res.status(200).json({ message: "Success", data: posts });
});

const deletePost = catchError(async (req, res, next) => {
  const deletedPost = await postModel.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!deletedPost) {
    return next(new AppError("Post not found or you are not the owner", 404));
  }
  res.status(200).json({ message: "Deleted", data: deletedPost });
});

const updatePost = catchError(async (req, res, next) => {
  let postupdate = await postModel.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true },
  );
  if (!postupdate) {
    return next(new AppError("Post not found or unauthorized", 404));
  }
  res.status(200).json({ message: "Updated successfully", data: postupdate });
});

export { getPost, createPost, deletePost, updatePost };
