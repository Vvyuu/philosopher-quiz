import React from 'react';
import { getTranslation } from '../translations.js';

const scaleEmojis = [
  { value: 1, emoji: '😠' },
  { value: 2, emoji: '🙁' },
  { value: 3, emoji: '😐' },
  { value: 4, emoji: '🙂' },
  { value: 5, emoji: '😄' },
];

function LikertScale({ questionId, selectedValue, onChange, language = 'en' }) {
  const handleSelect = (value) => {
    onChange(questionId, value);
  };

  const t = getTranslation(language);
  const labels = t.likertLabels || ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];
  const disagreeLabel = language === 'zh' ? '不同意' : language === 'ka' ? '不对' : 'Disagree';
  const agreeLabel = language === 'zh' ? '同意' : language === 'ka' ? '对的' : 'Agree';

  const scaleLabels = labels.map((label, index) => ({
    value: index + 1,
    label,
    emoji: scaleEmojis[index]?.emoji || '😐',
  }));

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-2">
        {scaleLabels.map(({ value, label, emoji }) => (
          <button
            key={value}
            type="button"
            onClick={() => handleSelect(value)}
            className={`scale-option ${selectedValue === value ? 'scale-option-selected' : ''}`}
            aria-label={`${label} (select ${value} out of 5)`}
          >
            <div className="text-2xl mb-2">{emoji}</div>
            <div className="font-medium text-sm">{label}</div>
            <div className="text-xs text-gray-500 mt-1">({value}/5)</div>
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-between items-center px-2">
        <span className="text-sm text-gray-600">{disagreeLabel}</span>
        <div className="flex-1 mx-4 h-2 bg-gradient-to-r from-red-400 via-gray-300 to-green-400 rounded-full"></div>
        <span className="text-sm text-gray-600">{agreeLabel}</span>
      </div>
    </div>
  );
}

export default LikertScale;