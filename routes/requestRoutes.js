import requestControllers from "../controllers/requestControllers.js";
import express from "express"
import authenticate from "../middlewares/authMiddleware.js";
import teacherMiddleware from "../middlewares/teacherMiddleware.js";

const routes = express.Router()

routes.post("/create", authenticate, teacherMiddleware, requestControllers.createRequest)

export default routes