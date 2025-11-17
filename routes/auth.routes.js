import express from "express";
import { getUsers, loginUser, registerUser } from "../controllers/auth.controllers.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register" , registerUser);
router.post("/login" , loginUser);
router.get("/getUsers" , isAuthenticated , getUsers);


export default router;