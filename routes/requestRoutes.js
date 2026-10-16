import requestControllers from "../controllers/requestControllers.js";
import express from "express"
import authenticate from "../middlewares/authMiddleware.js";
import teacherMiddleware from "../middlewares/teacherMiddleware.js";

const routes = express.Router()

routes.post("/create", authenticate, teacherMiddleware, requestControllers.createRequest)
routes.put("/update/:requestId", authenticate, teacherMiddleware, requestControllers.updateRequest)
routes.put("/accept/:requestId", authenticate, requestControllers.acceptRequest)
routes.get("/list", authenticate, requestControllers.listRequest)
routes.get("/list/me", authenticate, requestControllers.myRequests)
routes.get("/list/:requestId", authenticate, teacherMiddleware, requestControllers.listRequestSpecif)
routes.patch("/finish/:requestId", authenticate, teacherMiddleware, requestControllers.finishRequest)

export default routes