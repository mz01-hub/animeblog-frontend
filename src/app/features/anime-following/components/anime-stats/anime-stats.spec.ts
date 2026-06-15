import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimeStats } from './anime-stats';

describe('AnimeStats', () => {
  let component: AnimeStats;
  let fixture: ComponentFixture<AnimeStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimeStats],
    }).compileComponents();

    fixture = TestBed.createComponent(AnimeStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
