"use client";

export default function GoogleMap() {
  return (
    <div className="w-full h-[380px] sm:h-[440px] rounded-[24px] overflow-hidden border border-[#1b1e2a] bg-[#070811]">
      <iframe
        title="Astroclub AU — College of Engineering, Guindy, Anna University"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=12,+Sardar+Patel+Rd,+Anna+University,+Guindy,+Chennai,+Tamil+Nadu+600025&hl=en&z=16&output=embed"
      />
    </div>
  );
}
