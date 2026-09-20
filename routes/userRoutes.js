import userControllers from "../controllers/userControllers.js";
import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js";

const routes = express.Router()

routes.put("/me/update",authMiddleware, userControllers.updateUser)
routes.get("/me", authMiddleware, userControllers.getMe)
routes.patch("/me/update/password", authMiddleware, userControllers.updatePassword)

export default routes