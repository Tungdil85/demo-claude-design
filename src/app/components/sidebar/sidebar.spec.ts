import { TestBed } from '@angular/core/testing';

import { Sidebar } from './sidebar';

async function render(active = 'relays') {
  const fixture = TestBed.createComponent(Sidebar);
  fixture.componentRef.setInput('active', active);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Sidebar', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [Sidebar] }).compileComponents(),
  );

  it('renders the brand name "Relay Manager"', async () => {
    const host = await render();
    expect(host.querySelector('.sb-brand-name')?.textContent).toContain('Relay');
    expect(host.querySelector('.sb-brand-sub')?.textContent).toContain('Manager');
  });

  it('renders all 7 nav items', async () => {
    const host = await render();
    expect(host.querySelectorAll('.sb-item')).toHaveLength(7);
  });

  it('marks the matching nav item as active', async () => {
    const host = await render('parcels');
    const active = host.querySelector('.sb-item.active');
    expect(active?.textContent).toContain('Colis');
  });

  it('shows the badge on the relays item only', async () => {
    const host = await render();
    const badges = host.querySelectorAll('.sb-badge');
    expect(badges).toHaveLength(1);
    expect(badges[0].textContent).toBe('15');
  });
});
