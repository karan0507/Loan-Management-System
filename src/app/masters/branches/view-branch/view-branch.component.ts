import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-view-branch',
  templateUrl: './view-branch.component.html',
  styleUrls: ['./view-branch.component.css']
})
export class ViewBranchComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) { }
  viewDistTabs: any = [{ name: 'General' }]
  isModalOpen: boolean;
  _currBranchId: any
  isOkLoading: boolean
  empPage = 1;
  empPageSize = 30;
  employeeList: any = []
  emp_total_count: any;

  jwelerPage = 1;
  jwelerPageSize = 30;
  jwelerList: any = []
  jweler_total_count: any

  vaultPage = 1;
  vaultPageSize = 30;
  vaultList: any = []
  vaults_total: any;
  ngOnInit(): void {
    this.acRoute.queryParams.subscribe((params => {
      if (params['id']) {
        this._currBranchId = params['id'];
        this.getBranchDetails();
        this.getEmployeeList();
        this.getJwellerList();
        this.getVaultsList()
      }
    }))

  }

  details: any;
  cardLoader: boolean;
  api_loader = {
    'employee': false,
    'jweler': false,
    'vaults': false
  }
  branchId: any;

  getBranchDetails() {
    this.cardLoader = true;
    let id: any = null;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.branchId = res.id;
    });
    this.http.getShowBranch(this.branchId).subscribe(res => {
      this.cardLoader = false;
      if (res?.success) {
        this.details = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  onStatusChange(data) {
    this.isOkLoading = true;
    this.http.makeBranchActiveInactive(this.branchId, data.status).subscribe(res => {
      if (res?.success) {
        this.getBranchDetails();
        this.message.success(res?.message);
        this.isOkLoading = false;
        this.isModalOpen = false;
      } else {
        this.message.error(res?.message);
      }
    }, err => this.isOkLoading = false)
  }

  getEmployeeList(tableFilter?) {
    this.api_loader['employee'] = true;
    let data = {}
    if (this._currBranchId) {
      data['filter_by_branch'] = this._currBranchId;
    }
    if (tableFilter) {
      this.empPage = tableFilter?.pageIndex;
      this.empPageSize = tableFilter?.pageSize;
      data['page'] = this.empPage
      data['limit'] = this.empPageSize
    }
    else {
      data['page'] = this.empPage
      data['limit'] = this.empPageSize
    }

    this.http.getEmployeeList(data).subscribe((res: any) => {
      if (res?.success) {
        this.employeeList = res?.data?.results
        this.emp_total_count = res?.data?.total_count
        this.api_loader['employee'] = false
      } else {
        this.message.error(res?.message)
        this.api_loader['employee'] = false
      }
    })
  }

  getJwellerList(tableFilter?) {
    if (this.api_loader['jweler']) {
      return
    }
    this.api_loader['jweler'] = true
    let data = {}
    if (this._currBranchId) {
      data['filter_by_branch'] = this._currBranchId
    }

    if (tableFilter) {
      this.jwelerPage = tableFilter?.pageIndex;
      this.jwelerPageSize = tableFilter?.pageSize;
      data['page'] = this.jwelerPage
      data['limit'] = this.jwelerPageSize
    } else {
      data['page'] = this.jwelerPage
      data['limit'] = this.jwelerPageSize
    }

    this.http.getDistributorsList(data).subscribe((res: any) => {
      if (res?.success) {
        this.jwelerList = res?.data?.results
        this.jweler_total_count = res?.data?.total_count
        this.api_loader['jweler'] = false
      } else {
        this.message.error(res?.message)
        this.api_loader['jweler'] = false
      }
    })
  }

  getVaultsList(tableFilter?) {
    this.api_loader['vaults'] = true;
    let data = {}
    if (this._currBranchId) {
      data['branch'] = this._currBranchId;
    }
    if (tableFilter) {
      this.vaultPage = tableFilter?.pageIndex;
      this.vaultPageSize = tableFilter?.pageSize;
      data['page'] = this.vaultPage
      data['limit'] = this.vaultPageSize
    }
    else {
      data['page'] = this.vaultPage
      data['limit'] = this.vaultPageSize
    }
    
    this.http.getVaultList(data).subscribe((res: any) => {
      if (res?.success) {
        this.vaultList = res?.data?.results
        this.vaults_total = res?.data?.total_count
        this.api_loader['vaults'] = false
      } else {
        this.message.error(res?.message)
        this.api_loader['vaults'] = false
      }
    })
  }

}
