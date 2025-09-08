import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaisieOpportuniteComponent } from './saisie-opportunite.component';

describe('SaisieOpportuniteComponent', () => {
  let component: SaisieOpportuniteComponent;
  let fixture: ComponentFixture<SaisieOpportuniteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaisieOpportuniteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaisieOpportuniteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
