import * as db from "../db/queries.js";
import { validationResult, matchedData, body } from "express-validator";
import { CustomNotFoundError } from "../errors/CustomNotFoundErrors.js";

const validateNewMesssage = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage(`Name cannot be empty`)
    .isLength({ min: 3, max: 10 }),
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message cannot be empty")
    .isLength({ min: 4, max: 600 })
    .withMessage("Message must be 4-600 characters long"),
];

export const getMessages = async (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Home");
  const messages = await db.getAllMessages();
  res.render("index", { title: page.text, messages });
};

//Open message details
export const getMessageById = async (req, res) => {
  const id = req.query;
  const message = await db.getMessaagesById(id);
  if (!message) throw new CustomNotFoundError("Messge not Found");
  res.render("message", { title: "Messages details", message });
};

//New message
//crate new message
export const addNewMessage = [
  validateNewMesssage,
  async (req, res) => {
    const page = req.app.locals.links.find((link) => link.href === "/new");
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render("new", {
        title: "New message",
        errors: errors.array(),
        user: req.body.name,
        text: req.body.message,
      });
    }
    const { name, message } = matchedData(req);
    await db.insertMessage(name, message);
    res.redirect("/");
  },
];
