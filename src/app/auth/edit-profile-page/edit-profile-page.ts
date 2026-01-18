import {Component, inject, signal, SimpleChanges} from '@angular/core';
import {EditProfileForm} from '../edit-profile-form/edit-profile-form';
import {AuthDb} from '../../services/auth-db';
import {AuthService} from '../../services/auth-service';
import {Router} from '@angular/router';
import {User} from '../../models/User';
import {EditUserProfileModel} from '../../models/auth/EditUserProfileModel';

@Component({
  selector: 'app-edit-profile-page',
  imports: [
    EditProfileForm
  ],
  templateUrl: './edit-profile-page.html',
  styleUrl: './edit-profile-page.css',
})
export class EditProfilePage {
  user = signal<User>(new User());

  authDb = inject(AuthDb);
  authService = inject(AuthService);

  router = inject(Router);

  async ngOnInit() {
    const user = await this.loadUser();
    this.user.set(user);
  }

  async ngOnChanges(_changes: SimpleChanges) {
    const user = await this.loadUser();
    this.user.set(user);
  }

  async loadUser(){
    const userFromStore = this.authService.userCurrent();
    const userFromDb = await this.authDb.getCurrentUser();

    return userFromDb ?? userFromStore;
  }

  async backToList() {
    await this.router.navigate(["/"])
  }

  async onSubmitEditProfileForm(editUserProfileModel: EditUserProfileModel) {
    await this.authDb.editProfileUser(editUserProfileModel);
    await this.router.navigate(['/']);
  }
}
