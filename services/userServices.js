import User from "../models/User.js";
import bcrypt from "bcryptjs"

const updateUser = async (userId, data) => {
    delete data.role;
    delete data.password;
    delete data.status;

    if (data.email) {
        const emailExicts = await User.findOne({
            email: data.email,
            _id: { $ne: userId }
        })

        if (emailExicts) {
            throw new Error("Already exicts a user with this email.")
        }
    }

    const user = await User.findByIdAndUpdate(userId, data, {
        new: true,
        runValidators: true
    })

    if (!user) {
        throw new Error("User dont find.")
    }

    const {name, email, days, subject, preference} = data

    if (!name || !email || !days) {
        throw new Error("The name, email and days are required.")
    }
    
    if (!preference) {
        preference = "ligth-classic"
    }

    if (userId.role == "professor" && !subject){
        throw new Error("The subject is required if you is teacher")
    }

    const userUpdated = await User.findByIdAndUpdate(userId, data)

    return userUpdated
}

const getMe = async (userId) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("User dont found.")
    }

    return user
}

const updatePassword = async (userId, data) => {
    const user = await User.findById(userId)
    if (!user) {
        throw new Error("User dont found.")
    }

    const {password} = data
    const newPassword = await bcrypt.hash(password, 10)

    if (!newPassword) {
        throw new Error("Password is required.")
    }

    const newUser = await User.findByIdAndUpdate(userId, {password: newPassword})
    if (!newUser) {
        throw new Error("Nor is possible update the password.")
    }

    return newUser
}

export default {
    updateUser,
    getMe,
    updatePassword
}