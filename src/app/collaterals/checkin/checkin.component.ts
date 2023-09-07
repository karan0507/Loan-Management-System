import { GlobalServicesService } from './../../shared/services/global-services.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { Data, Router } from '@angular/router';
import { differenceInCalendarDays } from 'date-fns';
import * as moment from 'moment';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { stringify } from 'querystring';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-checkin',
  templateUrl: './checkin.component.html',
  styleUrls: ['./checkin.component.css']
})
export class CheckinComponent implements OnInit {
  // Card Variables:
  api_call_loader = {
    'listLoader': false,
    'accordian': false,
    'listLoader1': false,
  }
  vaultsList: any = []
  isModalOpen: boolean = false
  isCheckPakage: boolean = false
  isDeletePickUp: boolean = false
  searchValue: any
  currentDistributorsDetail: any;
  switchValue: any;
  pickupPartner: any = []
  _currPartner: any;
  filterByStatus: any
  stageStatusList: any = []
  checkPageDataList: any = []
  collateralCheckinList: any = []
  checkinDataSet = {};
  date: any
  currentCustomerData: any;
  isVisibleImages: boolean = false;
  imageArray = [];
  invoiceArray = [];
  blockImage: any;
  expandedImage: string = "";
  title: any;
  insideModal: any;
  _currentId: any
  isLoading: boolean = false;
  isVaultHistoryModal: boolean = false;
  vaultsTrailList: any = []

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
    'Last Year': [new Date(new Date().getFullYear() - 1, 0, 1), new Date(new Date().getFullYear() - 1, 11, 31)],
    // d.setMonth(d.getMonth() - 3);
  };

  // Modal Actions: 
  isDeleteOpen: boolean = false

  // Pagination
  total_count: any;
  page: any = 1
  globalPageSize: any = '30'


  // Checked:
  checked: boolean = false;
  indeterminate: boolean = false;
  listOfCurrentPageData: readonly Data[] = [];
  setOfCheckedId = new Set<number>();
  dateFilterValues: any;
  globalBranchData: any;
  currVault: any
  constructor(private formBuilder: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router, public global: GlobalServicesService) { }

  handleCancel() {
    this.isModalOpen = false;
    this.insideModal = null;
    this.isVisibleImages = false;
    this.imageArray = [];
    this.blockImage = "";
    this.expandedImage = "";
    // this.isVisibleInvoice=false;
    this.invoiceArray = [];
  }

  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.global.globalBranchData.subscribe((res: any) => {
      if (res) {
        this.globalBranchData = res;
        this.getCheckingList();
      }
      if (res == 0 || res == '') {
        this.globalBranchData = null
        this.getCheckingList();

      }
    })
  }

  isExportLoading: boolean = false;
  getCheckingList(tableFilter?, type?) {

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
      data['search_param'] = this.searchValue
    }
    if (this.dateFilterValues?.length > 0) {
      data['from_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
    }
    if (this._currPartner) {
      data['delivery_agent'] = this._currPartner
    }

    if (type == 'exportCheckin') {
      this.isExportLoading = true
      data['export_excel'] = 'True'
    } else {
      this.api_call_loader['listLoader'] = true
    }
    data['delivery_type'] = "PICKUP"
    data['stakeholder_status'] = JSON.stringify(Array.from([31, 35]));
    this.http.getDeliveryListPickDrop(data).subscribe((res: any) => {
      if (res?.success) {
        if (type == 'exportCheckin') {
          FileSaver.saveAs(res.data, 'Checkin.csv');
          this.message.success('Checkin Data exported Successfully');
        } else {
          this.collateralCheckinList = res?.data;
          this.total_count = res?.total_count;
          this.api_call_loader['listLoader'] = false
        }
        this.isExportLoading = false;
      } else {
        this.api_call_loader['listLoader'] = false
      }

    })
  }

  getCollateralDetails(id) {
    // this.isModalOpen = true;
    // this.isCheckPakage = true
    // this.getVaultsList()
    this.checkinDataSet[id] = [];
    this.api_call_loader['listLoader1'] = true;
    this.http.getCollateralCheckinList(id).subscribe((res: any) => {
      this.api_call_loader['listLoader1'] = false;
      if (res?.success) {
        this.checkinDataSet[id] = res?.data;
        this.checkinDataSet[id].forEach(element => {
          if (element.collateral_placement) {
            element.collateral_placement['old_name'] = element.collateral_placement?.vault.vault_name + ' ' + element.collateral_placement?.vault.vault_code;
            element.collateral_placement['curr_vault'] = null
          } else {
            element.collateral_placement = { id: null, is_active: false, vault: { id: null }, curr_vault: null }
          }
        });
      }
    })
  }

  resetFilters() {
    this.searchValue = null;
    this.page = 1;
    this.globalPageSize = 30;
    this.expandSet.clear()
    this.dateFilterValues = null;
    this._currPartner = null;
    this.getCheckingList();
  }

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

  getSwitchValue(data) {
    if (data?.status == 'Inactive') {
      this.switchValue = false;
    } else if (data?.status == 'Active') {
      this.switchValue = true
    }
    this.currentDistributorsDetail = data
    return this.switchValue
  }

  // Table Dropdowns functions

  expandSet = new Set<number>();
  onExpandChange(id: number, checked: boolean, index?): void {

    if (checked) {
      this.expandSet.add(id);
      this.getCollateralDetails(id);
      this._currentId = id
      // this.getIdWiseData(this._currentId = id, index);
    } else {
      this.expandSet.delete(id);
    }
  }

  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
  }

  onCurrentPageDataChange(listOfCurrentPageData: Data[]): void {
    this.listOfCurrentPageData = listOfCurrentPageData;
    this.refreshCheckedStatus();
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean): void {
    this.listOfCurrentPageData
      .filter(({ disabled }) => !disabled)
      .forEach(({ id }) => this.updateCheckedSet(id, checked));
    this.refreshCheckedStatus();
  }

  refreshCheckedStatus(): void {
    const listOfEnabledData = this.listOfCurrentPageData.filter(({ disabled }) => !disabled);
    this.checked = listOfEnabledData.every(({ id }) => this.setOfCheckedId.has(id));
    this.indeterminate = listOfEnabledData.some(({ id }) => this.setOfCheckedId.has(id)) && !this.checked;
  }

  customerActions(type, data) {
    if (type == 'delete') {
      this.isDeleteOpen = true
      this.currentCustomerData = data
    }
  }

  openModal(id) {
    this.title = "Images";
    this.insideModal = true;
    this.isVisibleImages = true;
    this.fetchAdminCollateralPhotos(id);
  }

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
        // this.isVisibleImages=false;
      }
      this.api_call_loader['button'] = false;
    }
    )
  }

  onChangeImage(s) {
    this.expandedImage = s;
    this.blockImage = "";
  }
  closeModal() {
    this.isVisibleImages = false;
    this.imageArray = [];
    this.blockImage = "";
    this.expandedImage = "";

  }

  fetchAdminCollateralInvoice(id) {
    this.http.viewCollateralInvoice(id).subscribe((res: any) => {
      if (res?.success) {
        this.title = "Invoice";
        this.insideModal = false;
        this.isVisibleImages = true;
        if (res?.data) {
          this.invoiceArray = res?.data;
        }
      } else {
        this.message.error(res.message);
      }
    }
    )
  }


  showModalInvoice(id): void {
    // this.isVisibleInvoice=true;

    this.fetchAdminCollateralInvoice(id);
  }
  vaultValue: any;
  isChecked: boolean = false;

  verifyLoanCollatralVault(id1, placement, check, type, collateralId, parentId) {

    let formData = new FormData();
    formData.append("loan_collateral", collateralId);
    formData.append("vault", placement);
    formData.append("is_active", check);

    if (type == 'add') {
      this.http.addCollatralCheckIn(formData).subscribe((res: any) => {
        if (res?.success) {
          this.message.success(res?.message);
          this.expandSet.clear();
          this.getCollateralDetails(parentId);
        } else {
          this.message.error(res?.message);
        }
      })
    } else {
      this.http.editCollatralCheckIn(formData, id1).subscribe((res: any) => {
        if (res?.success) {
          this.message.success(res?.message);
          this.expandSet.clear();
          this.getCollateralDetails(parentId);
        } else {
          this.message.error(res?.message);
        }
      })
    }

  }

  getVaultValues(type?) {
    return false
  }

}

