import { Observable } from 'rxjs/internal/Observable';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Client } from '../model/Client';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  constructor(private http:HttpClient) {}

  register(client:Client):Observable<any>{
      let url="http://localhost:8000/register";
      return this.http.post(url,client);
  }

}
