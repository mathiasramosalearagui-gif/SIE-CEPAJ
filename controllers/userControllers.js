import userServices from "../services/userServices.js";

const updateUser = async (req, res, next) => {
    try {
        const information = await userServices.updateUser(req.user._id, req.body)
        res.status(200).json({
            message: "User updated successfully:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const getMe = async (req, res, next) => {
    try {
        const me = await userServices.getMe(req.user._id)
        res.status(201).json({
            message: "Success:",
            me
        })
    } catch (error) {
        next(error)
    }
}

const updatePassword = async (req, res, next) => {
    try {
        const information = await userServices.updatePassword(req.user._id, req.body)
        res.status(201).json(
            {
                message: "Success:",
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

export default {
    updateUser,
    getMe,
    updatePassword
}