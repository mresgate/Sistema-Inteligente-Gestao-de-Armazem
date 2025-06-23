
import { 
  Package, 
  BarChart3, 
  Truck, 
  Search, 
  Shield, 
  Smartphone 
} from "lucide-react";

export const features = [
  {
    icon: Package,
    titleKey: "complete_product_management",
    descriptionKey: "total_inventory_control"
  },
  {
    icon: BarChart3,
    titleKey: "real_time_reports",
    descriptionKey: "interactive_dashboards_metrics"
  },
  {
    icon: Truck,
    titleKey: "supplier_management",
    descriptionKey: "maintain_solid_relationships"
  },
  {
    icon: Search,
    titleKey: "barcode_scanner",
    descriptionKey: "streamline_processes_scanning"
  },
  {
    icon: Shield,
    titleKey: "advanced_security",
    descriptionKey: "data_protection_authentication"
  },
  {
    icon: Smartphone,
    titleKey: "mobile_access",
    descriptionKey: "manage_warehouse_anywhere"
  }
];

export const benefits = [
  {
    percentage: "45%",
    descriptionKey: "reduction_inventory_time",
    icon: "📊"
  },
  {
    percentage: "30%",
    descriptionKey: "increase_stock_precision",
    icon: "🎯"
  },
  {
    percentage: "60%",
    descriptionKey: "decrease_expiration_losses",
    icon: "📉"
  },
  {
    percentage: "25%",
    descriptionKey: "operational_cost_optimization",
    icon: "💰"
  }
];

export const testimonials = [
  {
    name: "Carlos Silva",
    company: "Distribuidora ABC",
    text: "Revolucionou nossa gestão de estoque. Conseguimos reduzir perdas em 50% no primeiro trimestre.",
    rating: 5
  },
  {
    name: "Ana Costa",
    company: "TechParts Ltda",
    text: "Interface intuitiva e relatórios precisos. Nossa equipe se adaptou rapidamente ao sistema.",
    rating: 5
  },
  {
    name: "Roberto Oliveira",
    company: "Mega Suprimentos",
    text: "O melhor investimento que fizemos. ROI positivo em apenas 3 meses de uso.",
    rating: 5
  }
];
