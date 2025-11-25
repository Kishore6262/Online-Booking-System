import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

// Get all appointments
router.get("/", async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ date: 1, timeSlot: 1 });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new appointment
router.post("/", async (req, res) => {
    try {
        const { fullName, phoneNumber, date, timeSlot, reasonForVisit } = req.body;

        // Validate required fields
        if (!fullName || !phoneNumber || !date || !timeSlot || !reasonForVisit) {
            return res.status(400).json({ error: "All fields are required" });
        }

        // Normalize date to start of day for comparison
        const appointmentDate = new Date(date);
        appointmentDate.setHours(0, 0, 0, 0);
        const nextDay = new Date(appointmentDate);
        nextDay.setDate(nextDay.getDate() + 1);

        // Check if the slot is already booked
        const existingAppointment = await Appointment.findOne({ 
            date: {
                $gte: appointmentDate,
                $lt: nextDay
            },
            timeSlot 
        });

        if (existingAppointment) {
            return res.status(400).json({ 
                error: "This slot is already booked. Please choose another time." 
            });
        }

        // Create new appointment with normalized date
        const appointment = new Appointment({
            fullName,
            phoneNumber,
            date: appointmentDate,
            timeSlot,
            reasonForVisit
        });

        await appointment.save();
        res.status(201).json(appointment);
    } catch (error) {
        // Handle duplicate key error (in case index didn't catch it)
        if (error.code === 11000) {
            return res.status(400).json({ 
                error: "This slot is already booked. Please choose another time." 
            });
        }
        res.status(500).json({ error: error.message });
    }
});

export default router;

