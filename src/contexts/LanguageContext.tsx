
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
    // Dashboard e navegação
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
    'warehouse_management': 'Sistema de Gestão de Armazém',
    
    // Configurações
    'settings': 'Configurações',
    'account_settings': 'Configurações da Conta',
    'manage_personal_info': 'Gerencie suas informações pessoais, preferências e segurança.',
    'user_profile': 'Perfil do Usuário',
    'adjust_view_data': 'Ajuste ou visualize seus dados e configurações abaixo.',
    'profile_info': 'Informações do Perfil',
    'view_edit_name': 'Visualize e edite seu nome.',
    'name': 'Nome',
    'email': 'E-mail',
    'edit': 'Editar',
    'save': 'Salvar',
    'cancel': 'Cancelar',
    'security': 'Segurança',
    'change_password': 'Troque sua senha de acesso.',
    'current_password': 'Senha atual',
    'new_password': 'Nova senha',
    'enter_current_password': 'Digite sua senha atual',
    'enter_new_password': 'Digite a nova senha',
    'save_new_password': 'Salvar nova senha',
    'saving': 'Salvando...',
    'preferences': 'Preferências',
    'personalize_settings': 'Personalize seu tema, idioma e notificações.',
    'dark_theme': 'Tema escuro',
    'notifications': 'Notificações',
    'language': 'Idioma',
    'save_preferences': 'Salvar preferências',
    'preferences_saved': 'Preferências salvas!',
    'profile_updated': 'Perfil atualizado com sucesso!',
    'name_changed_to': 'Seu nome foi alterado para',
    'password_changed': 'Senha alterada!',
    'password_updated_success': 'Sua senha foi atualizada com sucesso.',
    'login_history': 'Histórico de Logins',
    'recent_login_records': 'Veja os registros recentes de login na sua conta.',
    'date_time': 'Data/Hora',
    'status': 'Status',
    'ip': 'IP',
    'device': 'Dispositivo',
    'success': 'Sucesso',
    'failed': 'Falha',
    'back_to_dashboard': 'Voltar para o Dashboard',
    
    // Landing page
    'enter': 'Entrar',
    'stock_savvy': 'Stock Savvy',
    'select_language': 'Selecionar Idioma',
    'portuguese_brazil': 'Português (Brasil)',
    'english': 'English',
    'spanish': 'Español',
    'french': 'Français',
    
    // Botões e ações
    'view_demo': 'Ver Demonstração',
    'discover_more': 'Descubra mais',
    'talk_to_specialist': 'Falar com Especialista',
    'get_started': 'Começar Agora',
    'learn_more': 'Saiba Mais',
    'contact_us': 'Entre em Contato',
    
    // Mensagens do sistema
    'loading': 'Carregando...',
    'error': 'Erro',
    'success_message': 'Operação realizada com sucesso',
    'confirm': 'Confirmar',
    'close': 'Fechar',
    'open': 'Abrir',
    'delete': 'Excluir',
    'add': 'Adicionar',
    'remove': 'Remover',
    'search': 'Pesquisar',
    'filter': 'Filtrar',
    'export': 'Exportar',
    'import': 'Importar',
    'print': 'Imprimir',
    'refresh': 'Atualizar'
  },
  'en': {
    // Dashboard e navegação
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
    'warehouse_management': 'Warehouse Management System',
    
    // Configurações
    'settings': 'Settings',
    'account_settings': 'Account Settings',
    'manage_personal_info': 'Manage your personal information, preferences and security.',
    'user_profile': 'User Profile',
    'adjust_view_data': 'Adjust or view your data and settings below.',
    'profile_info': 'Profile Information',
    'view_edit_name': 'View and edit your name.',
    'name': 'Name',
    'email': 'Email',
    'edit': 'Edit',
    'save': 'Save',
    'cancel': 'Cancel',
    'security': 'Security',
    'change_password': 'Change your access password.',
    'current_password': 'Current password',
    'new_password': 'New password',
    'enter_current_password': 'Enter your current password',
    'enter_new_password': 'Enter the new password',
    'save_new_password': 'Save new password',
    'saving': 'Saving...',
    'preferences': 'Preferences',
    'personalize_settings': 'Customize your theme, language and notifications.',
    'dark_theme': 'Dark theme',
    'notifications': 'Notifications',
    'language': 'Language',
    'save_preferences': 'Save preferences',
    'preferences_saved': 'Preferences saved!',
    'profile_updated': 'Profile updated successfully!',
    'name_changed_to': 'Your name has been changed to',
    'password_changed': 'Password changed!',
    'password_updated_success': 'Your password has been updated successfully.',
    'login_history': 'Login History',
    'recent_login_records': 'View recent login records for your account.',
    'date_time': 'Date/Time',
    'status': 'Status',
    'ip': 'IP',
    'device': 'Device',
    'success': 'Success',
    'failed': 'Failed',
    'back_to_dashboard': 'Back to Dashboard',
    
    // Landing page
    'enter': 'Sign In',
    'stock_savvy': 'Stock Savvy',
    'select_language': 'Select Language',
    'portuguese_brazil': 'Português (Brasil)',
    'english': 'English',
    'spanish': 'Español',
    'french': 'Français',
    
    // Botões e ações
    'view_demo': 'View Demo',
    'discover_more': 'Discover More',
    'talk_to_specialist': 'Talk to Specialist',
    'get_started': 'Get Started',
    'learn_more': 'Learn More',
    'contact_us': 'Contact Us',
    
    // Mensagens do sistema
    'loading': 'Loading...',
    'error': 'Error',
    'success_message': 'Operation completed successfully',
    'confirm': 'Confirm',
    'close': 'Close',
    'open': 'Open',
    'delete': 'Delete',
    'add': 'Add',
    'remove': 'Remove',
    'search': 'Search',
    'filter': 'Filter',
    'export': 'Export',
    'import': 'Import',
    'print': 'Print',
    'refresh': 'Refresh'
  },
  'es': {
    // Dashboard e navegação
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
    'warehouse_management': 'Sistema de Gestión de Almacén',
    
    // Configurações
    'settings': 'Configuración',
    'account_settings': 'Configuración de Cuenta',
    'manage_personal_info': 'Gestione su información personal, preferencias y seguridad.',
    'user_profile': 'Perfil de Usuario',
    'adjust_view_data': 'Ajuste o vea sus datos y configuraciones a continuación.',
    'profile_info': 'Información del Perfil',
    'view_edit_name': 'Vea y edite su nombre.',
    'name': 'Nombre',
    'email': 'Correo',
    'edit': 'Editar',
    'save': 'Guardar',
    'cancel': 'Cancelar',
    'security': 'Seguridad',
    'change_password': 'Cambie su contraseña de acceso.',
    'current_password': 'Contraseña actual',
    'new_password': 'Nueva contraseña',
    'enter_current_password': 'Ingrese su contraseña actual',
    'enter_new_password': 'Ingrese la nueva contraseña',
    'save_new_password': 'Guardar nueva contraseña',
    'saving': 'Guardando...',
    'preferences': 'Preferencias',
    'personalize_settings': 'Personalice su tema, idioma y notificaciones.',
    'dark_theme': 'Tema oscuro',
    'notifications': 'Notificaciones',
    'language': 'Idioma',
    'save_preferences': 'Guardar preferencias',
    'preferences_saved': '¡Preferencias guardadas!',
    'profile_updated': '¡Perfil actualizado exitosamente!',
    'name_changed_to': 'Su nombre ha sido cambiado a',
    'password_changed': '¡Contraseña cambiada!',
    'password_updated_success': 'Su contraseña ha sido actualizada exitosamente.',
    'login_history': 'Historial de Inicios de Sesión',
    'recent_login_records': 'Vea los registros recientes de inicio de sesión de su cuenta.',
    'date_time': 'Fecha/Hora',
    'status': 'Estado',
    'ip': 'IP',
    'device': 'Dispositivo',
    'success': 'Éxito',
    'failed': 'Falló',
    'back_to_dashboard': 'Volver al Panel',
    
    // Landing page
    'enter': 'Ingresar',
    'stock_savvy': 'Stock Savvy',
    'select_language': 'Seleccionar Idioma',
    'portuguese_brazil': 'Português (Brasil)',
    'english': 'English',
    'spanish': 'Español',
    'french': 'Français',
    
    // Botões e ações
    'view_demo': 'Ver Demostración',
    'discover_more': 'Descubrir Más',
    'talk_to_specialist': 'Hablar con Especialista',
    'get_started': 'Comenzar',
    'learn_more': 'Aprender Más',
    'contact_us': 'Contáctanos',
    
    // Mensagens do sistema
    'loading': 'Cargando...',
    'error': 'Error',
    'success_message': 'Operación completada exitosamente',
    'confirm': 'Confirmar',
    'close': 'Cerrar',
    'open': 'Abrir',
    'delete': 'Eliminar',
    'add': 'Agregar',
    'remove': 'Remover',
    'search': 'Buscar',
    'filter': 'Filtrar',
    'export': 'Exportar',
    'import': 'Importar',
    'print': 'Imprimir',
    'refresh': 'Actualizar'
  },
  'fr': {
    // Dashboard e navegação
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
    'warehouse_management': 'Système de Gestion d\'Entrepôt',
    
    // Configurações
    'settings': 'Paramètres',
    'account_settings': 'Paramètres du Compte',
    'manage_personal_info': 'Gérez vos informations personnelles, préférences et sécurité.',
    'user_profile': 'Profil Utilisateur',
    'adjust_view_data': 'Ajustez ou consultez vos données et paramètres ci-dessous.',
    'profile_info': 'Informations du Profil',
    'view_edit_name': 'Consultez et modifiez votre nom.',
    'name': 'Nom',
    'email': 'Email',
    'edit': 'Modifier',
    'save': 'Enregistrer',
    'cancel': 'Annuler',
    'security': 'Sécurité',
    'change_password': 'Changez votre mot de passe d\'accès.',
    'current_password': 'Mot de passe actuel',
    'new_password': 'Nouveau mot de passe',
    'enter_current_password': 'Entrez votre mot de passe actuel',
    'enter_new_password': 'Entrez le nouveau mot de passe',
    'save_new_password': 'Enregistrer le nouveau mot de passe',
    'saving': 'Enregistrement...',
    'preferences': 'Préférences',
    'personalize_settings': 'Personnalisez votre thème, langue et notifications.',
    'dark_theme': 'Thème sombre',
    'notifications': 'Notifications',
    'language': 'Langue',
    'save_preferences': 'Enregistrer les préférences',
    'preferences_saved': 'Préférences enregistrées!',
    'profile_updated': 'Profil mis à jour avec succès!',
    'name_changed_to': 'Votre nom a été changé pour',
    'password_changed': 'Mot de passe changé!',
    'password_updated_success': 'Votre mot de passe a été mis à jour avec succès.',
    'login_history': 'Historique des Connexions',
    'recent_login_records': 'Consultez les enregistrements récents de connexion de votre compte.',
    'date_time': 'Date/Heure',
    'status': 'Statut',
    'ip': 'IP',
    'device': 'Appareil',
    'success': 'Succès',
    'failed': 'Échec',
    'back_to_dashboard': 'Retour au Tableau de bord',
    
    // Landing page
    'enter': 'Se connecter',
    'stock_savvy': 'Stock Savvy',
    'select_language': 'Sélectionner la Langue',
    'portuguese_brazil': 'Português (Brasil)',
    'english': 'English',
    'spanish': 'Español',
    'french': 'Français',
    
    // Botões e ações
    'view_demo': 'Voir la Démo',
    'discover_more': 'Découvrir Plus',
    'talk_to_specialist': 'Parler à un Spécialiste',
    'get_started': 'Commencer',
    'learn_more': 'En savoir plus',
    'contact_us': 'Nous contacter',
    
    // Mensagens do sistema
    'loading': 'Chargement...',
    'error': 'Erreur',
    'success_message': 'Opération terminée avec succès',
    'confirm': 'Confirmer',
    'close': 'Fermer',
    'open': 'Ouvrir',
    'delete': 'Supprimer',
    'add': 'Ajouter',
    'remove': 'Supprimer',
    'search': 'Rechercher',
    'filter': 'Filtrer',
    'export': 'Exporter',
    'import': 'Importer',
    'print': 'Imprimer',
    'refresh': 'Actualiser'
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
