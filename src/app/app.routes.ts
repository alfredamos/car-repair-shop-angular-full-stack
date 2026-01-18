import { Routes } from '@angular/router';
import {HomePage} from './home/home-page/home-page';
import {Unauthorized} from './home/unauthorized/unauthorized';
import {ChangePasswordPage} from './auth/change-password-page/change-password-page';
import {authGuard} from './guards/auth-guard';
import {EditProfilePage} from './auth/edit-profile-page/edit-profile-page';
import {LoginPage} from './auth/login-page/login-page';
import {SignupPage} from './auth/signup-page/signup-page';
import {CustomerList} from './customers/customer-list/customer-list';
import {CustomerAdd} from './customers/customer-add/customer-add';
import {CustomerDetail} from './customers/customer-detail/customer-detail';
import {CustomerEdit} from './customers/customer-edit/customer-edit';
import {ActiveCustomers} from './customers/active-customers/active-customers';
import {InactiveCustomers} from './customers/inactive-customers/inactive-customers';
import {adminGuard} from './guards/admin-guard';
import {TicketList} from './tickets/ticket-list/ticket-list';
import {TicketAdd} from './tickets/ticket-add/ticket-add';
import {TicketDetail} from './tickets/ticket-detail/ticket-detail';
import {TicketEdit} from './tickets/ticket-edit/ticket-edit';
import {CompletedTickets} from './tickets/completed-tickets/completed-tickets';
import {IncompletedTickets} from './tickets/incompleted-tickets/incompleted-tickets';
import {UserAssignTickets} from './users/user-assign-tickets/user-assign-tickets';
import {GetTicketByCustomerId} from './customers/get-ticket-by-customer-id/get-ticket-by-customer-id';
import {UserList} from './users/user-list/user-list';
import {UserDetail} from './users/user-detail/user-detail';

export const routes: Routes = [
  {path: '', component: HomePage},
  {path:"unauthorized", component: Unauthorized},
  {path:"change-password", component: ChangePasswordPage, canActivate:[authGuard]},
  {path:"edit-profile", component: EditProfilePage,  canActivate:[authGuard]},
  {path:"login", component: LoginPage},
  {path:"signup", component: SignupPage},

  {path:"customers", component: CustomerList, canActivate:[authGuard, adminGuard]},
  {path:"customers/add", component: CustomerAdd, canActivate:[authGuard, adminGuard]},
  {path:"customers/:id/delete", component: CustomerDetail, canActivate:[authGuard, adminGuard]},
  {path:"customers/:id/detail", component: CustomerDetail, canActivate:[authGuard]},
  {path:"customers/:id/edit", component: CustomerEdit, canActivate:[authGuard, adminGuard]},
  {path:"customers/all-active/get-all-active-customers", component: ActiveCustomers, canActivate:[authGuard, adminGuard]},
  {path:"customers/all-in-active/get-all-in-active-customers", component: InactiveCustomers, canActivate:[authGuard, adminGuard]},

  {path:"tickets", component: TicketList, canActivate:[authGuard, adminGuard]},
  {path:"tickets/add", component: TicketAdd, canActivate:[authGuard, adminGuard]},
  {path:"tickets/:id/delete", component: TicketDetail, canActivate:[authGuard, adminGuard]},
  {path:"tickets/:id/detail", component: TicketDetail, canActivate:[authGuard]},
  {path:"tickets/:id/edit", component: TicketEdit, canActivate:[authGuard, adminGuard]},
  {path:"tickets/completed-tickets", component: CompletedTickets, canActivate:[authGuard]},
  {path:"tickets/incomplete-tickets", component: IncompletedTickets, canActivate:[authGuard, adminGuard]},
  {path:"tickets/get-tickets-by-email/:emailParam", component: UserAssignTickets, canActivate:[authGuard]},
  {path:"tickets/get-tickets-by-customer-id/:customerId", component: GetTicketByCustomerId, canActivate:[authGuard, adminGuard]},

  {path: "users", component: UserList, canActivate:[authGuard, adminGuard]},
  {path: "users/:id/detail", component: UserDetail, canActivate:[authGuard]},
  {path: "users/:id/delete", component: UserDetail, canActivate:[authGuard, adminGuard]},


];
