import {computed, inject, Injectable, signal} from '@angular/core';
import {BrowserStorageService} from './browser-storage-service';
import {Ticket} from '../models/Ticket';
import {LocalStorageKey} from '../models/LocalStorageKey';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private ticketsState = signal<Ticket[]>([]);
  tickets = computed(() => (this.ticketsState.asReadonly())() || this.getLocalStorage());

  storageService = inject(BrowserStorageService);

  updateTickets(tickets: Ticket[]) {
    this.ticketsState.set(tickets);
  }

  removeTickets(){
    this.ticketsState.set([]);
    this.removeStorage();
  }

  findTicketById(id: string) {
    return (this.ticketsState()?.find(ticket => ticket.id === id) ?? this.getLocalStorage()?.find(ticket => ticket.id === id)) as Ticket;
  }

  setLocalStorage(tickets: Ticket[]) {
    this.storageService.set(LocalStorageKey.ticketKey, JSON.stringify(tickets));
    //localStorage.setItem(LocalStorageKey.ticketKey, JSON.stringify(tickets));
  }

  getLocalStorage(){
    return JSON.parse(this.storageService.get(LocalStorageKey.ticketKey) as string) as Ticket[] ?? [];
    //return JSON.parse(localStorage.getItem(LocalStorageKey.ticketKey) as string) as Ticket[] ?? [];
  }

  removeStorage(){
    this.storageService.remove(LocalStorageKey.ticketKey);
    //localStorage.removeItem(LocalStorageKey.ticketKey);
  }
}
