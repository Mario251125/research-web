import { Component, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

import { FormsModule } from '@angular/forms';

declare var grecaptcha: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  cedula: string = '';
  password: string = '';
  // Removed captchaToken and recaptchaWidgetId as reCaptcha is removed
  showRecovery: boolean = false;
  recoveryEmail: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Clear user and isAdmin on login component init to show login form
      localStorage.removeItem('user');
      localStorage.removeItem('isAdmin');

      // Removed reCAPTCHA rendering as per request
    }
  }

  onSubmit(): void {
    // Removed captchaToken check as reCaptcha is removed
    const success = this.authService.loginManual(this.cedula, this.password);
    if (!success) {
      alert('Cédula o contraseña inválidos');
    } else {
      if (this.cedula === '123456789') {
        this.router.navigate(['/welcome-investigador']);
      } else {
        this.router.navigate(['/welcome']);
      }
    }
  }

  forgotPassword(): void {
    this.showRecovery = true;
  }

  closeRecovery(): void {
    this.showRecovery = false;
    this.recoveryEmail = '';
  }

  submitRecovery(): void {
    alert('Funcionalidad de recuperación de contraseña no implementada. Email: ' + this.recoveryEmail);
  }
}
