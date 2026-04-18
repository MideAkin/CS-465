import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TripDataService } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListingComponent implements OnInit {
  trips: any[] = [];
  formError = '';

  constructor(
    private tripDataService: TripDataService,
    private authService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.tripDataService.getTrips().subscribe({
      next: (data: any) => this.trips = data,
      error: () => this.formError = 'Unable to load trips.'
    });
  }

  logout(): void {
    this.authService.logout();
  }
}