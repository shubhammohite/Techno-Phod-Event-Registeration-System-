import { Component, OnInit } from '@angular/core';
import { MasterService } from '../shared/service/master-service';
import { CompetationModel } from '../shared/models/competation';
import { CommonModule } from '@angular/common';
import { RouterLink,Router } from '@angular/router';
@Component({
  selector: 'app-homemain',
  imports: [CommonModule,RouterLink],
  templateUrl: './homemain.html',
  styleUrl: './homemain.css',
})
export class Homemain implements OnInit{
  competitions: CompetationModel[] = [];
  Activecompetitions: CompetationModel[] = [];
  userloggedData :any;
  constructor(private masterService:MasterService,private Router:Router) { }

  ngOnInit(): void {
    this.getallCompetation();
    const userdata = localStorage.getItem('userData');
    if(userdata != null){
      this.userloggedData = JSON.parse(userdata);
    }
  }

  getallCompetation() {
    this.masterService.getAllCompetationData().subscribe((res) => {
      this.competitions = res
      .filter(c => c.status == 'Upcoming')
      .slice(-10)   // show only last 10
      .reverse();  // latest first

      this.Activecompetitions = res.filter(c => c.status == 'Active' || c.status == 'Ongoing' || c.status == 'Running' || c.status == 'InProgress')
      .slice(-10)   // show only last 10
      .reverse();
  });
  }
  RegisterNavigate(){
      this.Router.navigate(['/login']);
  }
}
