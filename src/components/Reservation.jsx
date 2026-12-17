import { useState } from 'react'
import { CheckCircle2, Clock3, MapPin, Phone } from 'lucide-react'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '',
}

function Reservation() {
  const [formData, setFormData] = useState(initialForm)
  const [confirmation, setConfirmation] = useState('')
  const today = new Date()
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
    setConfirmation('')
  }

  // Handle the form event in React instead of sending data to a server.
  function handleSubmit(event) {
    event.preventDefault()
    const guestLabel = formData.guests === '1' ? 'guest' : 'guests'
    setConfirmation(
      `Thank you, ${formData.name}! Your request for ${formData.guests} ${guestLabel} on ${formData.date} at ${formData.time} is ready. Our team will be in touch to confirm.`,
    )
  }

  return (
    <section className="section section--soft" id="reservation">
      <div className="container reservation__grid">
        <div className="reservation__copy">
          <span className="eyebrow">Your table is waiting</span>
          <h2 className="section-heading">Make it an <em>occasion.</em></h2>
          <p className="reservation__text">
            Whether it is a celebration or just because, we would love to have you. Send us a reservation request and our team will be in touch.
          </p>
          <div className="reservation__contact">
            <div className="reservation__contact-item">
              <MapPin size={16} /> 24 Garden Avenue, Lahore
            </div>
            <div className="reservation__contact-item">
              <Phone size={15} /> +92 300 123 4567
            </div>
            <div className="reservation__contact-item">
              <Clock3 size={15} /> Daily, 12:00 pm – 11:00 pm
            </div>
          </div>
        </div>

        <form className="reservation__form" onSubmit={handleSubmit}>
          <h3>Request a reservation</h3>
          <div className="reservation__fields">
            <div className="form-field">
              <label htmlFor="reservation-name">Full name</label>
              <input
                autoComplete="name"
                id="reservation-name"
                name="name"
                onChange={handleChange}
                placeholder="Your name"
                required
                value={formData.name}
              />
            </div>
            <div className="form-field">
              <label htmlFor="reservation-email">Email address</label>
              <input
                autoComplete="email"
                id="reservation-email"
                name="email"
                onChange={handleChange}
                placeholder="you@example.com"
                required
                type="email"
                value={formData.email}
              />
            </div>
            <div className="form-field">
              <label htmlFor="reservation-phone">Phone number</label>
              <input
                autoComplete="tel"
                id="reservation-phone"
                name="phone"
                onChange={handleChange}
                placeholder="+92 300 000 0000"
                required
                type="tel"
                value={formData.phone}
              />
            </div>
            <div className="form-field">
              <label htmlFor="reservation-guests">Number of guests</label>
              <select
                id="reservation-guests"
                name="guests"
                onChange={handleChange}
                required
                value={formData.guests}
              >
                <option value="" disabled>Select guests</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((guestCount) => (
                  <option key={guestCount} value={guestCount}>
                    {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="reservation-date">Reservation date</label>
              <input
                id="reservation-date"
                min={minDate}
                name="date"
                onChange={handleChange}
                required
                type="date"
                value={formData.date}
              />
            </div>
            <div className="form-field">
              <label htmlFor="reservation-time">Reservation time</label>
              <select
                id="reservation-time"
                name="time"
                onChange={handleChange}
                required
                value={formData.time}
              >
                <option value="" disabled>Select a time</option>
                {['12:00 pm', '1:00 pm', '2:00 pm', '5:00 pm', '6:00 pm', '7:00 pm', '8:00 pm', '9:00 pm'].map((time) => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>
          <button className="button reservation__submit" type="submit">
            Send reservation request
          </button>
          {confirmation && (
            <p className="reservation__success" role="status">
              <CheckCircle2 size={16} />
              {confirmation}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Reservation
