import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-loans',
  templateUrl: './loans.component.html',
  styleUrls: ['./loans.component.css']
})
export class LoansComponent implements OnInit {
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


  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService, private router:Router) { }
  loansList: any = []
  tabSets: any = []
  selectedIndex : any;
  status: any
  isSchemeModalOpen: boolean = false;
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  page: any = 1
  globalPageSize: any = 30;
  total_count: any
  searchValue: any
  distributorFilter: any;
  customerFilter: any;
  globalBranchData: any;
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getTabSets()
    // this.getLoansList();

    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        // this.getLoansList();
      }
      else if (res == 0 || res == '') {
        this.globalBranchData = null
        // this.getLoansList();
      }
    })
  }

  getTabSets() {
    let data = { status: 'for_lms' }
    this.http.getStatusForActions(data).subscribe((res: any) => {
      this.tabSets[0] = {id:0,name:'All'}
      this.tabSets[1] = {id:0.1,name:'Active'}
      this.tabSets = res?.data.filter(item => item.name !== "Disbursed")
      // res.data.unshift("role");
      res?.data.forEach(element => {
        if(element.name == "Disbursed"){
          this.tabSets.unshift({name:'All', id:0},{name:'Active', id:0.1})
          this.tabSets.unshift(element)
          this.selectedIndex = element.id;
          this.getLoansList();
        }
      });
    })
  }

  getLoansList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (this.globalBranchData) {
      this.page = 1
      data['filter_by_branch'] = this.globalBranchData;
    }
    if (this.searchValue) {
      this.page = 1
      data['keyword'] = this.searchValue
    }
    if (this.dateFilterValues && (this.dateFilterValues[0])) {
      this.page = 1
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    
    if (this.selectedIndex > 0) {
      this.page = 1;
      if(this.selectedIndex == 25){
        data['status_id'] = JSON.stringify([25,34,6])
      }else if(this.selectedIndex == 0.1){
        data['status_id'] = JSON.stringify([25,34])
      }else{
        data['status_id'] = JSON.stringify([this.selectedIndex])
      }
      
    }
    if (this.distributorFilter) {
      this.page = 1
      data['distributor_firm'] = this.distributorFilter;
    }
    if (this.customerFilter) {
      this.page = 1
      data['customer'] = this.customerFilter;
    }

    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }

    this.http.getLMSLoansList(data).subscribe((res: any) => {
      if (res?.success) {
        this.loansList = res?.data?.results
        this.total_count = res?.data?.total_count
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  //date filter
  dateFilterValues: any;

  resetFilters() {
    this.page = 1;
    this.globalPageSize = 30
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null;
    this.distributorFilter = null;
    this.customerFilter = null;
    this.getLoansList();
  }

  //get distributors
  isLoading: boolean = false;
  distributors: any[];
  getDistributors() {
    this.isLoading = true;
    this.http.getDistributorsList().subscribe((res: any) => {
      if (res?.success) {
        this.isLoading = false;
        this.distributors = res?.data?.results;
      } else {
        this.isLoading = false;
        this.message.error(res?.message);
      }
    })
  }

  exportLoanList() {
    let params = {}
    if (this.searchValue) {
      params['keyword'] = this.searchValue
    }

    if (this.selectedIndex > 0) {
      if(this.selectedIndex == 25){
        params['status_id'] = JSON.stringify([25,34,6])
      }else if(this.selectedIndex == 0.1){
        params['status_id'] = JSON.stringify([25,34])
      }else{
        params['status_id'] = JSON.stringify([this.selectedIndex])
      }
    }
      

    if (this.dateFilterValues?.length > 0) {
      params['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      params['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.distributorFilter) {
      params['distributor_id'] = this.distributorFilter
    }
    if (this.customerFilter) {
      params['customer_id'] = this.customerFilter
    }

    if (this.status) {
      params['stakeholder_status'] = this.status
    }
    params['export_excel'] = "True"

    this.http.getLMSLoansList(params).subscribe((res: any) => {
      if (res) {
        console.log("", res)
        const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
        FileSaver.saveAs(res.data, "export_loan_list" + `.csv`)
        this.message.remove(generateloader);
      }
    })

  }

  onTabChange(tab) {
    this.selectedIndex = tab
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
    this.getLoansList()
  }

}
