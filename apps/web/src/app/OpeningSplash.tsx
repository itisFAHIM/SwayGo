"use client";

import { useEffect, useState } from "react";

export default function OpeningSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 7000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="opening-splash" role="status" aria-label="Opening SWAYGO">
      <img className="opening-splash-gif" src="/swaygo-opening.gif" alt="" />
      <div className="opening-splash-brand">
        <img src="/swaygo-logo.svg" alt="" />
        <span>SWAYGO</span>
      </div>
      <span className="opening-splash-tagline">Discover. Connect. Go.</span>
    </div>
  );
}
