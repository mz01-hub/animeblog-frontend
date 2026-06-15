import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupHeader } from './group-header';

describe('GroupHeader', () => {
  let component: GroupHeader;
  let fixture: ComponentFixture<GroupHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(GroupHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
