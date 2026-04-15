import React from 'react';
import { getTranslation } from '../translations.js';

function Loading({ language = 'en' }) {
  const t = getTranslation(language);
  const loadingText = t.loadingText || 'Analyzing your worldview...';
  const subText = language === 'zh'
    ? '我们正在将你的回答与数百年的哲学思想进行比较。请稍候片刻。'
    : language === 'ka'
    ? '我们正在把你的小心思和几百年前的聪明人想法比较哦~ 等一下下~'
    : "We're comparing your answers with centuries of philosophical thought. This might take a moment.";
  const calculatingText = language === 'zh'
    ? '计算哲学匹配度'
    : language === 'ka'
    ? '计算哲学小伙伴匹配度'
    : 'Calculating philosophical alignment';
  const funFact = language === 'zh'
    ? '你知道吗？“哲学”一词源自希腊语“philosophia”，意为“爱智慧”。'
    : language === 'ka'
    ? '你知道吗？哲学这个词的意思就是“喜欢聪明”哦~'
    : 'Did you know? The word "philosophy" comes from the Greek "philosophia," meaning "love of wisdom."';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-pastel-blue/20 to-pastel-purple/20">
      {/* Bubble background */}
      <div className="bubble"></div>
      <div className="bubble"></div>
      <div className="bubble"></div>
      <div className="bubble"></div>

      <div className="max-w-2xl mx-auto text-center">
        {/* Animated philosopher silhouettes */}
        <div className="relative mb-12">
          <div className="flex justify-center items-end space-x-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-16 h-24 bg-gradient-to-b from-primary/30 to-primary/10 rounded-t-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>

        {/* Main loading text */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          {loadingText}
        </h2>

        {/* Subtext */}
        <p className="text-lg text-gray-600 mb-12 max-w-md mx-auto">
          {subText}
        </p>

        {/* Animated dots */}
        <div className="flex justify-center space-x-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-4 h-4 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-12 max-w-md mx-auto">
          <div className="progress-bar">
            <div className="progress-fill animate-pulse"></div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            {calculatingText}
          </p>
        </div>

        {/* Fun fact */}
        <div className="mt-16 p-4 bg-white/50 rounded-xl border border-pastel-gray">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">{language === 'zh' ? '你知道吗？' : language === 'ka' ? '你知道吗？' : 'Did you know?'}</span> {funFact}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Loading;