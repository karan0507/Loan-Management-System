import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { promise } from 'protractor';
import { HttpService } from 'src/app/shared/services/http.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { Data } from '@angular/router';
import * as moment from 'moment';
import { DomSanitizer } from '@angular/platform-browser';
import * as FileSaver from 'file-saver';
@Component({
  selector: 'app-collaterals',
  templateUrl: './collaterals.component.html',
  styleUrls: ['./collaterals.component.css']
})
export class CollateralsComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService, public global: GlobalServicesService, public sanitize: DomSanitizer) { }
  isVaultHistoryModal : boolean = false;
  vaultsTrailList : any = []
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
  distributorFilter: any;
  vaultsFilter: any;
  status: any;
  globalBranchData: any;
  unsubscribeList = { 'branchId': null }
  ngOnInit(): void {
    this.page = 1;

    this.globalPageSize = '30';
    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getCollatralsList();
      }
      if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getCollatralsList();

      }
    })
  }

  getCollatralsList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (this.globalBranchData) {
      data['branch'] = this.globalBranchData;
    }
    if (this.searchValue) {
      this.page = 1;
      data['keyword'] = this.searchValue
    }
    if (this.dateFilterValues?.length > 0) {
      this.page = 1;
      data['from_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this.distributorFilter) {
      this.page = 1;
      data['distributor_id'] = this.distributorFilter;
    }
    if (this.vaultsFilter) {
      this.page = 1;
      data['vault'] = this.vaultsFilter;
    }
    if (this.status) {
      this.page = 1;
      data['status_id'] = this.status;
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

    this.collatralsList = []
    this.http.getCollateralsList(data).subscribe((res: any) => {
      if (res?.success) {
        this.collatralsList = res?.data.results;
        this.collatralsList.forEach(element => {
          if (element.collateral_placement) {
            element.collateral_placement['old_name'] = element.collateral_placement?.vault.vault_name + ' ' + element.collateral_placement?.vault.vault_code;
            element.collateral_placement['curr_vault'] = null
          } else {
            element.collateral_placement = { id: null, is_active: false, vault: { id: null }, curr_vault: null, isLoading:false }
          }
        });
        console.log(this.collatralsList);
        
        this.total_count = res?.data.total_count;
        this.api_call_loader['listLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['listLoader'] = false
      }
    })
  }

  collateralCheckout(id) {
    this.http.collateralCheckout(id).subscribe((res: any) => {
      if (res.success) {
        this.message.success(res?.message)
        this.getCollatralsList()
      } else {
        this.message.error(res?.message)
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.dateFilterValues = null;
    this.status = null
    this.vaultsFilter = null;
    this.distributorFilter = null;
    this.page = 1;
    this.globalPageSize = 30
    this.getCollatralsList();
  }


  public noWhitespaceValidator(control: FormControl) {
    const isWhitespace = (control.value || '').trim().length === 0;
    const isValid = !isWhitespace;
    return isValid ? null : { 'whitespace': true };
  }
  isLoading: boolean = false;
  // get distributors
  distributors: any[];

  //modal
  isVisibleImages = false;
  imageArray = [];
  blockImage: any;
  expandedImage: string = "";
  insideModal: any;
  title: any;

  showModalInvoice(id, isPackage?): void {
    if (isPackage) {
      if (id.length > 0) {
        id.forEach(element => {
          this.imageArray.push({ collateral_images: element,collateral_rekognition:[] })
        });
        this.title = "Package Images";
        this.insideModal = true;
        this.isVisibleImages = true;
      }
    } else {
      this.fetchAdminCollateralInvoice(id);
    }
    // this.isVisibleInvoice=true;
  }

  showModalPhoto(id): void {
    this.title = "Images";
    this.fetchAdminCollateralPhotos(id);// this.isVisible = true;

  }


  closeModalData(e) {
    this.insideModal = false;
    this.isVisibleImages = false;
    this.imageArray = [];
    this.blockImage = "";
    this.expandedImage = "";
  }

  /// fetch admin photos
  fetchAdminCollateralPhotos(id) {
    this.api_call_loader['button'] = true;
    this.http.viewCollateralPhotos(id).subscribe((res: any) => {
      if (res.success) {
        if (res?.data) {
          this.insideModal = true;
          this.isVisibleImages = true;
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
        // this.isVisibleImages=false;
      }
      this.api_call_loader['button'] = false;
    }
    )
  }
  // fetch collateralInvoice
  fetchAdminCollateralInvoice(id) {
    this.http.viewCollateralInvoice(id).subscribe((res: any) => {
      if (res?.success) {
        this.title = "Invoice";
        this.insideModal = false;
        this.isVisibleImages = true;
        if (res?.data) {
          this.imageArray = res?.data;
        }
      } else {
        this.message.error(res.message);
      }
    }
    )
  }

  exporCollateralList() {
    let params = {}
    if (this.searchValue) {
      params['keyword'] = this.searchValue
    }
    if (this.dateFilterValues?.length > 0) {
      params['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      params['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }

    if (this.distributorFilter) {
      params['distributor_id'] = this.distributorFilter;
    }

    if (this.status) {
      params['stakeholder_status'] = this.status
    }

    this.http.exportCollateralList(params).subscribe((res: any) => {
      if (res) {
        FileSaver.saveAs(res.data, 'Collateral.csv')
      }
    })

  }

  vaultsList : any = []
  getVaultsList(id?) {
    let data = {}
    if (id) {
      data['branch'] = id?.branch_id
    }
    this.isLoading = true;
    this.http.getVaultList(data).subscribe((res: any) => {
      if (res?.success) {
        this.isLoading = false;
        this.vaultsList = res?.data?.results;
      } else {
        this.isLoading = false;
        this.message.error(res?.message)
      }
    })
  }


  verifyLoanCollatralVault(collateralId, placement, check, loopId) {
    this.collatralsList[loopId].collateral_placement.isLoading = true

    let formData = new FormData();
    formData.append("loan_collateral", collateralId);
    formData.append("vault", placement);
    formData.append("is_active", check);

      this.http.editCollatralCheckIn(formData, collateralId).subscribe((res: any) => {
        if (res?.success) {
          this.collatralsList[loopId].collateral_placement.isLoading = false
          this.message.success(res?.message);
          this.getCollatralsList();
        } else {
          this.message.error(res?.message);
          this.collatralsList[loopId].collateral_placement.isLoading = false
        }
      },error=>{
        this.collatralsList[loopId].collateral_placement.isLoading = false
      })
  }

}
