
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

const SettingsPage = () => {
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
        <CardContent className="py-8">
          <p className="text-slate-700 dark:text-slate-300 mb-8">
            Em breve, opções para personalizar sua experiência estarão disponíveis.
          </p>
          <div className="flex gap-3">
            {/* Espaço para futuros controles de configuração */}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
