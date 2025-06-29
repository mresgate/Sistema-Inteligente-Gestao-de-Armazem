import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Check, CheckCheck, Trash2, AlertCircle, AlertTriangle, Info, CheckCircle } from "lucide-react";
import { notificationService, Notification } from "./NotificationService";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useLanguage } from "@/contexts/LanguageContext";

const NotificationPanel = () => {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [readFilter, setReadFilter] = useState("all");

  useEffect(() => {
    const unsubscribe = notificationService.subscribe(setNotifications);
    setNotifications(notificationService.getNotifications());
    return unsubscribe;
  }, []);

  useEffect(() => {
    let filtered = notifications;

    if (searchTerm) {
      filtered = filtered.filter(n => 
        n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter(n => n.category === categoryFilter);
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter(n => n.type === typeFilter);
    }

    if (readFilter !== "all") {
      filtered = filtered.filter(n => n.isRead === (readFilter === "read"));
    }

    setFilteredNotifications(filtered);
  }, [notifications, searchTerm, categoryFilter, typeFilter, readFilter]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getNotificationBadgeColor = (type: string) => {
    switch (type) {
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'success': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      stock: t('category_stock'),
      supplier: t('category_supplier'),
      order: t('category_order'),
      system: t('category_system'),
      audit: t('category_audit')
    };
    return labels[category as keyof typeof labels] || category;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-1">
            {t('notification_center')}
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            {t('notification_center_desc')}
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            onClick={() => notificationService.markAllAsRead()}
            variant="outline"
            className="border-blue-400 text-blue-700 dark:text-blue-300"
          >
            <CheckCheck className="mr-2 h-4 w-4" />
            {t('mark_all_as_read')}
          </Button>
          <Button 
            onClick={() => notificationService.clearAll()}
            variant="outline"
            className="border-red-400 text-red-700 dark:text-red-300"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            {t('clear_all')}
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <CardTitle className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            {t('filters')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input
              placeholder={t('search_notifications')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-background border border-border"
            />
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="bg-background border border-border">
                <SelectValue placeholder={t('category')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('all_categories')}</SelectItem>
                <SelectItem value="stock">{t('category_stock')}</SelectItem>
                <SelectItem value="supplier">{t('category_supplier')}</SelectItem>
                <SelectItem value="order">{t('category_order')}</SelectItem>
                <SelectItem value="system">{t('category_system')}</SelectItem>
                <SelectItem value="audit">{t('category_audit')}</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="bg-background border border-border">
                <SelectValue placeholder={t('type')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('all_types')}</SelectItem>
                <SelectItem value="info">{t('type_info')}</SelectItem>
                <SelectItem value="warning">{t('type_warning')}</SelectItem>
                <SelectItem value="error">{t('type_error')}</SelectItem>
                <SelectItem value="success">{t('type_success')}</SelectItem>
              </SelectContent>
            </Select>

            <Select value={readFilter} onValueChange={setReadFilter}>
              <SelectTrigger className="bg-background border border-border">
                <SelectValue placeholder={t('status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('all_status')}</SelectItem>
                <SelectItem value="unread">{t('unread')}</SelectItem>
                <SelectItem value="read">{t('read')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Notificações */}
      <Card className="bg-white/10 dark:bg-gray-900/60 backdrop-blur-[3px] border-0 shadow-xl ring-1 ring-blue-300/10 dark:ring-blue-400/10">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              {t('notifications')} ({filteredNotifications.length})
            </CardTitle>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {notificationService.getUnreadCount()} {t('unread')}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                <Bell className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>{t('no_notifications_found')}</p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 rounded-lg border transition-colors ${
                    notification.isRead 
                      ? 'bg-slate-50 dark:bg-slate-800 opacity-75' 
                      : 'bg-white dark:bg-slate-700 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-slate-800 dark:text-slate-200">
                            {notification.title}
                          </h4>
                          <Badge className={getNotificationBadgeColor(notification.type)}>
                            {getCategoryLabel(notification.category)}
                          </Badge>
                          {!notification.isRead && (
                            <Badge variant="secondary" className="bg-blue-500 text-white text-xs">
                              {t('new')}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-500">
                          {format(notification.timestamp, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                    {!notification.isRead && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => notificationService.markAsRead(notification.id)}
                        className="shrink-0"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationPanel;
