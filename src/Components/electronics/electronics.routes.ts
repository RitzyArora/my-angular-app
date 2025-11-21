import {Routes} from '@angular/router'
import { ElectronicsComponent } from './electronics.component'


export const routes:Routes=[
    {
        path:'',
        component:ElectronicsComponent,
         children:[
                    {path:"homeappliances",loadComponent:()=>import('../home-appliances/home-appliances.component')
                        .then(m=>m.HomeAppliancesComponent)
                    },
                    {path:"laptops",loadComponent:()=>import('../laptops/laptops.component').then(m=>m.LaptopsComponent)},
                 {path:'',redirectTo:'homeappliances',pathMatch:'full'}
                ]
    }
   
]