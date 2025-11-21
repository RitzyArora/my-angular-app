import { Routes } from '@angular/router';
import { GreetingComponent } from '../Components/greeting/greeting.component';
import { BootstrapdemoComponent } from '../Components/bootstrapdemo/bootstrapdemo.component';
import { HttpDemoComponent } from '../Components/http-demo/http-demo.component';
import { NoMatchComponent } from '../Components/no-match/no-match.component';
import { SignalDemoComponent } from '../Components/signal-demo/signal-demo.component';
import { ElectronicsComponent } from '../Components/electronics/electronics.component';
import { HomeAppliancesComponent } from '../Components/home-appliances/home-appliances.component';
import { LaptopsComponent } from '../Components/laptops/laptops.component';
import { TemplateDrivenFormsComponent } from '../Components/template-driven-forms/template-driven-forms.component';
import { NameComponent } from '../Components/name/name.component';
import { authGuard } from '../Guards/auth.guard';
import { EditComponent } from '../Components/edit/edit.component';
import { unsavedGuard } from '../Guards/unsaved.guard';

export const routes: Routes = [
    {path:'',redirectTo:'/greeting',pathMatch:'full'},//default route
    {path:'greeting',component:GreetingComponent},
    {path:'bootstrapdemo',component:BootstrapdemoComponent},
    {path:'httpdemo',component:HttpDemoComponent},
    {path:'signaldemo',component:SignalDemoComponent,canActivate:[authGuard]},
    {path:'electronics',loadChildren:()=>import('../Components/electronics/electronics.routes').then(m=>m.routes)
       },
    {path:"templatedriven",component:TemplateDrivenFormsComponent,outlet:'right'},
    {path:'lazy',loadComponent:()=>import('../Components/lazy/lazy.component').then(lc=>lc.LazyComponent)},

    {path:'name/:userName',component:NameComponent},
    {path:'edit',component:EditComponent,canDeactivate:[unsavedGuard]},

    {path:'**',component:NoMatchComponent} //wildcard route always place it at the last
];
