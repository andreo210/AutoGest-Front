import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car';
import { Part } from '../models/part';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://127.0.0.1:8000'; // ✅ SUA URL

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    });
  }

  // Car endpoints DO
  getCars(params?: any): Observable<Car[]> {
    console.log('🚗 Buscando carros de:', `${this.baseUrl}/carros/`);
    
    return this.http.get<Car[]>(`${this.baseUrl}/carros/`, { 
      headers: this.getHeaders(),
      params: new HttpParams({ fromObject: params })
    });
  }

  getCar(id: number): Observable<Car> {
    return this.http.get<Car>(`${this.baseUrl}/carros/${id}/`, { 
      headers: this.getHeaders() 
    });
  }


  // Produto endpoints 
  obterPecas(params?: any): Observable<Part[]> {     
    return this.http.get<Part[]>(`${this.baseUrl}/produtos/`, { 
      headers: this.getHeaders(),
      params: new HttpParams({ fromObject: params })
    });
  }

  obterPeca(id: number): Observable<Part> {
    return this.http.get<Part>(`${this.baseUrl}/produtos/${id}/`, { 
      headers: this.getHeaders() 
    });
  }

  // ... manter outros métodos se necessário
}