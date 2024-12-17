import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarService } from './snack-bar.service';
import { SnackBarComponent } from '../components/snack-bar/snack-bar.component';

describe('SnackBarService', () => {
  let service: SnackBarService;
  let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

  beforeEach(() => {
    const snackBar = jasmine.createSpyObj('MatSnackBar', ['openFromComponent']);

    TestBed.configureTestingModule({
      providers: [
        SnackBarService,
        { provide: MatSnackBar, useValue: snackBar }
      ]
    });

    service = TestBed.inject(SnackBarService);
    snackBarSpy = TestBed.inject(MatSnackBar) as jasmine.SpyObj<MatSnackBar>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should open success snack bar with correct parameters', () => {
    const message = 'Success';
    service.openSnackBarSuccess(message);

    expect(snackBarSpy.openFromComponent).toHaveBeenCalledWith(SnackBarComponent, {
      data: { message },
      duration: service.durationInSeconds * 1000,
      horizontalPosition: service.horizontalPosition,
      verticalPosition: service.verticalPosition,
      panelClass: ['snackBar', 'snackbar-success']
    });
  });

  it('should open warning snack bar with correct parameters', () => {
    const message = 'Warning';
    service.openSnackBarWarning(message);

    expect(snackBarSpy.openFromComponent).toHaveBeenCalledWith(SnackBarComponent, {
      data: { message },
      duration: service.durationInSeconds * 1000,
      horizontalPosition: service.horizontalPosition,
      verticalPosition: service.verticalPosition,
      panelClass: ['snackBar', 'snackbar-warning']
    });
  });

  it('should open error snack bar with correct parameters', () => {
    const message = 'Error';
    service.openSnackBarError(message);

    expect(snackBarSpy.openFromComponent).toHaveBeenCalledWith(SnackBarComponent, {
      data: { message },
      duration: service.durationInSeconds * 1000,
      horizontalPosition: service.horizontalPosition,
      verticalPosition: service.verticalPosition,
      panelClass: ['snackBar', 'snackbar-error']
    });
  });
});
