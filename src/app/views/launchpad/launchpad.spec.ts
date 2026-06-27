import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Launchpad } from './launchpad';

describe('Launchpad', () => {
  let component: Launchpad;
  let fixture: ComponentFixture<Launchpad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Launchpad],
    }).compileComponents();

    fixture = TestBed.createComponent(Launchpad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
