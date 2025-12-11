import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterKupacComponent } from './register-kupac.component';

describe('RegisterKupacComponent', () => {
  let component: RegisterKupacComponent;
  let fixture: ComponentFixture<RegisterKupacComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegisterKupacComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterKupacComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
