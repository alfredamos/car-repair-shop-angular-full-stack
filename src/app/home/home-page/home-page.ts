import {AuthService} from '../../services/auth-service';
import {RouterLink} from '@angular/router';
import {Component, inject} from '@angular/core';

@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink
  ],
  host: { 'ngSkipHydration': 'true' },
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  authService = inject(AuthService);

}
