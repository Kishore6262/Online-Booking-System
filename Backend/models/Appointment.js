import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    phoneNumber: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: Date,
        required: true
    },
    timeSlot: {
        type: String,
        required: true,
        enum: ['10AM', '11AM', '12PM', '4PM', '5PM']
    },
    reasonForVisit: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

// Create compound index to prevent duplicate bookings for same date and time slot
appointmentSchema.index({ date: 1, timeSlot: 1 }, { unique: true });

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;

