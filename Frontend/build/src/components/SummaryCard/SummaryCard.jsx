import React from 'react';
import { AlertTriangle } from 'lucide-react';

const SummaryCard = ({
  title,
  value,
  description,
  alertMessage,
  alertCondition,
  valueClassName,
  icon,
  cardColor,
}) => {
  return (
    <div
      className={`bg-gradient-to-br ${cardColor || 'from-blue-50 to-blue-100'} p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex-1 min-w-[280px] border border-white border-opacity-20`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`p-3 rounded-xl ${
            cardColor?.includes('blue')
              ? 'bg-blue-500'
              : cardColor?.includes('green')
              ? 'bg-green-500'
              : cardColor?.includes('yellow')
              ? 'bg-yellow-500'
              : cardColor?.includes('red')
              ? 'bg-red-500'
              : 'bg-purple-500'
          } bg-opacity-20`}
        >
          {icon}
        </div>

        {alertCondition && (
          <div className="flex items-center space-x-1 bg-red-100 px-2 py-1 rounded-full">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <span className="text-xs font-medium text-red-600">Alert</span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-700 leading-tight">
          {title}
        </h3>

        <div className="flex items-baseline space-x-2">
          <span className={`text-4xl font-bold ${valueClassName || 'text-gray-800'}`}>
            {typeof value === 'string' && value.includes('%')
              ? value.replace('%', '')
              : value}
          </span>
          {typeof value === 'string' && value.includes('%') && (
            <span className="text-xl font-medium text-gray-600">%</span>
          )}
        </div>

        {description && (
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        )}

        {alertCondition && alertMessage && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700 font-medium">{alertMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryCard;
