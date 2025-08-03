import React from 'react';

export default function Nutrition() {
  return (
    <div className="bg-surface p-6 rounded-2xl shadow-md">
      <h2 className="text-lg text-white mb-2">Nutrition</h2>
      <p className="text-2xl font-bold text-white">2,317 kcal/day</p>
      <div className="mt-4 space-y-1 text-white">
        <p>Carbs: <span className="text-pink font-semibold">238g</span></p>
        <p>Protein: <span className="text-pink font-semibold">107g</span></p>
        <p>Fats: <span className="text-pink font-semibold">56g</span></p>
      </div>
    </div>
  );
}