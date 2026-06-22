import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinancingOptionsComponent } from './financing-options.component';

describe('FinancingOptionsComponent', () => {
  let component: FinancingOptionsComponent;
  let fixture: ComponentFixture<FinancingOptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancingOptionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinancingOptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
