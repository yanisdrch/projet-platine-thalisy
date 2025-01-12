import { BeanieSize } from "./BeanieSize.model";
import { SizeWidth } from "./SizeWidth.model";

export interface BeanieParams {
    type?: string;
    nbStitch?: number;
    nbRow?: number;
    yarnWidth?: number;
    yarnHeight?: number;
    needleSize?: number;
    name?: string;
    border?: string,
    length?: BeanieSize,
    width?: SizeWidth
  }