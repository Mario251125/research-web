import { Permission } from './permission.model';

export interface Role {
  id?: number;
  code: string;
  name: string;
  description?: string;
  status?: number;
  creationDate?: string;
  permissions?: Permission[];
}
