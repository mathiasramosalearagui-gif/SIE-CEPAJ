import User from "../models/User.js";
import jwt from "jsonwebtoken"

const authenticate = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization

        if (!authorization) {
            throw res.status(401).json({ message: "The token is required"})
        }

        const parts = authorization.split(" ")
        if (parts.length !== 2) {
            throw res.status(401).json({
                message: "The token is incorrect."
            })
        }

        const [scheme, token] = parts
        if (scheme !== "Bearer") {
            throw res.status(401).json(
                {
                    message: "The token is not correct."
                }
            )
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded._id)
        if (!user) {
            throw res.status(404).json({ message: "User dont found."})
        }

        if(!user.status) {
            throw res.status(401).json(
                {
                    message: "The user is not active. Please into contact with the school administration."
                }
            )
        }

        req.user = user;

        next()
    } catch (error) {
        next(error)
    }
}

export default authenticate;