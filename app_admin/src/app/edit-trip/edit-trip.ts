import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTripComponent implements OnInit {
  formError = '';
  tripCode = '';

  trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {
    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    if (this.tripCode) {
      this.tripDataService.getTrip(this.tripCode).subscribe({
        next: (trip) => this.trip = trip,
        error: () => this.formError = 'Unable to load trip.'
      });
    }
  }

  onSubmit(): void {
    this.tripDataService.updateTrip(this.tripCode, this.trip).subscribe({
      next: () => this.router.navigate(['trips']),
      error: () => this.formError = 'Unable to update trip.'
    });
  }
}