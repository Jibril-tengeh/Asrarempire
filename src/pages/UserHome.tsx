import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MOCK_POSTS } from '../data/mockPosts';
import PostCard from '../components/PostCard';
import { Search } from 'lucide-react';
import { PostType } from '../types';

type CategoryFilter = 'all' | PostType;

export default function UserHome() {
  const { language, t } = useLanguage();
  const langKey = language as 'fr' | 'en';
  
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = MOCK_POSTS.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.type === activeCategory;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      post.title[langKey].toLowerCase().includes(searchLower) ||
      post.content[langKey].toLowerCase().includes(searchLower) ||
      (post.arabicText && post.arabicText.includes(searchLower));
    
    return matchesCategory && matchesSearch;
  });

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: t('category.all') },
    { id: 'wird', label: t('category.wird') },
    { id: 'secret', label: t('category.secret') },
    { id: 'recette', label: t('category.recette') }
  ];

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('search.placeholder')}
          className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors shadow-sm"
        />
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 space-x-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === cat.id
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Feed List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} />
          ))
        ) : (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            {t('post.noResults')}
          </div>
        )}
      </div>
    </div>
  );
}
