import { useAuth } from "@/contexts/AuthContext";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Settings } from "lucide-react";
import ProfileEditSection from "@/components/settings/ProfileEditSection";
import ChangePasswordSection from "@/components/settings/ChangePasswordSection";
import PreferencesSection from "@/components/settings/PreferencesSection";
import LoginHistorySection from "@/components/settings/LoginHistorySection";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

const SettingsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center pt-12 px-2">
      <Card className="w-full max-w-2xl border-0 shadow-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm animate-fade-in">
        <CardHeader className="flex flex-row gap-4 items-center border-b pb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center shadow">
            <Settings className="h-7 w-7 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Configurações da Conta
            </CardTitle>
            <CardDescription className="text-base mt-1 text-slate-600 dark:text-slate-300">
              Gerencie suas informações pessoais, preferências e segurança.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="py-8 space-y-12">
          <ProfileEditSection user={user} />
          <ChangePasswordSection email={user?.email ?? ""} />
          <PreferencesSection />
          <LoginHistorySection />
        </CardContent>
        <CardFooter className="justify-between bg-transparent pt-6">
          <Button
            variant="secondary"
            onClick={() => navigate('/dashboard')}
          >
            Voltar para o Dashboard
          </Button>
          <span className="text-xs text-muted-foreground">© {new Date().getFullYear()} Sistema de Inventário</span>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SettingsPage;
