import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-auth',
  imports: [FormsModule,CommonModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
  // providers:[AuthService]-if the service is restricted to use in this component only
})
export class AuthComponent {
 username=''
 password=''
 message=''

 constructor(private authService:AuthService){}

 login()
 {
  const success=this.authService.login(this.username,this.password)
  this.message=success?'Logged in Successfully':'Invalid credentials!! please try again'
 }

 logout()
 {
  this.authService.logout()
  this.message="Logged Out Successfully"
  this.username=''
  this.password=''
 }
}
