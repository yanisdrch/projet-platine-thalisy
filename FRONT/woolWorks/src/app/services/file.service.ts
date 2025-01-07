import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environements/environment';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  constructor(private http: HttpClient) {}

  URL = environment.apiURL + "file";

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
