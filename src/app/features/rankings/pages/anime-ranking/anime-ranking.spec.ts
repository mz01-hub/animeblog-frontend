import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimeRanking } from './anime-ranking';

describe('AnimeRanking', () => {
  let component: AnimeRanking;
  let fixture: ComponentFixture<AnimeRanking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimeRanking],
    }).compileComponents();

    fixture = TestBed.createComponent(AnimeRanking);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
