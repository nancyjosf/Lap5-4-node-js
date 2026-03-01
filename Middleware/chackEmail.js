import userModel from "../Database/Models/user.model.js";

export const chackEmail = async (req, res, next) => {
  let founduser = await userModel.findOne({ email: req.body.email });
  if (founduser) {
  return  res.status(409).json({ message: "email alredy exist" });
  }
  else{
    next()
  }
};
