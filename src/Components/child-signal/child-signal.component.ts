import { Component, input } from '@angular/core';
import { CounterService } from '../../Services/counter.service';

@Component({
  selector: 'app-child-signal',
  imports: [],
  templateUrl: './child-signal.component.html',
  styleUrl: './child-signal.component.css'
})
export class ChildSignalComponent {

name=input<number>()
}
