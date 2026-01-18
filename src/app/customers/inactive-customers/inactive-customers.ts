import {Component, inject, OnInit} from '@angular/core';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {CustomerTable} from '../customer-table/customer-table';

@Component({
  selector: 'app-inactive-customers',
  imports: [
    CustomerTable
  ],
  templateUrl: './inactive-customers.html',
  styleUrl: './inactive-customers.css',
})
export class InactiveCustomers implements OnInit {
  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);

  ngOnInit(): void {
    this.customerDb.getAllInActiveCustomers().then(() => {}).catch(console.error);
  }

  async makeActiveOrDeactivate(id: string) {
    await this.customerDb.makeActiveOrDeActive(id)
    this.customerDb.getAllInActiveCustomers().then(() => {}).catch(console.error);
  }
}
