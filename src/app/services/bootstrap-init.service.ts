import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class BootstrapInitService {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.initBootstrap();
    }
  }

  private initBootstrap(): void {
    if (this.isBrowser && typeof window !== 'undefined') {
      // Initialize immediately if DOM is ready, otherwise wait
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
          this.initializeBootstrapComponents();
        });
      } else {
        this.initializeBootstrapComponents();
      }
    }
  }

  private initializeBootstrapComponents(): void {
    if (this.isBrowser && typeof window !== 'undefined') {
      // Initialize all Bootstrap components
      this.initializeDropdowns();
      this.initializeCollapses();
    }
  }

  private initializeDropdowns(): void {
    if (this.isBrowser && typeof window !== 'undefined') {
      // Check if Bootstrap is available
      if (typeof (window as any).bootstrap !== 'undefined') {
        const dropdownElements = document.querySelectorAll('[data-bs-toggle="dropdown"]');
        dropdownElements.forEach(element => {
          try {
            const dropdown = (window as any).bootstrap.Dropdown.getInstance(element);
            if (!dropdown) {
              new (window as any).bootstrap.Dropdown(element);
            }
          } catch (e) {
            console.warn('Error initializing dropdown:', e);
          }
        });
      } else {
        // Fallback: use native Bootstrap if available via global
        const bootstrap = (window as any).Bootstrap || (window as any).bootstrap;
        if (bootstrap && bootstrap.Dropdown) {
          const dropdownElements = document.querySelectorAll('[data-bs-toggle="dropdown"]');
          dropdownElements.forEach(element => {
            try {
              new bootstrap.Dropdown(element);
            } catch (e) {
              console.warn('Error initializing dropdown:', e);
            }
          });
        }
      }
    }
  }

  private initializeCollapses(): void {
    if (this.isBrowser && typeof window !== 'undefined') {
      // Initialize Bootstrap collapses (for navbar toggler)
      if (typeof (window as any).bootstrap !== 'undefined') {
        const collapseElements = document.querySelectorAll('[data-bs-toggle="collapse"]');
        collapseElements.forEach(element => {
          try {
            const collapse = (window as any).bootstrap.Collapse.getInstance(element);
            if (!collapse) {
              new (window as any).bootstrap.Collapse(element);
            }
          } catch (e) {
            console.warn('Error initializing collapse:', e);
          }
        });
      }
    }
  }

  public refreshBootstrap(): void {
    if (this.isBrowser) {
      this.initializeBootstrapComponents();
    }
  }
}
