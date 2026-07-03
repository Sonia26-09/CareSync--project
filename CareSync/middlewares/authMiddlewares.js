import JWT from "jsonwebtoken";
import userModel from "../models/userModel.js";

// User Auth
export const userAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("Authorization:", authHeader);

    if (!authHeader) {
      return res.status(401).send({
        success: false,
        message: "No Authorized User",
      });
    }

    // Remove "Bearer " from the Authorization header
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    console.log("Token:", token);

    const decode = JWT.verify(token, process.env.JWT_SECRET);

    req.user = decode;

    next();
  } catch (error) {
    console.log(error);

    return res.status(401).send({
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

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }

    if (user.isAdmin) {
      return next();
    }

    return res.status(403).send({
      success: false,
      message: "Unauthorized Access",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error In Admin Auth",
      error,
    });
  }
};