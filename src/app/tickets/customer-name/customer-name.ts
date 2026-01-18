import {Component, inject, input, OnInit, signal} from '@angular/core';
import {Customer} from '../../models/Customer';
import {Ticket} from '../../models/Ticket';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';

@Component({
  selector: 'app-customer-name',
  imports: [],
  templateUrl: './customer-name.html',
  styleUrl: './customer-name.css',
})
export class CustomerName implements OnInit {
  customer = signal<Customer>(new Customer())
  ticket = input<Ticket>(new Ticket());

  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);

  async ngOnInit(): Promise<void> {
    const customerId = this.ticket()?.customerId as string
    const oneCustomer = await this.customerDb.getCustomerById(customerId)
    this.customer.set(this.customerService.findCustomerById(customerId) ?? oneCustomer)
  }
}
