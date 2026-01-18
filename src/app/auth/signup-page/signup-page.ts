import {Component, inject} from '@angular/core';
import {SignupForm} from '../signup-form/signup-form';
import {AuthDb} from '../../services/auth-db';
import {Router} from '@angular/router';
import {SignupUserModel} from '../../models/auth/SignupUserModel';

@Component({
  selector: 'app-signup-page',
  imports: [
    SignupForm
  ],
  templateUrl: './signup-page.html',
  styleUrl: './signup-page.css',
})
export class SignupPage {
  authDb = inject(AuthDb)
  router = inject(Router)

  async onSignupForm(signupUserModel: SignupUserModel) {
    await this.authDb.signupUser(signupUserModel)
    await this.router.navigate(['/']);
  }

  async backToList() {
    await this.router.navigate(['/']);
  }
}
