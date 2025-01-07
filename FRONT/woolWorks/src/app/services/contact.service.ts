import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environements/environment';
import { Contact } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor(private http: HttpClient) { }

  URL = environment.apiURL + "contact";

  sendEmail(contact: Contact) {
    return this.http.post(`${this.URL}`, contact);
  }
}
