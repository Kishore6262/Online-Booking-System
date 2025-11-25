import { useState } from 'react'
import api from '../api/axios'
import './BookingForm.css'

const BookingForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    date: '',
    timeSlot: '',
    reasonForVisit: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const timeSlots = ['10AM', '11AM', '12PM', '4PM', '5PM']

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    // Validation
    if (!formData.fullName || !formData.phoneNumber || !formData.date || 
        !formData.timeSlot || !formData.reasonForVisit) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    try {
      const response = await api.post('/appointments', formData)
      setSuccess('Appointment booked successfully!')
      setFormData({
        fullName: '',
        phoneNumber: '',
        date: '',
        timeSlot: '',
        reasonForVisit: ''
      })
    } catch (err) {
      let errorMessage = 'Failed to book appointment. Please try again.'
      if (err.response && err.response.data && err.response.data.error) {
        errorMessage = err.response.data.error
      } else if (err.request) {
        errorMessage = 'Cannot connect to server. Please make sure the backend is running on port 5001.'
      } else if (err.message) {
        errorMessage = err.message
      }
      setError(errorMessage)
      console.error('Booking error:', err)
    } finally {
      setLoading(false)
    }
  }

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="booking-form-container">
      <div className="form-card">
        <h2>Book an Appointment</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber">Phone Number *</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date *</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={today}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="timeSlot">Time Slot *</label>
            <select
              id="timeSlot"
              name="timeSlot"
              value={formData.timeSlot}
              onChange={handleChange}
              required
            >
              <option value="">Select a time slot</option>
              {timeSlots.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="reasonForVisit">Reason for Visit *</label>
            <textarea
              id="reasonForVisit"
              name="reasonForVisit"
              value={formData.reasonForVisit}
              onChange={handleChange}
              placeholder="Enter the reason for your visit"
              rows="4"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookingForm

