import React from 'react';

export default function Activity() {
  return (
    <div className="bg-surface p-6 rounded-2xl shadow-md">
      <h2 className="text-lg text-white mb-2">Activity</h2>
      <p className="text-pink text-4xl font-bold">681 <span className="text-white text-lg">kcal</span></p>
      <p className="mt-4 text-orange">Calories Burned</p>
    </div>
  );
}