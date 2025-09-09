import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CauseriesComponent } from './causeries.component';

describe('CauseriesComponent', () => {
  let component: CauseriesComponent;
  let fixture: ComponentFixture<CauseriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CauseriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CauseriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
