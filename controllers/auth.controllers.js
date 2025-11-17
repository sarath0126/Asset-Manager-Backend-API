import {User} from "../models/users.models.js"


// register user
export const registerUser = async (req , res ) => {
    try{
        const {name , email , password, role , isActive} = req.body;

        const existUser = await User.findOne({email});

        if(existUser){
            return res.status(409).json({message : "User Already Exist with this Email ! Please Login" , success : false});
        }

        const user = await User.create({name , email , password , role , isActive});

        return res.status(201).json({
            message : "User Registered Successfully",
            registerDetails : user,
            success : true

        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message : "Internal Server Error , Unable to Register User"
        })
    }
}


// Login User  + JWT
export const loginUser = async (req , res) => {
    try{
        const {email , password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
                message : "Invalid Credentials"
            })
        }

        // If user found now validate password

        const validatePassword = await user.comparePassword(password);

        if(!validatePassword){
            return res.status(400).json({message : "Invalid Credentials"})
        }

        const loginData = {
            name : user.name,
            email : user.email,
            role : user.role
        }

        // Generate Token
        const token = user.generateJWT();


        return res.status(200).json({
            message : "Login Successfull",
            loginData,
            token
        })
    }
    catch(error){
        return res.status(500).json({
            message : "Internal Server Error , Unable to Login User"
        })
    }
}


// getUsers

export const getUsers = async (req , res) => {
    return res.status(200).json({
        success : true,
        user : req.user
    })
}


