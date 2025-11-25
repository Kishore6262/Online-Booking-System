import mongoose from "mongoose"

const MONGODB_URI = "mongodb+srv://kishoreS2004_db_user:BqTyg8Fkglpw76nX@cluster0.vwndtvt.mongodb.net/booking_system?retryWrites=true&w=majority&appName=Cluster0"

export const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MONGODB CONNECTED SUCCESSFULLY");
        console.log(`Connected to database: ${mongoose.connection.name}`);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        throw error;
    }
}