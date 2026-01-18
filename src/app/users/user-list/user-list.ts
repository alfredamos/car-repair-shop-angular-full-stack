import {Component, inject, OnInit} from '@angular/core';
import {AuthDb} from '../../services/auth-db';
import {UserDb} from '../../services/user-db';
import {UserService} from '../../services/user-service';
import {User} from '../../models/User';
import {Role} from '../../models/Role';
import {UserTable} from '../user-table/user-table';

@Component({
  selector: 'app-user-list',
  imports: [
    UserTable
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {
  authDb = inject(AuthDb);
  userDb = inject(UserDb)
  userService = inject(UserService);

  ngOnInit(): void {
    this.userDb.getUsers().then(() => {}).catch(console.error);
  }

  async changeRole(user: User) {
    await this.authDb.changeUserRole({email: user.email})
    this.userDb.getUsers().then(() => {}).catch(console.error);
  }

}
