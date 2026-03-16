import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'
import { CompetationModel } from '../shared/models/competation';
import { MasterService } from '../shared/service/master-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [FormsModule,CommonModule, ReactiveFormsModule],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events implements OnInit {
  competitionForm!: FormGroup;

  competitionObj: CompetationModel = new CompetationModel();
  competitions:CompetationModel [] = [];
  isEditMode : boolean = false;
  competitionId: any;
  pageSize: number = 4;
  currentPage: number = 1;
  totalPages: number = 0;
  toastr = inject(ToastrService);

  constructor(private fb: FormBuilder, private masterService: MasterService) {
    this.initializeForm();
    //this.loadDummyData(); // optional
  }
  ngOnInit():void{
    this.getallCompetation();
  }

  getallCompetation(){
    this.masterService.getAllCompetationData().subscribe((res)=>{
      this.competitions = res.reverse();
      this.totalPages = Math.ceil(this.competitions.length / this.pageSize);
      this.setPage(1);
      console.log('All Competation Data:',res);
    })
  }
  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;

    this.currentPage = page;

    const startIndex = (page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    this.competitions = this.competitions.slice(startIndex, endIndex);
  }

  goToPrevious(): void {
    if (this.currentPage > 1) {
      this.setPage(this.currentPage - 1);
    }
  }

  goToNext(): void {
    if (this.currentPage < this.totalPages) {
      this.setPage(this.currentPage + 1);
    }
  }
  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  // 🔹 Initialize Reactive Form
  initializeForm() {
    this.competitionForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  formatDateForInput(date: Date): string {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: '2-digit', day: '2-digit' };
    return new Intl.DateTimeFormat('en-US', options).format(new Date(date));
  }

  onEdit(item: CompetationModel): void {
    console.log('Selected competition:', item);

    this.isEditMode = true;
    this.competitionId = item.competitionId;

    // Patch form with selected row data
    this.competitionForm.patchValue({
      title: item.title,
      description: item.description,
      startDate: item.startDate,
      endDate: item.startDate,
      status: item.status
    });

    // Keep object in sync
    this.competitionObj = { ...item };

    this.toastr.warning('Editing Competition ID: ' + this.competitionId);
  }

  onDelete(item: CompetationModel): void {
    this.masterService.deleteCompetationData(item.competitionId).subscribe({next: (res: any) => {
          this.toastr.warning('Competition Deleted Successfully');
          this.getallCompetation(); // refresh list
        },
        error: (err) => {
          console.error(err);
          this.toastr.error('Error while deleting competition');
        }
      });

  }

  onSubmit(): void {

    if (this.competitionForm.invalid) {
      this.competitionForm.markAllAsTouched();
      return;
    }

    // Build object from form
    const formValue = this.competitionForm.value;

    this.competitionObj = {
      ...this.competitionObj,
      title: formValue.title,
      description: formValue.description,
      startDate: new Date(formValue.startDate),
      endDate: new Date(formValue.endDate),
      status: formValue.status
    };

    if (this.isEditMode) {

      // UPDATE
      this.masterService.updateCompetationData(this.competitionId,this.competitionObj).subscribe({next: (res: any) => {

            this.toastr.info('Competition Updated Successfully');
            this.resetForm();
            this.getallCompetation(); // refresh list
          },
          error: (err) => {
            this.toastr.error('Error while updating competition');
          }
        });

    } else {

      // CREATE
      this.masterService.onSaveCompetationData(this.competitionObj).subscribe({next: (res: any) => {
            this.toastr.success('Competition Created Successfully');
            this.resetForm();
            this.getallCompetation(); // refresh list
          },
          error: (err) => {
            this.toastr.error('Error while creating competition');
          }
        });
    }
  }

  resetForm(){
    this.competitionForm.reset();
    this.competitionObj = new CompetationModel();
    this.isEditMode = false;
  }



}
