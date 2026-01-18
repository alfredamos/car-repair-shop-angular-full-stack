import {Component, input, OnChanges, OnInit, output, signal, SimpleChanges} from '@angular/core';
import {Customer} from '../../models/Customer';
import {email, form, FormField, required} from '@angular/forms/signals';

@Component({
  selector: 'app-customer-form',
  imports: [
    FormField
  ],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css',
})
export class CustomerForm implements OnInit , OnChanges{
  formLabel = input.required<string>();
  initialCustomerInfo = input.required<Customer>();
  customer = signal<Customer>(new Customer());

  onBackButton = output<void>();
  onSubmitForm = output<Customer>();
  onResetButton = output<void>();

  customerForm = form(this.customer, (schemaPath) => {
    required(schemaPath.name, {message: 'Name is required'});
    required(schemaPath.address, {message: 'Address is required'});
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});
    required(schemaPath.phone, {message: 'Phone is required'});
    required(schemaPath.image, {message: 'Image is required'});
    required(schemaPath.dateOfBirth, {message: 'Date of Birth is required'});
    required(schemaPath.notes, {message: 'Note is required'});

  })

  ngOnInit(): void {
    this.initialCustomerInfo();
    this.customer.set(this.initialCustomerInfo())
  }

  ngOnChanges(_changes: SimpleChanges) {
    this.initialCustomerInfo();
    this.customer.set(this.initialCustomerInfo())
  }

  backButton() {
    this.onBackButton.emit()
  }

  resetButton() {
    this.customer.set(this.initialCustomerInfo())
    this.onResetButton.emit()
  }

  submitForm($event: Event) {
    $event.preventDefault()
    this.onSubmitForm.emit(this.customer())
  }
}
