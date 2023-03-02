import { Router, ActivatedRoute } from '@angular/router';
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
  selectedIndex: any;
  printedBarCodeList: any = [];
  printPage = 1;
  printPageLimit = '30';
  printed_total_count: any;
  no_of_barcodes: any;
  constructor(private formBuilder: FormBuilder, private http: HttpService, private message: NzMessageService, public global: GlobalServicesService,
    private sanitize: DomSanitizer, private router: Router, private acRoute: ActivatedRoute) { }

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
    'button': false,
    'printedList': false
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
  barCodeDetails = {
    'unprinted_barcode': 0,
    'default_no_of_barcodes': 0,
    'showTotal': false
  }
  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.acRoute.queryParams.subscribe((param) => {
      if (param['tabSection']) {
        this.selectedIndex = Number(param['tabSection'])
      } else {
        this.selectedIndex = 0
      }
      if (this.selectedIndex == 0) {
        this.getBarcodeList()
      } else {
        this.getPrintedList()
      }
    })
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

  // Printed List
  getPrintedList(tableFilter?) {
    this.api_call_loader['printedList'] = true
    let data = {}
    // if (this.searchValue) {
    //   this.page = 1;
    //   data['search_param'] = this.searchValue
    // }
    if (this.dateFilterValues) {
      this.printPage = 1;
      data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.distributorFilter) {
      this.printPage = 1;
      data['distributor_firm'] = this.distributorFilter;
    }
    // if (this.status) {
    //   this.printPage = 1;
    //   data['status'] = this.status;
    // }
    if (tableFilter) {
      this.printPage = tableFilter?.pageIndex;
      this.printPageLimit = tableFilter?.pageSize;
      data['page'] = this.printPage
      data['limit'] = this.printPageLimit
    } else {
      data['page'] = this.printPage
      data['limit'] = this.printPageLimit
    }
    this.printedBarCodeList = []
    this.api_call_loader['printedList'] = true;
    this.http.getPrintedBarcodeList(data).subscribe((res: any) => {
      if (res?.success) {
        this.printed_total_count = res?.total_count;
        this.printedBarCodeList = res?.data;
        this.api_call_loader['printedList'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['printedList'] = false
      }
    }, erro => {
      this.api_call_loader['printedList'] = false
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

  isLoading: boolean = false;
  // get distributors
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

  isModalOpen: boolean = false;
  barcodeRegisForm: FormGroup;
  statusChangeForm: FormGroup;
  barcodeId: any;
  isStatusModal: boolean = false;
  openModal(isStatusModal, id?) {
    this.no_of_barcodes = JSON.parse(localStorage.getItem('kvix_user_data'))?.DEFAULT_NO_OF_BARCODES

    this.isModalOpen = true;
    this.isStatusModal = isStatusModal;
    this.barcodeId = id;
    if (isStatusModal) {
      this.statusChangeForm = this.formBuilder.group({
        status: [null, [Validators.required]],
        remark: [null, [Validators.required]],
      })
    } else {
      if (this.selectedIndex == 0) {
        this.barcodeRegisForm = this.formBuilder.group({
          firm: [null, [Validators.required]],
          start_value: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
          end_value: ['', [Validators.required, Validators.pattern("^[0-9]*$")]]
        })
        
      } else {
        this.barcodeRegisForm = this.formBuilder.group({
          firm: [null, [Validators.required, Validators.required]],
          noOfBarcodes: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
        })
      }
    }
  }

  endValidatorCheck(form: FormGroup) {
    return (this.barcodeRegisForm.get('start_value').value + 0) > (this.barcodeRegisForm.get('end_value').value+0)
  }

  handleCancel() {
    this.barCodeDetails['unprinted_barcode'] = 0
    this.barCodeDetails['default_no_of_barcodes'] = 0
    this.barCodeDetails['showTotal'] = false;
  }

  getBarCodeCount() {
    console.log('Check on ID', this.barcodeRegisForm.get('firm').value)
    let param = { 'distributor_firm': this.barcodeRegisForm.get('firm').value }
    this.http.getUnprintedBarcodeCount(param).subscribe((res: any) => {
      if (res?.success) {
        this.barCodeDetails['unprinted_barcode'] = res?.data?.unprinted_barcode
        this.barCodeDetails['default_no_of_barcodes'] = res?.data?.default_no_of_barcodes;
        this.barCodeDetails['showTotal'] = true
      }
    })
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
      if (this.selectedIndex == 1) {
        formData.append('number_of_pages', this.barcodeRegisForm.get('noOfBarcodes').value);
      } else {
        formData.append('start_value', this.barcodeRegisForm.get('start_value').value);
        formData.append('end_value', this.barcodeRegisForm.get('end_value').value);
      }
      let urlToHit = this.selectedIndex == 1 ? this.http.prinBarCodesForDistributor(formData) : this.http.registerBarcode(formData)
      urlToHit.subscribe(res => {
        if (res?.success) {
          this.api_call_loader['button'] = false;
          this.message.success(res?.message);
          this.selectedIndex == 1 ? this.getPrintedList() : this.getBarcodeList();
          this.isModalOpen = false;
        } else {
          this.message.error(res?.message);
          this.api_call_loader['button'] = false;
        }
      }, err => this.api_call_loader['button'] = false);
    }
  }

  numSequence(n: number): Array<number> {
    return Array(n);
  }

  downloadMethod(data) {
    var pom = document.createElement('a');
    pom.setAttribute('target', '_blank')
    pom.setAttribute('download', 'true');
    pom.setAttribute('href', data);
    pom.style.display = 'none';
    document.body.appendChild(pom);
    pom.click();
    document.body.removeChild(pom);
  }

  onTabChange(tabIndex) {
    this.selectedIndex = tabIndex;
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
  }

  public show(blob, file_name) {
    window.open(blob)
    // var fileURL: any = URL.createObjectURL(blob);
    // var a = document.createElement("a");
    // a.href = fileURL;
    // a.target = '_blank';
    // Don't set download attribute
    // a.download = "Example.pdf";
    // a.click();
  }

  isSuffixRange:boolean = false;
  getRangeValidator(){
    
    return (Number(this.barcodeRegisForm.get('start_value').value)) >= (Number(this.barcodeRegisForm.get('end_value').value)) &&  (Number(this.barcodeRegisForm.get('end_value').value))> 0 ? true : false;
  }

}
function LessThanEnd(arg0: number): import("@angular/forms").ValidatorFn | import("@angular/forms").ValidatorFn[] {
  throw new Error('Function not implemented.');
}

function MoreThanStart(arg0: number): import("@angular/forms").ValidatorFn | import("@angular/forms").ValidatorFn[] {
  throw new Error('Function not implemented.');
}

