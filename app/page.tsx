'use client';

import { useState } from 'react';

type Relationship = 'friend' | 'family' | 'boss' | 'teacher';

interface GreetingTemplates {
  friend: string[];
  family: string[];
  boss: string[];
  teacher: string[];
}

const greetingTemplates: GreetingTemplates = {
  friend: [
    "Hey {name}! Wishing you a magical Christmas filled with joy, laughter, and all your favorite things. May your holidays be merry and bright! 🎄✨",
    "Merry Christmas, {name}! Hope your day is as wonderful as you are. Here's to great times and even better memories! 🎅🎁",
    "Hey {name}! Sending you warm Christmas wishes and hoping your holiday season is absolutely amazing. Let's catch up soon! 🌟🎄",
    "Merry Christmas, {name}! May your day be filled with happiness, good food, and the company of loved ones. Enjoy every moment! 🎉🎁",
  ],
  family: [
    "Dear {name}, Wishing you and our family a Christmas filled with love, warmth, and cherished moments together. You mean the world to me! ❤️🎄",
    "Merry Christmas, {name}! Thank you for being such an important part of our family. May this holiday bring us even closer together. 🎅💕",
    "To my dearest {name}, May this Christmas bring you endless joy and may we create beautiful memories together. Love you always! 🌟❤️",
    "Dear {name}, Christmas is so much brighter with you in our lives. Wishing you a holiday season full of love, peace, and happiness! 🎄✨",
  ],
  boss: [
    "Dear {name}, Wishing you a wonderful Christmas and a prosperous New Year. Thank you for your leadership and guidance throughout the year. Best regards! 🎄",
    "Merry Christmas, {name}! I hope you have a relaxing holiday season and return refreshed for the new year ahead. Thank you for everything! 🎅",
    "Dear {name}, Wishing you and your family a joyful Christmas. Thank you for being such an inspiring leader. Enjoy your well-deserved break! 🌟",
    "Merry Christmas, {name}! May this holiday season bring you peace, joy, and time to recharge. Looking forward to another great year together! 🎁",
  ],
  teacher: [
    "Dear {name}, Wishing you a Merry Christmas! Thank you for your dedication and for making learning such a wonderful experience. Enjoy your holidays! 🎄📚",
    "Merry Christmas, {name}! Your passion for teaching inspires us all. I hope you have a restful and joyful holiday season. Thank you for everything! 🎅✨",
    "Dear {name}, Wishing you a Christmas filled with joy and relaxation. Thank you for being such an amazing teacher and for all your hard work! 🌟🎁",
    "Merry Christmas, {name}! May your holiday break be filled with peace, happiness, and time to recharge. You deserve it! 🎄💕",
  ],
};

export default function Home() {
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState<Relationship>('friend');
  const [greeting, setGreeting] = useState<string | null>(null);

  const generateGreeting = () => {
    const templates = greetingTemplates[relationship];
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    const personalizedGreeting = randomTemplate.replace('{name}', name || 'there');
    setGreeting(personalizedGreeting);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-2">
            🎄 Christmas Greeting Generator 🎅
          </h1>
          <p className="text-gray-600 text-lg">
            Create personalized Christmas wishes in seconds!
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-red-100">
          {!greeting ? (
            <div className="space-y-6">
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Recipient's Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name (optional)"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-200 transition-all text-lg"
                />
              </div>

              {/* Relationship Selector */}
              <div>
                <label htmlFor="relationship" className="block text-sm font-semibold text-gray-700 mb-2">
                  Relationship
                </label>
                <select
                  id="relationship"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value as Relationship)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all text-lg bg-white cursor-pointer"
                >
                  <option value="friend">Friend</option>
                  <option value="family">Family</option>
                  <option value="boss">Boss</option>
                  <option value="teacher">Teacher</option>
                </select>
              </div>

              {/* Generate Button */}
              <button
                onClick={generateGreeting}
                className="w-full bg-gradient-to-r from-red-500 to-green-500 hover:from-red-600 hover:to-green-600 text-white font-bold py-4 px-6 rounded-lg text-lg shadow-lg transform transition-all hover:scale-105 active:scale-95"
              >
                ✨ Generate Greeting ✨
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Generated Greeting Card */}
              <div className="bg-gradient-to-br from-red-50 to-green-50 rounded-xl p-6 md:p-8 border-2 border-red-200 shadow-inner">
                <div className="text-center mb-4">
                  <span className="text-4xl">🎄</span>
                </div>
                <p className="text-gray-800 text-lg md:text-xl leading-relaxed text-center whitespace-pre-line">
                  {greeting}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(greeting);
                    alert('Greeting copied to clipboard!');
                  }}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transform transition-all hover:scale-105 active:scale-95"
                >
                  📋 Copy Greeting
                </button>
                <button
                  onClick={() => {
                    setGreeting(null);
                    setName('');
                  }}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transform transition-all hover:scale-105 active:scale-95"
                >
                  🔄 Generate Another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          Made with ❤️ by Sahastra Gunasegaram
        </div>
      </div>
    </div>
  );
}
