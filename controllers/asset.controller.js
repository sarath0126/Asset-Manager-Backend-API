import { Asset } from "../models/assets.models.js";
import { User } from "../models/users.models.js";

export const createAsset = async (req , res) => {
    try{
        const {name , type , serialNumber} = req.body;
        
        const asset = await Asset.create({name , type , serialNumber});

        return res.status(200).json({
            success : true,
            message : "Asset Added successfully",
            asset
        })
    }
    catch(error){
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}


export const updateAsset = async (req , res) => {
    try{
        const asset = await Asset.findByIdAndUpdate(req.params.id , req.body , {new:true})

        if (!asset) {
            return res.status(404).json({ message: "Asset not found" });
        }

        res.status(200).json({
            success: true,
            message: "Asset updated successfully",
            asset
        });
    }
    catch(error){
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}


export const deleteAsset = async (req , res) => {
    try{
        const assetId = req.params.id;
        const asset = await Asset.findById(assetId);

        if(!asset){
            return res.status(404).json({message : "Asset Not Found"});
        }

       if (asset.assignedTo) {
            return res.status(400).json({
                message: "Asset is assigned to a user, so it cannot be deleted"
            });
        }

        const deleteAsset = await Asset.findByIdAndDelete(assetId);

        return res.status({message : "Deleted Successfully " , deleteAsset});
    }
    catch(err){
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}


export const assignAsset = async (req, res) => {
  try {
    const { assetId, userId } = req.body;

    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({
        message: "Asset not found",
      });
    }

    if (asset.status === "assigned") {
      return res.status(400).json({
        message: "Asset already assigned",
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Correct way
    asset.assignedTo = user._id;
    asset.status = "assigned";

    await asset.save();

    return res.status(200).json({
      success: true,
      message: "Asset assigned successfully to the user",
      asset,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};



export const getAllAssets = async (req , res) => {
    try{
        const asset = await Asset.find().populate("assignedTo" , "name , email , role")

        return res.status(200).json({
            success : true,
            asset
        })
    }

    catch(err){
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}


export const getMyAsset = async (req , res) => {
    try{
        const asset = await Asset.find({assignedTo : req.user.id});

        res.status(200).json({
            success: true,
            asset
        });

    }
    catch(error){
        console.log(error)
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}


export const returnAsset = async (req, res) => {
    try {
        const { assetId } = req.body;

        const asset = await Asset.findById(assetId);
        if (!asset) {
            return res.status(404).json({ message: "Asset not found" });
        }

        if (!asset.assignedTo) {
            return res.status(400).json({
                message: "This asset is not assigned to any user"
            });
        }

        asset.assignedTo = null;
        asset.status = "available";

        await asset.save();

        res.status(200).json({
            success: true,
            message: "Asset returned successfully",
            asset
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};