import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const register = async (data) => {
    const { name, email, password, role, subject, status, days } = data;
    if (!name || !email || !password || !role || !days) {
        throw new Error("The name, email, password, days and role are required.")
    }

    if (!status) {
        throw new Error("The status need is 'true'.")
    }

    if (role == "professor" && !subject) {
        throw new Error("In case of teacher, the subject is required")
    }

    const userExists = await User.findOne({ email: email })
    if (userExists) {
        throw new Error("User already exists")
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const user = await User.create(
        {
            name,
            email,
            password: hashPassword,
            role,
            subject: subject || "Is not teacher.",
            status,
            days
        }
    )

    return {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        status: user.status,
        days: user.days
    }
}

const login = async (data) => {
    const {email, password} = data;
    if (!email || !password) {
        throw new Error("The email and password are required")
    }

    const user = await User.findOne({ email: email }).select("+password")
    if (!user) {
        throw new Error("User dont find.")
    }

    if (!user.status) {
        throw new Error("The user is not available.")
    }

    const verify = await bcrypt.compare(password, user.password)
    //if (!verify) {
    //    throw new Error("The email or password is incorrect.")
    //}

    const token = jwt.sign(
        {
            _id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    )

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        days: user.days
    },
    token
}

export default {
    register,
    login
}