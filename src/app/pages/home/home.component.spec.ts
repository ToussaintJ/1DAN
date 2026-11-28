import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let el: HTMLElement;

  const tileCount = () => el.querySelectorAll('app-tile').length;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HomeComponent] });
    fixture = TestBed.createComponent(HomeComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('renders every technique group', () => {
    expect(el.querySelectorAll('app-group').length).toBe(7);
    expect(tileCount()).toBeGreaterThan(80);
  });

  it('filters tiles when typing in the search box (OnPush)', fakeAsync(() => {
    const input = el.querySelector<HTMLInputElement>('input')!;
    input.value = 'harai-goshi';
    input.dispatchEvent(new Event('input'));
    tick(250); // search is debounced by 200 ms
    fixture.detectChanges();

    const names = Array.from(el.querySelectorAll('app-tile .jp')).map((n) => n.textContent);
    expect(names).toContain('Harai-goshi');
    expect(tileCount()).toBeLessThan(5);
  }));

  it('shows the empty state when nothing matches', fakeAsync(() => {
    const input = el.querySelector<HTMLInputElement>('input')!;
    input.value = 'zzz-no-match';
    input.dispatchEvent(new Event('input'));
    tick(250);
    fixture.detectChanges();

    expect(tileCount()).toBe(0);
    expect(el.textContent).toContain('Aucune technique trouvée');
  }));

  it('filters by dan level', () => {
    const select = el.querySelector<HTMLSelectElement>('select')!;
    select.value = '3e dan';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const chips = Array.from(el.querySelectorAll('.chip.dan')).map((c) => c.textContent?.trim());
    expect(chips.length).toBeGreaterThan(0);
    expect(new Set(chips)).toEqual(new Set(['3e dan']));
  });
});
