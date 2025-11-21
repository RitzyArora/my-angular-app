import { Component } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-name',
  imports: [],
  templateUrl: './name.component.html',
  styleUrl: './name.component.css'
})
export class NameComponent {
  userName:string|null=null

  dyanamicParameter(pm:ParamMap)
  {
    this.userName=pm.get('userName')
  }

  constructor(private route:ActivatedRoute)
  {
     this.route.paramMap.subscribe(this.dyanamicParameter.bind(this))

    //this.route.paramMap.subscribe(p=>{this.userName=p.get('userName')})
  }

}
