import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-main">{t('footer.title')}</h2>
            <p className="text-sm text-gray-600 max-w-md">
              {t('footer.description')}
            </p>
            <p className="text-xs text-gray-500">{t('footer.copyright')}</p>
          </div>

          <div className="grid grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">{t('footer.reference.title')}</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://pastebin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.reference.pastebin')}
                  </a>
                </li>
                <li>
                  <a
                    href="https://bitly.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.reference.bitly')}
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.reference.github')}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">{t('footer.about.title')}</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/about"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.about.project')}
                  </a>
                </li>
                <li>
                  <a
                    href="/team"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.about.team')}
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.about.contact')}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">{t('footer.social.title')}</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.social.github')}
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.social.linkedin')}
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-main-hover transition-colors"
                  >
                    {t('footer.social.twitter')}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
