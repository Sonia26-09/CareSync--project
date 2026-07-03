import express from "express";
import {
    getALLUSERS,
  getStats,
  getUserDetails,
  updatePassword,
  updateUser,
  userLogin,
  userRegister,
  getLoginUser
} from "../controllers/userController.js";
import { isAdmin, userAuth } from "../middlewares/authMiddlewares.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

// REGISTER
router.post("/register", userRegister);

// LOGIN
router.post("/login", userLogin);

// UPDATE PROFILE
router.patch(
  "/update/:id",
  userAuth,
  upload.single("image"),
  updateUser
);

// UPDATE PASSWORD
router.patch(
  "/update-password/:id",
  userAuth,
  updatePassword
);

//GET ALL USERS || GET
router.get('/get-all',userAuth,isAdmin,getALLUSERS);

//GET ALL STATS || GET
router.get("/get-stats", userAuth, isAdmin, getStats);
//GET ALL USERS || GET
router.get('/get-user/:id',userAuth,isAdmin,getUserDetails);

//GET ALL USERS || GET
router.get('/get-login-user/:id',userAuth,getLoginUser);
export default router;