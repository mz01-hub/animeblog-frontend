import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactionButtons } from './reaction-buttons';

describe('ReactionButtons', () => {
  let component: ReactionButtons;
  let fixture: ComponentFixture<ReactionButtons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactionButtons],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactionButtons);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
