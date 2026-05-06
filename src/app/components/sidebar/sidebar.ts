import { ChangeDetectionStrategy, Component, input } from '@angular/core';

interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Tableau de bord', icon: 'M3 12 L12 4 L21 12 L21 20 L3 20 Z' },
  { id: 'relays', label: 'Points relais', icon: 'M12 3 L20 7 L20 17 L12 21 L4 17 L4 7 Z M4 7 L12 11 L20 7 M12 11 L12 21', badge: '15' },
  { id: 'parcels', label: 'Colis', icon: 'M3 7 L12 3 L21 7 L21 17 L12 21 L3 17 Z M3 7 L12 11 L21 7 M12 11 L12 21' },
  { id: 'tours', label: 'Tournées', icon: 'M5 18 C5 14, 9 11, 12 11 C15 11, 19 14, 19 18 M12 11 L12 6 M9 6 L15 6' },
  { id: 'ops', label: 'Opérateurs', icon: 'M12 11 C14 11, 15 9, 15 7 C15 5, 14 3, 12 3 C10 3, 9 5, 9 7 C9 9, 10 11, 12 11 Z M5 21 C5 17, 8 14, 12 14 C16 14, 19 17, 19 21' },
  { id: 'reports', label: 'Rapports', icon: 'M5 3 L17 3 L19 5 L19 21 L5 21 Z M9 9 L15 9 M9 13 L15 13 M9 17 L13 17' },
  { id: 'settings', label: 'Paramètres', icon: 'M12 9 C13.6 9, 15 10.4, 15 12 C15 13.6, 13.6 15, 12 15 C10.4 15, 9 13.6, 9 12 C9 10.4, 10.4 9, 12 9 Z M12 3 L13 6 L16 5 L17 8 L20 9 L19 12 L20 15 L17 16 L16 19 L13 18 L12 21 L11 18 L8 19 L7 16 L4 15 L5 12 L4 9 L7 8 L8 5 L11 6 Z' },
];

@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="sidebar" aria-label="Navigation principale">
      <div class="sb-brand">
        <div class="sb-logo">
          <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
            <path d="M16 4 L26 9 L26 22 L16 28 L6 22 L6 9 Z" stroke="#AB79FF" stroke-width="1.8" />
            <path d="M6 9 L16 14 L26 9 M16 14 L16 28" stroke="#AB79FF" stroke-width="1.8" />
            <circle cx="16" cy="14" r="2" fill="#AB79FF" />
          </svg>
        </div>
        <div class="sb-brand-text">
          <div class="sb-brand-name">Relay</div>
          <div class="sb-brand-sub">Manager</div>
        </div>
      </div>
      <ul class="sb-nav">
        @for (it of items; track it.id) {
          <li class="sb-item" [class.active]="it.id === active()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path [attr.d]="it.icon"></path>
            </svg>
            <span>{{ it.label }}</span>
            @if (it.badge) {
              <span class="sb-badge">{{ it.badge }}</span>
            }
          </li>
        }
      </ul>
      <div class="sb-foot">
        <div class="sb-user">
          <div class="sb-avatar">CL</div>
          <div class="sb-user-info">
            <div class="sb-user-name">Camille Lefranc</div>
            <div class="sb-user-role">Opérateur logistique</div>
          </div>
        </div>
      </div>
    </nav>
  `,
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly active = input<string>('relays');
  protected readonly items = NAV_ITEMS;
}
