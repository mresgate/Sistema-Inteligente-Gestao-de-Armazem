
import { useTheme } from "@/contexts/ThemeContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";

const LANGUAGES = [
  { code: "pt-BR", label: "Português (Brasil)" },
  { code: "en", label: "English (English)" },
  { code: "es", label: "Español" },
];

const PreferencesSection = () => {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("pt-BR");
  const [saving, setSaving] = useState(false);

  function handleSavePreferences() {
    setSaving(true);
    setTimeout(() => {
      toast({
        title: "Preferências salvas!",
        description: `Tema: ${theme}, Notificações: ${notifications ? "ativadas" : "desativadas"}, Idioma: ${LANGUAGES.find(l => l.code === language)?.label}`,
      });
      setSaving(false);
    }, 1000);
  }

  return (
    <section>
      <div className="flex items-center mb-2 gap-2">
        <CardTitle className="text-lg">Preferências</CardTitle>
        <CardDescription>Personalize seu tema, idioma e notificações.</CardDescription>
      </div>
      <div className="flex flex-col gap-5 max-w-md">
        <div className="flex items-center justify-between">
          <Label htmlFor="themeSwitch">Tema escuro</Label>
          <Switch
            id="themeSwitch"
            checked={theme === "dark"}
            onCheckedChange={toggleTheme}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="notifSwitch">Notificações</Label>
          <Switch
            id="notifSwitch"
            checked={notifications}
            onCheckedChange={setNotifications}
          />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="langSelect">Idioma</Label>
          <select
            id="langSelect"
            value={language}
            onChange={e => setLanguage(e.target.value)}
            className="bg-background border border-input rounded px-2 py-1 outline-none focus:ring-2 focus:ring-primary focus:border-primary text-slate-200"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.label}</option>
            ))}
          </select>
        </div>
        <div>
          <Button
            variant="outline"
            className={`w-52 h-10 font-semibold bg-white/10 text-slate-100 border border-white/20 shadow-none hover:bg-white/20 transition-colors rounded-md
              ${(saving) ? "opacity-60 cursor-not-allowed" : ""}
            `}
            onClick={handleSavePreferences}
            disabled={saving}
            type="button"
          >
            {saving ? "Salvando..." : "Salvar preferências"}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PreferencesSection;
