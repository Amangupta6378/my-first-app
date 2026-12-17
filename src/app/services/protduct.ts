import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Product } from './product-data-type';

@Injectable({
    providedIn:'root'
})

export class Protduct {
    apiUrl = 'http://localhost:3000/users'
  
    constructor(private http: HttpClient){}

    getProducts(){
        return this.http.get<any>(this.apiUrl)
    }
}
