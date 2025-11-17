import mongoose from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";


const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true , "Please Provide Name"],
        trim : true
    },

    email : {
        type : String,
        required : [true , "Please Provide Email"],
        unique : true,
        trim : true,
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide a valid email"],
    },

    password : {
        type : String,
        required : [true , "please provide a password"]
    },

    role : {
        type : String,
        enum : ["admin" , "employee"],
        default: "employee"
    },

    isActive : {
        type : Boolean,
        default : true
    }
})


userSchema.pre("save" ,async function(next) {
    if(!this.isModified("password")) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password , salt);
    next();
})


userSchema.methods.generateJWT = function () {
    return jwt.sign(
        { id: this._id, email: this.email, role: this.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};


userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model("User" , userSchema);