
import { useTheme } from "@/contexts/ThemeContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";

const LANGUAGES = [
  { code: "pt-BR", label: "Português (Brasil)" },
  { code: "en", label: "English (English)" },
  { code: "es", label: "Español" },
];

const PreferencesSection = () => {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("pt-BR");

  function handleSavePreferences() {
    toast({
      title: "Preferências salvas!",
      description: `Tema: ${theme}, Notificações: ${notifications ? "ativadas" : "desativadas"}, Idioma: ${LANGUAGES.find(l => l.code === language)?.label}`,
    });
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
            className="bg-background border border-input rounded px-2 py-1 outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.label}</option>
            ))}
          </select>
        </div>
        <div>
          <button
            className="bg-primary text-white rounded px-4 py-2 mt-3 hover:bg-primary/90 transition-colors"
            onClick={handleSavePreferences}
            type="button"
          >
            Salvar preferências
          </button>
        </div>
      </div>
    </section>
  );
};

export default PreferencesSection;
