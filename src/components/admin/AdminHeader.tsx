import * as React from 'react';
import { Button } from "@/components/ui/button";
import { Crown } from "lucide-react";

interface AdminHeaderProps {
  onLogout: () => void;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ onLogout }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
          <Crown className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Painel Master Admin
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Gestão global do sistema</p>
        </div>
      </div>
      <Button onClick={onLogout} variant="outline">
        Sair
      </Button>
    </div>
  );
};

export default AdminHeader; 