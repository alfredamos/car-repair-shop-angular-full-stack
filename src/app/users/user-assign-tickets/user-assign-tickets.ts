import {Component, computed, inject, input, OnInit} from '@angular/core';
import {TicketDb} from '../../services/ticket-db';
import {TicketService} from '../../services/ticket-service';
import {Ticket} from '../../models/Ticket';
import {TicketTable} from '../../tickets/ticket-table/ticket-table';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-user-assign-tickets',
  imports: [
    TicketTable
  ],
  templateUrl: './user-assign-tickets.html',
  styleUrl: './user-assign-tickets.css',
})
export class UserAssignTickets implements OnInit {

  email = ""

  ticketDb = inject(TicketDb);
  ticketService = inject(TicketService)
  route = inject(ActivatedRoute)

  ngOnInit(): void {
    const emailParam = this.route.snapshot.params['emailParam'];
    this.email = decodeURIComponent(emailParam);
    this.ticketDb.getTicketsByUserEmail(this.email).then(() => {}).catch(console.error);
  }

  async jobCompleted(ticket: Ticket) {
    await this.ticketDb.ticketJobCompleted(ticket.id);
    this.ticketDb.getTicketsByUserEmail(this.email).then(() => {}).catch(console.error);
  }
}
