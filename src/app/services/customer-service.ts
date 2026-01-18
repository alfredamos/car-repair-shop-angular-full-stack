import {computed, inject, Injectable, signal} from '@angular/core';
import {BrowserStorageService} from './browser-storage-service';
import {Customer} from '../models/Customer';
import {LocalStorageKey} from '../models/LocalStorageKey';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private customersState = signal<Customer[]>([]);
  customers = computed(() => (this.customersState.asReadonly())() || this.getLocalStorage());

  storageService = inject(BrowserStorageService);

  updateCustomers(customers: Customer[]) {
    this.customersState.set(customers);
  }

  removeCustomers(){
    this.customersState.set([]);
    this.removeStorage();
  }

  findCustomerById(id: string) {
    return (this.customersState()?.find(customer => customer.id === id) ?? this.getLocalStorage()?.find(customer => customer.id === id)) as Customer;
  }

  setLocalStorage(customers: Customer[]) {
    this.storageService.set(LocalStorageKey.customerKey, JSON.stringify(customers));
    //localStorage.setItem(LocalStorageKey.customerKey, JSON.stringify(customers));
  }

  getLocalStorage(){
    return JSON.parse(this.storageService.get(LocalStorageKey.customerKey) as string) as Customer[] ?? [];
    //return JSON.parse(localStorage.getItem(LocalStorageKey.customerKey) as string) as Customer[] ?? [];
  }

  removeStorage(){
    this.storageService.remove(LocalStorageKey.customerKey);
    //localStorage.removeItem(LocalStorageKey.customerKey);
  }
}
