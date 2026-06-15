import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyAnimes } from './my-animes';

describe('MyAnimes', () => {
  let component: MyAnimes;
  let fixture: ComponentFixture<MyAnimes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyAnimes],
    }).compileComponents();

    fixture = TestBed.createComponent(MyAnimes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
