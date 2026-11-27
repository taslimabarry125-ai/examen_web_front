import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeKitsunes } from './liste-kitsunes';

describe('ListeKitsunes', () => {
  let component: ListeKitsunes;
  let fixture: ComponentFixture<ListeKitsunes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeKitsunes],
    }).compileComponents();

    fixture = TestBed.createComponent(ListeKitsunes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
