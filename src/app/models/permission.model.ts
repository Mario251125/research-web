export interface Permission {
  id?: number;
  name: string;
  description?: string;
  status?: number;
  createdAt?: Date;

  module?: string;
  submodule?: string;
  component?: string;
  endpoint?: string;
}
