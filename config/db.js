import mongoose from "mongoose"

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("The MONGO_URI was not found.")
    }

    await mongoose.connect(process.env.MONGO_URI)
    console.log("Mongo DB is connect.")
}

export default connectDB