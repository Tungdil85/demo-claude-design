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
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly active = input<string>('relays');
  protected readonly items = NAV_ITEMS;
}
