import { Difficulty } from "./difficulty.model";
import { TypePattern } from "./typePattern.model";

export interface CreatePattern {
    name: string;
    description: string;
    pdfUrl: string;
    imageUrl: string;
    type: TypePattern;
    difficulty: Difficulty;
}
