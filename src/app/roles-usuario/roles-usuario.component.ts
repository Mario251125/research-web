import * as XLSX from 'xlsx';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PermissionService } from '../services/permission.service';
import { RoleService } from '../services/role.service';
import { Permission } from '../models/permission.model';
import { Role } from '../models/role.model';

@Component({
  selector: 'app-roles-usuario',
  templateUrl: './roles-usuario.component.html',
  styleUrls: ['./roles-usuario.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class RolesUsuarioComponent implements OnInit {
  activeTab: string = 'basic-info';

  roles: Role[] = [
    {
      id: 1,
      code: '00001',
      name: 'Administrador',
      description: 'Rol con todos los permisos',
      creationDate: '2023-01-01',
      status: 1
    },
    {
      id: 2,
      code: '00002',
      name: 'Usuario',
      description: 'Rol con permisos limitados',
      creationDate: '2023-02-01',
      status: 1
    }
  ];
  selectedRole: Role | null = null;

  allPermissions: Permission[] = [
    { id: 1, name: 'Permiso 1', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Información básica', endpoint: 'mostrar roles' },
    { id: 2, name: 'Permiso 2', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Información básica', endpoint: 'editar roles' },
    { id: 3, name: 'Permiso 3', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Información básica', endpoint: 'crear roles' },
    { id: 4, name: 'Permiso 4', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Asignación de Usuarios', endpoint: 'Asignar usuarios al rol' },
    { id: 5, name: 'Permiso 5', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Asignación de permisos', endpoint: 'asignar permisos' }
  ];
  assignedPermissions: Permission[] = [
    { id: 1, name: 'Permiso 1', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Información básica', endpoint: 'mostrar roles' },
    { id: 2, name: 'Permiso 2', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Información básica', endpoint: 'editar roles' }
  ];
  unassignedPermissions: Permission[] = [
    { id: 3, name: 'Permiso 3', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Información básica', endpoint: 'crear roles' },
    { id: 4, name: 'Permiso 4', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Asignación de Usuarios', endpoint: 'Asignar usuarios al rol' },
    { id: 5, name: 'Permiso 5', module: 'Seguridad', submodule: 'Gestión de roles', component: 'Asignación de permisos', endpoint: 'asignar permisos' }
  ];

  selectedUnassignedPermissions: Set<number> = new Set();
  selectedAssignedPermissions: Set<number> = new Set();

  filterStatus: string = '';
  filterCreationDate: string = '';
  filteredRoles: Role[] = [];

  filterUnassignedModule: string = '';
  filterUnassignedSubmodule: string = '';
  filterUnassignedComponent: string = '';
  filterUnassignedEndpoint: string = '';

  filterAssignedModule: string = '';
  filterAssignedSubmodule: string = '';
  filterAssignedComponent: string = '';
  filterAssignedEndpoint: string = '';

  showCreateRoleForm: boolean = false;

  // User assignment properties
  assignedUsers: any[] = [];
  unassignedUsers: any[] = [];
  selectedAssignedUsers: Set<string> = new Set();
  selectedUnassignedUsers: Set<string> = new Set();
  filterAssignedCedula: string = '';
  filterAssignedNombre: string = '';
  filterUnassignedCedula: string = '';
  filterUnassignedNombre: string = '';

  get filteredUnassignedPermissions(): Permission[] {
    return this.unassignedPermissions.filter(p =>
      (p.module || '').toLowerCase().includes(this.filterUnassignedModule.toLowerCase()) &&
      (p.submodule || '').toLowerCase().includes(this.filterUnassignedSubmodule.toLowerCase()) &&
      (p.component || '').toLowerCase().includes(this.filterUnassignedComponent.toLowerCase()) &&
      (p.endpoint || '').toLowerCase().includes(this.filterUnassignedEndpoint.toLowerCase())
    );
  }

  get filteredAssignedPermissions(): Permission[] {
    return this.assignedPermissions.filter(p =>
      (p.module || '').toLowerCase().includes(this.filterAssignedModule.toLowerCase()) &&
      (p.submodule || '').toLowerCase().includes(this.filterAssignedSubmodule.toLowerCase()) &&
      (p.component || '').toLowerCase().includes(this.filterAssignedComponent.toLowerCase()) &&
      (p.endpoint || '').toLowerCase().includes(this.filterAssignedEndpoint.toLowerCase())
    );
  }

  openCreateRoleForm(): void {
    this.showCreateRoleForm = true;
  }

  newRole = {
    code: '',
    creationDate: '',
    name: '',
    description: '',
    status: 1
  };

  constructor(
    private permissionService: PermissionService,
    private roleService: RoleService
  ) {}

  ngOnInit(): void {
    this.loadRoles();
    this.loadAllPermissions();
  }

  saveRole(): void {
    if (this.showCreateRoleForm) {
      this.roles.push({ ...this.newRole });
      this.showCreateRoleForm = false;
      this.selectRole(this.newRole as Role);
      this.setActiveTab('basic-info');
    } else if (this.selectedRole) {
      const index = this.roles.findIndex(role => role.code === this.selectedRole!.code);
      if (index !== -1) {
        this.roles[index] = { ...this.selectedRole };
      }
    }
  }

  cancelCreateRole(): void {
    this.showCreateRoleForm = false;
  }

  loadRoles(): void {
    this.roleService.getAll().subscribe({
      next: (response) => {
        if (response.status) {
          this.roles = response.data;
          this.filteredRoles = this.roles;
        }
      },
      error: (error) => {
        console.error('Error loading roles:', error);
      }
    });
  }

  loadAllPermissions(): void {
    this.permissionService.getAll().subscribe({
      next: (response) => {
        if (response.status) {
          this.allPermissions = response.data;
          this.updateUnassignedPermissions();
        }
      },
      error: (error) => {
        console.error('Error loading permissions:', error);
      }
    });
  }

  selectRole(role: Role): void {
    this.selectedRole = role;
    if (role.id) {
      this.loadAssignedPermissions(role.id);
      this.loadUsersForRole();
    }
    this.setActiveTab('permission-assignment');
  }

  loadAssignedPermissions(roleId: number): void {
    this.roleService.getById(roleId).subscribe({
      next: (response) => {
        if (response.status) {
          this.assignedPermissions = response.data.permissions || [];
          this.updateUnassignedPermissions();
        }
      },
      error: (error) => {
        console.error('Error loading assigned permissions:', error);
      }
    });
  }

  updateUnassignedPermissions(): void {
    if (!this.selectedRole) {
      this.unassignedPermissions = [];
      return;
    }
    const assignedIds = new Set(this.assignedPermissions.map(p => p.id).filter(id => id !== undefined));
    this.unassignedPermissions = this.allPermissions.filter(p => p.id !== undefined && !assignedIds.has(p.id));
  }

  toggleUnassignedPermissionSelection(permissionId: number | undefined, event: any): void {
    if (!permissionId) return;
    if (event.target.checked) {
      this.selectedUnassignedPermissions.add(permissionId);
    } else {
      this.selectedUnassignedPermissions.delete(permissionId);
    }
  }

  toggleAssignedPermissionSelection(permissionId: number | undefined, event: any): void {
    if (!permissionId) return;
    if (event.target.checked) {
      this.selectedAssignedPermissions.add(permissionId);
    } else {
      this.selectedAssignedPermissions.delete(permissionId);
    }
  }

  assignPermissions(): void {
    if (!this.selectedRole) return;
    const permissionIds = Array.from(this.selectedUnassignedPermissions);
    // TODO: Call backend API to assign permissions to role
    // For now, simulate assignment locally
    const permissionsToAssign = this.unassignedPermissions.filter(p => p.id !== undefined && permissionIds.includes(p.id));
    this.assignedPermissions = this.assignedPermissions.concat(permissionsToAssign);
    this.unassignedPermissions = this.unassignedPermissions.filter(p => p.id === undefined || !permissionIds.includes(p.id));
    this.selectedUnassignedPermissions.clear();
  }

  unassignPermissions(): void {
    if (!this.selectedRole) return;
    const permissionIds = Array.from(this.selectedAssignedPermissions);
    // TODO: Call backend API to unassign permissions from role
    // For now, simulate unassignment locally
    const permissionsToUnassign = this.assignedPermissions.filter(p => p.id !== undefined && permissionIds.includes(p.id));
    this.unassignedPermissions = this.unassignedPermissions.concat(permissionsToUnassign);
    this.assignedPermissions = this.assignedPermissions.filter(p => p.id === undefined || !permissionIds.includes(p.id));
    this.selectedAssignedPermissions.clear();
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  filterRoles(): void {
    this.filteredRoles = this.roles.filter(role => {
      // Filter by status
      let statusMatch = true;
      if (this.filterStatus) {
        const statusString = role.status === 1 ? 'Activo' : 'Inactivo';
        statusMatch = statusString === this.filterStatus;
      }

      // Filter by creation date
      let dateMatch = true;
      if (this.filterCreationDate) {
        dateMatch = role.creationDate === this.filterCreationDate;
      }

      return statusMatch && dateMatch;
    });
  }

  exportToExcel(): void {
    const worksheet = XLSX.utils.json_to_sheet(this.roles);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Roles');
    XLSX.writeFile(workbook, 'roles.xlsx');
  }

  // User assignment getters
  get filteredUnassignedUsers(): any[] {
    return this.unassignedUsers.filter(user =>
      (user.cedula || '').toLowerCase().includes(this.filterUnassignedCedula.toLowerCase()) &&
      (user.nombre || '').toLowerCase().includes(this.filterUnassignedNombre.toLowerCase())
    );
  }

  get filteredAssignedUsers(): any[] {
    return this.assignedUsers.filter(user =>
      (user.cedula || '').toLowerCase().includes(this.filterAssignedCedula.toLowerCase()) &&
      (user.nombre || '').toLowerCase().includes(this.filterAssignedNombre.toLowerCase())
    );
  }

  // User selection methods
  toggleUnassignedUserSelection(cedula: string, event: any): void {
    if (event.target.checked) {
      this.selectedUnassignedUsers.add(cedula);
    } else {
      this.selectedUnassignedUsers.delete(cedula);
    }
  }

  toggleAssignedUserSelection(cedula: string, event: any): void {
    if (event.target.checked) {
      this.selectedAssignedUsers.add(cedula);
    } else {
      this.selectedAssignedUsers.delete(cedula);
    }
  }

  assignUser(): void {
    if (!this.selectedRole) return;
    const selectedCedulas = Array.from(this.selectedUnassignedUsers);
    
    // Move selected users from unassigned to assigned
    const usersToAssign = this.unassignedUsers.filter(user => selectedCedulas.includes(user.cedula));
    this.assignedUsers = this.assignedUsers.concat(usersToAssign);
    this.unassignedUsers = this.unassignedUsers.filter(user => !selectedCedulas.includes(user.cedula));
    
    this.selectedUnassignedUsers.clear();
  }

  unassignUser(): void {
    if (!this.selectedRole) return;
    const selectedCedulas = Array.from(this.selectedAssignedUsers);
    
    // Move selected users from assigned to unassigned
    const usersToUnassign = this.assignedUsers.filter(user => selectedCedulas.includes(user.cedula));
    this.unassignedUsers = this.unassignedUsers.concat(usersToUnassign);
    this.assignedUsers = this.assignedUsers.filter(user => !selectedCedulas.includes(user.cedula));
    
    this.selectedAssignedUsers.clear();
  }

  // Load users when role is selected
  loadUsersForRole(): void {
    // Simulate loading users - in real implementation, this would call an API
    this.assignedUsers = [
      { cedula: '123456789', nombre: 'Juan Pérez' },
      { cedula: '987654321', nombre: 'María García' },
      { cedula: '555666777', nombre: 'Pedro Sánchez' }
    ];
    
    this.unassignedUsers = [
      { cedula: '111222333', nombre: 'Carlos López' },
      { cedula: '444555666', nombre: 'Ana Martínez' },
      { cedula: '777888999', nombre: 'Luis Rodríguez' }
    ];
  }
}
