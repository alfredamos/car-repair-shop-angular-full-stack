import {Component, input, output, signal, SimpleChanges} from '@angular/core';
import {email, FormField, form, required} from '@angular/forms/signals';
import {User} from '../../models/User';
import {Gender} from '../../models/Gender';
import {EditUserProfileModel} from '../../models/auth/EditUserProfileModel';

@Component({
  selector: 'app-edit-profile-form',
  imports: [
    FormField
  ],
  templateUrl: './edit-profile-form.html',
  styleUrl: './edit-profile-form.css',
})
export class EditProfileForm {
  user = input.required<User>()
  onEditProfile = output<EditUserProfileModel>();
  onBackToList = output<void>();

  editUserProfileModel = signal<EditUserProfileModel>({
    email: "",
    name: "",
    image: "",
    phone: "",
    password: "",
    gender: Gender.Male,
  })

  editUserProfileForm = form(this.editUserProfileModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});
    required(schemaPath.name, {message: "Name is required"});
    required(schemaPath.image, {message: "Image is required"});
    required(schemaPath.password, {message: "Password is required"});
    required(schemaPath.phone, {message: "Phone is required"});
  })

  ngOnInit(){
    this.onLoadUser();
  }

  ngOnChanges (_changes: SimpleChanges){
    this.onLoadUser();
  }

  onLoadUser = () => {
    this.user();
    this.editUserProfileModel.set({...this.user(), password: ""});
  }


  onSubmit=($event: Event)=> {
    $event.preventDefault()

    this.onEditProfile.emit(this.editUserProfileModel())
  }

  backToList() {
    this.onBackToList.emit()
  }

  protected readonly Gender = Gender;
}
