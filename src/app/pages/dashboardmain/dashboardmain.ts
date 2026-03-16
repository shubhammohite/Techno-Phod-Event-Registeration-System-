import { Component } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { DashboardStats } from '../shared/models/dashboard';
import { MasterService } from '../shared/service/master-service';

Chart.register(...registerables);
@Component({
  selector: 'app-dashboardmain',
  imports: [],
  templateUrl: './dashboardmain.html',
  styleUrl: './dashboardmain.css',
})
export class Dashboardmain {
  dashboardData!: DashboardStats;

  constructor(private masterService: MasterService) {}
  ngOnInit(): void {
    this.getDashboardData();
  }
  getDashboardData(): void {
    this.masterService.getDashboardSummaryData().subscribe(Response =>{
      this.dashboardData = Response;
    });
  }

}
