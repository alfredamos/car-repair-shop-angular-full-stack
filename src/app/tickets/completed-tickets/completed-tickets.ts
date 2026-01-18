import {Component, inject, OnInit} from '@angular/core';
import {TicketDb} from '../../services/ticket-db';
import {TicketService} from '../../services/ticket-service';
import {Ticket} from '../../models/Ticket';
import {TicketTable} from '../ticket-table/ticket-table';

@Component({
  selector: 'app-completed-tickets',
  imports: [
    TicketTable
  ],
  templateUrl: './completed-tickets.html',
  styleUrl: './completed-tickets.css',
})
export class CompletedTickets implements OnInit {
  ticketDb = inject(TicketDb);
  ticketService = inject(TicketService)

  ngOnInit(): void {
    this.ticketDb.getCompletedTickets().then(() => {}).catch(console.error);
  }

  async jobCompleted(ticket: Ticket) {
    await this.ticketDb.ticketJobCompleted(ticket.id);
    this.ticketDb.getCompletedTickets().then(() => {}).catch(console.error);
  }
}
