import postModel from "../../Database/Models/post.model.js";
import commentModel from "../../Database/Models/comment.model.js";
import catchError from "../../Utils/catchError.js";
import AppError from "../../Utils/appError.js";

const createComment = catchError(async (req, res, next) => {
  const post = await postModel.findById(req.body.post);
  if (!post) {
    return next(new AppError("Post not found", 404));
  }

  req.body.user = req.user._id;
  const createdComment = await commentModel.create(req.body);
  res.status(201).json({ message: "Created", data: createdComment });
});

const getComments = catchError(async (req, res) => {
  const comments = await commentModel
    .find({ user: req.user._id })
    .populate("user", "name email")
    .populate("post", "title content");

  res.status(200).json({ message: "Success", data: comments });
});

const updateComment = catchError(async (req, res, next) => {
  const updatedComment = await commentModel.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true },
  );

  if (!updatedComment) {
    return next(new AppError("Comment not found or unauthorized", 404));
  }

  res.status(200).json({ message: "Updated", data: updatedComment });
});

const deleteComment = catchError(async (req, res, next) => {
  const deletedComment = await commentModel.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!deletedComment) {
    return next(new AppError("Comment not found or unauthorized", 404));
  }

  res.status(200).json({ message: "Deleted", data: deletedComment });
});

export { createComment, getComments, updateComment, deleteComment };
