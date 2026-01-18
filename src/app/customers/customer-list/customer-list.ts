import {Component, inject, OnInit, signal} from '@angular/core';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {CustomerTable} from '../customer-table/customer-table';
import {Customer} from '../../models/Customer';

@Component({
  selector: 'app-customer-list',
  imports: [
    CustomerTable
  ],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList implements OnInit {
  customers = signal<Customer[]>([]);
  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);

  async ngOnInit() {
    const customers = await this.loadCustomers();
    this.customers.set(customers);
  }

  async loadCustomers(){
    const customersDb = await this.customerDb.getCustomers();

    return customersDb ?? this.customerService.customers();
  }

  async makeActiveOrDeactivate(id: string) {
    await this.customerDb.makeActiveOrDeActive(id)
    this.customerDb.getCustomers().then(() => {}).catch(console.error);
  }
}
