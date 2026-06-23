import React from 'react';
import { Post } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { BookOpen, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface PostCardProps {
  post: Post;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  const { language, t } = useLanguage();
  const langKey = language as 'fr' | 'en';

  const getIcon = () => {
    switch (post.type) {
      case 'wird': return <Star className="text-yellow-500" size={20} />;
      case 'secret': return <Sparkles className="text-purple-500" size={20} />;
      case 'recette': return <BookOpen className="text-emerald-500" size={20} />;
    }
  };

  const getTypeLabel = () => {
    switch (post.type) {
      case 'wird': return t('category.wird');
      case 'secret': return t('category.secret');
      case 'recette': return t('category.recette');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link 
        to={`/post/${post.id}`}
        className="block bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 transition-shadow"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {getIcon()}
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {getTypeLabel()}
            </span>
          </div>
          {post.verseReference && (
             <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full">
               {post.verseReference}
             </span>
          )}
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
          {post.title[langKey]}
        </h3>
        
        {post.arabicText && (
          <p className="text-right font-serif text-xl mb-3 text-gray-800 dark:text-gray-200" dir="rtl">
            {post.arabicText}
          </p>
        )}
        
        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
          {post.content[langKey]}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-gray-400 dark:text-gray-500">{new Date(post.date).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US')}</span>
          <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 flex items-center">
            {t('post.readMore')}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
