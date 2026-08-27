import authServices from "../services/authServices.js";

const register = async (req, res, next) => {
    try{
        const information = await authServices.register(req.body)
        res.json(
            {
                message: "User register successfully.",
                information
            }
        )
    } catch(error) {
        next(error)
    }
}

const login = async (req, res, next) => {
    try {
        const information = await authServices.login(req.body)
        res.json(
            {
                message: "User login successfully.",
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

export default {
    register,
    login
}