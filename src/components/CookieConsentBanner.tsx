
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Settings } from "lucide-react";

const COOKIE_CONSENT_KEY = "cookieConsentSettings";
const COOKIE_PREFERENCES_KEY = "cookiePreferences";

interface CookiePreferences {
  essential: boolean;
  functionality: boolean;
  analytics: boolean;
  marketing: boolean;
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const { t } = useLanguage();
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    functionality: false,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    const consentGiven = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consentGiven) {
      setVisible(true);
    } else {
      const savedPrefs = localStorage.getItem(COOKIE_PREFERENCES_KEY);
      if (savedPrefs) {
        setPreferences(JSON.parse(savedPrefs));
      }
    }
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "true");
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(prefs));
    setPreferences(prefs);
    setVisible(false);
    setShowSettings(false);
    
    applyCookieSettings(prefs);
  };

  const applyCookieSettings = (prefs: CookiePreferences) => {
    console.log("Applying cookie preferences:", prefs);
    
    if (!prefs.analytics) {
      (window as any).gtag = function() { return; };
    }
    
    if (!prefs.marketing) {
      // Disable marketing/advertising cookies
    }
  };

  const handleAcceptAll = () => {
    const allPrefs: CookiePreferences = {
      essential: true,
      functionality: true,
      analytics: true,
      marketing: true
    };
    savePreferences(allPrefs);
  };

  const handleAcceptNecessary = () => {
    const necessaryPrefs: CookiePreferences = {
      essential: true,
      functionality: false,
      analytics: false,
      marketing: false
    };
    savePreferences(necessaryPrefs);
  };

  const handleSavePreferences = () => {
    savePreferences(preferences);
  };

  const hasConsent = localStorage.getItem(COOKIE_CONSENT_KEY);

  if (!visible && !hasConsent) {
    return null;
  }

  return (
    <>
      {visible && (
        <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center">
          <div className="max-w-4xl w-full mx-4 mb-4 bg-white/95 border border-gray-200 shadow-xl px-6 py-5 rounded-xl flex flex-col md:flex-row md:items-center md:justify-between gap-4 backdrop-blur-lg">
            <div className="text-sm text-gray-800 flex-1">
              {(() => {
                const text = t('cookie_consent_text');
                const parts = text.split('Política de Cookies');
                return parts.map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {(() => {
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
                    })()}
                    {i < arr.length - 1 && (
                      <Link to="/politica-cookies" className="underline font-medium text-blue-600 hover:text-blue-800 transition-300">
                        {t('cookies_policy')}
                      </Link>
                    )}
                  </React.Fragment>
                ));
              })()}
            </div>
            <div className="flex gap-2 shrink-0">
              <Dialog open={showSettings} onOpenChange={setShowSettings}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-xs">
                    <Settings className="w-3 h-3 mr-1" />
                    Configurar
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Preferências de Cookies</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="essential" 
                          checked={preferences.essential}
                          disabled={true}
                        />
                        <div className="flex-1">
                          <label htmlFor="essential" className="text-sm font-medium cursor-pointer">
                            Cookies Essenciais
                          </label>
                          <p className="text-xs text-gray-500">Necessários para o funcionamento do site</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="functionality" 
                          checked={preferences.functionality}
                          onCheckedChange={(checked) => 
                            setPreferences(prev => ({ ...prev, functionality: checked as boolean }))
                          }
                        />
                        <div className="flex-1">
                          <label htmlFor="functionality" className="text-sm font-medium cursor-pointer">
                            Cookies de Funcionalidade
                          </label>
                          <p className="text-xs text-gray-500">Melhoram a experiência do usuário</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="analytics" 
                          checked={preferences.analytics}
                          onCheckedChange={(checked) => 
                            setPreferences(prev => ({ ...prev, analytics: checked as boolean }))
                          }
                        />
                        <div className="flex-1">
                          <label htmlFor="analytics" className="text-sm font-medium cursor-pointer">
                            Cookies de Análise
                          </label>
                          <p className="text-xs text-gray-500">Ajudam-nos a melhorar o site</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <Checkbox 
                          id="marketing" 
                          checked={preferences.marketing}
                          onCheckedChange={(checked) => 
                            setPreferences(prev => ({ ...prev, marketing: checked as boolean }))
                          }
                        />
                        <div className="flex-1">
                          <label htmlFor="marketing" className="text-sm font-medium cursor-pointer">
                            Cookies de Marketing
                          </label>
                          <p className="text-xs text-gray-500">Para publicidade personalizada</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-4 border-t">
                      <Button variant="outline" size="sm" onClick={handleAcceptNecessary} className="flex-1">
                        Apenas Essenciais
                      </Button>
                      <Button onClick={handleSavePreferences} size="sm" className="flex-1">
                        Guardar Preferências
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Link to="/termos-utilizacao">
                <Button variant="ghost" size="sm" className="text-xs">
                  {t('terms_of_use')}
                </Button>
              </Link>
              
              <Button
                className="bg-gradient-to-r from-blue-600 to-green-600 text-white shadow font-bold px-6 py-2 rounded-md hover:from-blue-700 hover:to-green-700 text-sm"
                onClick={handleAcceptAll}
              >
                Aceitar Todos
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {!visible && hasConsent && (
        <div className="fixed bottom-4 right-4 z-40">
          <Dialog open={showSettings} onOpenChange={setShowSettings}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="bg-white shadow-lg rounded-full p-2 h-10 w-10"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Preferências de Cookies</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Checkbox 
                      id="essential-settings" 
                      checked={preferences.essential}
                      disabled={true}
                    />
                    <div className="flex-1">
                      <label htmlFor="essential-settings" className="text-sm font-medium cursor-pointer">
                        Cookies Essenciais
                      </label>
                      <p className="text-xs text-gray-500">Necessários para o funcionamento do site</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Checkbox 
                      id="functionality-settings" 
                      checked={preferences.functionality}
                      onCheckedChange={(checked) => 
                        setPreferences(prev => ({ ...prev, functionality: checked as boolean }))
                      }
                    />
                    <div className="flex-1">
                      <label htmlFor="functionality-settings" className="text-sm font-medium cursor-pointer">
                        Cookies de Funcionalidade
                      </label>
                      <p className="text-xs text-gray-500">Melhoram a experiência do usuário</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Checkbox 
                      id="analytics-settings" 
                      checked={preferences.analytics}
                      onCheckedChange={(checked) => 
                        setPreferences(prev => ({ ...prev, analytics: checked as boolean }))
                      }
                    />
                    <div className="flex-1">
                      <label htmlFor="analytics-settings" className="text-sm font-medium cursor-pointer">
                        Cookies de Análise
                      </label>
                      <p className="text-xs text-gray-500">Ajudam-nos a melhorar o site</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Checkbox 
                      id="marketing-settings" 
                      checked={preferences.marketing}
                      onCheckedChange={(checked) => 
                        setPreferences(prev => ({ ...prev, marketing: checked as boolean }))
                      }
                    />
                    <div className="flex-1">
                      <label htmlFor="marketing-settings" className="text-sm font-medium cursor-pointer">
                        Cookies de Marketing
                      </label>
                      <p className="text-xs text-gray-500">Para publicidade personalizada</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="outline" size="sm" onClick={handleAcceptNecessary} className="flex-1">
                    Apenas Essenciais
                  </Button>
                  <Button onClick={handleSavePreferences} size="sm" className="flex-1">
                    Guardar Preferências
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </>
  );
}
