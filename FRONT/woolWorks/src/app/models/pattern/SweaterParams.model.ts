import { Size } from "./Size.model";
import { SizeWidth } from "./SizeWidth.model";

export interface SweaterParams {
    type?: string;
    nbStitch?: number;
    nbRow?: number;
    yarnWidth?: number;
    yarnHeight?: number;
    needleSize?: number;
    name?: string;
    bodyWidthEnum?: SizeWidth;
    bodyLengthEnum?: Size;
    sleeveLengthEnum?: Size;
    collarType?: string;
    sleeveType?: string;
  }