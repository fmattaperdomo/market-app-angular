import { Observable } from 'rxjs/internal/Observable';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Order } from '../model/Order';

@Injectable({
  providedIn: 'root'
})
export class SearchOrderService {
  orders:Order[];
  constructor(private http:HttpClient) { }

  orderByUsername(username:string):Observable<any>{
    let url="http://localhost:8002/orders";
    let params=new HttpParams();
    params=params.append("username",""+username);
    return this.http.get(url,{"params":params});
  }
}
