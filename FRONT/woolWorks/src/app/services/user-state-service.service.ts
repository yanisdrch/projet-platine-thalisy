import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from 'src/app/models/User.model';

@Injectable({
  providedIn: 'root',
})
export class UserStateService {
  private userSource = new BehaviorSubject<User | null>(null);
  user$ = this.userSource.asObservable();

  updateUser(user: User) {
    this.userSource.next(user);
  }
}
