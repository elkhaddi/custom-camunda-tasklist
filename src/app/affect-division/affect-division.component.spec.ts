import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffectDivisionComponent } from './affect-division.component';

describe('AffectDivisionComponent', () => {
  let component: AffectDivisionComponent;
  let fixture: ComponentFixture<AffectDivisionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AffectDivisionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AffectDivisionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
