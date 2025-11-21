import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private authenticatedUser=false

  constructor() { }

  userLogin():boolean{
    return this.authenticatedUser
  }

  userLogout=()=>{
    return false
  }

  checkAuthentication():boolean{
    if(this.userLogin())
      return true
    else 
      return this.userLogout()
  }
}
