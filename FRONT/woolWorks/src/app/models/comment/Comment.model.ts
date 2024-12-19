import { User } from "../User.model";

export interface Comment {
    id: number; 
    description?: string;
    rating: number; 
    user: User
}