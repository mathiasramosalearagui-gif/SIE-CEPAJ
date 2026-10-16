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

const acceptRequest = async (req, res, next) => {
    try {
        const information = await requestServices.acceptRequest(req.user._id, req.params.requestId)
        res.status(200).json(
            {
                message: "Success:",
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

const listRequest = async (req, res, next) => {
    try {
        const information = await requestServices.listRequest()
        res.status(200).json(
            {
                message: "Success:",
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

const finishRequest = async (req, res, next) => {
    try {
        const information = await requestServices.finishRequest(req.user._id, req.params.requestId)
        res.status(200).json(
            {
                message: "Success:",
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

const listRequestSpecif = async (req, res, next) => {
    try {
        const information = await requestServices.listRequestSpecif(req.params.requestId, req.user._id)
        res.status(200).json( 
            {
                message: "Sucess:",
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

const myRequests = async (req, res, next) => {
    try {
        const information = await requestServices.myRequests(req.user._id)
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        netx(error)
    }
}

export default {
    createRequest,
    updateRequest,
    acceptRequest,
    listRequest,
    finishRequest,
    listRequestSpecif,
    myRequests
}