import { Injectable } from '@angular/core';
import { 
  Notification, 
  NotificationRecipient, 
  NotificationTemplate, 
  NotificationGroup
} from './models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificacionesService {
  private notifications: Notification[] = [];
  private templates: NotificationTemplate[] = [
    {
      id: 'report-due',
      name: 'Recordatorio de entrega de informe',
      description: 'Plantilla para recordar entrega de informes',
      subject: 'Recordatorio: Entrega de informe pendiente',
      message: 'Estimado/a {name}, le recordamos que tiene pendiente la entrega del informe correspondiente. Por favor, complete y envíe el informe antes de la fecha límite.',
      category: 'individual',
      type: 'email',
      priority: 'medium',
      status: 'sent'
    },
    {
      id: 'report-submitted',
      name: 'Confirmación de recepción de informe',
      description: 'Plantilla para confirmar recepción de informes',
      subject: 'Informe recibido exitosamente',
      message: 'Hemos recibido su informe correctamente. Gracias por su colaboración.',
      category: 'individual',
      type: 'email',
      priority: 'medium',
      status: 'sent'
    },
    {
      id: 'group-meeting',
      name: 'Convocatoria a reunión de grupo',
      description: 'Plantilla para convocar reuniones de grupo',
      subject: 'Convocatoria: Reunión de grupo de investigación',
      message: 'Se les convoca a una reunión importante del grupo de investigación. Por favor confirmar asistencia.',
      category: 'group',
      type: 'email',
      priority: 'medium',
      status: 'sent'
    }
  ];

  private mockUsers: any[] = [
    { id: '1', name: 'Juan Pérez', email: 'juan.perez@sanmartin.edu.co', role: 'Investigador Principal', department: 'Ciencias' },
    { id: '2', name: 'María García', email: 'maria.garcia@sanmartin.edu.co', role: 'Coinvestigador', department: 'Ciencias' },
    { id: '3', name: 'Carlos López', email: 'carlos.lopez@sanmartin.edu.co', role: 'Estudiante', department: 'Ingeniería' },
    { id: '4', name: 'Ana Martínez', email: 'ana.martinez@sanmartin.edu.co', role: 'Investigador Principal', department: 'Humanidades' }
  ];

  private mockGroups: any[] = [
    {
      id: '1',
      name: 'Grupo de Investigación en Ciencias',
      description: 'Investigadores del departamento de ciencias',
      type: 'department',
      members: [this.mockUsers[0], this.mockUsers[1]]
    },
    {
      id: '2',
      name: 'Estudiantes de Posgrado',
      description: 'Todos los estudiantes de posgrado',
      type: 'role',
      members: [this.mockUsers[2]]
    }
  ];

  constructor() { }

  // Templates
  getTemplates(): NotificationTemplate[] {
    return this.templates;
  }

  getTemplateById(id: string): NotificationTemplate | undefined {
    return this.templates.find(t => t.id === id);
  }

  // Recipients
  getUsers(): NotificationRecipient[] {
    return this.mockUsers;
  }

  getGroups(): NotificationGroup[] {
    return this.mockGroups;
  }

  searchUsers(query: string): NotificationRecipient[] {
    return this.mockUsers.filter(user => 
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase()) ||
      user.role?.toLowerCase().includes(query.toLowerCase()) ||
      user.department?.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Notifications
  sendNotification(notification: Omit<Notification, 'id' | 'createdAt' | 'status'>): Notification {
    const newNotification: Notification = {
      ...notification,
      id: this.generateId(),
      createdAt: new Date(),
      status: 'sent'
    };

    this.notifications.push(newNotification);
    console.log('Notification sent:', newNotification);
    return newNotification;
  }

  getNotifications(filters?: {
    type?: string;
    status?: string;
    category?: string;
    startDate?: Date;
    endDate?: Date;
  }): Notification[] {
    let filtered = this.notifications;

    if (filters?.type) {
      filtered = filtered.filter(n => n.type === filters.type);
    }
    if (filters?.status) {
      filtered = filtered.filter(n => n.status === filters.status);
    }
    if (filters?.category) {
      filtered = filtered.filter(n => n.category === filters.category);
    }
    if (filters?.startDate) {
      filtered = filtered.filter(n => n.createdAt && n.createdAt >= filters.startDate!);
    }
    if (filters?.endDate) {
      filtered = filtered.filter(n => n.createdAt && n.createdAt <= filters.endDate!);
    }

    return filtered.sort((a, b) => {
      const dateA = a.createdAt || new Date(0);
      const dateB = b.createdAt || new Date(0);
      return dateB.getTime() - dateA.getTime();
    });
  }

  getNotificationStats(): any {
    const stats = {
      totalSent: this.notifications.length,
      totalDelivered: this.notifications.filter(n => n.status === 'delivered').length,
      totalRead: this.notifications.filter(n => n.status === 'read').length,
      totalFailed: this.notifications.filter(n => n.status === 'failed').length,
      byType: { email: 0, platform: 0, sms: 0 } as Record<string, number>,
      byCategory: { report: 0, alert: 0, reminder: 0, system: 0 } as Record<string, number>
    };

    this.notifications.forEach(n => {
      stats.byType[n.type] = (stats.byType[n.type] || 0) + 1;
      stats.byCategory[n.category] = (stats.byCategory[n.category] || 0) + 1;
    });

    return stats;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Legacy methods for backward compatibility
  sendEmailNotification(email: string, subject: string, message: string): void {
    const recipient = this.mockUsers.find(u => u.email === email);
    this.sendNotification({
      type: 'email',
      targetType: 'individual',
      recipients: recipient ? [recipient] : [{ id: email, name: email, email }],
      subject,
      message,
      category: 'report',
      priority: 'medium',
      createdBy: 'system'
    });
  }

  sendPlatformNotification(userId: string, message: string): void {
    const recipient = this.mockUsers.find(u => u.id === userId);
    this.sendNotification({
      type: 'platform',
      targetType: 'individual',
      recipients: recipient ? [recipient] : [{ id: userId, name: userId, email: userId }],
      message,
      category: 'alert',
      priority: 'medium',
      createdBy: 'system'
    });
  }
}
