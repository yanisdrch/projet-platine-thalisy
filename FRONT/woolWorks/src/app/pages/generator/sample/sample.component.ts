import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';
import { Utils } from 'src/app/utils/utils';

@Component({
  selector: 'app-sample',
  templateUrl: './sample.component.html',
  styleUrl: './sample.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SampleComponent {
  @Input() generatePatternParams!: GeneratePatternParams;
  @Output() switchComponent = new EventEmitter<void>();

  numberStitchesFormControl: FormControl = new FormControl(
    "",
    [Validators.required, this.greaterThanValidator(4), this.smallerThanValidator(100)]
  );
  numberRowsFormControl: FormControl = new FormControl("", [
    Validators.required,
    this.greaterThanValidator(4),
    this.smallerThanValidator(100)
  ]);
  widthFormControl: FormControl = new FormControl("", [
    Validators.required,
    this.greaterThanValidator(2),
    this.smallerThanValidator(40)
  ]);
  heightFormControl: FormControl = new FormControl("", [
    Validators.required,
    this.greaterThanValidator(2),
    this.smallerThanValidator(40)
  ]);
  needlesFormControl: FormControl = new FormControl("", [
    Validators.required,
    this.greaterThanValidator(0),
    this.smallerThanValidator(25)
  ]);

  constructor(private router: Router, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.generatePatternParams.nbRow) {
      this.numberRowsFormControl.setValue(this.generatePatternParams.nbRow);
    }
    if (this.generatePatternParams.nbStitch) {
      this.numberStitchesFormControl.setValue(this.generatePatternParams.nbStitch);
    }
    if (this.generatePatternParams.yarnWidth) {
      this.widthFormControl.setValue(this.generatePatternParams.yarnWidth);
    }
    if (this.generatePatternParams.yarnHeight) {
      this.heightFormControl.setValue(this.generatePatternParams.yarnHeight);
    }
    if (this.generatePatternParams.needleSize) {
      this.needlesFormControl.setValue(this.generatePatternParams.needleSize);
    }
  }

  greaterThanValidator(toBeGreaterThan: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;

      if (value == null || value === '' || isNaN(value)) {
        return null;
      }

      if (value < toBeGreaterThan) {
        return { greaterThan: true };
      }
      return null;
    };
  }

  smallerThanValidator(toBeSmallerThan: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;

      if (value == null || value === '' || isNaN(value)) {
        return null;
      }

      if (value > toBeSmallerThan) {
        return { smallerThan: true };
      }
      return null;
    };
  }

  onSubmit() {
    var type = this.route.snapshot.queryParamMap.get('type');
    var computedNumberStitches = Math.round(
      (this.generatePatternParams.nbStitch! * 10) / this.generatePatternParams.yarnWidth!
    );
    var computedNumberRows = Math.round((this.generatePatternParams.nbRow! * 10) / this.generatePatternParams.yarnHeight!);

    this.generatePatternParams.nbRow = computedNumberRows;
    this.generatePatternParams.nbStitch = computedNumberStitches;
    this.generatePatternParams.type = type!;

    const queryParams = Utils.excludeParams(this.generatePatternParams, ['yarnWidth', 'yarnHeight']);
    console.log(queryParams);

    if (type != null) {
      this.router.navigate(['/download-pattern'], {
        queryParams: queryParams,
      });
    }
  }

  isDisabled() {
    return (
      !this.generatePatternParams.collarType ||
      !this.generatePatternParams.sleeveType ||
      !this.generatePatternParams.bodyLengthEnum ||
      !this.generatePatternParams.sleeveLengthEnum ||
      !this.generatePatternParams.bodyWidthEnum ||
      this.numberStitchesFormControl.invalid ||
      this.numberRowsFormControl.invalid ||
      this.widthFormControl.invalid ||
      this.heightFormControl.invalid ||
      this.needlesFormControl.invalid
    );
  }

  clickArrow() {
    this.switchComponent.emit()
  }
}
