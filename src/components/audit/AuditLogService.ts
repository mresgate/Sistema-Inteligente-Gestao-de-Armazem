
export interface AuditLogEntry {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  action: string;
  entityType: 'product' | 'supplier' | 'inventory' | 'user' | 'order';
  entityId: string;
  entityName: string;
  changes?: Record<string, { old: any; new: any }>;
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
}

class AuditLogService {
  private logs: AuditLogEntry[] = [];

  logAction(entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) {
    const logEntry: AuditLogEntry = {
      ...entry,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    };

    this.logs.unshift(logEntry);
    
    // Manter apenas os últimos 1000 logs
    if (this.logs.length > 1000) {
      this.logs = this.logs.slice(0, 1000);
    }

    console.log('[AUDIT LOG]', logEntry);
    
    // Em produção, você enviaria para um servidor
    localStorage.setItem('auditLogs', JSON.stringify(this.logs));
  }

  getLogs(filters?: {
    userId?: string;
    entityType?: string;
    dateFrom?: Date;
    dateTo?: Date;
    action?: string;
  }): AuditLogEntry[] {
    let filteredLogs = [...this.logs];

    if (filters) {
      if (filters.userId) {
        filteredLogs = filteredLogs.filter(log => log.userId === filters.userId);
      }
      if (filters.entityType) {
        filteredLogs = filteredLogs.filter(log => log.entityType === filters.entityType);
      }
      if (filters.dateFrom) {
        filteredLogs = filteredLogs.filter(log => log.timestamp >= filters.dateFrom!);
      }
      if (filters.dateTo) {
        filteredLogs = filteredLogs.filter(log => log.timestamp <= filters.dateTo!);
      }
      if (filters.action) {
        filteredLogs = filteredLogs.filter(log => log.action.toLowerCase().includes(filters.action!.toLowerCase()));
      }
    }

    return filteredLogs;
  }

  clearLogs() {
    this.logs = [];
    localStorage.removeItem('auditLogs');
  }

  // Carregar logs do localStorage na inicialização
  loadLogs() {
    const stored = localStorage.getItem('auditLogs');
    if (stored) {
      try {
        this.logs = JSON.parse(stored).map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp)
        }));
      } catch (error) {
        console.error('Erro ao carregar logs de auditoria:', error);
      }
    }
  }
}

export const auditLog = new AuditLogService();

// Carregar logs na inicialização
auditLog.loadLogs();
