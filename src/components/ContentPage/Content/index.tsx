import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Copy, Share2, Download, Eye, FileText, Clock, Calendar, User, Globe, Lock, EyeOff, Code } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { ContentProps } from '@/types/ContentProps';
import {
  detectLanguage,
  getTimeAgo,
  formatFileSize,
  formatDate,
  getExpirationText,
  availableLanguages,
} from '@helpers/helpers';

export default function Content({ paste, shortlink }: ContentProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [language, setLanguage] = useState<string>(() => detectLanguage(paste.pasteContent));

  const lines = paste.pasteContent.split('\n');
  const fileSize = new Blob([paste.pasteContent]).size;
  const createdDate = new Date(paste.createdAt);
  const timeAgo = getTimeAgo(createdDate, t);

  const visibilityIcon = {
    public: <Globe className="w-4 h-4" />,
    unlisted: <EyeOff className="w-4 h-4" />,
    private: <Lock className="w-4 h-4" />,
  } [paste.visibility || 'public'];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(paste.pasteContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  const handleDownload = () => {
    const blob = new Blob([paste.pasteContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${shortlink}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex gap-6 min-h-[calc(100vh-200px)]">
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900">
                {paste.title || shortlink}
              </h1>
              <div className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-sm text-gray-700">
                {visibilityIcon}
                <span>{t(`content.visibility.${paste.visibility || 'public'}`)}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                <Copy className="w-4 h-4" />
                {copied ? t('content.actions.copied') : t('content.actions.copy')}
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                {t('content.actions.share')}
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-main text-white rounded-md hover:bg-main-hover transition-colors"
              >
                <Download className="w-4 h-4" />
                {t('content.actions.download')}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-600 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{paste.author || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{timeAgo}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{paste.views || 0} {t('content.stats.views')}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>{formatFileSize(fileSize)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-gray-900">
                {t('content.codeBlock.title')}
              </h3>
              <span className="text-sm text-gray-500">
                {lines.length} {t('content.codeBlock.lines')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-gray-500" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent"
              >
                {availableLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang.charAt(0).toUpperCase() + lang.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="relative">
            <SyntaxHighlighter
              language={language}
              style={prism}
              showLineNumbers
              customStyle={{
                margin: 0,
                borderRadius: 0,
                fontSize: '0.875rem',
                lineHeight: '1.5',
                backgroundColor: '#f9fafb',
              }}
              lineNumberStyle={{
                minWidth: '3em',
                paddingRight: '1em',
                color: '#6b7280',
                textAlign: 'right',
                userSelect: 'none',
                backgroundColor: '#f3f4f6',
              }}
            >
              {paste.pasteContent}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>

      <div className="w-80 flex flex-col gap-4">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">
            {t('content.info.title')}
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <User className="w-4 h-4" />
                <span className="font-medium">{t('content.info.author')}</span>
              </div>
              <div className="text-sm text-gray-800 ml-6">
                {paste.author || 'Anonymous'}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <Clock className="w-4 h-4" />
                <span className="font-medium">{t('content.info.expiration')}</span>
              </div>
              <div className="text-sm text-gray-800 ml-6">
                {getExpirationText(paste.expirationLengthInMinutes, t)}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">{t('content.info.posted')}</span>
              </div>
              <div className="text-sm text-gray-800 ml-6">
                {formatDate(createdDate)}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-200">
            {t('content.rawData.title')}
          </h3>
          <div className="space-y-2">
            <a
              href={`/api/raw/${shortlink}`}
              className="block px-4 py-2 text-center bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              {t('content.rawData.viewRaw')}
            </a>
            <button
              onClick={handleDownload}
              className="w-full px-4 py-2 text-center bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              {t('content.rawData.download')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
