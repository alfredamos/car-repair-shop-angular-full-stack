import {Component, inject, input, OnInit, signal} from '@angular/core';
import {User} from '../../models/User';
import {Ticket} from '../../models/Ticket';
import {UserDb} from '../../services/user-db';
import {UserService} from '../../services/user-service';

@Component({
  selector: 'app-user-name',
  imports: [],
  templateUrl: './user-name.html',
  styleUrl: './user-name.css',
})
export class UserName implements OnInit {
  id = input<string>();

  user = signal<User>(new User())
  ticket = input<Ticket>(new Ticket());

  userDb = inject(UserDb);
  userService = inject(UserService);

  async ngOnInit(): Promise<void> {
    const idOfUser = this.id() as string;
    const oneUser = await this.userDb.getUserById(idOfUser)
    this.user.set(this.userService.findUserById(idOfUser) ?? oneUser)
  }
}
