import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
    this.createSearchByDateForm();
    this.createSearchForm();
    this.setMaxDates();
 
    this.onChangeToDate();
    this.onChangeFromDate(); 
  }

  searchByDateForm: FormGroup;
  createSearchByDateForm() {
    this.searchByDateForm = new FormGroup({
      fromDate: new FormControl('', Validators.required),
      toDate: new FormControl('', Validators.required),
    });
  }
  searchForm: FormGroup;
  createSearchForm() {
    this.searchForm = new FormGroup({
      search: new FormControl('', [Validators.required, this.noWhitespaceValidator]),
    });
  }

  public noWhitespaceValidator(control: FormControl) {
    const isWhitespace = (control.value || '').trim().length === 0;
    const isValid = !isWhitespace;
    return isValid ? null : { 'whitespace': true };
}

  maxFromDate: string;
  maxToDate: string;
  setMaxDates() {
    const currentDate = new Date();
    let month: number = currentDate.getMonth() + 1;
    this.maxToDate = currentDate.getFullYear() + '-' + ((month < 9) ? 0 + '' + month : month) + '-' + (currentDate.getDate() < 9 ? 0 + '' + currentDate.getDate() : currentDate.getDate());

    let formDate = currentDate.getDate() - 1;
    this.maxFromDate = currentDate.getFullYear() + '-' + ((month < 9) ? 0 + '' + month : month) + '-' + (formDate < 9 ? 0 + '' + formDate : formDate);
  }


  onChangeToDate() {
    this.searchByDateForm.get('toDate').valueChanges.subscribe(date => this.maxFromDate = date);
  }

  toMinDate: string;
  onChangeFromDate() {
    this.searchByDateForm.get('fromDate').valueChanges.subscribe(date => this.toMinDate = date);
  }

  filterName: string = 'ALL';
  onFilter() {
    
  }
  onSearch() {
    
  }

  searchItem: string;

  onReset(){
    this.searchByDateForm.reset();
    this.searchForm.reset();
  }

  onSearchDate() {
    if (this.searchByDateForm.invalid) {
      return;
    }
    
   
  }

  onDelete(){
    Swal.fire({
     html: '<div class="d-flex flex-column align-items-center"> <img src="assets/images/others/Vector.png" class=" img-fluid d-block mb-4" alt=""> <h4 class="mb-4">You are about to delete an employee detail with Employee code Emp-023</h4> <h5 class="text-muted">This action will delete the details permanently. Are You Sure? </h5></div>',
      text: "You won't be able to revert this!",
      showCancelButton: true,
      confirmButtonColor: '#282828',
      cancelButtonColor: '#d33',
      confirmButtonText: 'OK!'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire(
          'Deleted!',
          'Your file has been deleted.',
          'success'
        )
      }
    })
  }

  isPassShow:boolean=false;
}
