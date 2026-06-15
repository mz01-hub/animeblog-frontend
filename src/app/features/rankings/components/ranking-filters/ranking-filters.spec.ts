import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RankingFilters } from './ranking-filters';

describe('RankingFilters', () => {
  let component: RankingFilters;
  let fixture: ComponentFixture<RankingFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RankingFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(RankingFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
