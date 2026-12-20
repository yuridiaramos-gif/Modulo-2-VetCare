import { Directive, Input } from '@angular/core';
import {
  NG_VALIDATORS,
  Validator,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

@Directive({
  selector: '[appMinLengthCustom]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MinLengthCustomDirective,
      multi: true,
    },
  ],
})
export class MinLengthCustomDirective implements Validator {
  @Input('appMinLengthCustom') minLen = 4;

  validate(control: AbstractControl): ValidationErrors | null {
    const val = control.value ? String(control.value) : '';
    if (val.length > 0 && val.length < this.minLen) {
      return {
        minLengthCustom: {
          requiredLength: this.minLen,
          actualLength: val.length,
        },
      };
    }
    return null;
  }
}
