import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePageComponent } from './home-page.component';
import { Router } from '@angular/router';
import { AppModule } from 'src/app/app.module';

describe('HomePageComponent', () => {
  let component: HomePageComponent;
  let fixture: ComponentFixture<HomePageComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HomePageComponent ], 
      imports: [AppModule],
      providers: [Router]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomePageComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should go to generator', () => {
    spyOn(router, 'navigate')
    component.goToGenerator()
    expect(router.navigate).toHaveBeenCalledWith(['/generator-clothing-type'])
  });

  it('should go to shared patterns', () => {
    spyOn(router, 'navigate')
    component.goToSharedPatterns()
    expect(router.navigate).toHaveBeenCalledWith(['/shared'])
  });
});
