import * as React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Users, TrendingUp, Settings } from "lucide-react";

interface AdminStatisticsCardsProps {
  stats: {
    totalCompanies: number;
    activeCompanies: number;
    totalUsers: number;
    totalAdmins: number;
  };
}

const AdminStatisticsCards: React.FC<AdminStatisticsCardsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-blue-600" />
            <div>
              <p className="text-2xl font-bold">{stats.totalCompanies}</p>
              <p className="text-sm text-gray-600">Total de Empresas</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-green-600" />
            <div>
              <p className="text-2xl font-bold">{stats.activeCompanies}</p>
              <p className="text-sm text-gray-600">Empresas Ativas</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2">
            <Users className="h-8 w-8 text-purple-600" />
            <div>
              <p className="text-2xl font-bold">{stats.totalUsers}</p>
              <p className="text-sm text-gray-600">Total de Usuários</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2">
            <Settings className="h-8 w-8 text-orange-600" />
            <div>
              <p className="text-2xl font-bold">{stats.totalAdmins}</p>
              <p className="text-sm text-gray-600">Total de Admins</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminStatisticsCards; 