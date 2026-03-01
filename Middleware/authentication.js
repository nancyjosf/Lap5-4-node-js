import jwt from "jsonwebtoken";

export const authentication
 = (req, res, next) => {
    const { token } = req.headers; 
    
    if (!token) {
        return res.status(401).json({ message: "Login first to perform this action" });
    }

    try {
        const decoded = jwt.verify(token, "nana");
        req.user = decoded; 
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token or session expired" });
    }
};