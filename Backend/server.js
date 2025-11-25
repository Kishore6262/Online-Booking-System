import express from "express"
import {connectDB} from "./config/db.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";

const app = express()

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Routes
app.use("/api/appointments", appointmentRoutes);

// Health check route
app.get("/", (req, res) => {
    res.json({ message: "Appointment Booking API is running" });
});

const startServer = async () => {
    try {
        await connectDB();
        const server = app.listen(5001, () => {
            console.log("Server started on PORT: 5001");
        });

        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                console.error("❌ Port 5001 is already in use!");
                console.error("Please stop the existing server or use a different port.");
                console.error("To find and kill the process, run: netstat -ano | findstr :5001");
                process.exit(1);
            } else {
                console.error("Server error:", error);
                process.exit(1);
            }
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();

//mongodb+srv://kishoreS2004_db_user:BqTyg8Fkglpw76nX@cluster0.vwndtvt.mongodb.net/?appName=Cluster0