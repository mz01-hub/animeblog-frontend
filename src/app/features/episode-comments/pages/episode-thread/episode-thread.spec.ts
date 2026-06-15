import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpisodeThread } from './episode-thread';

describe('EpisodeThread', () => {
  let component: EpisodeThread;
  let fixture: ComponentFixture<EpisodeThread>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EpisodeThread],
    }).compileComponents();

    fixture = TestBed.createComponent(EpisodeThread);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
