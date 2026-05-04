import {User} from "../model/userSchema.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import httpStatus from "http-status";

//for log in user
const loginUser = async (req, res) => {
    const { username, password } = req.body;
    if(!username || !password) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Username and password are required" });
}try{
    const user= await User.findOne({ username: username });
    if (!user) {
        return res.status(httpStatus.NOT_FOUND).json({ message: "User not found" });
    }
    let isCompare= await bcrypt.compare(password, user.password);
    if(isCompare){
        const token = crypto.randomBytes(20).toString("hex");
        user.token = token;
        await user.save();
        return res.status(httpStatus.OK).json({  token: token });
   }
    else {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid Username or password" })
        }
}
catch(e){
    return res.status(500).json({ message: `Something went wrong: ${e}` });
}
};
//for registering user
const registerUser = async (req, res) => {
    const { name, username, password } = req.body;
    try{
        const existingUser= await User.findOne({username: username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message: "User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            username,
            password: hashedPassword
        });
        await newUser.save();
        return res.status(httpStatus.CREATED).json({message: "User registered successfully"});
    }catch(e){
        return res.status(500).json({message:`something went wrong ${e}`});
    }
};
export { loginUser, registerUser };