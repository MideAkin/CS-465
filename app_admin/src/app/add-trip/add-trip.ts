import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTripComponent {
  formError = '';

  newTrip = {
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
    private tripDataService: TripDataService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.formError = '';

    if (!this.newTrip.code || !this.newTrip.name || !this.newTrip.description) {
      this.formError = 'Code, name, and description are required.';
      return;
    }

    this.tripDataService.addTrip(this.newTrip).subscribe({
      next: () => this.router.navigate(['trips']),
      error: () => this.formError = 'Unable to add trip.'
    });
  }
}