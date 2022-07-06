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
  isEditMode: boolean;
  ngOnInit(): void {
    this.route.url.includes('/edit-branch') ? this.isEditMode = true : this.isEditMode = false;

    this.addEmployeeForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      // employeeCode: ['', [Validators.required]],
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
    this.getReportingManagers()
  }

  isOkLoading = false;

  handleOk(): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('first_name', this.addEmployeeForm.get('firstName').value);
    formData.append('last_name', this.addEmployeeForm.get('lastName').value);
    formData.append('email', this.addEmployeeForm.get('email').value);
    formData.append('mobile', this.addEmployeeForm.get('mobileNum').value);
    formData.append('associated_team', this.addEmployeeForm.get('associatedTeam').value);
    formData.append('designation', this.addEmployeeForm.get('designation').value);
    formData.append('reporting_manager', this.addEmployeeForm.get('reportingManager').value);
    formData.append('role', this.addEmployeeForm.get('role').value);
    let branch:any[]=[this.addEmployeeForm.get('branch').value];
    formData.append('branches_assigned', JSON.stringify(branch));
    formData.append('password', this.addEmployeeForm.get('password').value);
    formData.append('confirm_password', this.addEmployeeForm.get('confirm').value);
    formData.append('is_active', this.addEmployeeForm.get('status').value == "Active" ? 'active' : 'inactive');

    // this.isEditMode ? formData.append('id', this.editId) : '';

    this.http.addNewEmployee(formData).subscribe(res => {
      this.isOkLoading = false;
      if (res?.success) {
        this.message.success(res?.message);
        this.route.navigate(['/masters/employee'])
      } else {
        this.message.error(res?.message);
      }
    });
  }

  handleCancel(e: MouseEvent): void {
    e.preventDefault();
    this.addEmployeeForm.reset();
    for (const key in this.addEmployeeForm.controls) {
      if (this.addEmployeeForm.controls.hasOwnProperty(key)) {
        this.addEmployeeForm.controls[key].markAsPristine();
        this.addEmployeeForm.controls[key].updateValueAndValidity();
      }
    }

    this.route.navigate(['/masters/employee']);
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

  //get reporting manager
  reportingManagersList:any[];
  getReportingManagers(){
    this.http.getReportingManagers().subscribe(res=>{
      if (res?.success) {
        this.reportingManagersList = res?.data?.results;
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
