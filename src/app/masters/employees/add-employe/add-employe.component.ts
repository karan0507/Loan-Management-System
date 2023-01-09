import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { Observable } from 'rxjs';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-employe',
  templateUrl: './add-employe.component.html',
  styleUrls: ['./add-employe.component.css']
})
export class AddEmployeComponent implements OnInit, ComponentCanDeactivate {
  addEmployeeForm: FormGroup;
  branches: any;
  isDirty = false;
  branchList: Array<any>;
  branchData: string[] = [];
  passwordVisible: boolean = false;
  confirmPasswordVisible: boolean = false;
  isModalOpen: boolean = false
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute, public global: GlobalServicesService) {
  }
  canDeactivate(): boolean {
    return !this.isDirty
  };

  isEditMode: boolean;
  ngOnInit(): void {
    this.route.url.includes('/edit-employee') ? this.isEditMode = true : this.isEditMode = false;

    if (this.isEditMode) {
      this.getTeamDepartments();
      this.getRoles();
      this.getDesignations();
      this.getBranches();
      this.getReportingManagers();
      this.setValuesForEdit();
    }

    this.addEmployeeForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      employeeCode: ['', [Validators.required]],
      associatedTeam: ['', [Validators.required]],
      designation: ['', [Validators.required]],
      role: ['', [Validators.required]],
      reportingManager: [''],
      branch: [null, [Validators.required]],
      mobileNum: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-z]{2,4}$")]],
      password: ['', [!this.isEditMode ? Validators.required : Validators.nullValidator]],
      confirm: ['', [!this.isEditMode ? this.confirmValidator : Validators.nullValidator]],
      // status: ['', [Validators.required]]
    });

  }

  isOkLoading = false;

  handleOk(): void {
    this.isOkLoading = true;
    this.isDirty = false;
    let formData = new FormData();
    formData.append('first_name', this.addEmployeeForm.get('firstName').value ? this.addEmployeeForm.get('firstName').value : '');
    formData.append('last_name', this.addEmployeeForm.get('lastName').value ? this.addEmployeeForm.get('lastName').value : '');
    formData.append('employee_code', this.addEmployeeForm.get('employeeCode').value ? this.addEmployeeForm.get('employeeCode').value : '');
    formData.append('email', this.addEmployeeForm.get('email').value ? this.addEmployeeForm.get('email').value : '');
    formData.append('mobile', this.addEmployeeForm.get('mobileNum').value ? this.addEmployeeForm.get('mobileNum').value : '');
    formData.append('associated_team', this.addEmployeeForm.get('associatedTeam').value ? this.addEmployeeForm.get('associatedTeam').value : '');
    formData.append('designation', this.addEmployeeForm.get('designation').value ? this.addEmployeeForm.get('designation').value : '');
    formData.append('reporting_manager', this.addEmployeeForm.get('reportingManager').value ? this.addEmployeeForm.get('reportingManager').value : '');
    formData.append('role', this.addEmployeeForm.get('role').value ? this.addEmployeeForm.get('role').value : '');
    if (this._currentFileName) {
      formData.append('profile_image', this._currentFileName)
    }

    let branch: any[] = [this.addEmployeeForm.get('branch').value];
    formData.append('branches_assigned', JSON.stringify(this.addEmployeeForm.get('branch').value));
    // formData.append('is_active', this.addEmployeeForm.get('status').value == "Active" ? 'active' : 'inactive');
    if (!this.isEditMode) {
      formData.append('password', this.addEmployeeForm.get('password').value);
      formData.append('confirm_password', this.addEmployeeForm.get('confirm').value);
    }

    this.isEditMode ? formData.append('id', this.editId) : '';

    this.http.addNewEmployee(formData).subscribe(res => {
      this.isOkLoading = false;
      if (res?.success) {
        this.message.success(res?.message);
        this.route.navigate(['/masters/employee'])
      } else {
        this.message.error(res?.message);
      }
    }, err => this.isOkLoading = false);
  }


  fileList: any = [];
  _currentFileName: any
  url: any
  beforeUploadName = (file: NzUploadFile): boolean => {
    let reader = new FileReader();
    if (!((file?.type == 'img') || (file?.type == 'jpeg') || (file?.type == 'png') || (file?.type == 'image/jpeg') || (file?.type == 'image/png'))) {
      this.fileList = [];
      this._currentFileName = null;
      this.message.error('Please check the file type')
      return false
    }
    this.fileList = [];
    this.fileList = this.fileList.concat(file);
    this._currentFileName = file;
    reader.readAsDataURL(this._currentFileName);
    reader.onload = () => {
      this.url = reader.result;
    };
    this.isModalOpen = false
    return false;
  };
  handleCancelModal() {
    this.isModalOpen = false;
  }

  handleCancel(e: MouseEvent): void {
    this.onReset(e);
    this.route.navigate(['/masters/employee']);
  }

  editId: any;
  cardLoader: boolean = false;
  setValuesForEdit() {
    if (!this.isEditMode) {
      return;
    }
    this.cardLoader = true;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.editId = res.id;
    });
    this.http.getSpecificEmployee(this.editId).subscribe(res => {
      if (res?.success) {
        const data = res?.data;
        this.url = res?.data?.profile_image;
        // this._currentFileName = this.url
        this.addEmployeeForm.get('firstName').setValue(data.first_name);
        this.addEmployeeForm.get('lastName').setValue(data.last_name);
        this.addEmployeeForm.get('email').setValue(data.email);
        this.addEmployeeForm.get('mobileNum').setValue(data.mobile);
        this.addEmployeeForm.get('employeeCode').setValue(data.employee_code);
        this.addEmployeeForm.get('associatedTeam').setValue(data.associated_team);
        this.addEmployeeForm.get('designation').setValue(data.designation?.id);
        this.addEmployeeForm.get('reportingManager').setValue(data.reporting_manager);
        this.addEmployeeForm.get('role').setValue(data.role?.id);
        let selectedBranches: any[] = [];
        data.branches_assigned.forEach(branch => {
          selectedBranches.push(branch.branch_id);
        });
        this.addEmployeeForm.get('branch').setValue(selectedBranches);
        // this.addEmployeeForm.get('status').setValue(data.status);
        this.cardLoader = false;
      } else {
        this.message.error(res?.message);
      }
    });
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
  // Filter Loader
  isLoading: boolean = false;
  //get team departments
  teamDepartmentList: any[];
  getTeamDepartments() {
    this.isLoading = true;
    this.http.getTeamDepartments().subscribe(res => {
      if (res?.success) {
        this.isLoading = false;
        this.teamDepartmentList = res?.data;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  //get designations
  designationsList: any[];
  getDesignations() {
    this.isLoading = true;
    this.http.getDesignations().subscribe(res => {
      if (res?.success) {
        this.isLoading = false;
        this.designationsList = res?.data;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  //get roles
  roleList: any[];
  getRoles() {
    this.isLoading = true;
    this.http.getRoles().subscribe(res => {
      if (res?.success) {
        this.isLoading = false;
        this.roleList = res?.data;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  //get reporting manager
  reportingManagersList: any[];
  getReportingManagers() {
    this.isLoading = true;
    this.http.getReportingManagers().subscribe(res => {
      if (res?.success) {
        this.isLoading = false;
        this.reportingManagersList = res?.data?.results;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  //get branches
  debounce: any;
  getBranches(key?) {

    this.isLoading = true;
    clearTimeout(this.debounce);
    this.debounce = setTimeout(() => {
      let data = {}
      if (key) {
        data['keyword'] = key;
      }
      this.http.getBranchList(data).subscribe((res: any) => {
        if (res?.success) {
          this.isLoading = false;
          this.branchList = res?.data?.results
        } else {
          this.isLoading = false;
          this.message.error(res?.message);
        }
      })
    }, 600)

  }

  onReset(e: MouseEvent) {
    e.preventDefault();
    this.addEmployeeForm.reset();
    for (const key in this.addEmployeeForm.controls) {
      if (this.addEmployeeForm.controls.hasOwnProperty(key)) {
        this.addEmployeeForm.controls[key].markAsPristine();
        this.addEmployeeForm.controls[key].updateValueAndValidity();
      }
    }
  }
}
