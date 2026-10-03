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
    const professor = user.name;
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

export default {
    createRequest
}