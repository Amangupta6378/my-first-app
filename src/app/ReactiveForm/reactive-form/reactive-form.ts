import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reactive-form',
  styleUrl: './reactive-form.css',
  templateUrl: './reactive-form.html',
})
export class ReactiveForm {
  // email = new FormControl('')
  // password = new FormControl('')

  // showData(){
  //   // console.log('Show data')
  //   console.log(this.email.value, this.password.value)
  // }

  // resetData(){
  //   this.email.setValue(''),
  //   this.password.setValue('')
  // }

  loginform = new FormGroup({
    name : new FormControl('aman', [Validators.required, Validators.maxLength(10)]),
    email : new FormControl('aman@gmail.com', [Validators.required, Validators.email]),
    password : new FormControl('123456', [Validators.required, Validators.minLength(8)]),

  })

  get name(){
    return this.loginform.get('name')
  }
  get email(){
    return this.loginform.get('email')
  }
  get password(){
    return this.loginform.get('password')
  }

  handleProfile(){
   console.log( this.loginform.value)
  }
}
