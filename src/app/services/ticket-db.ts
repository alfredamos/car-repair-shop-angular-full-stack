import {inject, Injectable, signal} from '@angular/core';
import {TicketService} from './ticket-service';
import {Ticket} from '../models/Ticket';
import {ApiClientService} from './api-client-service';

@Injectable({
  providedIn: 'root',
})
export class TicketDb {
  public data = signal<Ticket[]>([]);
  private isLoading = signal(false);
  private error = signal<string | null>(null);

  apiClientService = inject(ApiClientService) as ApiClientService<Ticket | null>;
  ticketService = inject(TicketService);

  async getAllTickets(){
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Ticket[]>(`/tickets`);
      this.updateTickets(response.data)
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async getTicketById(id: string) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Ticket>(`/tickets/${id}`);
      return response.data
    } catch (err: any) {
      this.error.set(err.message);
      throw err;
    } finally {
      this.isLoading.set(false);
    }
  }

  async getCompletedTickets(){
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Ticket[]>(`/tickets/all/get-all-complete-tickets`);
      this.updateTickets(response.data)
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async getIncompleteTickets(){
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Ticket[]>(`/tickets/all/get-all-incomplete-tickets`);
      this.updateTickets(response.data)
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }
  async getTicketsByUserEmail(email: string){
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Ticket[]>(`/tickets/get-tickets-by-user-email/${email}`);
      this.updateTickets(response.data)
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async getTicketsByCustomerId(customerId: string){
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.get<Ticket[]>(`/tickets/get-tickets-by-customer-id/${customerId}`);
      this.updateTickets(response.data);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async ticketJobCompleted(id: string){
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.patch<Ticket>(`/tickets/change-status/${id}`, null);
      return response.data
    } catch (err: any) {
      this.error.set(err.message);
      throw err;
    } finally {
      this.isLoading.set(false);
    }
  }

  async deleteTicketById(id: string) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.delete<Ticket>(`/tickets/${id}`);
      const newTickets = this.ticketService.tickets()?.filter(ticket => ticket.id !== response.data.id);
      this.updateTickets(newTickets);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  private updateTickets(newTickets: Ticket[]) {
    this.data.set(newTickets);
    this.ticketService.updateTickets(newTickets);
    this.ticketService.setLocalStorage(newTickets);
  }

  async editTicketById(id: string, ticket: Ticket) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.patch<Ticket>(`/tickets/${id}`, ticket);
      const allTickets = this.ticketService.tickets();
      const newTickets = allTickets?.map(ticket => ticket.id === response.data.id ? response.data : ticket);
      this.updateTickets(newTickets);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }

  async createTicket(ticket: Ticket) {
    this.isLoading.set(true);
    this.error.set(null);
    try {
      const response = await this.apiClientService.post<Ticket>(`/tickets`, ticket);
      const newTickets = [...this.ticketService.tickets(), response.data];
      this.updateTickets(newTickets);
    } catch (err: any) {
      this.error.set(err.message);
    } finally {
      this.isLoading.set(false);
    }
  }
}
