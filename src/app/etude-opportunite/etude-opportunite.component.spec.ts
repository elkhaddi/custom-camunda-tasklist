import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtudeOpportuniteComponent } from './etude-opportunite.component';

describe('EtudeOpportuniteComponent', () => {
  let component: EtudeOpportuniteComponent;
  let fixture: ComponentFixture<EtudeOpportuniteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtudeOpportuniteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EtudeOpportuniteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
