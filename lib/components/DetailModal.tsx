'use client';

import { NewsItem } from '@/lib/data';

interface DetailModalProps {
  item: NewsItem;
  onClose: () => void;
}

export default function DetailModal({ item, onClose }: DetailModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5">
          <div className="flex justify-between items-start mb-3">
            <h2 className="text-lg font-bold text-gray-900 pr-4">{item.headline}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl leading-none"
            >
              &times;
            </button>
          </div>
          <p className="text-sm text-gray-700 mb-4 leading-relaxed">{item.body}</p>
          {item.stat && item.statLabel && (
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <span className="text-2xl font-bold text-gray-900">{item.stat}</span>
              <span className="ml-2 text-sm text-gray-600">{item.statLabel}</span>
            </div>
          )}
          <div className="flex justify-between items-center text-xs text-gray-500 border-t pt-3">
            <span>{item.date}</span>
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Source: {item.source}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
