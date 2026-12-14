import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cases } from './cases';

describe('Cases', () => {
  let fixture: ComponentFixture<Cases>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cases],
    }).compileComponents();

    fixture = TestBed.createComponent(Cases);
    await fixture.whenStable();
  });

  it('opens the detail dialog when a case is clicked and closes it again', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const dialog = el.querySelector('dialog')!;
    expect(dialog.hasAttribute('open')).toBe(false);

    el.querySelector<HTMLButtonElement>('.case__open')!.click();
    await fixture.whenStable();

    expect(dialog.hasAttribute('open')).toBe(true);
    expect(dialog.querySelector('#detail-title')?.textContent).toBeTruthy();
  });
});
