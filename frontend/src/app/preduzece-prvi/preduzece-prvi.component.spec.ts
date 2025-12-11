import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreduzecePrviComponent } from './preduzece-prvi.component';

describe('PreduzecePrviComponent', () => {
  let component: PreduzecePrviComponent;
  let fixture: ComponentFixture<PreduzecePrviComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreduzecePrviComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PreduzecePrviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
