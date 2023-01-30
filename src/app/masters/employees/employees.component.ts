import { Component, OnInit } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { FormControl } from '@angular/forms';
import { differenceInCalendarDays } from 'date-fns';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import * as moment from 'moment';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {
  disabledDate = (current: Date): boolean =>
    // Can not select days before today and today
    differenceInCalendarDays(current, new Date()) > 0;
  customRanges = {
    Today: [new Date(), new Date()],
    'Last 7 days': [new Date().setDate(new Date().getDate() - 7), new Date()],
    'This Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1), new Date()],
    'Last Month': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 1), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 3 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 3), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'Last 6 Months': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 6), new Date(new Date().getFullYear(), new Date().getMonth(), -1, 30, 31)],
    'This Year': [new Date(new Date().getFullYear(), 0, 1), new Date()],
    // 'Last Year': [new Date(new Date().getFullYear(), new Date().getMonth(), 1).setMonth(new Date().getMonth() - 12), new Date(new Date().getFullYear(), new Date().getMonth(), 1)],
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
    // d.setMonth(d.getMonth() - 3);
  };
  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  // modal
  passwordModel: boolean = false;
  isDeleteModalOpen: boolean = false;
  isModalOpen: boolean = false;
  isShowPasswordModalOpen: boolean = false;
  isOkLoading: boolean = false;
  isCountModalOpen: boolean = false;
  isRoleModalOpen: boolean = false;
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
  status: any;
  _currEmployeeDetails: any
  globalBranchData: any;
  // Designation
  _currDesignation: any;
  deisgnationList: any = []

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    // this.getEmployeeList()

    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getEmployeeList();
      }
      else if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getEmployeeList();
      }
    })
  }

  isExportLoading: boolean = false
  getEmployeeList(tableFilter?, type?) {

    let data = {}
    if (this.globalBranchData) {
      data['filter_by_branch'] = this.globalBranchData;
    }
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
    if (this.status) {
      data['status_id'] = this.status
    }

    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      let start_date = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      let end_date = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
      data['start_date'] = start_date;
      data['end_date'] = end_date;
    }

    if (this.filterByRoles) {
      data['page'] = 1
      data['role'] = this.filterByRoles;
    }
    if (this._currDesignation) {
      data['page'] = 1
      data['designation'] = this._currDesignation;
    }
    if (type == 'exportEmployee') {
      this.isExportLoading = true
      data['export_excel'] = 'True'
    } else {
      this.api_call_loader['listLoader'] = true;
    }
    // this.message.genr  
    this.http.getEmployeeList(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportEmployee') {
          FileSaver.saveAs(res.data, 'Employee.csv');
          this.message.success('Employee Data exported Successfully');
        } else {
          this.employeesList = res?.data?.results
          this.total_count = res?.data?.total_count
          this.api_call_loader['listLoader'] = false
        }
        this.isExportLoading = false
      } else {
        this.message.error(res?.message)
        this.isExportLoading = false
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.filterByRoles = null;
    this.status = null
    this._currDesignation = null;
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

  employeePassword: string = null;
  openShowPasswordModal(id: number, branch_code: string) {
    this.http.getEmployeePassword(id).subscribe(res => {
      if (res?.success) {
        this.message.success(res?.message);
        this.employeePassword = res?.data?.password;
      } else {
        this.message.error(res?.message);
      }

    });
    this.isShowPasswordModalOpen = true;
    this.employee_code = branch_code;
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

  employeeDetail: any = {};
  openChangePasswordModal(employeeName, employeeId, employeeCode) {
    this.employeeDetail['employeeName'] = employeeName;
    this.employeeDetail['employeeId'] = employeeId;
    this.employeeDetail['employeeCode'] = employeeCode;

    this.passwordModel = true;
  }


  //date filter
  dateFilterValues: any = '';

  //filter by
  filterByRoles: any;
  isLoading: boolean = false;

  handleCancel() {
    this.isShowPasswordModalOpen = false;
    this.employee_code = ''
    this.employeePassword = ''
  }

  getDesignations() {
    this.isLoading = true;
    this.http.getDesignations().subscribe((res: any) => {
      if (res) {
        this.deisgnationList = res?.data
        this.isLoading = false;
      }
    })
  }

  countDataList: any[];
  openCountModal(index) {
    this.isCountModalOpen = true;
    this.countDataList = this.employeesList[index].branches_assigned;
  }

  roleMappings: any[];
  roleName: string;
  cardLoader: boolean;
  openRoleModal(role) {
    this.isRoleModalOpen = true;
    this.cardLoader = true;
    this.roleName = role?.role;
    this.http.getRoleMapping(role?.id).subscribe((res) => {
      if (res?.success) {
        this.cardLoader = false;
        let dataset = []
        for (let i = 0; i < res?.data?.role_controler_mapping.length; i++) {
          let element = res?.data?.role_controler_mapping[i];
          for (let j = 0; j < element?.controller_function?.length; j++) {
            let temp = element?.controller_function[j];
            if (temp.flag) {
              dataset.push(temp)
            }

          }
        }
        this.roleMappings = dataset
        // this.roleMappings = res?.data?.role_controler_mapping.find(elem=> elem.module=='Employee').controller_function;        
      } else {
        this.message.error(res?.message);
      }
    })
  }
}
