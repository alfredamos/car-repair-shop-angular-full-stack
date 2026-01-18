import {Component, inject, input, OnInit, signal} from '@angular/core';
import {Customer} from '../../models/Customer';
import {Ticket} from '../../models/Ticket';
import {User} from '../../models/User';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {TicketDb} from '../../services/ticket-db';
import {TicketService} from '../../services/ticket-service';
import {UserDb} from '../../services/user-db';
import {UserService} from '../../services/user-service';
import {ActivatedRoute, Router} from '@angular/router';
import {TicketForm} from '../ticket-form/ticket-form';

@Component({
  selector: 'app-ticket-edit',
  imports: [
    TicketForm
  ],
  templateUrl: './ticket-edit.html',
  styleUrl: './ticket-edit.css',
})
export class TicketEdit implements OnInit{
  id = "";
  customers = signal<Customer[]>([])
  initialTicketInfo = signal<Ticket>(new Ticket());
  formLabel = signal<string>("Edit");
  users = signal<User[]>([])

  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);

  ticketDb = inject(TicketDb);
  ticketService = inject(TicketService);

  userDb = inject(UserDb);
  userService = inject(UserService);

  router = inject(Router);
  route = inject(ActivatedRoute)

  async ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    const [customers, ticket, users] = await Promise.all([this.loadCustomers(), this.loadTicket(), this.loadUsers()]);

    this.customers.set(customers);
    this.initialTicketInfo.set(ticket)
    this.users.set(users.filter(user => user.role !== "Admin"))
  }

  async loadTicket(){
    const ticketFromDb = await this.ticketDb.getTicketById(this.id);
    const ticketFromStore = this.ticketService.findTicketById(this.id);

    return  ticketFromStore ?? ticketFromDb;
  }

  async loadCustomers(){
    const customersFromDb = await this.customerDb.getCustomers();
    const customersFromStore = this.customerService.customers();

    return customersFromStore ?? customersFromDb

  }

  async loadUsers(){
    const usersFromDb = await this.userDb.getUsers();
    const usersFromStore = this.userService.users();

    return usersFromStore ?? usersFromDb;
  }


  async backButton() {
    await this.router.navigateByUrl('/tickets');
  }

  resetButton() {
    this.initialTicketInfo.set(this.initialTicketInfo());
  }

  async submitForm(ticket: Ticket) {
    await this.ticketDb.editTicketById(this.id, ticket);
    await this.router.navigateByUrl('/tickets');
  }

}
