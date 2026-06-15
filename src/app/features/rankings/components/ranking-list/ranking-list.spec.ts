import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RankingList } from './ranking-list';

describe('RankingList', () => {
  let component: RankingList;
  let fixture: ComponentFixture<RankingList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RankingList],
    }).compileComponents();

    fixture = TestBed.createComponent(RankingList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
