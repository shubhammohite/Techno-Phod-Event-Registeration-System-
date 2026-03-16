import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { CompetationModel } from '../models/competation';
import { environement } from '../../../../environments/environment';
import { DashboardStats } from '../models/dashboard';

@Injectable({
  providedIn: 'root',
})
export class MasterService {
 $loginDone : Subject<void> = new Subject<void>();
 url = environement.baseurl;

constructor(private http:HttpClient){}

onSaveCompetationData(data:CompetationModel){
  return this.http.post(`${this.url}/competition`,data);
}
getAllCompetationData(){
  return this.http.get<CompetationModel[]>(`${this.url}/GetAllCompetition`);
}

updateCompetationData(competitionId: number,data: CompetationModel) {
  return this.http.put(`${this.url}/update/${competitionId}`,data);
}

deleteCompetationData(competitionId: number) {
  return this.http.delete(`${this.url}/delete/${competitionId}`);
}

getDashboardSummaryData(){
  return this.http.get<DashboardStats>(`${this.url}/GetDashboardSummary`);
}
}