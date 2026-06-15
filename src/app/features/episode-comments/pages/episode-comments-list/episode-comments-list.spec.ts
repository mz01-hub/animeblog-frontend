import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpisodeCommentsList } from './episode-comments-list';

describe('EpisodeCommentsList', () => {
  let component: EpisodeCommentsList;
  let fixture: ComponentFixture<EpisodeCommentsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EpisodeCommentsList],
    }).compileComponents();

    fixture = TestBed.createComponent(EpisodeCommentsList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
