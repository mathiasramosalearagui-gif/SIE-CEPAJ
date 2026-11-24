import adminServices from "../services/adminServices.js";

const showAllUsers = async (req, res, next) => {
    try {
        const information = await adminServices.showAllUsers()
        res.status(200).json({
            message: "Success: ",
            information
        })
    } catch (error) {
        next(error)
    }
}

const getOneUser = async (req, res, next) => {
    try {
        const information = await adminServices.getOneUser(req.params.userId)
        res.status(200).json(
            {
                message: "Success: ",
                information
            }
        )
    } catch (error) {
        next(error)
    }
}

const allRequests = async (req, res, next) => {
    try {
        const information =  await adminServices.allRequests()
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

const getOneRequest = async (req, res, next) => {
    try {
        const information = await adminServices.getOneRequest(
            req.params.requestId
        )
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const blockedUser = async (req, res, next) => {
    try {
        const information = await adminServices.blockedUser(
            req.params.userId
        )
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const desblockedUser = async (req, res, next) => {
    try {
        const information = await adminServices.desblockedUser(
            req.params.userId
        )
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const deleteUser = async (req, res, next) => {
    try {
        const information = await adminServices.deleteUser(
            req.params.userId
        )
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const topUsers = async (req, res, next) => {
    try {
        const information = await adminServices.topUsers(
            req.params.limit
        )
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const listUsersActives = async (req, res, next) => {
    try {
        const information = await adminServices.listUsersActives()
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const listUsersUnactives = async (req, res, next) => {
    try {
        const information = await adminServices.listUsersUnactives()
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

const reportGeneral = async (req, res, next) => {
    try {
        const information = await adminServices.reportGeneral()
        res.status(200).json({
            message: "Success:",
            information
        })
    } catch (error) {
        next(error)
    }
}

export default {
    showAllUsers,
    getOneUser,
    allRequests,
    getOneRequest,
    blockedUser,
    desblockedUser,
    deleteUser,
    topUsers,
    listUsersActives,
    listUsersUnactives,
    reportGeneral
}