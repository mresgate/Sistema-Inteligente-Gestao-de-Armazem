
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: Date;
  isRead: boolean;
  category: 'stock' | 'supplier' | 'order' | 'system' | 'audit';
  metadata?: Record<string, any>;
}

class NotificationService {
  private notifications: Notification[] = [];
  private listeners: ((notifications: Notification[]) => void)[] = [];

  addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      isRead: false,
    };

    this.notifications.unshift(newNotification);
    
    // Manter apenas as últimas 500 notificações
    if (this.notifications.length > 500) {
      this.notifications = this.notifications.slice(0, 500);
    }

    this.saveToStorage();
    this.notifyListeners();
    
    return newNotification;
  }

  markAsRead(notificationId: string) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.isRead = true;
      this.saveToStorage();
      this.notifyListeners();
    }
  }

  markAllAsRead() {
    this.notifications.forEach(n => n.isRead = true);
    this.saveToStorage();
    this.notifyListeners();
  }

  getNotifications(filters?: {
    category?: string;
    type?: string;
    isRead?: boolean;
    dateFrom?: Date;
    dateTo?: Date;
  }): Notification[] {
    let filtered = [...this.notifications];

    if (filters) {
      if (filters.category) {
        filtered = filtered.filter(n => n.category === filters.category);
      }
      if (filters.type) {
        filtered = filtered.filter(n => n.type === filters.type);
      }
      if (filters.isRead !== undefined) {
        filtered = filtered.filter(n => n.isRead === filters.isRead);
      }
      if (filters.dateFrom) {
        filtered = filtered.filter(n => n.timestamp >= filters.dateFrom!);
      }
      if (filters.dateTo) {
        filtered = filtered.filter(n => n.timestamp <= filters.dateTo!);
      }
    }

    return filtered;
  }

  getUnreadCount(): number {
    return this.notifications.filter(n => !n.isRead).length;
  }

  subscribe(listener: (notifications: Notification[]) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.notifications));
  }

  private saveToStorage() {
    localStorage.setItem('notifications', JSON.stringify(this.notifications));
  }

  loadFromStorage() {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      try {
        this.notifications = JSON.parse(stored).map((notification: any) => ({
          ...notification,
          timestamp: new Date(notification.timestamp)
        }));
      } catch (error) {
        console.error('Erro ao carregar notificações:', error);
      }
    }
  }

  clearAll() {
    this.notifications = [];
    this.saveToStorage();
    this.notifyListeners();
  }
}

export const notificationService = new NotificationService();

// Carregar notificações na inicialização
notificationService.loadFromStorage();
