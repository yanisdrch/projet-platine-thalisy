import { ValidatorFn, AbstractControl } from "@angular/forms";
import { Size } from "../models/pattern/Size.model";
import { SizeWidth } from "../models/pattern/SizeWidth.model";
import { User } from "../models/User.model";
import { SweaterParams } from "../models/pattern/SweaterParams.model";
import { BeanieParams } from "../models/pattern/BeanieParams.model";
import { BeanieSize } from "../models/pattern/BeanieSize.model";

export class Utils {
    static downloadFile(data: Blob, filename: string, fileType: string) {        
        const blob = new Blob([data], { type: fileType });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        window.URL.revokeObjectURL(url);
    }

  static changeInImageUrl(data: Blob) {
    return data ? `data:image/jpeg;base64,${data}` : "assets/image/no-image.jpeg";
  }

  static base64ToBlob(base64: string, fileType: string): Blob {
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      return new Blob([byteArray], { type: fileType });
  }

  static excludeParams<T extends object>(params: T, keysToExclude: string[]): Partial<T> {
    return Object.keys(params)
      .filter(key => !keysToExclude.includes(key))
      .reduce((result, key) => {
        (result as any)[key] = params[key as keyof T];
        return result;
      }, {} as Partial<T>);
  }

  static mapQuerySweaterParamsToGeneratePatternParams(queryParams: { [key: string]: any }): SweaterParams {
    return {
      needleSize: parseFloat(queryParams['needleSize']),
      type: queryParams['type'],
      nbStitch: queryParams['nbStitch'] ? +queryParams['nbStitch'] : undefined,
      nbRow: queryParams['nbRow'] ? +queryParams['nbRow'] : undefined,
      name: queryParams['name'],
      bodyWidthEnum: queryParams['bodyWidthEnum'] ? queryParams['bodyWidthEnum'] as SizeWidth : undefined,
      bodyLengthEnum: queryParams['bodyLengthEnum'] ? queryParams['bodyLengthEnum'] as Size : undefined,
      sleeveLengthEnum: queryParams['sleeveLengthEnum'] ? queryParams['sleeveLengthEnum'] as Size : undefined,
      collarType: queryParams['collarTyoe'] ? queryParams['collarType'] : undefined,
      sleeveType: queryParams['sleeveType'] ? queryParams['sleeveType'] : undefined
    };
  }

  static mapQueryBeanieParamsToGeneratePatternParams(queryParams: { [key: string]: any }): BeanieParams {
    return {
      needleSize: parseFloat(queryParams['needleSize']),
      type: queryParams['type'],
      nbStitch: queryParams['nbStitch'] ? +queryParams['nbStitch'] : undefined,
      nbRow: queryParams['nbRow'] ? +queryParams['nbRow'] : undefined,
      name: queryParams['name'],
      border: queryParams['border'] ? queryParams['border'] : undefined,
      length: queryParams['length'] ? queryParams['length'] as BeanieSize : undefined,
      width: queryParams['width'] ? queryParams['width'] as SizeWidth : undefined,
    };
  }

  static toFileName(name : string) {
    return name.trim().split(' ').join('_').toLowerCase();
  }

  static saveUserInLocalStorage(user: User) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  static getUserFromLocalStorage(): User {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  static changeUserInLocalStorage(user: User) {
    localStorage.setItem('user', JSON.stringify(user));
  }
  
  static customEmailValidator(): ValidatorFn {
    const emailRegex = /^[a-zA-Z0-9_+&*-]+(?:\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,7}$/;
    return (control: AbstractControl): { [key: string]: any } | null => {
      const isValid = emailRegex.test(control.value);
      return isValid ? null : { customEmail: 'Invalid email format' };
    };
  }
}