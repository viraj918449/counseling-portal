import React from 'react';

export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 bg-navy text-white px-5 py-3 rounded-xl shadow-2xl border-l-4 border-gold text-sm font-medium">
      {message}
    </div>
  );
}