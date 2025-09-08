import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvalOpportuniteComponent } from './eval-opportunite.component';

describe('EvalOpportuniteComponent', () => {
  let component: EvalOpportuniteComponent;
  let fixture: ComponentFixture<EvalOpportuniteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvalOpportuniteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvalOpportuniteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
