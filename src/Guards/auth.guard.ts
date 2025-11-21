import { CanActivateFn } from '@angular/router';
import { AuthenticationService } from '../Services/authentication.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
const authenticationService=inject(AuthenticationService)
if(authenticationService.checkAuthentication())
  {
    return true;
  }
  else
  {
    alert("Access Denied!!")
    return false
  }
};
