import { TestBed } from '@angular/core/testing';

import { Sparkline } from './sparkline';

async function render(data: number[]) {
  const fixture = TestBed.createComponent(Sparkline);
  fixture.componentRef.setInput('data', data);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Sparkline', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [Sparkline] }).compileComponents(),
  );

  it('renders an empty-state message when all values are zero', async () => {
    const host = await render([0, 0, 0]);
    expect(host.querySelector('.sparkline-empty')?.textContent).toContain('Aucune activité');
    expect(host.querySelector('svg')).toBeNull();
  });

  it('renders an empty-state message when the array is empty', async () => {
    const host = await render([]);
    expect(host.querySelector('.sparkline-empty')).not.toBeNull();
  });

  it('renders an SVG polyline with one point per data item', async () => {
    const host = await render([10, 20, 30, 40]);
    expect(host.querySelector('svg')).not.toBeNull();
    expect(host.querySelectorAll('circle')).toHaveLength(4);
  });
});
