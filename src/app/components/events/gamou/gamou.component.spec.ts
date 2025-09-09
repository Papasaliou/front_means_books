import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GamouComponent } from './gamou.component';

describe('GamouComponent', () => {
  let component: GamouComponent;
  let fixture: ComponentFixture<GamouComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GamouComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GamouComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
