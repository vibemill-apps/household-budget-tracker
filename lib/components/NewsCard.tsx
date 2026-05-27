'use client';

import { NewsItem } from '@/lib/data';

interface NewsCardProps {
  item: NewsItem;
  onClick?: () => void;
}

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-800',
  ongoing: 'bg-yellow-100 text-yellow-800',
  alert: 'bg-red-100 text-red-800',
  critical: 'bg-red-200 text-red-900',
  progress: 'bg-green-100 text-green-800',
  trending: 'bg-purple-100 text-purple-800',
  default: 'bg-gray-100 text-gray-800',
};

const categoryColorMap: Record<string, string> = {
  'household-finance': 'border-l-orange-500',
  'regional': 'border-l-teal-500',
  'policy': 'border-l-indigo-500',
  'data': 'border-l-pink-500',
  default: 'border-l-gray-400',
};

export default function NewsCard({ item, onClick }: NewsCardProps) {
  const statusClass = statusColors[item.status] || statusColors.default;
  const borderClass = categoryColorMap[item.category] || categoryColorMap.default;

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border-l-4 ${borderClass} p-4 flex flex-col gap-2 cursor-pointer hover:shadow-md transition-shadow`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-2">
          {item.headline}
        </h3>
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${statusClass}`}>
          {item.status}
        </span>
      </div>
      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
        {item.body}
      </p>
      {item.stat && item.statLabel && (
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-lg font-bold text-gray-900">{item.stat}</span>
          <span className="text-xs text-gray-500">{item.statLabel}</span>
        </div>
      )}
      <div className="flex justify-between items-center mt-auto pt-1 text-xs text-gray-400 border-t border-gray-100">
        <span>{item.date}</span>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline truncate ml-2"
          onClick={(e) => e.stopPropagation()}
        >
          {item.source}
        </a>
      </div>
    </div>
  );
}
