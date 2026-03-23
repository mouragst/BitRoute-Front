import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Bell } from 'lucide-react';
import type { Visibility, PublicPaste, NewsItem } from '@/types/HomeTypes/index';

export default function Home() {
  const { t } = useTranslation();
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [expiration, setExpiration] = useState('1hour');
  const [visibility, setVisibility] = useState<Visibility>('public');

  const publicPastes: PublicPaste[] = [
    { id: '1', title: 'API Configuration Example', timeAgo: '2m ago', shortlink: '10WaqVa' },
    { id: '2', title: 'React Component Setup', timeAgo: '15m ago', shortlink: '2oiw9WN' },
    { id: '3', title: 'Database Schema', timeAgo: '1h ago', shortlink: '4KYY3dP' },
    { id: '4', title: 'Docker Compose Config', timeAgo: '3h ago', shortlink: '68VDvPo' },
    { id: '5', title: 'Nginx Configuration', timeAgo: '5h ago', shortlink: '4prBMkC' },
  ];

  const siteNews: NewsItem[] = [
    { date: '2026-03-23', content: 'New API endpoints added for better integration' },
    { date: '2026-03-20', content: 'Performance improvements and bug fixes' },
  ];

  const handleCancel = () => {
    setContent('');
    setTitle('');
    setExpiration('1hour');
    setVisibility('public');
  };

  const handleCreate = () => {
    // TODO: Adicionar chamada à API para criar o paste
    console.log('Creating paste:', { content, title, expiration, visibility });
  };

  return (
    <div className="flex gap-6 min-h-[calc(100vh-200px)]">
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex-1 bg-white rounded-lg shadow-md overflow-hidden min-h-[500px] flex flex-col">
          <div className="px-4 py-3 border-b border-gray-300/50 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              {t('home.editor.title')}
            </h3>
            <span className="text-sm text-gray-500">
              {t('home.editor.subtitle')}
            </span>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t('home.editor.placeholder')}
            className="flex-1 w-full p-4 resize-none outline-none font-mono text-sm"
          />
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('home.form.title')}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('home.form.titlePlaceholder')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('home.form.expiration')}
              </label>
              <select
                value={expiration}
                onChange={(e) => setExpiration(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent"
              >
                <option value="10min">{t('home.form.expirationOptions.10min')}</option>
                <option value="1hour">{t('home.form.expirationOptions.1hour')}</option>
                <option value="1week">{t('home.form.expirationOptions.1week')}</option>
                <option value="1month">{t('home.form.expirationOptions.1month')}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">
                {t('home.form.visibility')}:
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="visibility"
                  value="public"
                  checked={visibility === 'public'}
                  onChange={(e) => setVisibility(e.target.value as Visibility)}
                  className="w-4 h-4 text-main focus:ring-main"
                />
                <span className="text-sm text-gray-700">{t('home.form.visibilityOptions.public')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="visibility"
                  value="unlisted"
                  checked={visibility === 'unlisted'}
                  onChange={(e) => setVisibility(e.target.value as Visibility)}
                  className="w-4 h-4 text-main focus:ring-main"
                />
                <span className="text-sm text-gray-700">{t('home.form.visibilityOptions.unlisted')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="visibility"
                  value="private"
                  checked={visibility === 'private'}
                  onChange={(e) => setVisibility(e.target.value as Visibility)}
                  className="w-4 h-4 text-main focus:ring-main"
                />
                <span className="text-sm text-gray-700">{t('home.form.visibilityOptions.private')}</span>
              </label>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCancel}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                {t('home.form.actions.cancel')}
              </button>
              <button
                onClick={handleCreate}
                className="px-6 py-2 bg-main text-white rounded-md hover:bg-main-hover transition-colors"
              >
                {t('home.form.actions.create')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-80 flex flex-col gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-300/50 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            {t('home.publicPastes.title')}
          </h3>
          <div className="space-y-2">
            {publicPastes.map((paste) => (
              <a
                key={paste.id}
                href={`/${paste.shortlink}`}
                className="block p-2 hover:bg-gray-50 rounded transition-colors"
              >
                <div className="text-sm font-medium text-main hover:text-main-hover truncate">
                  {paste.title}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {paste.timeAgo}
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-300/50 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            {t('home.siteNews.title')}
          </h3>
          <div className="space-y-3">
            {siteNews.map((news, index) => (
              <div key={index} className="text-sm">
                <div className="text-xs text-gray-500 mb-1">
                  {t('home.siteNews.lastUpdate')}: {news.date}
                </div>
                <div className="text-gray-700">
                  {news.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
