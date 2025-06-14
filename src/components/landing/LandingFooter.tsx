
import React from 'react';
import { Box, Globe, Shield, Users } from "lucide-react";

const LandingFooter = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
              <Box className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">Stock Savvy</span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Disponível globalmente
            </span>
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              100% Seguro
            </span>
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              500+ Empresas
            </span>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Stock Savvy. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
