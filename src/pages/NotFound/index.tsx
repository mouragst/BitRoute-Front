import { Link } from 'react-router-dom';
import { FileQuestion, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] px-4">
      <div className="bg-white rounded-lg shadow-md max-w-2xl w-full border-t-4 border-main pt-12 px-8 pb-12">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-8">
            <div className="w-24 h-24 bg-main/10 rounded-full flex items-center justify-center">
              <FileQuestion className="w-12 h-12 text-main" />
            </div>
          </div>

          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            {t('notFound.title')}
          </h2>
          
          <p className="text-gray-500 text-base mb-8 max-w-md">
            {t('notFound.description')}
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-main text-white px-6 py-3 rounded-md hover:bg-main-hover transition-colors font-medium"
          >
            <Home className="w-5 h-5" />
            {t('notFound.backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}
