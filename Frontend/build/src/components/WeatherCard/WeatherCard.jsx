// src/components/WeatherCard.jsx

import React from 'react';
import { AlertTriangle, MoreVertical, TrendingUp, TrendingDown } from 'lucide-react';
import { getWeatherBg, getWeatherIcon, getTemperatureColor } from '../utils/weatherHelpers'; // Adjust this path if needed

const WeatherCard = ({ item }) => (
  <div
    className={`${getWeatherBg(item.weather)} p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}
  >
    {/* Weather particles animation */}
    <div className="absolute inset-0 pointer-events-none">
      {item.weather === 'rainy' && (
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-4 bg-blue-400 opacity-60 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}
      {item.weather === 'stormy' && (
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black opacity-20 animate-pulse" />
      )}
    </div>

    <div className="relative z-10">
      <div className="flex justify-between items-start mb-4">
        <div className="text-4xl mb-2">{item.image}</div>
        <div className="flex items-center space-x-2">
          {getWeatherIcon(item.weather)}
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </div>
      </div>

      <h3 className="font-bold text-lg text-gray-800 mb-2">{item.name}</h3>
      <p className="text-sm text-gray-600 mb-3">{item.category}</p>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Stock Level</span>
          <span className="font-bold text-lg">{item.stock}</span>
        </div>

        <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
          <div
            className="bg-white h-2 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(item.stock, 100)}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-700">Demand</span>
          <span className={`font-semibold ${getTemperatureColor(item.demand)} flex items-center`}>
            {item.demand === 'hot' && <TrendingUp className="w-4 h-4 mr-1" />}
            {item.demand === 'cold' && <TrendingDown className="w-4 h-4 mr-1" />}
            {item.demand}
          </span>
        </div>
      </div>

      {item.stock <= item.reorderPoint && (
        <div className="mt-3 flex items-center space-x-2 text-red-600">
          <AlertTriangle className="w-4 h-4" />
          <span className="text-sm font-medium">Reorder Alert</span>
        </div>
      )}
    </div>
  </div>
);

export default WeatherCard;
