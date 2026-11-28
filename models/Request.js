import {ObjectId} from "mongodb"
import mongoose from "mongoose";

const RequestSchema = new mongoose.Schema(
    {
        professor: {
            type: ObjectId,
            ref: "User",
            required: true
        },
        monitor: {
            type: String,
            ref: "User",
            default: null
        },
        classroom: {
            type: String,
            trim: true,
            enum: ["Sala1", "Sala2", "Sala3", "Sala4", "Sala5", "Sala6", "Sala7", "Sala8", "Sala9", "Sala10", "Laboratório de Informática", "Laboratório de Ciências", "Quadra", "Refeitório", "Pátio"],
            required: true
        },
        description: {
            type: String,
            trim: true
        },
        status: {
            type: String,
            trim: true,
            enum: ["Pendente", "Aceita", "Concluída", "Cancelada"],
            default: "Pendente"
        }
    },
    {
        collection: "request",
        timestamps: true
    }
)

export default mongoose.model("Request", RequestSchema)