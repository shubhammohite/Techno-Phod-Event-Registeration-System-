import { Routes } from '@angular/router';
import { Homemain } from './pages/homemain/homemain';
import { Login } from './pages/login/login';
import { Events } from './pages/events/events';
import { Dashboardmain } from './pages/dashboardmain/dashboardmain';

export const routes: Routes = [
{
  path:'',
  redirectTo:'home',
  pathMatch:'full'
},
{
  path:'home',
  component:Homemain
},
{
  path:'login',
  component:Login
},
{
  path:'events',
  component:Events
},
{
  path:'admindashboard',
  component:Dashboardmain
}
];
