import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-trip-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './trip-detail.html',
  styleUrl: './trip-detail.css'
})
export class TripDetailComponent implements OnInit {
  trip: any = null;
  formError = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {
    const tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    this.tripDataService.getTrip(tripCode).subscribe({
      next: (trip) => this.trip = trip,
      error: () => this.formError = 'Unable to load trip.'
    });
  }

  deleteTrip(): void {
    if (!this.trip?.code) return;

    this.tripDataService.deleteTrip(this.trip.code).subscribe({
      next: () => this.router.navigate(['trips']),
      error: () => this.formError = 'Unable to delete trip.'
    });
  }
}