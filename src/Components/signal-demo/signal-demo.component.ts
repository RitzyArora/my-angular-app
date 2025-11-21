import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signal-demo',
  imports: [],
  templateUrl: './signal-demo.component.html',
  styleUrl: './signal-demo.component.css'
})
export class SignalDemoComponent {
counter=signal(0)

tripleCounter=computed(()=>this.counter()*3)


constructor(){
  effect(()=>{
    console.log(`Counter is now having this value ${this.counter()}`)
  })
}

increment()
{
 this.counter.update(data=>data+1) 
}

decrement()
{
 this.counter.update(data=>data-1) 
}

}
