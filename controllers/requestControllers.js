import requestServices from "../services/requestServices.js";

const createRequest = async (req, res, next) => {
     try {const information = await requestServices.createRequest(req.body, req.user._id)
    res.status(200).json(
        {
            information
        }
    )} catch (error){
        next()
    }
}

export default {
    createRequest
}