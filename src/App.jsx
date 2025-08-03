import React from 'react';
import Activity from './components/Activity';
import Nutrition from './components/Nutrition';
import Recovery from './components/Recovery';
import Overview from './components/Overview';

export default function App() {
  return (
    <div className="p-6 space-y-8 font-sans">
      <Activity />
      <Nutrition />
      <Recovery />
      <Overview />
    </div>
  );
}