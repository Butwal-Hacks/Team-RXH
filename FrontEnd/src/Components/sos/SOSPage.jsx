import React, { useState, useEffect } from 'react';
import './SOSPage.css';

function SOSPage() {
  const [selectedRegion, setSelectedRegion] = useState('nepal');
  const [aiMessage, setAiMessage] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showCrisisAlert, setShowCrisisAlert] = useState(false);

  // Emergency contacts by region
  const emergencyContacts = {
    nepal: [
      { name: 'Nepal Police', number: '100', description: 'Emergency police assistance', icon: '🚔', available: '24/7' },
      { name: 'Ambulance', number: '102', description: 'Medical emergency services', icon: '🚑', available: '24/7' },
      { name: 'Women Helpline', number: '1145', description: 'Support for women in distress', icon: '💜', available: '24/7' },
      { name: 'Mental Health Helpline', number: '1166', description: 'Mental health crisis support', icon: '🧠', available: '24/7' },
    ],
    usa: [
      { name: 'National Domestic Violence Hotline', number: '1-800-799-7233', description: '24/7 confidential support for victims and survivors', icon: '💜', available: '24/7' },
      { name: 'RAINN Sexual Assault Hotline', number: '1-800-656-4673', description: 'Free, confidential support for sexual assault survivors', icon: '💙', available: '24/7' },
      { name: 'Crisis Text Line', number: 'Text HOME to 741741', description: 'Free crisis counseling via text message', icon: '💬', available: '24/7' },
      { name: 'National Suicide Prevention Lifeline', number: '988', description: 'Suicide prevention and mental health crisis support', icon: '🧠', available: '24/7' },
    ],
    india: [
      { name: 'Women Helpline', number: '181', description: 'National Commission for Women', icon: '💜', available: '24/7' },
      { name: 'Police', number: '100', description: 'Emergency police assistance', icon: '🚔', available: '24/7' },
      { name: 'Ambulance', number: '108', description: 'Medical emergency services', icon: '🚑', available: '24/7' },
      { name: 'Mental Health Helpline', number: '08046110007', description: 'iCall psychosocial helpline', icon: '🧠', available: 'Mon-Sat 8AM-10PM' },
    ],
  };

  // Crisis keywords for AI detection
  const crisisKeywords = [
    'suicide', 'kill myself', 'end my life', 'want to die', 'self-harm', 'hurt myself',
    'abuse', 'being hit', 'violence', 'assault', 'rape', 'attacked', 'threatened',
    'scared', 'danger', 'help me', 'emergency', 'bleeding', 'injured', 'trapped'
  ];

  // Quick exit function
  const handleQuickExit = () => {
    window.location.replace('https://www.google.com');
  };

  // Keyboard shortcut for quick exit (Escape key)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleQuickExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // AI message analysis (simulated Gemini integration)
  const analyzeMessage = async () => {
    if (!aiMessage.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const lowerMessage = aiMessage.toLowerCase();
    const isCrisis = crisisKeywords.some(keyword => lowerMessage.includes(keyword));
    
    if (isCrisis) {
      setShowCrisisAlert(true);
      setAiResponse({
        type: 'crisis',
        message: "We hear you, and we're concerned about your safety. You're not alone in this. Please consider reaching out to one of the emergency contacts above — they're trained to help and are available right now. Your life matters, and support is just a call away."
      });
    } else {
      setAiResponse({
        type: 'support',
        message: "Thank you for sharing. It takes courage to reach out. Based on what you've described, you might find the resources below helpful. Remember, it's okay to ask for help, and there are people who care about your wellbeing."
      });
    }
    
    setIsAnalyzing(false);
    setAiMessage(''); // Clear without storing
  };

  return (
    <div className="sos-page">
      {/* Quick Exit Button */}
      <button className="quick-exit-btn" onClick={handleQuickExit} title="Press ESC or click to exit quickly">
        <span className="exit-icon">✕</span>
        <span className="exit-text">Quick Exit</span>
      </button>

      {/* Main Content */}
      <div className="sos-container">
        {/* Header Section */}
        <header className="sos-header">
          <div className="header-icon">🤍</div>
          <h1>If you feel unsafe, we're here to guide you.</h1>
          <p className="header-subtitle">You're not alone. Take a deep breath. Help is available.</p>
        </header>

        {/* Immediate Safety Section */}
        <section className="immediate-safety">
          <div className="safety-buttons">
            <a href="tel:100" className="safety-btn emergency">
              <span className="btn-icon">📞</span>
              <span className="btn-text">Emergency Hotline</span>
              <span className="btn-hint">Call for immediate help</span>
            </a>
            
            <button className="safety-btn chat">
              <span className="btn-icon">💬</span>
              <span className="btn-text">Live Chat With Support</span>
              <span className="btn-hint">Talk to someone now</span>
            </button>
            
            <button className="safety-btn resources" onClick={() => document.getElementById('resources').scrollIntoView({ behavior: 'smooth' })}>
              <span className="btn-icon">📚</span>
              <span className="btn-text">Crisis Help Resources</span>
              <span className="btn-hint">Find guidance & information</span>
            </button>
          </div>
        </section>

        {/* Region Selector */}
        <section className="region-section">
          <div className="region-selector">
            <label htmlFor="region">Select your region:</label>
            <select 
              id="region" 
              value={selectedRegion} 
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              <option value="nepal">Nepal</option>
              <option value="usa">United States</option>
              <option value="india">India</option>
            </select>
          </div>
        </section>

        {/* Emergency Hotlines */}
        <section className="emergency-hotlines" id="hotlines">
          <h2>Emergency Hotlines</h2>
          <p className="section-subtitle">Free, confidential support available around the clock.</p>
          
          <div className="hotlines-grid">
            {emergencyContacts[selectedRegion].map((contact, index) => (
              <div className="hotline-card" key={index}>
                <div className="hotline-info">
                  <h3>{contact.name}</h3>
                  <p className="hotline-description">{contact.description}</p>
                  <span className="hotline-availability">
                    <span className="clock-icon">🕐</span> {contact.available}
                  </span>
                </div>
                <a href={`tel:${contact.number.replace(/\D/g, '')}`} className="hotline-btn">
                  <span className="phone-icon">📞</span>
                  {contact.number}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Safe Guidance Panel */}
        <section className="safe-guidance" id="resources">
          <h2>What To Do Right Now</h2>
          <p className="section-subtitle">Gentle guidance for difficult moments.</p>
          
          <div className="guidance-cards">
            <div className="guidance-card danger">
              <div className="card-icon">🛡️</div>
              <h3>If you feel in danger</h3>
              <ul>
                <li>Move to a safe location if possible</li>
                <li>Call emergency services (100)</li>
                <li>Alert someone you trust</li>
                <li>Don't confront the person threatening you</li>
                <li>Trust your instincts — if it feels wrong, leave</li>
              </ul>
            </div>
            
            <div className="guidance-card overwhelmed">
              <div className="card-icon">🌸</div>
              <h3>If you feel overwhelmed</h3>
              <ul>
                <li>Take slow, deep breaths</li>
                <li>Ground yourself: name 5 things you can see</li>
                <li>It's okay to step away from the situation</li>
                <li>Drink some water, sit down if you can</li>
                <li>You don't have to figure everything out right now</li>
              </ul>
            </div>
            
            <div className="guidance-card talk">
              <div className="card-icon">💙</div>
              <h3>If you need to talk immediately</h3>
              <ul>
                <li>Use the Live Chat above for instant support</li>
                <li>Call any helpline — they're there for you</li>
                <li>Text a trusted friend or family member</li>
                <li>Write down what you're feeling</li>
                <li>Remember: reaching out is a sign of strength</li>
              </ul>
            </div>
          </div>
        </section>

        {/* AI Assistance Box */}
        <section className="ai-assistance">
          <h2>Tell Us How You're Feeling</h2>
          <p className="section-subtitle">Share what's on your mind. We'll guide you to the right resources.</p>
          
          <div className="ai-box">
            <textarea
              value={aiMessage}
              onChange={(e) => setAiMessage(e.target.value)}
              placeholder="Describe your situation or how you're feeling... (Your message is not stored or saved)"
              rows="4"
              maxLength="500"
            />
            <div className="ai-actions">
              <span className="char-count">{aiMessage.length}/500</span>
              <button 
                className="analyze-btn" 
                onClick={analyzeMessage}
                disabled={!aiMessage.trim() || isAnalyzing}
              >
                {isAnalyzing ? 'Analyzing...' : 'Get Guidance'}
              </button>
            </div>
          </div>

          {/* Crisis Alert */}
          {showCrisisAlert && (
            <div className="crisis-alert">
              <div className="alert-header">
                <span className="alert-icon">💜</span>
                <h3>We're Here For You</h3>
              </div>
              <p>{aiResponse?.message}</p>
              <div className="crisis-actions">
                <a href="tel:988" className="crisis-btn primary">Call 988 Now</a>
                <button className="crisis-btn secondary" onClick={() => setShowCrisisAlert(false)}>
                  I'm Okay For Now
                </button>
              </div>
            </div>
          )}

          {/* Regular AI Response */}
          {aiResponse && !showCrisisAlert && aiResponse.type === 'support' && (
            <div className="ai-response support">
              <span className="response-icon">🌿</span>
              <p>{aiResponse.message}</p>
            </div>
          )}
        </section>

        {/* Privacy Assurance */}
        <section className="privacy-section">
          <div className="privacy-card">
            <div className="privacy-icon">🔒</div>
            <div className="privacy-content">
              <h3>Your Privacy is Protected</h3>
              <p>
                <strong>We Safe does not collect, store, or share any personal information.</strong>
                <br /><br />
                No names. No emails. No tracking. Your conversations here are completely anonymous and private. 
                We believe safety should come without surveillance.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="sos-footer">
          <p>Remember: It's okay to not be okay. Reaching out is a sign of strength. 💜</p>
          <p className="footer-tip">Press <kbd>ESC</kbd> anytime to quickly exit this page.</p>
        </footer>
      </div>
    </div>
  );
}

export default SOSPage;
