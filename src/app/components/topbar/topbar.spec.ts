import { TestBed } from '@angular/core/testing';

import { Topbar } from './topbar';

async function render(over: Partial<{
  title: string; breadcrumb: string; breadcrumbLeaf: string;
  search: string; searchPlaceholder: string;
}> = {}) {
  const fixture = TestBed.createComponent(Topbar);
  fixture.componentRef.setInput('title', over.title ?? 'Title');
  fixture.componentRef.setInput('breadcrumb', over.breadcrumb ?? '');
  fixture.componentRef.setInput('breadcrumbLeaf', over.breadcrumbLeaf ?? '');
  fixture.componentRef.setInput('search', over.search ?? '');
  fixture.componentRef.setInput('searchPlaceholder', over.searchPlaceholder ?? 'Rechercher…');
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('Topbar', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [Topbar] }).compileComponents(),
  );

  it('renders the title in an h1', async () => {
    const f = await render({ title: 'Points relais' });
    expect(f.nativeElement.querySelector('h1.tb-title')?.textContent).toContain('Points relais');
  });

  it('emits searchChange on input', async () => {
    const f = await render();
    let emitted: string | undefined;
    f.componentInstance.searchChange.subscribe((v) => (emitted = v));

    const input = f.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = 'hello';
    input.dispatchEvent(new Event('input'));
    expect(emitted).toBe('hello');
  });

  it('shows the clear button only when search is non-empty', async () => {
    const empty = await render({ search: '' });
    expect(empty.nativeElement.querySelector('.tb-clear')).toBeNull();

    const filled = await render({ search: 'foo' });
    expect(filled.nativeElement.querySelector('.tb-clear')).not.toBeNull();
  });

  it('emits an empty string when the clear button is clicked', async () => {
    const f = await render({ search: 'foo' });
    let emitted: string | undefined;
    f.componentInstance.searchChange.subscribe((v) => (emitted = v));

    (f.nativeElement.querySelector('.tb-clear') as HTMLButtonElement).click();
    expect(emitted).toBe('');
  });
});
