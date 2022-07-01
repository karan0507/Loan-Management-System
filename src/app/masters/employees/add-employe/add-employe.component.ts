import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-employe',
  templateUrl: './add-employe.component.html',
  styleUrls: ['./add-employe.component.css']
})
export class AddEmployeComponent implements OnInit {
  addEmployeeForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private route: Router) { 
  }

  ngOnInit(): void {
    this.addEmployeeForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      employeeCode: ['', [Validators.required]],
      associatedTeam: ['', [Validators.required]],
      designation: ['', [Validators.required]],
      role: ['', [Validators.required]],
      reportingManager: ['', [Validators.required]],
      branch: ['', [Validators.required]],
      mobileNum: ['', [Validators.required]],
      email: ['', [Validators.email, Validators.required]],
      password: ['', [Validators.required]],
      confirm: ['', [this.confirmValidator]],
      status: ['', [Validators.required]]
    });

    this.getTeamDepartments()
    this.getRoles()
    this.getDesignations()
    this.getBranches()
  }

  isConfirmLoading = false;

  handleOk(): void {
    this.isConfirmLoading = true;
    setTimeout(() => {
      this.isConfirmLoading = false;
    }, 1000);
  }

  handleCancel(): void {
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.addEmployeeForm.reset();
    for (const key in this.addEmployeeForm.controls) {
      if (this.addEmployeeForm.controls.hasOwnProperty(key)) {
        this.addEmployeeForm.controls[key].markAsPristine();
        this.addEmployeeForm.controls[key].updateValueAndValidity();
      }
    }
  }

  validateConfirmPassword(): void {
    setTimeout(() => this.addEmployeeForm.controls.confirm.updateValueAndValidity());
  }

  confirmValidator = (control: FormControl): { [s: string]: boolean } => {
    if (!control.value) {
      return { error: true, required: true };
    } else if (control.value !== this.addEmployeeForm.controls.password.value) {
      return { confirm: true, error: true };
    }
    return {};
  };

  //get team departments
  teamDepartmentList:any[];
  getTeamDepartments(){
    this.http.getTeamDepartments().subscribe(res=>{
      if (res?.success) {
        this.teamDepartmentList = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  //get designations
  designationsList:any[];
  getDesignations(){
    this.http.getDesignations().subscribe(res=>{
      if (res?.success) {
        this.designationsList = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  //get roles
  roleList:any[];
  getRoles(){
    this.http.getRoles().subscribe(res=>{
      if (res?.success) {
        this.roleList = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  //get branches
  branchList:any[];
  getBranches(){
    this.http.getBranchList().subscribe(res=>{
      if (res?.success) {
        this.branchList = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }
}
