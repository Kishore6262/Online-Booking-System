import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import BookingForm from './components/BookingForm'
import AppointmentsList from './components/AppointmentsList'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-title">📅 Appointment Booking System</h1>
            <div className="nav-links">
              <Link to="/" className="nav-link">Book Appointment</Link>
              <Link to="/appointments" className="nav-link">View Appointments</Link>
            </div>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<BookingForm />} />
            <Route path="/appointments" element={<AppointmentsList />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App

