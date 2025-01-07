import { User } from "../User.model";
import { Comment } from "../comment/Comment.model";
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
    comments?: number[];
    rating?: number;
}