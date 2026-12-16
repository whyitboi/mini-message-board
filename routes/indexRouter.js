import { Router } from "express";
import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";
import * as messageController from "../controllers/messageController.js";

export const indexRouter = Router();

indexRouter.get("/", messageController.getMessages);

//Open message details
indexRouter.get("/messages/:messageId", messageController.getMessageById);

//New message
indexRouter.get("/new", messageController.getNewMessage);
indexRouter.post("/new", messageController.postNewMessage);
