import {Component, inject, OnInit, signal} from '@angular/core';
import {Customer} from '../../models/Customer';
import {formattedDate} from '../../utils/formattedDate';
import {stringToDate} from '../../utils/stringToDate';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {ActivatedRoute, Router} from '@angular/router';
import {CustomerForm} from '../customer-form/customer-form';

@Component({
  selector: 'app-customer-edit',
  imports: [
    CustomerForm
  ],
  templateUrl: './customer-edit.html',
  styleUrl: './customer-edit.css',
})
export class CustomerEdit implements OnInit{
  formLabel = signal<string>("Edit")
  id = "";

  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  initialCustomerInfo = signal<Customer>(new Customer());


  async ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    const oneCustomer = await this.loadCustomer();

    oneCustomer.dateOfBirth = formattedDate(stringToDate(oneCustomer.dateOfBirth))

    this.initialCustomerInfo.set(oneCustomer)
  }

  async loadCustomer(){
    const oneCustomer = await this.customerDb.getCustomerById(this.id)

    return this.customerService.findCustomerById(this.id) ?? oneCustomer
  }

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
    await this.customerDb.editCustomerById(this.id, customer);
    await this.router.navigate(['/customers']);
  }

}
