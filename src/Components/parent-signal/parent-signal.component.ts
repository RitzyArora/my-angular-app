import { Component, signal } from '@angular/core';
import { CounterService } from '../../Services/counter.service';
import { ChildSignalComponent } from '../child-signal/child-signal.component';

@Component({
  selector: 'app-parent-signal',
  imports: [ChildSignalComponent],
  templateUrl: './parent-signal.component.html',
  styleUrl: './parent-signal.component.css'
})
export class ParentSignalComponent {
  counter=signal(0)

increment(){this.counter.update(data=>data+1)}
decrement(){this.counter.update(data=>data-1)}
reset(){this.counter.set(0)}


}