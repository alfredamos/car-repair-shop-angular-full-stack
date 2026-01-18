import {Component, inject, input, OnInit} from '@angular/core';
import {TicketDb} from '../../services/ticket-db';
import {TicketService} from '../../services/ticket-service';
import {Ticket} from '../../models/Ticket';
import {TicketTable} from '../../tickets/ticket-table/ticket-table';

@Component({
  selector: 'app-get-ticket-by-customer-id',
  imports: [
    TicketTable
  ],
  templateUrl: './get-ticket-by-customer-id.html',
  styleUrl: './get-ticket-by-customer-id.css',
})
export class GetTicketByCustomerId implements OnInit {
  customerId = input<string>();
  ticketDb = inject(TicketDb);
  ticketService = inject(TicketService)

  ngOnInit(): void {
    this.ticketDb.getTicketsByCustomerId(this.customerId() as string).then(() => {}).catch(console.error);
  }

  async jobCompleted(ticket: Ticket) {
    await this.ticketDb.ticketJobCompleted(ticket.id);
    this.ticketDb.getTicketsByCustomerId(this.customerId() as string).then(() => {}).catch(console.error);
  }
}
