import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../components/snack-bar/snack-bar.component';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private snackBar: MatSnackBar) {}

  durationInSeconds = 5;
  horizontalPosition: MatSnackBarHorizontalPosition = 'right';
  verticalPosition: MatSnackBarVerticalPosition = 'bottom';

  openSnackBarSuccess(text: string) {    
    this.snackBar.openFromComponent(SnackBarComponent, {
      data: { message: text },
      duration: this.durationInSeconds * 1000,
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
      panelClass: ['snackBar', 'snackbar-success']
    });
  }

  openSnackBarWarning(text: string) {
    this.snackBar.openFromComponent(SnackBarComponent, {
      data:  {message: text },
      duration: this.durationInSeconds * 1000,
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
      panelClass: ['snackBar', 'snackbar-warning']
    });
  }

  openSnackBarError(text: string) {
    this.snackBar.openFromComponent(SnackBarComponent, {
      data: { message: text },
      duration: this.durationInSeconds * 1000,
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
      panelClass: ['snackBar', 'snackbar-error']
    });
  }
}
