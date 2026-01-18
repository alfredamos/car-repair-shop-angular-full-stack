import {Component, inject, input, output} from '@angular/core';
import {AuthService} from '../../services/auth-service';
import {Ticket} from '../../models/Ticket';
import {RouterLink} from '@angular/router';
import {CustomerName} from '../customer-name/customer-name';

@Component({
  selector: 'app-ticket-table',
  imports: [
    RouterLink,
    CustomerName
  ],
  templateUrl: './ticket-table.html',
  styleUrl: './ticket-table.css',
})
export class TicketTable {
  authService = inject( AuthService);
  tickets = input.required<Ticket[]>()

  onJobCompleted = output<Ticket>()

  async jobCompleted(ticket: Ticket) {
    this.onJobCompleted.emit(ticket);
  }
}
