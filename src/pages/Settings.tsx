
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Settings } from "lucide-react";
import ProfileEditSection from "@/components/settings/ProfileEditSection";
import ChangePasswordSection from "@/components/settings/ChangePasswordSection";
import PreferencesSection from "@/components/settings/PreferencesSection";
import LoginHistorySection from "@/components/settings/LoginHistorySection";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const SettingsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#181f2c] to-[#16232f] flex flex-col items-center pt-10 px-2">
      {/* Título principal */}
      <h1 className="text-3xl md:text-4xl font-black mb-2 bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent text-left w-full max-w-2xl">
        {t('account_settings')}
      </h1>
      <p className="text-base text-slate-400 mb-8 text-left font-medium w-full max-w-2xl">
        {t('manage_personal_info')}
      </p>

      <Card className="w-full max-w-2xl border border-[#24344d]/80 shadow-2xl bg-white/10 backdrop-blur-md dark:bg-slate-900/80 dark:border-slate-700/80 animate-fade-in">
        <CardHeader className="flex flex-row gap-4 items-center border-b pb-4 border-slate-700/60 bg-gradient-to-r from-blue-900/40 to-green-900/20 rounded-t-lg">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center shadow">
            <Settings className="h-7 w-7 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-blue-100">
              {t('user_profile')}
            </CardTitle>
            <CardDescription className="text-slate-400 text-base mt-1">
              {t('adjust_view_data')}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="py-8 space-y-12">
          <ProfileEditSection user={user} />
          <ChangePasswordSection email={user?.email ?? ""} />
          <PreferencesSection />
          <LoginHistorySection />
        </CardContent>
        <CardFooter className="justify-between bg-transparent pt-6 border-t border-slate-700/50">
          <Button
            variant="secondary"
            onClick={() => navigate('/dashboard')}
            className="font-bold px-5 bg-gradient-to-r from-blue-600 to-green-500 text-white border-0 shadow hover:from-blue-700 hover:to-green-600"
          >
            {t('back_to_dashboard')}
          </Button>
          <span className="text-xs text-slate-500">© {new Date().getFullYear()} {t('warehouse_management')}</span>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SettingsPage;
