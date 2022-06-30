import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-branch',
  templateUrl: './add-branch.component.html',
  styleUrls: ['./add-branch.component.css']
})
export class AddBranchComponent implements OnInit {

  addBranchForm: FormGroup;

  constructor(private fb: FormBuilder,private http: HttpService, private message: NzMessageService, private route: Router) { 
  }

  statesList$: Observable<any>;
  ngOnInit(): void {
    this.addBranchForm = this.fb.group({
      branchName: ['', [Validators.required]],
      addressLine1: ['', [Validators.required]],
      addressLine2: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      pinCode: ['', [Validators.required]],
      contactNum: ['', [Validators.required]],
      // branchCode: ['', [Validators.required]],
      status: ['', [Validators.required]]
    });

    this.getStates();
  }

  isOkLoading:boolean=false;

  handleOk(): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('branch_name', this.addBranchForm.get('branchName').value);
    formData.append('address_line_1', this.addBranchForm.get('addressLine1').value);
    formData.append('address_line_2', this.addBranchForm.get('addressLine2').value);
    formData.append('city', this.addBranchForm.get('city').value);
    formData.append('state', this.addBranchForm.get('state').value);
    formData.append('pincode', this.addBranchForm.get('pinCode').value);
    formData.append('branch_contact_number', this.addBranchForm.get('contactNum').value);
    formData.append('is_active', this.addBranchForm.get('status').value=="active"? 'true': 'false');
    this.http.addNewBranch(formData).subscribe(res => {
      if(res?.success){
        this.isOkLoading=false;
        this.message.success(res?.message);
        this.route.navigate(['/masters/branches'])
      } else {
        this.message.error(res?.message);
        this.isOkLoading=false;
      }
    })
  }

  onCancel(e: MouseEvent): void {
    e.preventDefault();
    this.addBranchForm.reset();
    for (const key in this.addBranchForm.controls) {
      if (this.addBranchForm.controls.hasOwnProperty(key)) {
        this.addBranchForm.controls[key].markAsPristine();
        this.addBranchForm.controls[key].updateValueAndValidity();
      }
    }

    this.route.navigate(['/masters/branches'])
  }

  setValuesForEdit(){
    
  }

  statesList:any[];
  getStates(){
    this.http.getStates().subscribe(res=>{
      if(res?.success){
        this.statesList=res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }
}