import React from 'react';

export default function Schedule() {
  return (
    <div style={{maxWidth: 960, margin: '24px auto', padding: '0 16px'}}>
      <h2>Schedule a session</h2>
      <p>
        Use the widget below to book a session. Replace the Calendly URL with your own
        Calendly event link (e.g. <code>https://calendly.com/YOUR_USERNAME/30min</code>).
      </p>

      <div style={{height: '700px', border: '1px solid #e6e6e6'}}>
        <iframe
          title="Calendly Scheduling"
          src="https://calendly.com/YOUR_CALENDLY_USERNAME/30min"
          style={{width: '100%', height: '100%', border: 0}}
        />
      </div>

      <p style={{marginTop: 12, fontSize: 14, color: '#666'}}>
        Tip: Enable calendar integration in your Calendly account to have events
        copied to your Google/Outlook calendar.
      </p>
    </div>
  );
}
