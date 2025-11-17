import express from "express";
import { assignAsset, createAsset, deleteAsset, getAllAssets, getMyAsset, returnAsset, updateAsset } from "../controllers/asset.controller.js";
import { authorizeRoles, isAuthenticated } from "../middlewares/auth.middleware.js";


const router = express.Router()
router.post("/create", isAuthenticated , authorizeRoles("admin"), createAsset);
router.put("/update/:id" , isAuthenticated , authorizeRoles("admin") , updateAsset);

router.delete("/delete/:id" , isAuthenticated , authorizeRoles("admin" , deleteAsset));

router.post("/assign" , isAuthenticated , authorizeRoles("admin") ,assignAsset);

router.get("/getAssets" , isAuthenticated , authorizeRoles("admin") , getAllAssets);

router.get("/getAsset" , isAuthenticated , getMyAsset);

router.post("/return" , isAuthenticated , authorizeRoles("admin") , returnAsset);


export default router;