import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Page } from '../models/page.model';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environements/environment';
import { CreatePattern } from '../models/pattern/createPattern.model';
import { Pattern } from '../models/pattern/pattern.model';
import { UpdatePattern } from '../models/pattern/updatePattern.model';
import { Utils } from '../utils/utils';

@Injectable({
  providedIn: 'root'
})
export class PatternService {

  constructor(private http: HttpClient) {}

  URL = environment.apiURL + "pattern";

  generatePattern(params: { [key: string]: any }): Observable<Blob> {    
    const queryString = new URLSearchParams(params).toString();    

    return this.http.post(`${this.URL}/generate?${queryString}`, {}, { responseType: 'blob' }).pipe(
      map((response: Blob) => response as Blob)
    );
  }
  

  getPatternById(id: number): Observable<Pattern> {
    return this.http.get<Pattern>(`${this.URL}/${id}`);
  }

  getPatternByUserId(idUser: number, page: number = 0, size: number = 10, search: string = ''): Observable<Page<Pattern>> {
    return this.http.get<Page<Pattern>>(`${this.URL}/user/${idUser}`, {
      params: { page, size, search }
    });
  }

  getAllPatterns(page: number = 0, size: number = 10, search: string = '', type: string = '', difficulty: string = ''): Observable<Page<Pattern>> {
    return this.http.get<Page<Pattern>>(`${this.URL}/all`, {
      params: { page, size, search, type, difficulty }
    });
  }

  deletePattern(id: number): Observable<void> {
    return this.http.delete<void>(`${this.URL}/${id}`);
  }

  updatePattern(id: number, pattern: UpdatePattern): Observable<Pattern> {
    return this.http.put<Pattern>(`${this.URL}/${id}`, pattern);
  }

  createPattern(pattern: CreatePattern): Observable<Pattern> {
    const formData = new FormData();
    formData.append('name', pattern.name);
    formData.append('description', pattern.description);
    formData.append('type', pattern.type);
    formData.append('difficulty', pattern.difficulty);
    formData.append('imageUrl', pattern.imageUrl);
    formData.append('pdfUrl', pattern.pdfUrl);

    return this.http.post<Pattern>(`${this.URL}`, formData, {
    });
  }

  uploadFile(file: File, fileType: string): Observable<string> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fileType', fileType);
    
    return this.http.post(`${this.URL}/upload`, formData, {
      responseType: 'text',
      headers: new HttpHeaders().delete('Content-Type') 
    });
  }
}
