import {Component, inject, OnInit} from '@angular/core';
import {TicketDb} from '../../services/ticket-db';
import {TicketService} from '../../services/ticket-service';
import {Ticket} from '../../models/Ticket';
import {TicketTable} from '../ticket-table/ticket-table';

@Component({
  selector: 'app-incompleted-tickets',
  imports: [
    TicketTable
  ],
  templateUrl: './incompleted-tickets.html',
  styleUrl: './incompleted-tickets.css',
})
export class IncompletedTickets implements OnInit {
  ticketDb = inject(TicketDb);
  ticketService = inject(TicketService)

  ngOnInit(): void {
    this.ticketDb.getIncompleteTickets().then(() => {}).catch(console.error);
  }

  async jobCompleted(ticket: Ticket) {
    await this.ticketDb.ticketJobCompleted(ticket.id);
    this.ticketDb.getIncompleteTickets().then(() => {}).catch(console.error);
  }
}
