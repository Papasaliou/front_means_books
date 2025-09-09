import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MagalDarouComponent } from './magal-darou.component';

describe('MagalDarouComponent', () => {
  let component: MagalDarouComponent;
  let fixture: ComponentFixture<MagalDarouComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MagalDarouComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MagalDarouComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
