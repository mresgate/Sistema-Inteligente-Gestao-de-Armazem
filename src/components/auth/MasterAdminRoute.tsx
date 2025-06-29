import React from 'react';
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

interface MasterAdminRouteProps {
  children: React.ReactNode;
}

const MasterAdminRoute: React.FC<MasterAdminRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading, user, company } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 animate-spin mx-auto" />
          <p className="text-gray-600 dark:text-gray-300">Verificando permissões...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  // Verifica se o usuário tem permissões de master admin
  // Apenas superadmin e admin podem acessar o painel master
  const hasMasterAdminAccess = (user?.role === 'superadmin' || user?.role === 'admin');

  // Restringe por NIF
  const allowedNifs = ['191788597', '303335394'];
  const hasAllowedNif = user && allowedNifs.includes(user.nif || '');

  if (!hasMasterAdminAccess || !hasAllowedNif) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default MasterAdminRoute; 