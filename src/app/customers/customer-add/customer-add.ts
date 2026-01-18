import {Component, inject, signal} from '@angular/core';
import {Customer} from '../../models/Customer';
import {CustomerDb} from '../../services/customer-db';
import {Router} from '@angular/router';
import {CustomerForm} from '../customer-form/customer-form';

@Component({
  selector: 'app-customer-add',
  imports: [
    CustomerForm
  ],
  templateUrl: './customer-add.html',
  styleUrl: './customer-add.css',
})
export class CustomerAdd {
  initialCustomerInfo = signal<Customer>(new Customer());
  formLabel = signal<string>("Create")

  customerDb = inject(CustomerDb)
  router = inject(Router)

  async backButton() {
    await this.router.navigate(['/customers']);
  }

  resetButton() {
    this.initialCustomerInfo.set(this.initialCustomerInfo());
  }

  async submitForm(customer: Customer) {
    if (typeof customer.dateOfBirth === "string") {
      customer.dateOfBirth = new Date(customer.dateOfBirth);
    }
    await this.customerDb.createCustomer(customer);
    await this.router.navigate(['/customers']);
  }

}
