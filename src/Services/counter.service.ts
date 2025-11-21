import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CounterService {
  //writable signal
  private _count=signal(0)
 //readable signal
  count=computed(()=>this._count());

  
increment()
{
 this._count.update(data=>data+1) 
}

decrement()
{
 this._count.update(data=>data-1) 
}

reset()
{
  this._count.set(0)
}

  constructor() { }
}
