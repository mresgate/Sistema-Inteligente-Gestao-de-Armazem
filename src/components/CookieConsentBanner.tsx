
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const COOKIE_KEY = "cookieConsentAccepted";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const consentGiven = localStorage.getItem(COOKIE_KEY);
    setVisible(!consentGiven);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_KEY, "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center">
      <div className="max-w-4xl w-full mx-4 mb-4 bg-white/95 border border-gray-200 shadow-xl px-6 py-5 rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 backdrop-blur-lg">
        <div className="text-sm text-gray-800 flex-1">
          {t('cookie_consent_text').split('Política de Cookies').map((part, i, arr) => (
            <React.Fragment key={i}>
              {part}
              {i < arr.length - 1 && (
                <Link to="/politica-cookies" className="underline font-medium text-blue-600 hover:text-blue-800 transition-300">
                  {t('cookies_policy')}
                </Link>
              )}
            </React.Fragment>
          )).map((part, i, arr) => {
            if (typeof part === 'string') {
              const subParts = part.split('RGPD/Política de Privacidade');
              return subParts.map((subPart, j, subArr) => (
                <React.Fragment key={`${i}-${j}`}>
                  {subPart}
                  {j < subArr.length - 1 && (
                    <Link to="/privacidade" className="underline font-medium text-blue-600 hover:text-blue-800 transition-300">
                      {t('privacy_policy')}
                    </Link>
                  )}
                </React.Fragment>
              ));
            }
            return part;
          })}
        </div>
        <div className="flex gap-2 shrink-0">
          <Link to="/termos-utilizacao">
            <Button variant="ghost" size="sm" className="text-xs">
              {t('terms_of_use')}
            </Button>
          </Link>
          <Button
            className="bg-gradient-to-r from-blue-600 to-green-600 text-white shadow font-bold px-6 py-2 rounded-md hover:from-blue-700 hover:to-green-700 text-sm"
            onClick={handleAccept}
          >
            {t('accept')}
          </Button>
        </div>
      </div>
    </div>
  );
}
