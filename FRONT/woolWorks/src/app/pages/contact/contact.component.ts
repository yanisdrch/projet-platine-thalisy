import { Component, ViewEncapsulation } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Contact } from 'src/app/models/contact.model';
import { ContactService } from 'src/app/services/contact.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ContactComponent {
  contact: Contact = {
    email: "",
    object: "",
    content: "",
    name: "", 
    username: ""
  }
  
  listObject: string[] = [
    "contact.object.generator",
    "contact.object.sharing"
  ]
  emailFormControl = new FormControl('', [Utils.customEmailValidator(), Validators.required]);
  messageFormControl = new FormControl('', [Validators.required])
  objectFormControl = new FormControl('', [Validators.required])
  nameFormControl = new FormControl('', [Validators.required])
  usernameFormControl = new FormControl('', [Validators.required])
  isLoading = false;

  constructor(private contactService: ContactService, private snackBarService: SnackBarService) {}

  sendMessage() {
    this.isLoading = false;
    this.contactService.sendEmail(this.contact).subscribe(() => {
      this.snackBarService.openSnackBarSuccess('contact.sent');
      this.isLoading = false;
    });
  }

  get isDisabled(): boolean {
    return this.emailFormControl.invalid || 
           this.messageFormControl.invalid || 
           this.objectFormControl.invalid || 
           this.nameFormControl.invalid || 
           this.usernameFormControl.invalid;
  }
  
}
