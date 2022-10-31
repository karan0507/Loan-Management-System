import { Component,Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import * as moment from 'moment';
@Component({
  selector: 'app-packege-table',
  templateUrl: './packege-table.component.html',
  styleUrls: ['./packege-table.component.css']
})
export class PackegeTableComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }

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



  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  dateFilterValues: any;
  page: any
  globalPageSize: any;
  total_count: any;
  searchValue: any
  collatralsList: any = [];
  status: any;
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    
    this.getPackages();

  }
 
  @Input() loanId:any;
  getPackages(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.pageIndex;
      this.globalPageSize = tableFilter?.pageSize;
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['limit'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['keyword'] = this.searchValue
    }
    if (this.dateFilterValues?.length > 0) {
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.status) {
      data['status_id'] = this.status;
    }
    if (this.loanId) {
      // data['loan_request_id'] = 503;
      data['loan_request_id'] = this.loanId;
    }

    this.api_call_loader['listLoader'] = true;
    this.http.viewLMSLoanPackages(data).subscribe((res: any) => {
      if (res?.success) {
        this.collatralsList = res?.data.results;
        this.total_count = res?.data.total_count;
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null
    this.page = 1;
    this.getPackages();
  }

  //modal
  isVisibleImages = false;
  imageArray = [];
  blockImage: any;
  expandedImage: string = "";
  invoiceArray = [];
  insideModal: any;
  title: any;

  showModalPhoto(id): void {
    this.title = "Images";
    this.insideModal = true;
    this.isVisibleImages = true;
    this.fetchAdminCollateralPhotos(id);// this.isVisible = true;

  }
  onChangeImage(s) {
    this.expandedImage = s;
    this.blockImage = "";
  }
  closeModal() {
    this.insideModal = null;
    this.isVisibleImages = false;
    this.imageArray = [];
    this.blockImage = "";
    this.expandedImage = "";
    this.invoiceArray = [];
  }

  /// fetch admin photos
  fetchAdminCollateralPhotos(id) {
    this.api_call_loader['button'] = true;
    this.http.viewCollateralPhotos(id).subscribe((res: any) => {
      if (res.success) {
        if (res?.data) {
          this.imageArray = res?.data;
          if (this.imageArray) {
            this.blockImage = this.imageArray[0];
          }
        }
      } else {
        this.imageArray = [
          "../../../../assets/images/others/Rectangle 3590.svg",
          "../../../../assets/images/others/Rectangle 3591.svg",
          "../../../../assets/images/others/Rectangle 3592.svg",
          "../../../../assets/images/others/Rectangle 3593.svg",
          "../../../../assets/images/others/Rectangle 3594.svg",
        ]
        this.blockImage = this.imageArray[0];
        this.message.error(res.message);
      }
      this.api_call_loader['button'] = false;
    }
    )
  }

}
