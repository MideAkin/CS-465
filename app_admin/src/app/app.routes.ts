import { Routes } from '@angular/router';
import { TripListingComponent } from './trip-listing/trip-listing';
import { TripDetailComponent } from './trip-detail/trip-detail';
import { AddTripComponent } from './add-trip/add-trip';
import { EditTripComponent } from './edit-trip/edit-trip';
import { LoginComponent } from './login/login';
import { AuthGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'trips', component: TripListingComponent, canActivate: [AuthGuard] },
  { path: 'trip/:tripCode', component: TripDetailComponent, canActivate: [AuthGuard] },
  { path: 'add-trip', component: AddTripComponent, canActivate: [AuthGuard] },
  { path: 'edit-trip/:tripCode', component: EditTripComponent, canActivate: [AuthGuard] }
];