import jwt from "jsonwebtoken";
import config from "../config.js";
import User from "../models/User.js";
import Role from "../models/Role.js";
export const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers["x-access-token"];

        if (!token) return res.status(403).json({ message: "No token provided" });

        const decoded = jwt.verify(token, config.SECRET );
        req.userId = decoded.id;

        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized!" });
    }
};   

export const isModerator = async (req, res, next) => {
    const user = await User.findById(req.userId).populate("roles");
    const roles = await Role.find({ _id: { $in: user.roles } });

    for (let i = 0; i < roles.length; i++) {
        if (roles[i].name === "moderator") {
            return next();
        }
    }
    return res.status(403).json({ message: "Require Moderator Role!" });
}
export const isAdmin = async (req, res, next) => {
    const user = await User.findById(req.userId).populate("roles");
    const roles = await Role.find({ _id: { $in: user.roles } });

    for (let i = 0; i < roles.length; i++) {
        if (roles[i].name === "admin") {
            return next();
        }
    }
    return res.status(403).json({ message: "Require Admin Role!" });
}