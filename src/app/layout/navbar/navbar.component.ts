import { Component, HostListener, ElementRef } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { ModuleSelectionService } from '../../services/module-selection.service';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  showNavbar: boolean = true;
  showNotifications: boolean = false;
  isHamburgerMenuOpen: boolean = false;
  isRoleDropdownOpen: boolean = false;

  notifications = [
    { id: 1, message: 'Sistema actualizado correctamente.', time: 'Hace 5 minutos' },
    { id: 2, message: 'Nuevo usuario registrado.', time: 'Hace 10 minutos' },
    { id: 3, message: 'Backup realizado con éxito.', time: 'Hace 1 hora' }
  ];

  constructor(
    private router: Router,
    private moduleSelectionService: ModuleSelectionService,
    private authService: AuthService,
    private elementRef: ElementRef
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.showNavbar = event.url !== '/login';
      });
  }

  navigateTo(route: string): void {
    if (route === 'login') {
      // Abrir SGD en una pestaña nueva
      window.open('https://fusm.sanmartin.edu.co/', '_blank');
      return;
    }

    // Mapear claves del menú a rutas reales
    let actualRoute = route;
    if (route === 'investigacion') {
      actualRoute = '/apertura-convocatoria';
    } else if (route === 'extension') {
      // 🔁 CAMBIO: enviar al módulo nuevo lazy-loaded
      actualRoute = '/extension';
    }

    // Guardar selección de módulo (afecta el sidebar)
    this.moduleSelectionService.setSelectedModule(route);

    // Navegar
    this.router.navigate([actualRoute]);
  }

  openRoleChangeModal() {
    this.router.navigate(['/roles-usuario']);
  }

  logout() {
    this.router.navigate(['/login']);
  }

  changeRole(role: string): void {
    console.log('Changing role to:', role);
    this.router.navigate(['/roles-usuario']);
  }

  closeAllDropdowns(): void {
    this.isHamburgerMenuOpen = false;
    this.showNotifications = false;
    this.isRoleDropdownOpen = false;
  }

  toggleHamburgerMenu(): void {
    this.closeAllDropdowns();
    this.isHamburgerMenuOpen = !this.isHamburgerMenuOpen;
  }

  toggleNotifications(): void {
    this.closeAllDropdowns();
    this.showNotifications = !this.showNotifications;
  }

  toggleRoleDropdown(): void {
    this.closeAllDropdowns();
    this.isRoleDropdownOpen = !this.isRoleDropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedInsideNavbar = this.elementRef.nativeElement.contains(target);

    if (!clickedInsideNavbar) {
      this.closeAllDropdowns();
      return;
    }

    const clickedToggle = target.closest('.btn-hamburger, .btn-notifications, .btn-user-role');
    if (!clickedToggle) {
      this.closeAllDropdowns();
    }
  }
}
