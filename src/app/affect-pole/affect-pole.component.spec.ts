import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffectPoleComponent } from './affect-pole.component';

describe('AffectPoleComponent', () => {
  let component: AffectPoleComponent;
  let fixture: ComponentFixture<AffectPoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AffectPoleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AffectPoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
