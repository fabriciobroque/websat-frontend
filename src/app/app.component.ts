import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <header class="navbar">
      <div class="navbar__inner">
        <a routerLink="/tasks" class="navbar__brand">
          <span class="navbar__icon">✓</span>
          <span>Task Manager</span>
        </a>
        <nav class="navbar__nav">
          <a routerLink="/tasks" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="navbar__link">
            Lista
          </a>
          <a routerLink="/tasks/new" routerLinkActive="active" class="navbar__link">
            Nova tarefa
          </a>
        </nav>
      </div>
    </header>
    <main class="main">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #0f766e 0%, #0d5d57 100%);
      box-shadow: 0 4px 6px -1px rgba(15, 118, 110, 0.2);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .navbar__inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0.875rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .navbar__brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: white;
      text-decoration: none;
      font-weight: 700;
      font-size: 1.25rem;
      letter-spacing: -0.02em;
      transition: opacity 0.2s;
    }

    .navbar__brand:hover {
      opacity: 0.9;
    }

    .navbar__icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background: rgba(255,255,255,0.2);
      border-radius: 8px;
      font-size: 1rem;
    }

    .navbar__nav {
      display: flex;
      gap: 0.25rem;
    }

    @media (max-width: 480px) {
      .navbar__inner {
        padding: 0.75rem 1rem;
      }
      .navbar__brand {
        font-size: 1.1rem;
      }
      .navbar__link {
        padding: 0.4rem 0.75rem;
        font-size: 0.85rem;
      }
    }

    .navbar__link {
      padding: 0.5rem 1rem;
      color: rgba(255,255,255,0.9);
      text-decoration: none;
      font-weight: 500;
      font-size: 0.9rem;
      border-radius: 8px;
      transition: all 0.2s;
    }

    .navbar__link:hover {
      background: rgba(255,255,255,0.15);
      color: white;
    }

    .navbar__link.active {
      background: rgba(255,255,255,0.25);
      color: white;
    }

    .main {
      min-height: calc(100vh - 60px);
    }
  `]
})
export class AppComponent {}
