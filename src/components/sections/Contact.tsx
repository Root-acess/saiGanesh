import { Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../../data/pgData';
import './Contact.css';

export default function Contact() {
  const waMessage = encodeURIComponent(
    'Hello, I am interested in a room at Sai Ganesh PG. Please share more details.'
  );
  const waLink = `https://wa.me/919876543210?text=${waMessage}`;

  return (
    <section id="contact" className="contact section-pad">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">
            Ready to book a room or have questions? Reach out — we respond quickly!
          </p>
        </div>

        <div className="contact__layout">
          {/* Contact cards */}
          <div className="contact__cards">
            {/* Phone */}
            {CONTACT_INFO.phone.map((p, i) => (
              <a key={p} href={`tel:${p}`} className="contact__card">
                <div className="contact__card-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <span className="contact__card-label">
                    {i === 0 ? 'Primary Phone' : 'Alternate Phone'}
                  </span>
                  <span className="contact__card-value">{p}</span>
                </div>
              </a>
            ))}

            {/* WhatsApp */}
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="contact__card contact__card--whatsapp">
              <div className="contact__card-icon contact__card-icon--whatsapp">
                <MessageCircle size={24} />
              </div>
              <div>
                <span className="contact__card-label">WhatsApp</span>
                <span className="contact__card-value">Chat with us</span>
              </div>
            </a>

            {/* Email */}
            <a href={`mailto:${CONTACT_INFO.email}`} className="contact__card">
              <div className="contact__card-icon">
                <Mail size={24} />
              </div>
              <div>
                <span className="contact__card-label">Email</span>
                <span className="contact__card-value">{CONTACT_INFO.email}</span>
              </div>
            </a>

            {/* Timings */}
            <div className="contact__card contact__card--timing">
              <div className="contact__card-icon">
                <Clock size={24} />
              </div>
              <div>
                <span className="contact__card-label">Visit Timings</span>
                <span className="contact__card-value">9 AM – 8 PM, All Days</span>
              </div>
            </div>
          </div>

          {/* Enquiry highlight */}
          <div className="contact__cta-box">
            <h3 className="contact__cta-title">Book Your Room Today</h3>
            <p className="contact__cta-text">
              Rooms fill up fast! Call or WhatsApp us to check availability and
              secure your spot at Sai Ganesh PG.
            </p>
            <div className="contact__cta-actions">
              <a href={`tel:${CONTACT_INFO.phone[0]}`} className="btn-primary">
                <Phone size={17} />
                Call Now
              </a>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="contact__wa-btn">
                <MessageCircle size={17} />
                WhatsApp Us
              </a>
            </div>
            <div className="contact__trust">
              <span>✓ No brokerage</span>
              <span>✓ Flexible move-in</span>
              <span>✓ Verified PG</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
