import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';
import { BootstrapInitService } from './services/bootstrap-init.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, NavbarComponent, CommonModule, RouterModule, NgIf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'research-sanmartin';
  showLayout = true;

  constructor(
    private router: Router,
    private bootstrapInitService: BootstrapInitService
  ) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.showLayout = event.url !== '/login' && event.url !== '/welcome-investigador' && event.url !== '/welcome';
    });
  }

  ngOnInit(): void {
    // Bootstrap components are already initialized in the service constructor
    // We can refresh them if needed when navigation changes
    this.bootstrapInitService.refreshBootstrap();
  }
}
