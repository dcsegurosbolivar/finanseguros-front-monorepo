import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignPromissoryComponent } from './sign-promissory.component';

describe('SignPromissoryComponent', () => {
  let component: SignPromissoryComponent;
  let fixture: ComponentFixture<SignPromissoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignPromissoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignPromissoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
