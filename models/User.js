import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            required: true
        },
        email: {
            type: String,
            trim: true,
            required: true,
            unique: true
        },
        password: {
            type: String,
            trim: true,
            required: true
        },
        role: {
            type: String,
            enum: ["professor", "monitor", "diretor", "gremio", "admin"]
        },
        subject: {
            type: String,
            trim: true,
            required: function () {
                return this.role === "professor"
            }
        },
        status: {
            type: Boolean,
            trim: true,
            enum: [true, false],
            default: false
        },
        days: {
            type: Array,
            trim: true
        },
        preference: {
            type: String,
            enum: ["ligth-classic", "dark-classic", "focus", "neon-city", "car", "soccer-blue", "dog-yellow", "cat-galaxy", "stars-galaxy", "orange-forest", "tree-green"],
            default: "ligth-classic",
            trim: true
        }
    },
    {
        collection: "user",
        timestamps: true
    }
)

export default mongoose.model("User", UserSchema)