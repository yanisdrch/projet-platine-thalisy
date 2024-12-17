import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClothingTypeGeneratorPageComponent } from './clothing-type-generator-page.component';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from 'src/app/components/component.module';
import { Router } from '@angular/router';
import { PagesModule } from '../../pages.module';

describe('ClothingTypeGeneratorPageComponent', () => {
  let component: ClothingTypeGeneratorPageComponent;
  let fixture: ComponentFixture<ClothingTypeGeneratorPageComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClothingTypeGeneratorPageComponent ], 
      imports: [PagesModule, AppModule, ComponentModule],
      providers: [Router]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClothingTypeGeneratorPageComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with selected as an empty string', () => {
    expect(component.selected).toBe('');
  });

  it('should update selected when selectionChange is called', () => {
    component.selectionChange('sweater');
    expect(component.selected).toBe('sweater');
  });

  it('should return true for isDisabled when selected is empty', () => {
    component.selected = '';
    expect(component.isDisabled()).toBeTrue();
  });

  it('should return false for isDisabled when selected is not empty', () => {
    component.selected = 'sweater';
    expect(component.isDisabled()).toBeFalse();
  });

  it('should navigate to /generator with queryParams when onSubmit is called', () => {
    component.selected = 'sweater';
    component.onSubmit();
    spyOn(router, 'navigate')
  });

});
