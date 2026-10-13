import requestServices from "../services/requestServices.js";

const createRequest = async (req, res, next) => {
    try {
        const information = await requestServices.createRequest(req.body, req.user._id)
        res.status(200).json(
            {
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

const updateRequest = async (req, res, next) => {
    try {
        const information = await requestServices.updateRequest(req.body, req.user._id, req.params.requestId)
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

export default {
    createRequest,
    updateRequest
}