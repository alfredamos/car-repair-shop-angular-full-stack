import {inject, Injectable, signal} from '@angular/core';
import {CustomerService} from './customer-service';
import {Customer} from '../models/Customer';
import {ApiClientService} from './api-client-service';

@Injectable({
  providedIn: 'root',
})
export class CustomerDb {
  public data = signal<Customer[]>([]);
  private isLoading = signal(false);
  private error = signal<string | null>(null);

  customerService = inject(CustomerService);
  apiClientService = inject(ApiClientService) as ApiClientService<Customer | null>;

  async getCustomers() {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Customer[]>("/customers");
      this.updateCustomers(response.data);
      return response.data;
    } catch (err: any) {
      this.error.set(err.message);
      throw err;
    } finally {
      this.isLoading.set(false);

    }
  }

  async getAllActiveCustomers() {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Customer[]>("/customers/all-active/get-all-active-customers");
      this.updateCustomers(response.data);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async getAllInActiveCustomers() {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Customer[]>("/customers/all-inactive/get-all-inactive-customers");
      this.updateCustomers(response.data);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async getCustomerById(id: string) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Customer>(`/customers/${id}`);
      return response.data
    } catch (err: any) {
      this.error.set(err.message);
      throw err;
    } finally {
      this.isLoading.set(false);
    }
  }

  async makeActiveOrDeActive(id: string) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.patch<Customer>(`/customers/change-status/${id}`, null);
      return response.data
    } catch (err: any) {
      this.error.set(err.message);
      throw err;
    } finally {
      this.isLoading.set(false);
    }
  }

  async deleteCustomerById(id: string) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.delete<Customer>(`/customers/${id}`);
      const newCustomers = this.customerService.customers()?.filter(customer => customer.id !== response.data.id);
      this.updateCustomers(newCustomers);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async editCustomerById(id: string, customer: Customer) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.patch<Customer>(`/customers/${id}`, customer);
      const newCustomers = this.customerService.customers()?.map(customer => customer.id === response.data.id ? response.data : customer);
      this.updateCustomers(newCustomers);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  private updateCustomers(newCustomers: Customer[]) {
    this.data.set(newCustomers);
    this.customerService.updateCustomers(newCustomers);
    this.customerService.setLocalStorage(newCustomers);
  }

  async createCustomer(customer: Customer) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.post<Customer>(`/customers`, customer);
      const newCustomers = [...this.customerService.customers(), response.data];
      this.updateCustomers(newCustomers);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }
}
