import { TestBed } from '@angular/core/testing';

import { CapacityBar } from './capacity-bar';

async function render(value: number, max: number) {
  const fixture = TestBed.createComponent(CapacityBar);
  fixture.componentRef.setInput('value', value);
  fixture.componentRef.setInput('max', max);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement.querySelector('.cap-fill') as HTMLElement;
}

describe('CapacityBar', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [CapacityBar] }).compileComponents(),
  );

  it('uses the green color below 80%', async () => {
    const fill = await render(50, 100);
    expect(fill.style.background).toContain('rgb(0, 62, 61)'); // #003E3D
    expect(fill.style.width).toBe('50%');
  });

  it('uses the warning color between 80% and 95%', async () => {
    const fill = await render(85, 100);
    expect(fill.style.background).toContain('rgb(255, 150, 2)'); // #ff9602
  });

  it('uses the red color at or above 95%', async () => {
    const fill = await render(96, 100);
    expect(fill.style.background).toContain('rgb(129, 0, 56)'); // #810038
  });

  it('caps the bar at 100% when value exceeds max', async () => {
    const fill = await render(150, 100);
    expect(fill.style.width).toBe('100%');
  });

  it('renders 0% when max is 0', async () => {
    const fill = await render(0, 0);
    expect(fill.style.width).toBe('0%');
  });
});
