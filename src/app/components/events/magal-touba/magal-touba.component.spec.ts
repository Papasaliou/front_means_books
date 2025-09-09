import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagalToubaComponent } from './magal-touba.component';

describe('MagalToubaComponent', () => {
  let component: MagalToubaComponent;
  let fixture: ComponentFixture<MagalToubaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MagalToubaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MagalToubaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
