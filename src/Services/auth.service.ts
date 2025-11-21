import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
//@Injectable()->For restricting it only to certain components
export class AuthService {
  private readonly userName='alice'
  private readonly password='alice123'
  private isLoggedIn=false


  login(userName:string,password:string):boolean
  {
    if(userName===this.userName && password===this.password)
    {
      this.isLoggedIn=true;
      return this.isLoggedIn;
    }
    this.isLoggedIn=false
    return this.isLoggedIn
  }

  logout():void
  {
    this.isLoggedIn=false
  }

  constructor() { }
}
