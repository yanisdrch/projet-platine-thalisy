import { User } from "../User.model";
import { Difficulty } from "./difficulty.model";
import { TypePattern } from "./typePattern.model";

export interface Pattern {
    id: number; 
    name: string;
    description?: string;
    user: User;
    pdfUrl?: string;
    imageUrl?: string;
    type?: TypePattern;
    difficulty?: Difficulty;
}