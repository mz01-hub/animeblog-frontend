import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupPosts } from './group-posts';

describe('GroupPosts', () => {
  let component: GroupPosts;
  let fixture: ComponentFixture<GroupPosts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupPosts],
    }).compileComponents();

    fixture = TestBed.createComponent(GroupPosts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
