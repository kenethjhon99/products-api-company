import { ROLES } from "../models/Role.js";
import User from "../models/User.js";

export const checkDuplicateUsernameOrEmail = async (req, res, next) => {
    const user = await User.findOne({username: req.body.username});
    if(user) return res.status(400).json({message: "The username is already in use"});
    const email = await User.findOne({email: req.body.email});
    if(email) return res.status(400).json({message: "The email is already in use"});
    next();
}
export const checkRolesExisted = (req, res, next) => {
    console.log("ROLES enviados:", req.body.roles);
    console.log("Tipo:", typeof req.body.roles);
    
    if (req.body.roles) {
        for (let i = 0; i < req.body.roles.length; i++) {
            console.log("Comparando contra ROLES:", ROLES);
console.log("Rol exacto:", `"${req.body.roles[i]}"`);

            if (!ROLES.includes(req.body.roles[i])) {
                
                return res.status(400).json  ({
                    message: `Role ${req.body.roles[i]} does not exist`
                });
            }
        }
    }
    next();
}