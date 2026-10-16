import Request from "../models/Request.js";
import User from "../models/User.js";

const createRequest = async (data, userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("User didnt find.")
    }
    if (!user.status) {
        throw new Error("Sorry, you cant use this function, call with the team.")
    }
    const { classroom, description } = data
    const professor = user._id;
    const status = "Pendente"

    const request = await Request.create(
        {
            professor: professor,
            monitor: "",
            classroom: classroom,
            description: description,
            status: status
        }
    )
    return request;
}

const updateRequest = async (data, userId, requestId) => {
    const { classroom, description, status } = data
    if (!classroom || !description || !status) {
        throw new Error("Sorry, is need to have classroom, description and status.")
    }
    const request = await Request.findById(requestId)
    if (!request) {
        throw new Error("Request dont find. Sorry.")
    }
    if (request.status == "Concluída") {
        throw new Error("Is not possible update request already finished.")
    }

    const user = await User.findById(userId)
    if (!user) {
        throw new Error("User dont find.")
    }
    if (!user.status) {
        throw new Error("Sorry, you cant use this function, call with the team.")
    }

    if (!request.professor.equals(userId)) {
        throw new Error("Sorry, only who made the request can update the request.")
    }

    const requestUpdated = await Request.findByIdAndUpdate(requestId, {
        classroom: classroom,
        description: description,
        status: status
    })

    return requestUpdated
}

const acceptRequest = async (userId, requestId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("Sorry, didnt find you.")
    }
    if (!user.status) {
        throw new Error("You cant access the route. Call the team of school.")
    }

    const request = await Request.findById(requestId)
    if (!request) {
        throw new Error("This request is not found.")
    }
    if (request.status != "Pendente") {
        throw new Error("Is not possible accept a request not pendent.")
    }

    if (user.role !== "monitor" && user.role !== "admin") {
        throw new Error("Sorry, this route is only for monitors.")
    }

    const updatedRequest = await Request.findByIdAndUpdate(requestId, {
        monitor: userId,
        status: "Aceita"
    })
    return updatedRequest
}

const listRequest = async () => {
    const allRequest = await Request.find()
    if (!allRequest) {
        throw new Error("Didnt find request.")
    }

    return allRequest
}

const finishRequest = async (userId, requestId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("Sorry, didnt find you.")
    }
    if (!user.status) {
        throw new Error("Sorry, you arent available for this function. Call the team of school.")
    }

    const request = await Request.findById(requestId)
    if (!request) {
        throw new Error("Sorry, didnt find the request.")
    }
    if (request.status != "Aceita") {
        throw new Error("Can only finish if the request is accept.")
    }
    if (!userId.equals(request.professor)) {
        throw new Error("Sorry, only who made the request can finish the request.")
    }

    const updatedRequest = await Request.findByIdAndUpdate(requestId, {
        status: "Concluída"
    })

    return updatedRequest
}

const listRequestSpecif = async (requestId, userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("Sorry. Didnt find you.")
    }
    if (!user.status) {
        throw new Error("Sorry, you cant acess this route.")
    }
    const request = await Request.findById(requestId)
    if (!request) {
        throw new Error("Sorry, didnt find the request.")
    }
    if (user.role != "diretor" && user.role != "admin") {
        if (user.role != "professor") {
            throw new Error("Sorry, we didnt find the request.")
        }
    }
    return request
}

const myRequests = async (userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("Sorry, didnt find you.")
    }
    if (!user.status) {
        throw new Error("Sorry, you cant access this route.")
    }
    if (user.role == "monitor") {
        const requests = await Request.find({ monitor: userId })
        return requests
    } else if (user.role == "professor") {
        const requests = await Request.find({ professor: userId })
        return requests
    }
    return "Sorry, this route is only for monitors and teachers";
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