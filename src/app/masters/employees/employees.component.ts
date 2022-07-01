import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService) { }
  // modal
  passwordModel: boolean=false;
  isDeleteModalOpen: boolean = false;
  isShowPasswordModalOpen:boolean=false;
  isOkLoading: boolean = false;

  // loader
  api_call_loader = {
    'listLoader': false,
    'button': false
  }

  //  Table attributes
  page: any = 1;
  globalPageSize: any = '30';
  total_count: any
  searchValue: any
  employeesList: any = [];


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getEmployeeList()
  }

  getEmployeeList(tableFilter?) {
    this.api_call_loader['listLoader'] = true;
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue
    }

    this.http.getEmployeeList(data).subscribe((res: any) => {
      if (res?.success) {
        this.employeesList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.getEmployeeList();
  }

  employeeId: number;
  employee_code: string;
  openDeleteModal(id: number, branch_code: string) {
    this.employeeId = id;
    this.isDeleteModalOpen = true;
    this.employee_code = branch_code;
  }
  closeDeleteModal(id: number) {
    this.employeeId = null;
    this.isDeleteModalOpen = false;
    this.isShowPasswordModalOpen = false;
  }

  employeePassword:string= null;
  openShowPasswordModal(id: number, branch_code: string) {
    this.http.getEmployeePassword(id).subscribe(res => {
      if (res?.success) {
        this.message.success(res?.message);
        this.employeePassword=res?.data?.password;
      } else {
        this.message.error(res?.message);
      }

    });
    this.isShowPasswordModalOpen = true;
    this.employee_code = branch_code;
  }

  closeShowPasswordModal(id: number) {
    this.isShowPasswordModalOpen = null;
    this.isShowPasswordModalOpen = false;
  }

  onDelete() {
    this.isOkLoading = true;
    this.http.deleteEmployee(this.employeeId).subscribe((res: any) => {
      if (res?.success) {
        this.isOkLoading = false;
        this.isDeleteModalOpen = false;
        this.employeeId = null;
        this.message.success(res?.message);
        this.getEmployeeList()
      } else {
        this.message.error(res?.message);
        this.isOkLoading = false;
      }
    })
  }

  onMakeActiveInactive(id) {
    this.http.makeEmployeeActiveInactive(id).subscribe(res => {
      if (res?.success) {
        this.message.success(res?.message);
        this.getEmployeeList();
      } else {
        this.message.error(res?.message);
      }

    })
  }  

  employeeDetail:any={};
  openChangePasswordModal(employeeName, employeeId, employeeCode){
    this.employeeDetail['employeeName']= employeeName;
    this.employeeDetail['employeeId']= employeeId;
    this.employeeDetail['employeeCode']= employeeCode;

    this.passwordModel=true;
  }
}
