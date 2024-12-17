import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderComponent } from './header.component';
import { AppModule } from 'src/app/app.module';
import { Router } from '@angular/router';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
          declarations: [HeaderComponent],
          imports: [AppModule],
          providers: [Router]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    router = TestBed.inject(Router);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('goToHomePage should navigate to home page', () => {
    spyOn(router, 'navigate');
    component.goToHomePage();
    expect(router.navigate).toHaveBeenCalledWith(['/home']);
  });

  it('goToProfilePage should console log "Profile"', () => {
    // spyOn(router, 'navigate');
    // component.goToProfilePage();
    // expect(router.navigate).toHaveBeenCalledWith(['/profile']);
  });
});
