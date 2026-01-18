import React, { useState } from 'react';
import './SOSPage.css';

function SOSPage() {
  const [selectedRegion, setSelectedRegion] = useState('nepal');
  const [message, setMessage] = useState('');
  const [showResponse, setShowResponse] = useState(false);
  const [isCrisis, setIsCrisis] = useState(false);

  const emergencyContacts = {
    nepal: [
      { name: 'Nepal Police', number: '100', description: 'Emergency police' },
      { name: 'Ambulance', number: '102', description: 'Medical emergency' },
      { name: 'Women Helpline', number: '1145', description: 'Women support' },
      { name: 'Mental Health', number: '1166', description: 'Mental health support' },
    ],
    usa: [
      { name: 'Domestic Violence', number: '1-800-799-7233', description: 'Support for victims' },
      { name: 'Sexual Assault', number: '1-800-656-4673', description: 'RAINN Hotline' },
      { name: 'Crisis Text Line', number: 'Text HOME to 741741', description: 'Text support' },
      { name: 'Suicide Prevention', number: '988', description: 'Mental health crisis' },
    ],
    india: [
      { name: 'Women Helpline', number: '181', description: 'Women support' },
      { name: 'Police', number: '100', description: 'Emergency police' },
      { name: 'Ambulance', number: '108', description: 'Medical emergency' },
      { name: 'Mental Health', number: '08046110007', description: 'iCall helpline' },
    ],
  };

  const crisisWords = ['suicide', 'kill', 'die', 'hurt myself', 'abuse', 'violence', 'danger', 'help me'];

  const handleSubmit = () => {
    if (!message.trim()) return;
    const lower = message.toLowerCase();
    const crisis = crisisWords.some(word => lower.includes(word));
    setIsCrisis(crisis);
    setShowResponse(true);
    setMessage('');
  };

  return (
    <div className="sos-page">
      <div className="sos-container">
        
        {/* Header */}
        <div className="sos-header">
          <h1>If you feel unsafe, we're here to help.</h1>
          <p>You're not alone. Help is available.</p>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <a href="tel:100" className="action-btn call">
            <span>Call Emergency</span>
          </a>
          <button className="action-btn chat">
            <span>Live Chat</span>
          </button>
          <button className="action-btn help" onClick={() => document.getElementById('guidance').scrollIntoView({ behavior: 'smooth' })}>
            <span>Get Help</span>
          </button>
        </div>

        {/* Region Select */}
        <div className="region-box">
          <label>Your Region:</label>
          <select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)}>
            <option value="nepal">Nepal</option>
            <option value="usa">United States</option>
            <option value="india">India</option>
          </select>
        </div>

        {/* Emergency Numbers */}
        <div className="hotlines-section">
          <h2>Emergency Hotlines</h2>
          <div className="hotlines-list">
            {emergencyContacts[selectedRegion].map((contact, i) => (
              <div className="hotline-item" key={i}>
                <div className="hotline-details">
                  <strong>{contact.name}</strong>
                  <span>{contact.description}</span>
                </div>
                <a href={`tel:${contact.number.replace(/\D/g, '')}`} className="call-btn">
                  {contact.number}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Guidance Section */}
        <div className="guidance-section" id="guidance">
          <h2>What To Do</h2>
          <div className="guidance-list">
            <div className="guidance-item">
              <h3>In Danger?</h3>
              <ul>
                <li>Go somewhere safe</li>
                <li>Call 100 for police</li>
                <li>Tell someone you trust</li>
              </ul>
            </div>
            <div className="guidance-item">
              <h3>Feeling Overwhelmed?</h3>
              <ul>
                <li>Take deep breaths</li>
                <li>Drink some water</li>
                <li>It's okay to rest</li>
              </ul>
            </div>
            <div className="guidance-item">
              <h3>Need to Talk?</h3>
              <ul>
                <li>Call any helpline above</li>
                <li>Text a friend</li>
                <li>You are not alone</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Message Box */}
        <div className="message-section">
          <h2>How Are You Feeling?</h2>
          <p>Tell us what's going on. We'll guide you.</p>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type here... (not saved)"
            rows="3"
          />
          <button className="submit-btn" onClick={handleSubmit} disabled={!message.trim()}>
            Get Help
          </button>

          {showResponse && (
            <div className={`response-box ${isCrisis ? 'crisis' : 'support'}`}>
              {isCrisis ? (
                <>
                  <strong>We're concerned about you.</strong>
                  <p>Please call one of the numbers above right now. You matter.</p>
                  <a href="tel:988" className="emergency-call">Call 988 Now</a>
                </>
              ) : (
                <>
                  <strong>Thank you for sharing.</strong>
                  <p>Check the resources above. It's okay to ask for help.</p>
                </>
              )}
              <button className="close-btn" onClick={() => setShowResponse(false)}>Close</button>
            </div>
          )}
        </div>

        {/* Privacy Note */}
        <div className="privacy-note">
          <strong>Your Privacy</strong>
          <p>We don't collect names, emails, or any personal info. Everything is anonymous.</p>
        </div>

        {/* Footer */}
        <div className="sos-footer">
          <p>It's okay to not be okay. Reaching out is strength.</p>
        </div>
      </div>
    </div>
  );
}

export default SOSPage;
