import { FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Loading() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
      <div className="bg-white rounded-lg shadow-md max-w-2xl w-full border-t-4 border-main pt-12 px-12 pb-12">
        <div className="relative flex items-center justify-center mb-8">
          <div className="absolute w-24 h-24 border-4 border-main/20 rounded-full"></div>
          <div className="absolute w-24 h-24 border-4 border-transparent border-t-main rounded-full animate-spin"></div>
          
          <FileText className="w-12 h-12 text-main z-10" />
        </div>

        <h2 className="text-gray-800 text-xl font-semibold mb-3 text-center">
          {t('content.loadingTitle')}
        </h2>
        
        <p className="text-gray-500 text-sm text-center max-w-md mx-auto">
          {t('content.loadingDescription')}
        </p>
      </div>
    </div>
  );
}
