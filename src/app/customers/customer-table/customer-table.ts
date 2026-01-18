import {Component, input, output} from '@angular/core';
import {Customer} from '../../models/Customer';
import {UserName} from '../user-name/user-name';
import {RouterLink} from '@angular/router';
import {NgOptimizedImage} from '@angular/common';
import {formattedDate} from '../../utils/formattedDate';
import {stringToDate} from '../../utils/stringToDate';

@Component({
  selector: 'app-customer-table',
  imports: [
    UserName,
    RouterLink,
    NgOptimizedImage
  ],
  templateUrl: './customer-table.html',
  styleUrl: './customer-table.css',
})
export class CustomerTable {
  customers = input.required<Customer[]>()

  onMakeActive = output<string>()

  async makeActive(id: string) {
    this.onMakeActive.emit(id);
  }

  protected readonly formattedDate = formattedDate;
  protected readonly stringToDate = stringToDate;
}
