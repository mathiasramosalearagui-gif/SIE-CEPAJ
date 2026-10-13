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
    const {classroom, description} = data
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
    const {classroom, description, status} = data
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

export default {
    createRequest,
    updateRequest
}