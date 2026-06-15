import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpoilerToggle } from './spoiler-toggle';

describe('SpoilerToggle', () => {
  let component: SpoilerToggle;
  let fixture: ComponentFixture<SpoilerToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpoilerToggle],
    }).compileComponents();

    fixture = TestBed.createComponent(SpoilerToggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
