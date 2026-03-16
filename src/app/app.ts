import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink, Router } from '@angular/router';
import { MasterService } from './pages/shared/service/master-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TechnoPhod');
  userloggedData :any;
  masterService = inject(MasterService);
  constructor(private router:Router) {
    this.readLocalData(),
    this.masterService.$loginDone.subscribe((res)=>{
    this.readLocalData();
    })
  }
  readLocalData(){
    const userdata = localStorage.getItem('userData');
    if(userdata != null){
      this.userloggedData = JSON.parse(userdata);
    }
  }
  onLogout(){
  localStorage.removeItem('userData');
  this.userloggedData = undefined;
  this.router.navigate(['/home']);
  }
}
