import requestControllers from "../controllers/requestControllers.js";
import express from "express"
import authenticate from "../middlewares/authMiddleware.js";
import teacherMiddleware from "../middlewares/teacherMiddleware.js";

const routes = express.Router()

routes.post("/create", authenticate, teacherMiddleware, requestControllers.createRequest)
//routes.post("/create", (req, res) => {
//    return res.json({ mensagem: "O roteamento está funcionando!" });
//});

routes.put("/update/:requestId", authenticate, teacherMiddleware, requestControllers.updateRequest)

export default routes