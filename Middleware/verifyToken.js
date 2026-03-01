import jwt from "jsonwebtoken";
import AppError from "../Utils/appError.js";

export const verifyToekn = (req, res, next) => {
  const bearerToken = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.split(" ")[1]
    : null;

  let token = req.headers.token || bearerToken;

  if (!token) {
    return next(new AppError("Please login first", 401));
  }

  jwt.verify(token, process.env.JWT_SECRET || "nana", async (err, decoded) => {
    if (err) {
      return next(new AppError("Invalid token", 401));
    }
    req.user = decoded;
    next();
  });
};
