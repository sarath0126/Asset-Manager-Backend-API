import express from "express";
import dotenv from "dotenv";
dotenv.config({});
import { connectDB } from "./config/dbConfig.js";
import authRoutes from "./routes/auth.routes.js"
import assetRoutes from "./routes/asset.routes.js"

const app = express();


app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api/v1/users" , authRoutes);
app.use("/api/v1/assets" , assetRoutes);




const PORT = process.env.PORT || 3000;
connectDB()
.then(()=>{
    app.listen(PORT , ()=>{
        console.log(`App is running on http://localhost:${PORT}`)
    })
})
