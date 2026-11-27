import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsKitsune } from './details-kitsune';

describe('DetailsKitsune', () => {
  let component: DetailsKitsune;
  let fixture: ComponentFixture<DetailsKitsune>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsKitsune],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsKitsune);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
