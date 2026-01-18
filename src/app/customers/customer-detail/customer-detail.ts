import {Component, inject, input, OnInit, signal} from '@angular/core';
import {Customer} from '../../models/Customer';
import {CustomerDb} from '../../services/customer-db';
import {CustomerService} from '../../services/customer-service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {formattedDate} from '../../utils/formattedDate';
import {stringToDate} from '../../utils/stringToDate';
import {ModalDialog} from '../../utils/modal-dialog/modal-dialog';

@Component({
  selector: 'app-customer-detail',
  imports: [
    RouterLink,
    ModalDialog
  ],
  templateUrl: './customer-detail.html',
  styleUrl: './customer-detail.css',
})
export class CustomerDetail implements OnInit{
  id = "";

  isModalOpen = false;
  customer = signal<Customer>(new Customer())

  customerDb = inject(CustomerDb);
  customerService = inject(CustomerService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  async ngOnInit(): Promise<void> {
    this.id = this.route.snapshot.params['id'];
    const oneCustomer = await this.loadCustomer();

    oneCustomer.dateOfBirth = formattedDate(stringToDate(oneCustomer.dateOfBirth))

    this.customer.set(oneCustomer)
  }

  async loadCustomer(){
    let oneCustomer = await this.customerDb.getCustomerById(this.id);
    return this.customerService.findCustomerById(this.id) ?? oneCustomer
  }

  openModal() {
    this.isModalOpen = true;
  }

  onModalClose() {
    this.isModalOpen = false;
  }

  async deleteCustomer(){
    await this.customerDb.deleteCustomerById(this.id as string)
    await this.router.navigate(['/customers']);
  }
}
