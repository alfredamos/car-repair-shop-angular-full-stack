import {Component, inject, OnInit} from '@angular/core';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {CustomerTable} from '../customer-table/customer-table';

@Component({
  selector: 'app-active-customers',
  imports: [
    CustomerTable
  ],
  templateUrl: './active-customers.html',
  styleUrl: './active-customers.css',
})
export class ActiveCustomers implements OnInit {
  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);

  ngOnInit(): void {
    this.customerDb.getAllActiveCustomers().then(() => {}).catch(console.error);
  }

  async makeActiveOrDeactivate(id: string) {
    await this.customerDb.makeActiveOrDeActive(id)
    this.customerDb.getAllActiveCustomers().then(() => {}).catch(console.error);
  }
}
