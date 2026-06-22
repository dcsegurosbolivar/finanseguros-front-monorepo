import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MuricComponent } from './muric.component';

describe('MuricComponent', () => {
  let component: MuricComponent;
  let fixture: ComponentFixture<MuricComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MuricComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MuricComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
