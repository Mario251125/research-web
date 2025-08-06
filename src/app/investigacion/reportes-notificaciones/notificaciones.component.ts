import { Component, OnInit } from '@angular/core';
import { NotificacionesService } from './notificaciones.service';
import { Notification, NotificationRecipient, NotificationTemplate, NotificationGroup, NotificationStats } from './models/notification.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notificaciones.component.html',
  styleUrls: ['./notificaciones.component.css']
})
export class NotificacionesComponent implements OnInit {
  notifications: Notification[] = [];
  filteredNotifications: Notification[] = [];
  templates: NotificationTemplate[] = [];
  groups: NotificationGroup[] = [];
  users: NotificationRecipient[] = [];
  filteredUsers: NotificationRecipient[] = [];
  searchQuery: string = '';
  activeTab: 'new' | 'history' | 'templates' = 'new';
  showSuccessModal: boolean = false;
  stats: NotificationStats | null = null;

  notificationData: Partial<Notification> = {
    targetType: 'individual',
    type: 'email',
    priority: 'medium',
    category: 'report',
    recipients: []
  };

  selectedTemplateId: string = '';

  historyFilters = {
    type: '',
    category: ''
  };

  constructor(private notificacionesService: NotificacionesService) {}

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData(): void {
    this.templates = this.notificacionesService.getTemplates();
    this.groups = this.notificacionesService.getGroups();
    this.users = this.notificacionesService.getUsers();
    this.filteredUsers = [...this.users];
    this.loadNotifications();
    this.loadStats();
  }

  loadNotifications(): void {
    this.notifications = this.notificacionesService.getNotifications();
    this.applyHistoryFilters();
  }

  loadStats(): void {
    this.stats = this.notificacionesService.getNotificationStats();
  }

  setActiveTab(tab: 'new' | 'history' | 'templates'): void {
    this.activeTab = tab;
  }

  searchUsers(): void {
    if (this.searchQuery.trim() === '') {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.notificacionesService.searchUsers(this.searchQuery);
    }
  }

  isUserSelected(user: NotificationRecipient): boolean {
    return this.notificationData.recipients?.some(r => r.id === user.id) || false;
  }

  toggleUserSelection(user: NotificationRecipient): void {
    if (!this.notificationData.recipients) {
      this.notificationData.recipients = [];
    }
    const index = this.notificationData.recipients.findIndex(r => r.id === user.id);
    if (index > -1) {
      this.notificationData.recipients.splice(index, 1);
    } else {
      this.notificationData.recipients.push(user);
    }
  }

  selectGroup(group: NotificationGroup): void {
    this.notificationData.groupId = group.id;
    this.notificationData.recipients = group.members;
  }

  onGroupSelect(event: any): void {
    const groupId = event.target.value;
    if (groupId) {
      const selectedGroup = this.groups.find(g => g.id === groupId);
      if (selectedGroup) {
        this.selectGroup(selectedGroup);
      }
    } else {
      this.notificationData.recipients = [];
    }
  }

  applyTemplate(): void {
    if (this.selectedTemplateId) {
      const template = this.templates.find(t => t.id === this.selectedTemplateId);
      if (template) {
        this.notificationData.subject = template.subject;
        this.notificationData.message = template.message;
        this.notificationData.type = template.type as 'email' | 'platform' | 'sms';
        this.notificationData.category = template.category as 'report' | 'alert' | 'reminder' | 'system';
      }
    } else {
      this.notificationData.subject = '';
      this.notificationData.message = '';
    }
  }

  useTemplate(template: NotificationTemplate): void {
    this.selectedTemplateId = template.id;
    this.applyTemplate();
    this.setActiveTab('new');
  }

  canSendNotification(): boolean {
    if (!this.notificationData.type || !this.notificationData.message) {
      return false;
    }
    if (this.notificationData.type === 'email' && !this.notificationData.subject) {
      return false;
    }
    if (!this.notificationData.recipients || this.notificationData.recipients.length === 0) {
      return false;
    }
    return true;
  }

  sendNotification(): void {
    if (!this.canSendNotification()) {
      alert('Por favor complete todos los campos requeridos para enviar la notificación.');
      return;
    }
    this.notificacionesService.sendNotification({
      type: this.notificationData.type!,
      targetType: this.notificationData.targetType!,
      recipients: this.notificationData.recipients!,
      subject: this.notificationData.subject,
      message: this.notificationData.message!,
      category: this.notificationData.category!,
      priority: this.notificationData.priority!,
      createdBy: 'currentUser' // This should be replaced with actual user info
    });
    this.showSuccessModal = true;
    this.resetForm();
    this.loadNotifications();
    this.loadStats();
  }

  resetForm(): void {
    this.notificationData = {
      targetType: 'individual',
      type: 'email',
      priority: 'medium',
      category: 'report',
      recipients: []
    };
    this.selectedTemplateId = '';
    this.searchQuery = '';
    this.filteredUsers = [...this.users];
  }

  closeSuccessModal(): void {
    this.showSuccessModal = false;
  }

  applyHistoryFilters(): void {
    this.filteredNotifications = this.notifications.filter(n => {
      return (
        (this.historyFilters.type ? n.type === this.historyFilters.type : true) &&
        (this.historyFilters.category ? n.category === this.historyFilters.category : true)
      );
    });
  }

  getNotificationTitle(notification: Notification): string {
    if (notification.subject) {
      return notification.subject;
    }
    if (notification.type === 'email') {
      return 'Correo Electrónico';
    }
    if (notification.type === 'platform') {
      return 'Notificación en Plataforma';
    }
    return 'Notificación';
  }
}
