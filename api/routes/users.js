import express from "express";
import {updateUser,deleteUser,getUser, getAllUsers } from "../controllers/user.js";
import { verifyToken, verifyUser,verifyAdmin } from "../util/verifyToken.js";

const router = express.Router();

// VERIFY
// router.get("/checkauthentication", verifyToken, (req,res,next) =>{
//     res.send(" Hello user you are logged in");
// });

// router.get("/checkuser/:id", verifyUser, (req,res,next) =>{
//     res.send(" Hello user you are logged in and delete your profile");
// })

// router.get("/checkadmin/:id", verifyAdmin, (req,res,next) =>{
//     res.send(" Hello admin you are logged in and delete all profiles");
// })

//UPDATE
router.put("/:id",verifyUser, updateUser);

//DELETE
router.delete("/:id", verifyUser, deleteUser);

//GET
router.get("/:id", verifyUser, getUser);

//GET ALL
router.get("/", verifyAdmin, getAllUsers);


export default router;