import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactComponent } from './contact.component';
import { AppModule } from 'src/app/app.module';
import { ContactService } from 'src/app/services/contact.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { of } from 'rxjs';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let contactService: ContactService;
  let snackBar: SnackBarService; 

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactComponent],
      imports: [AppModule],
      providers: [
        ContactService,
        SnackBarService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    contactService = TestBed.inject(ContactService);
    snackBar = TestBed.inject(SnackBarService)
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should disable the button if the form is invalid', () => {
    component.emailFormControl.setValue('');
    component.messageFormControl.setValue('');
    component.objectFormControl.setValue('');
    component.nameFormControl.setValue('');
    component.usernameFormControl.setValue('');
    expect(component.isDisabled()).toBeTrue();
  });

  it('should disable the button if the form is invalid', () => {
    component.emailFormControl.setValue('');
    component.messageFormControl.setValue('message');
    component.objectFormControl.setValue('object');
    component.nameFormControl.setValue('name');
    component.usernameFormControl.setValue('username');
    expect(component.isDisabled()).toBeTrue();
  });

  it('should disable the button if the form is invalid', () => {
    component.emailFormControl.setValue('test');
    component.messageFormControl.setValue('message');
    component.objectFormControl.setValue('object');
    component.nameFormControl.setValue('name');
    component.usernameFormControl.setValue('username');
    expect(component.isDisabled()).toBeTrue();
  });

  it('should disable the button if the form is invalid', () => {
    component.emailFormControl.setValue('email@email.com');
    component.messageFormControl.setValue('');
    component.objectFormControl.setValue('object');
    component.nameFormControl.setValue('name');
    component.usernameFormControl.setValue('username');
    expect(component.isDisabled()).toBeTrue();
  });

  it('should disable the button if the form is invalid', () => {
    component.emailFormControl.setValue('email@email.com');
    component.messageFormControl.setValue('message');
    component.objectFormControl.setValue('');
    component.nameFormControl.setValue('name');
    component.usernameFormControl.setValue('username');
    expect(component.isDisabled()).toBeTrue();
  });

  it('should disable the button if the form is invalid', () => {
    component.emailFormControl.setValue('email@email.com');
    component.messageFormControl.setValue('message');
    component.objectFormControl.setValue('object');
    component.nameFormControl.setValue('');
    component.usernameFormControl.setValue('username');
    expect(component.isDisabled()).toBeTrue();
  });

  it('should disable the button if the form is invalid', () => {
    component.emailFormControl.setValue('email@email.com');
    component.messageFormControl.setValue('message');
    component.objectFormControl.setValue('object');
    component.nameFormControl.setValue('name');
    component.usernameFormControl.setValue('');
    expect(component.isDisabled()).toBeTrue();
  });


  it('should enable the button if the form is valid', () => {
    component.emailFormControl.setValue('email@email.com');
    component.messageFormControl.setValue('message');
    component.objectFormControl.setValue('object');
    component.nameFormControl.setValue('name');
    component.usernameFormControl.setValue('username');
    expect(component.isDisabled()).toBeFalse();
  });

  it('should call sendEmail in sendMessage', () => {
    spyOn(contactService, 'sendEmail').and.returnValue(of({}));
    spyOn(snackBar, 'openSnackBarSuccess').and.callThrough();
    component.sendMessage();
    expect(contactService.sendEmail).toHaveBeenCalled();
    expect(snackBar.openSnackBarSuccess).toHaveBeenCalled();
  });
});
