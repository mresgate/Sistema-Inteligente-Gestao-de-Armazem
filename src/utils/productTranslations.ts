import { useLanguage } from "@/contexts/LanguageContext";

// Mapeamento de produtos para suas chaves de tradução
export const productTranslationKeys: Record<string, string> = {
  // Produtos em português
  "Parafusos M6 x 20mm": "product_screws_m6_20mm",
  "Chave Phillips #2": "product_phillips_screwdriver_2",
  "Furadeira Bosch": "product_bosch_drill",
  "Capacete de Segurança": "product_safety_helmet",
  "Luvas de Trabalho": "product_work_gloves",
  "Colete de Segurança": "product_safety_vest",
  "Cabo Elétrico": "product_wire_cable",
  "Lâmpada LED": "product_led_bulb",
  "Pincel de Pintura": "product_paint_brush",
  "Saco de Cimento": "product_cement_bag",
  // Produtos em inglês
  "M6 x 20mm Screws": "product_screws_m6_20mm",
  "Phillips Screwdriver #2": "product_phillips_screwdriver_2",
  "Bosch Drill": "product_bosch_drill",
  "Safety Helmet": "product_safety_helmet",
  "Work Gloves": "product_work_gloves",
  "Safety Vest": "product_safety_vest",
  "Wire Cable": "product_wire_cable",
  "LED Bulb": "product_led_bulb",
  "Paint Brush": "product_paint_brush",
  "Cement Bag": "product_cement_bag",
  // Produtos em espanhol
  "Tornillos M6 x 20mm": "product_screws_m6_20mm",
  "Destornillador Phillips #2": "product_phillips_screwdriver_2",
  "Taladro Bosch": "product_bosch_drill",
  "Casco de Seguridad": "product_safety_helmet",
  "Guantes de Trabajo": "product_work_gloves",
  "Chaleco de Seguridad": "product_safety_vest",
  "Cable Eléctrico": "product_wire_cable",
  "Bombilla LED": "product_led_bulb",
  "Saco de Cemento": "product_cement_bag",
  // Produtos em francês
  "Vis M6 x 20mm": "product_screws_m6_20mm",
  "Tournevis Phillips #2": "product_phillips_screwdriver_2",
  "Perceuse Bosch": "product_bosch_drill",
  "Casque de Sécurité": "product_safety_helmet",
  "Gants de Travail": "product_work_gloves",
  "Gilet de Sécurité": "product_safety_vest",
  "Câble Électrique": "product_wire_cable",
  "Ampoule LED": "product_led_bulb",
  "Pinceau de Peinture": "product_paint_brush",
  "Sac de Ciment": "product_cement_bag",
};

// Mapeamento de fornecedores para suas chaves de tradução
export const supplierTranslationKeys: Record<string, string> = {
  "Ferragens Silva": "supplier_ferragens_silva",
  "ToolMax": "supplier_toolmax",
  "ToolMax Ferramentas": "supplier_toolmax_ferramentas",
  "Materiais Tech": "supplier_materiais_tech",
  // Fornecedores em inglês
  "Ferretería Silva": "supplier_ferragens_silva",
  "ToolMax Herramientas": "supplier_toolmax_ferramentas",
  "Materiales Tech": "supplier_materiais_tech",
  // Fornecedores em francês
  "Quincaillerie Silva": "supplier_ferragens_silva",
  "ToolMax Outils": "supplier_toolmax_ferramentas",
  "Matériaux Tech": "supplier_materiais_tech",
};

// Hook para traduzir produtos dinamicamente
export const useProductTranslation = () => {
  const { t } = useLanguage();
  
  const translateProduct = (productName: string): string => {
    const translationKey = productTranslationKeys[productName];
    if (translationKey) {
      return t(translationKey);
    }
    return productName; // Retorna o nome original se não encontrar tradução
  };

  const translateSupplier = (supplierName: string): string => {
    const translationKey = supplierTranslationKeys[supplierName];
    if (translationKey) {
      return t(translationKey);
    }
    return supplierName; // Retorna o nome original se não encontrar tradução
  };

  return { translateProduct, translateSupplier };
}; 