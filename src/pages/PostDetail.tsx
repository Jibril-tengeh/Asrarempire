import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { MOCK_POSTS } from '../data/mockPosts';
import { ArrowLeft, BookOpen, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const langKey = language as 'fr' | 'en';

  const post = MOCK_POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">{t('post.noResults')}</p>
        <button onClick={() => navigate('/')} className="mt-4 text-emerald-600 font-medium">
          {t('post.back')}
        </button>
      </div>
    );
  }

  const getIcon = () => {
    switch (post.type) {
      case 'wird': return <Star className="text-yellow-500" size={24} />;
      case 'secret': return <Sparkles className="text-purple-500" size={24} />;
      case 'recette': return <BookOpen className="text-emerald-500" size={24} />;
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto pb-10"
    >
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors mb-6 font-medium"
      >
        <ArrowLeft className="mr-2" size={20} />
        {t('post.back')}
      </button>

      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full">
            {getIcon()}
          </div>
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              {getTypeLabel()}
            </span>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {new Date(post.date).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-8 leading-tight">
          {post.title[langKey]}
        </h1>

        {post.verseReference && (
          <div className="inline-block bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 px-4 py-2 rounded-xl text-sm font-semibold mb-6">
            {t('post.verse')}: {post.verseReference}
          </div>
        )}

        {post.arabicText && (
          <div className="my-8 p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800">
            <p 
              className="text-right font-serif text-3xl md:text-4xl leading-relaxed text-gray-900 dark:text-gray-100" 
              dir="rtl"
            >
              {post.arabicText}
            </p>
          </div>
        )}

        <div className="prose prose-lg dark:prose-invert max-w-none prose-emerald">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-wrap">
            {post.content[langKey]}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
