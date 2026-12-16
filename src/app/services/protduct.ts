import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Product } from './product-data-type';

@Injectable({
    providedIn:'root'
})

export class Protduct {
    apiUrl = 'https://dummyjson.com/products'
  
    constructor(private http: HttpClient){}

    getProducts(){
        return this.http.get<Product>(this.apiUrl)
    }
}
