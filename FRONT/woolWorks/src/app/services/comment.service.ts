import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CreateComment } from '../models/comment/CreateComment.model';
import { Observable } from 'rxjs';
import { environment } from 'src/environements/environment';
import { Comment } from '../models/comment/Comment.model';

@Injectable({
  providedIn: 'root'
})
export class CommentService {

  constructor(private http: HttpClient) {}

    URL = environment.apiURL + "comment/pattern";

    getCommentsByPatternId(id: number): Observable<Comment[]> {
        return this.http.get<Comment[]>(`${this.URL}/${id}`);
    }

   addComment(id: number, comment: CreateComment): Observable<Comment> {
        return this.http.put<Comment>(`${this.URL}/${id}`, comment);
    }
}
