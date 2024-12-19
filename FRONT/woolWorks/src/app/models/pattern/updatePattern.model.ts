import { Difficulty } from "./difficulty.model";
import { TypePattern } from "./typePattern.model";

export interface UpdatePattern {
    name: string;
    description: string;
    pdfUrl: string;
    imageUrl: string;
    type: TypePattern;
    difficulty: Difficulty;
}
