import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from './authentication';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {
  private apiBaseUrl = 'http://localhost:3000/api';

  constructor(
    private http: HttpClient,
    private authService: AuthenticationService
  ) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
  }

  public getTrips(): Observable<any> {
    return this.http.get(`${this.apiBaseUrl}/trips`);
  }

  public getTrip(tripCode: string): Observable<any> {
    return this.http.get(`${this.apiBaseUrl}/trips/${tripCode}`);
  }

  public addTrip(trip: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl}/trips`, trip, {
      headers: this.getHeaders()
    });
  }

  public updateTrip(tripCode: string, trip: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl}/trips/${tripCode}`, trip, {
      headers: this.getHeaders()
    });
  }

  public deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete(`${this.apiBaseUrl}/trips/${tripCode}`, {
      headers: this.getHeaders()
    });
  }
}