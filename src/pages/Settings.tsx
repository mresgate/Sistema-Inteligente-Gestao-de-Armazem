
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Settings } from "lucide-react";
import { useState } from "react";

const SettingsPage = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center pt-16 px-4">
      <Card className="w-full max-w-xl border-0 shadow-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-3 border-b pb-5">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
            <Settings className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Configurações
          </CardTitle>
        </CardHeader>
        <CardContent className="py-8 space-y-8">
          <section>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">
              Informações do Usuário
            </h2>
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <Label htmlFor="nome">Nome</Label>
                <Input id="nome" disabled value={user?.name || ""} />
              </div>
              <div className="flex-1">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" disabled value={user?.email || ""} />
              </div>
            </div>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">
              Preferências de Interface
            </h2>
            <div className="flex flex-col gap-6">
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
            </div>
          </section>
          {/* Espaço para futuras configurações */}
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;

