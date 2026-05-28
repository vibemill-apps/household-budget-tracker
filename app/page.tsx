'use client';

import { useState, useMemo } from 'react';
import { newsData } from '@/lib/data';
import NewsCard from '@/lib/components/NewsCard';
import FilterBar from '@/lib/components/FilterBar';
import DetailModal from '@/lib/components/DetailModal';
import { NewsItem } from '@/lib/data';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(9);

  const filtered = useMemo(() => {
    let items = newsData;
    if (activeCategory !== 'all') {
      items = items.filter((item) => item.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.headline.toLowerCase().includes(q) ||
          item.body.toLowerCase().includes(q) ||
          item.source.toLowerCase().includes(q) ||
          item.status.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, searchQuery]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Financial Edge Tracker
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Tracking how close American households are to the financial edge — real data, ongoing coverage.
          </p>
        </header>

        {/* Filters */}
        <FilterBar
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setVisibleCount(9);
          }}
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            setVisibleCount(9);
          }}
        />

        {/* Grid */}
        {visibleItems.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">
            No cards match your filters. Try adjusting your search or category.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {visibleItems.map((item) => (
                <NewsCard
                  key={item.id}
                  item={item}
                  onClick={() => setSelectedItem(item)}
                />
              ))}
            </div>
            {hasMore && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 9)}
                  className="px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-full text-sm text-gray-700 transition-colors"
                >
                  Load more cards
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      {selectedItem && (
        <DetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </main>
  );
}
// recheck this
// recheck this
// tweak
