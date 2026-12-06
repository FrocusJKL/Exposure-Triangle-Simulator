import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PLANNED_MODULES } from '@studio/module-registry';
import { StudioPage } from './studio.page';

describe('StudioPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudioPage],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    }).compileComponents();
  });

  function createPage(): HTMLElement {
    const fixture = TestBed.createComponent(StudioPage);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('introduces the studio and links to the exposure triangle', () => {
    const element = createPage();
    const hero = element.querySelector('h1');
    const availableLink = element.querySelector<HTMLAnchorElement>('.module-card--available');

    expect(hero?.textContent?.trim()).toBeTruthy();
    expect(availableLink?.getAttribute('href')).toContain('/exposure-triangle');
  });

  it('presents every planned module without dead links', () => {
    const element = createPage();
    const plannedCards = element.querySelectorAll('.module-card--planned');

    expect(plannedCards.length).toBe(PLANNED_MODULES.length);
    expect(element.querySelectorAll('.module-card--planned a').length).toBe(0);
  });
});
