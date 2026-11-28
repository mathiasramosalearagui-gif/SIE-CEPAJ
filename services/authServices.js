import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const PUBLIC_ROLES = ["professor", "monitor", "diretor"]

const register = async (data) => {
    const name = data.name?.trim()
    const email = data.email?.trim().toLowerCase()
    const { password, role, subject } = data
    const days = Array.isArray(data.days) ? data.days : []

    if (!name || !email || !password || !role) {
        throw new Error("The name, email, password and role are required.")
    }

    if (password.length < 6) {
        throw new Error("The password must contain at least 6 characters.")
    }

    // Impede que alguém crie um admin pelo cadastro público.
    if (!PUBLIC_ROLES.includes(role)) {
        throw new Error("Invalid role.")
    }

    if (role === "professor" && !subject?.trim()) {
        throw new Error("In case of teacher, the subject is required.")
    }

    const userExists = await User.findOne({ email })
    if (userExists) {
        throw new Error("User already exists.")
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        name,
        email,
        password: hashPassword,
        role,
        subject: role === "professor" ? subject.trim() : "Is not teacher.",
        status: true,
        days: role === "monitor" ? days : []
    })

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
    const email = data.email?.trim().toLowerCase()
    const { password } = data

    if (!email || !password) {
        throw new Error("The email and password are required.")
    }

    const user = await User.findOne({ email }).select("+password")
    if (!user) {
        throw new Error("The email or password is incorrect.")
    }

    if (!user.status) {
        throw new Error("The user is not available.")
    }

    const verify = await bcrypt.compare(password, user.password)
    if (!verify) {
        throw new Error("The email or password is incorrect.")
    }

    return jwt.sign(
        {
            _id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    )
}

export default {
    register,
    login
}
