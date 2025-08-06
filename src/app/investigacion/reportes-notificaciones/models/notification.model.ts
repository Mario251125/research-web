export interface Notification {
  id?: string;
  type: 'email' | 'platform' | 'sms';
  targetType: 'individual' | 'group';
  subject?: string;
  message: string;
  recipients?: NotificationRecipient[];
  groupId?: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: string;
}

export interface NotificationRecipient {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface NotificationTemplate {
  id: string;
  name: string;
  description: string;
  type: 'email' | 'platform' | 'sms';
  subject?: string;
  message: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed';
  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: string;
}

export interface NotificationGroup {
  id: string;
  name: string;
  description: string;
  members: NotificationRecipient[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface NotificationStats {
  total: number;
  totalDelivered: number;
  totalRead: number;
  byType: {
    email?: number;
    platform?: number;
    sms?: number;
  };
  byCategory: {
    report?: number;
    alert?: number;
    reminder?: number;
    system?: number;
  };
  byPriority: {
    low?: number;
    medium?: number;
    high?: number;
  };
}
