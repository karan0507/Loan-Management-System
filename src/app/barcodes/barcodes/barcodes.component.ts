import { DomSanitizer } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import * as moment from 'moment';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-barcodes',
  templateUrl: './barcodes.component.html',
  styleUrls: ['./barcodes.component.css']
})
export class BarcodesComponent implements OnInit {

  constructor(private formBuilder: FormBuilder, private http: HttpService, private message: NzMessageService, public global: GlobalServicesService,
    private sanitize: DomSanitizer) { }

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
  barcodeList: any = [];
  distributorFilter: any;
  status: any;

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getBarcodeList()
  }

  getBarcodeList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (this.searchValue) {
      this.page = 1;
      data['search_param'] = this.searchValue
    }
    if (this.dateFilterValues) {
      this.page = 1;
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.distributorFilter) {
      this.page = 1;
      data['distributor_firm'] = this.distributorFilter;
    }
    if (this.status) {
      this.page = 1;
      data['status'] = this.status;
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
    this.barcodeList = []
    this.api_call_loader['listLoader'] = true;
    this.http.getBarcodeList(data).subscribe((res: any) => {
      if (res?.success) {
        this.total_count = res?.total_count;
        this.barcodeList = res?.data;
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  resetFilters() {
    this.dateFilterValues = null;
    this.status = null
    this.page = 1;
    this.globalPageSize = '30';
    this.searchValue = null;
    this.distributorFilter = null;
    this.getBarcodeList();
  }

  isLoading:boolean=false;
  // get distributors
  distributors: any[];
  getDistributors() {
    this.isLoading=true;
    this.http.getDistributorsList().subscribe((res: any) => {
      if (res?.success) {
        this.isLoading=false;
        this.distributors = res?.data?.results;
      } else {
        this.isLoading=false;
        this.message.error(res?.message);
      }
    })
  }

  isModalOpen: boolean = false;
  barcodeRegisForm: FormGroup;
  statusChangeForm: FormGroup;
  barcodeId: any;
  isStatusModal: boolean = false;
  openModal(isStatusModal, id?) {
    this.isModalOpen = true;
    this.isStatusModal = isStatusModal;
    this.barcodeId = id;
    if (isStatusModal) {
      this.statusChangeForm = this.formBuilder.group({
        status: [null, [Validators.required]],
        remark: [null, [Validators.required]],
      })
    } else {
      this.barcodeRegisForm = this.formBuilder.group({
        firm: [null, [Validators.required]],
        noOfBarcodes: [null, [Validators.required, Validators.pattern("^[0-9]*$")]],
      })
    }

  }

  onSubmit() {
    this.api_call_loader['button'] = true;
    let formData = new FormData();

    if (this.isStatusModal) {
      formData.append('barcode_firm', this.barcodeId);
      formData.append('remarks', this.statusChangeForm.get('remark').value);
      formData.append('stakeholder_status', this.statusChangeForm.get('status').value);

      this.http.changeBarcodeStatus(formData).subscribe(res => {
        if (res?.success) {
          this.api_call_loader['button'] = false;
          this.message.success(res?.message);
          this.getBarcodeList();
          this.isModalOpen = false;
        } else {
          this.message.error(res?.message);
          this.api_call_loader['button'] = false;
        }
      }, err => this.api_call_loader['button'] = false);
    } else {
      formData.append('distributor_firm', this.barcodeRegisForm.get('firm').value);
      formData.append('number_of_barcodes', this.barcodeRegisForm.get('noOfBarcodes').value);

      this.http.registerBarcode(formData).subscribe(res => {
        if (res?.success) {
          this.api_call_loader['button'] = false;
          this.message.success(res?.message);
          this.getBarcodeList();
          this.isModalOpen = false;
        } else {
          this.message.error(res?.message);
          this.api_call_loader['button'] = false;
        }
      }, err => this.api_call_loader['button'] = false);
    }
  }

  downloadMethod(data) {
    var pom = document.createElement('a');
    pom.setAttribute('target','_blank')
    pom.setAttribute('download', 'true');
    pom.setAttribute('href',data);
    pom.style.display = 'none';
    document.body.appendChild(pom);
    pom.click();
    document.body.removeChild(pom); 
  }



}
