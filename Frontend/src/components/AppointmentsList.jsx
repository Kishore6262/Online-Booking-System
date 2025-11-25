import { useState, useEffect } from 'react'
import api from '../api/axios'
import './AppointmentsList.css'

const AppointmentsList = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await api.get('/appointments')
      setAppointments(response.data)
      setError('')
    } catch (err) {
      let errorMessage = 'Failed to fetch appointments. Please try again.'
      if (err.response) {
        errorMessage = err.response.data?.error || errorMessage
      } else if (err.request) {
        errorMessage = 'Cannot connect to server. Please make sure the backend is running.'
      }
      setError(errorMessage)
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="appointments-container">
        <div className="loading">Loading appointments...</div>
      </div>
    )
  }

  return (
    <div className="appointments-container">
      <div className="appointments-card">
        <div className="appointments-header">
          <h2>All Appointments</h2>
          <button onClick={fetchAppointments} className="refresh-btn">
            🔄 Refresh
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {appointments.length === 0 ? (
          <div className="no-appointments">
            <p>No appointments booked yet.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Phone Number</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Reason for Visit</th>
                  <th>Booked At</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>{appointment.fullName}</td>
                    <td>{appointment.phoneNumber}</td>
                    <td>{formatDate(appointment.date)}</td>
                    <td>
                      <span className="time-badge">{appointment.timeSlot}</span>
                    </td>
                    <td>{appointment.reasonForVisit}</td>
                    <td>{formatDate(appointment.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AppointmentsList

