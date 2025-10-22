const mongoose = require("mongoose")

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connnected succesfully")
    } catch (error) {
        console.log("not connected");
        process.exit(1)
    }
}

module.exports = connectDB;