import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharacterRanking } from './character-ranking';

describe('CharacterRanking', () => {
  let component: CharacterRanking;
  let fixture: ComponentFixture<CharacterRanking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterRanking],
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterRanking);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
