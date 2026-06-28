import express from "express";
import { createMessage, deleteWebMessages, getAllMessages } from "../controllers/webMessageController.js";
import { isAdmin, userAuth } from "../middlewares/authMiddlewares.js";

const router=express.Router()

//CREATE MESSAGE || POST
router.post('/create',createMessage);

//CREATE ALL MESSAGE || GET
router.post('/get-all',getAllMessages);

// DELETE Message || DELETE
router.delete('/delete/:id',userAuth,isAdmin,deleteWebMessages);


export default router;