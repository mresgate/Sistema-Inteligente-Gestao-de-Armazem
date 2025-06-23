
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";

const LANGUAGES = [
  { code: "pt-PT", label: "Português (Portugal)" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
];

const PreferencesSection = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [notifications, setNotifications] = useState(true);
  const [saving, setSaving] = useState(false);

  function handleSavePreferences() {
    setSaving(true);
    setTimeout(() => {
      toast({
        title: t('preferences_saved'),
        description: `${t('dark_theme')}: ${theme}, ${t('notifications')}: ${notifications ? t('notifications') : "desactivadas"}, ${t('language')}: ${LANGUAGES.find(l => l.code === language)?.label}`,
      });
      setSaving(false);
    }, 1000);
  }

  return (
    <section>
      <div className="flex items-center mb-2 gap-2">
        <CardTitle className="text-lg">{t('preferences')}</CardTitle>
        <CardDescription>{t('personalize_settings')}</CardDescription>
      </div>
      <div className="flex flex-col gap-5 max-w-md">
        <div className="flex items-center justify-between">
          <Label htmlFor="themeSwitch">{t('dark_theme')}</Label>
          <Switch
            id="themeSwitch"
            checked={theme === "dark"}
            onCheckedChange={toggleTheme}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="notifSwitch">{t('notifications')}</Label>
          <Switch
            id="notifSwitch"
            checked={notifications}
            onCheckedChange={setNotifications}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="langSelect">{t('language')}</Label>
          <select
            id="langSelect"
            value={language}
            onChange={e => setLanguage(e.target.value as any)}
            className="bg-background border border-input rounded px-2 py-1 outline-none focus:ring-2 focus:ring-primary focus:border-primary text-slate-200"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.label}</option>
            ))}
          </select>
        </div>
        <div>
          <Button
            variant="secondary"
            className={`font-bold px-5 bg-gradient-to-r from-blue-600 to-green-500 text-white border-0 shadow hover:from-blue-700 hover:to-green-600
              ${(saving) ? "opacity-60 cursor-not-allowed" : ""}
            `}
            onClick={handleSavePreferences}
            disabled={saving}
            type="button"
          >
            {saving ? t('saving') : t('save_preferences')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PreferencesSection;
