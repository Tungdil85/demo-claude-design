import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RelayService } from '@features/relay';
import { RelayManagerPage } from './relay-manager-page';

describe('RelayManagerPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RelayManagerPage],
      providers: [provideRouter([]), RelayService],
    }).compileComponents();
  });

  it('mounts without errors', () => {
    const fixture = TestBed.createComponent(RelayManagerPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the sidebar, topbar and the three workspace panels', async () => {
    const fixture = TestBed.createComponent(RelayManagerPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('app-sidebar')).not.toBeNull();
    expect(host.querySelector('app-topbar')).not.toBeNull();
    expect(host.querySelector('app-relay-list')).not.toBeNull();
    expect(host.querySelector('app-france-map')).not.toBeNull();
    expect(host.querySelector('app-relay-detail')).not.toBeNull();
  });

  it('loads relays from the service into the list', async () => {
    const fixture = TestBed.createComponent(RelayManagerPage);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('.rl-row');
    expect(rows.length).toBeGreaterThan(0);
  });
});
