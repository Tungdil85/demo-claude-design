import { TestBed } from '@angular/core/testing';

import { RelayStatus } from '../../enums/relay-status.enum';
import { StatusPill } from './status-pill';

async function render(status: RelayStatus, large = false) {
  const fixture = TestBed.createComponent(StatusPill);
  fixture.componentRef.setInput('status', status);
  fixture.componentRef.setInput('large', large);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('StatusPill', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [StatusPill] }).compileComponents(),
  );

  it('renders the "Ouvert" label for the open status', async () => {
    const f = await render(RelayStatus.Open);
    expect((f.nativeElement as HTMLElement).textContent).toContain('Ouvert');
  });

  it('renders the "Saturé" label for the full status', async () => {
    const f = await render(RelayStatus.Full);
    expect((f.nativeElement as HTMLElement).textContent).toContain('Saturé');
  });

  it('renders the "Fermé" label for the closed status', async () => {
    const f = await render(RelayStatus.Closed);
    expect((f.nativeElement as HTMLElement).textContent).toContain('Fermé');
  });

  it('applies the "lg" modifier class when large is true', async () => {
    const f = await render(RelayStatus.Open, true);
    expect((f.nativeElement as HTMLElement).querySelector('.status-pill.lg')).not.toBeNull();
  });
});
