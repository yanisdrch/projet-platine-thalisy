import { Size } from "./pattern/Size.model";
import { SizeWidth } from "./pattern/SizeWidth.model";

export interface GeneratePatternParams {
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