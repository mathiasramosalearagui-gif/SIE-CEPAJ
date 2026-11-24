import adminControllers from "../controllers/adminControllers.js";
import express from "express"
import adminMiddleware from "../middlewares/adminMiddleware.js"
import authenticate from "../middlewares/authMiddleware.js"

const routes = express.Router()

routes.get("/users/all", authenticate, adminMiddleware, adminControllers.showAllUsers)
routes.get("/users/:userId", authenticate, adminMiddleware, adminControllers.getOneUser)
routes.get("/requests/all", authenticate, adminMiddleware, adminControllers.allRequests)
routes.get("/requests/:requestId", authenticate, adminMiddleware, adminControllers.getOneRequest)
routes.patch("/users/:userId/blocked", authenticate, adminMiddleware, adminControllers.blockedUser)
routes.patch("/users/:userId/desblocked", authenticate, adminMiddleware, adminControllers.desblockedUser)
routes.delete("/users/:userId/delete", authenticate, adminMiddleware,adminControllers.deleteUser)
routes.get("/users/top/:limit", authenticate, adminMiddleware, adminControllers.topUsers)
routes.get("/users/active/list", authenticate, adminMiddleware, adminControllers.listUsersActives)
routes.get("/users/unactive/list", authenticate, adminMiddleware, adminControllers.listUsersUnactives)
routes.get("/report-general", authenticate, adminMiddleware, adminControllers.reportGeneral)

export default routes;