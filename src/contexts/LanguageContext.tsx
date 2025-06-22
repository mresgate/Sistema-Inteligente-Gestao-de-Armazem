
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'pt-BR' | 'en' | 'es' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  'pt-BR': {
    'welcome': 'Bem-vindo',
    'dashboard': 'Dashboard',
    'products': 'Produtos',
    'inventory': 'Inventário',
    'suppliers': 'Fornecedores',
    'locations': 'Localizações',
    'notifications': 'Notificações',
    'scanner': 'Scanner',
    'fiscal_reports': 'Relatórios Fiscais',
    'advanced_filters': 'Filtros Avançados',
    'inventory_control': 'Controle completo do seu inventário e operações',
    'preferences': 'Preferências',
    'personalize_settings': 'Personalize seu tema, idioma e notificações.',
    'dark_theme': 'Tema escuro',
    'language': 'Idioma',
    'save_preferences': 'Salvar preferências',
    'saving': 'Salvando...',
    'preferences_saved': 'Preferências salvas!',
    'warehouse_management': 'Sistema de Gestão de Armazém'
  },
  'en': {
    'welcome': 'Welcome',
    'dashboard': 'Dashboard',
    'products': 'Products',
    'inventory': 'Inventory',
    'suppliers': 'Suppliers',
    'locations': 'Locations',
    'notifications': 'Notifications',
    'scanner': 'Scanner',
    'fiscal_reports': 'Fiscal Reports',
    'advanced_filters': 'Advanced Filters',
    'inventory_control': 'Complete control of your inventory and operations',
    'preferences': 'Preferences',
    'personalize_settings': 'Customize your theme, language and notifications.',
    'dark_theme': 'Dark theme',
    'language': 'Language',
    'save_preferences': 'Save preferences',
    'saving': 'Saving...',
    'preferences_saved': 'Preferences saved!',
    'warehouse_management': 'Warehouse Management System'
  },
  'es': {
    'welcome': 'Bienvenido',
    'dashboard': 'Panel',
    'products': 'Productos',
    'inventory': 'Inventario',
    'suppliers': 'Proveedores',
    'locations': 'Ubicaciones',
    'notifications': 'Notificaciones',
    'scanner': 'Escáner',
    'fiscal_reports': 'Informes Fiscales',
    'advanced_filters': 'Filtros Avanzados',
    'inventory_control': 'Control completo de su inventario y operaciones',
    'preferences': 'Preferencias',
    'personalize_settings': 'Personalice su tema, idioma y notificaciones.',
    'dark_theme': 'Tema oscuro',
    'language': 'Idioma',
    'save_preferences': 'Guardar preferencias',
    'saving': 'Guardando...',
    'preferences_saved': '¡Preferencias guardadas!',
    'warehouse_management': 'Sistema de Gestión de Almacén'
  },
  'fr': {
    'welcome': 'Bienvenue',
    'dashboard': 'Tableau de bord',
    'products': 'Produits',
    'inventory': 'Inventaire',
    'suppliers': 'Fournisseurs',
    'locations': 'Emplacements',
    'notifications': 'Notifications',
    'scanner': 'Scanner',
    'fiscal_reports': 'Rapports fiscaux',
    'advanced_filters': 'Filtres avancés',
    'inventory_control': 'Contrôle complet de votre inventaire et opérations',
    'preferences': 'Préférences',
    'personalize_settings': 'Personnalisez votre thème, langue et notifications.',
    'dark_theme': 'Thème sombre',
    'language': 'Langue',
    'save_preferences': 'Enregistrer les préférences',
    'saving': 'Enregistrement...',
    'preferences_saved': 'Préférences enregistrées!',
    'warehouse_management': 'Système de Gestion d\'Entrepôt'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt-BR');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
