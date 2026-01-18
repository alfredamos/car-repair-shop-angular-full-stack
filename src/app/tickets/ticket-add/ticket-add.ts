import {Component, inject, OnInit, signal} from '@angular/core';
import {Customer} from '../../models/Customer';
import {Ticket} from '../../models/Ticket';
import {User} from '../../models/User';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {TicketDb} from '../../services/ticket-db';
import {UserDb} from '../../services/user-db';
import {UserService} from '../../services/user-service';
import {Router} from '@angular/router';
import {TicketForm} from '../ticket-form/ticket-form';

@Component({
  selector: 'app-ticket-add',
  imports: [
    TicketForm
  ],
  templateUrl: './ticket-add.html',
  styleUrl: './ticket-add.css',
})
export class TicketAdd implements OnInit{
  customers = signal<Customer[]>([])
  initialTicketInfo = signal<Ticket>(new Ticket());
  formLabel = signal<string>("Create");
  users = signal<User[]>([])

  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);

  ticketDb = inject(TicketDb);

  userDb = inject(UserDb);
  userService = inject(UserService);

  router = inject(Router);

  async ngOnInit() {
    const [customers, users] = await Promise.all([this.loadCustomers(), this.loadUsers()])

    this.customers.set(customers);
    this.users.set(users.filter(user => user.role !== "Admin"))
  }

  async loadCustomers(){
    const customersFromDb = await this.customerDb.getCustomers();
    const customersFromStore = this.customerService.customers();

    return customersFromStore ?? customersFromDb

  }

  async loadUsers(){
    const userFromDb = await this.userDb.getUsers();
    const userFromStore = this.userService.users();

    return userFromStore ?? userFromDb;
  }

  async backButton() {
    await this.router.navigateByUrl('/tickets');
  }

  resetButton() {
    this.initialTicketInfo.set(this.initialTicketInfo());
  }

  async submitForm(ticket: Ticket) {
    await this.ticketDb.createTicket(ticket);
    await this.router.navigateByUrl('/tickets');
  }

}
