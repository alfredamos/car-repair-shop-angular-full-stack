import {Component, inject, OnInit} from '@angular/core';
import {TicketDb} from '../../services/ticket-db';
import {TicketService} from '../../services/ticket-service';
import {Ticket} from '../../models/Ticket';
import {TicketTable} from '../ticket-table/ticket-table';

@Component({
  selector: 'app-ticket-list',
  imports: [
    TicketTable
  ],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css',
})
export class TicketList implements OnInit {
  ticketDb = inject(TicketDb);
  ticketService = inject(TicketService)

  ngOnInit(): void {
    this.ticketDb.getAllTickets().then(() => {}).catch(console.error);
  }

  async jobCompleted(ticket: Ticket) {
    await this.ticketDb.ticketJobCompleted(ticket.id);
    this.ticketDb.getAllTickets().then(() => {}).catch(console.error);
  }
}
