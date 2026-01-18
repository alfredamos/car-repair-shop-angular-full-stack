import {Component, input, OnChanges, OnInit, output, signal, SimpleChanges} from '@angular/core';
import {Customer} from '../../models/Customer';
import {Ticket} from '../../models/Ticket';
import {User} from '../../models/User';
import {form, FormField, required} from '@angular/forms/signals';

@Component({
  selector: 'app-ticket-form',
  imports: [
    FormField
  ],
  templateUrl: './ticket-form.html',
  styleUrl: './ticket-form.css',
})
export class TicketForm implements OnInit, OnChanges {
  customers = input.required<Customer[]>()

  formLabel = input.required<string>();
  initialTicketInfo = input.required<Ticket>();
  ticket = signal<Ticket>(new Ticket());

  users = input.required<User[]>()

  onBackButton = output<void>();
  onSubmitForm = output<Ticket>();
  onResetButton = output<void>();

  ticketForm = form(this.ticket, (schemaPath) => {
    required(schemaPath.title, {message: 'Title is required'});
    required(schemaPath.tech, {message: 'Tech is required'});
    required(schemaPath.customerId, {message: 'Customer Id is required'});
    required(schemaPath.notes, {message: 'Note is required'});

  })

  ngOnInit(): void {
    this.customers();
    this.initialTicketInfo();
    this.users();

    this.ticket.set(this.initialTicketInfo())
  }

  ngOnChanges(_changes: SimpleChanges) {
    this.customers();
    this.initialTicketInfo();
    this.users();

    this.ticket.set(this.initialTicketInfo())
  }

  backButton() {
    this.onBackButton.emit()
  }

  resetButton() {
    this.ticket.set(this.initialTicketInfo())
    this.onResetButton.emit()
  }

  submitForm($event : Event) {
    $event.preventDefault();
    this.onSubmitForm.emit(this.ticket())
  }
}
