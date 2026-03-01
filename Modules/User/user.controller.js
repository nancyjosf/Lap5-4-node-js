import userModel from "../../Database/Models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import catchError from "../../Utils/catchError.js";
import AppError from "../../Utils/appError.js";
import sendEmail from "../../Utils/sendEmail.js";

const signup = catchError(async (req, res, next) => {
  const foundUser = await userModel.findOne({ email: req.body.email });
  if (foundUser) {
    return next(new AppError("Email already exists", 409));
  }

  req.body.password = bcrypt.hashSync(req.body.password, 8);
  const user = await userModel.create(req.body);

  let emailStatus = "Confirmation email sent";
  try {
    await sendEmail(user.email);
  } catch (emailErr) {
    emailStatus = "User created but confirmation email was not sent";
  }

  user.password = undefined;
  res.status(201).json({
    message: "Created",
    emailStatus,
    data: user,
  });
});

const signin = catchError(async (req, res, next) => {
  const founduser = await userModel.findOne({ email: req.body.email });

  if (!founduser) {
    return next(new AppError("Don't have account, signup first!", 404));
  }

  const matchpass = bcrypt.compareSync(req.body.password, founduser.password);
  if (!matchpass) {
    return next(new AppError("Wrong password, try again", 422));
  }

  const token = jwt.sign(
    { _id: founduser._id, role: founduser.role },
    process.env.JWT_SECRET || "nana",
    { expiresIn: "1d" },
  );

  founduser.password = undefined;
  res
    .status(200)
    .json({ message: "Welcome to your account", data: founduser, token });
});

const verifyEmail = catchError(async (req, res, next) => {
  const { token } = req.params;
  const decoded = jwt.verify(
    token,
    process.env.EMAIL_TOKEN_SECRET || "myEmail",
  );

  const user = await userModel.findOneAndUpdate(
    { email: decoded.email },
    { isConfirmed: true },
    { new: true },
  );

  if (!user) {
    return next(new AppError("User not found", 404));
  }

  res.status(200).json({
    message: "Email verified successfully",
  });
});

const getAllUsers = catchError(async (req, res) => {
  let allUsers = await userModel.find().select("-password");

  res.status(200).json({ message: "Success", data: allUsers });
});

const deleteUser = catchError(async (req, res, next) => {
  const id = req.params.id;
  const deleteduser = await userModel.findById(id);

  if (!deleteduser) {
    return next(new AppError("User not found", 404));
  }

  await deleteduser.deleteOne();
  res.status(200).json({ message: "Deleted user", data: deleteduser });
});

export { signup, signin, verifyEmail, getAllUsers, deleteUser };
