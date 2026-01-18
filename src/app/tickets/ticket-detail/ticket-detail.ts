import {Component, inject, input, OnInit, signal} from '@angular/core';
import {AuthService} from '../../services/auth-service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {TicketDb} from '../../services/ticket-db';
import {TicketService} from '../../services/ticket-service';
import {UserDb} from '../../services/user-db';
import {UserService} from '../../services/user-service';
import {Ticket} from '../../models/Ticket';
import {Customer} from '../../models/Customer';
import {User} from '../../models/User';
import {ModalDialog} from '../../utils/modal-dialog/modal-dialog';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-ticket-detail',
  imports: [
    ModalDialog,
    RouterLink,
    NgClass
  ],
  templateUrl: './ticket-detail.html',
  styleUrl: './ticket-detail.css',
})
export class TicketDetail implements OnInit {
  id = "";

  isModalOpen = false;

  authService = inject(AuthService);
  router = inject(Router)

  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);

  route = inject(ActivatedRoute);

  ticketDb =inject(TicketDb)
  ticketService = inject(TicketService);

  userDb = inject(UserDb);
  userService = inject(UserService);

  ticket = signal<Ticket>(new Ticket());

  customer = signal<Customer>(new Customer());

  user = signal<User>(new User());

  async ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    const ticket = await this.computeTicket();
    const [customer, user] = await Promise.all([await this.computeCustomer(ticket), await this.computeUser(ticket)]);

    this.customer.set(customer);
    this.ticket.set(ticket);
    this.user.set(user)
  }

  async computeTicket(){
    return this.ticketService.findTicketById(this.id) ?? await this.ticketDb.getTicketById(this.id);
  }

  async computeCustomer(ticket: Ticket){
    return this.customerService.findCustomerById(ticket.customerId) ?? await this.customerDb.getCustomerById(ticket.customerId);
  }

  async computeUser(ticket: Ticket){
    return this.userService.findUserById(ticket.tech) ?? await this.userDb.getUserByEmail(ticket.tech);
  }

  openModal() {
    this.isModalOpen = true;
  }

  onModalClose() {
    this.isModalOpen = false;
  }

  async deleteTicket(){
    await this.ticketDb.deleteTicketById(this.id as string)
    await this.router.navigate([`${this.authService.isAdmin() ?'/tickets' : `/tickets/get-tickets-by-email/${this.ticket().tech}`}`]);
  }
}
