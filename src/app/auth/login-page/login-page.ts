import {Component, inject} from '@angular/core';
import {LoginForm} from '../login-form/login-form';
import {AuthDb} from '../../services/auth-db';
import {Router} from '@angular/router';
import {LoginUserModel} from '../../models/auth/LoginUserModel';

@Component({
  selector: 'app-login-page',
  imports: [
    LoginForm
  ],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  authDb = inject(AuthDb)
  router = inject(Router)

  async backToList() {
    await this.router.navigate(["/"])
  }

  async submitLoginForm(loginUserModel: LoginUserModel) {
    await this.authDb.loginUser(loginUserModel);
    await this.router.navigate(["/"])
  }
}
