import JWT from "jsonwebtoken";
import userModel from "../models/userModel.js";

// User Auth
export const userAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(402).send({
        success: false,
        message: "No Authorized User",
      });
    }

    const decode = JWT.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    console.log(error);

    res.status(402).send({
      success: false,
      message: "Error In User Auth",
      error,
    });
  }
};

// Admin Auth
export const isAdmin = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.user.id);

    if (user.isAdmin === true) {
      return next();
    } else {
      return res.status(402).send({
        success: false,
        message: "Unauthorized Access",
      });
    }
  } catch (error) {
    console.log(error);

    res.status(402).send({
      success: false,
      message: "Error In Admin Auth",
      error,
    });
  }
};