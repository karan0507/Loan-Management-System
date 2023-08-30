import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';
import { DomSanitizer } from '@angular/platform-browser';
import { NzModalService } from 'ng-zorro-antd/modal';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { differenceInCalendarDays, endOfMonth } from 'date-fns';

@Component({
  selector: 'app-view-customer',
  templateUrl: './view-customer.component.html',
  styleUrls: ['./view-customer.component.css']
})
export class ViewCustomerComponent implements OnInit {
  api_call_loader = {
    'creditlistLoader': false,
    'transactionlistLoader': false,
    'collateraltlistLoader': false,
    'loan_list': false,
    'dist_list': false,
    'card1': false
  }

  currDistributor: any
  isChartData: boolean = false;
  statusList: any = [];
  distributorList: any = []
  currStatus: any;
  selectedIndex = 0;
  status: any;
  colstatus: any;
  cardLoader = {
    'dashboard': false,
    'btnLoader': false
  }
  _currCustomerId: any;
  AdminDetails: any;
  addressDetails: any = [];
  total_eligible: any;
  currPayStatus: any = null;
  kycdetail: any;
  aadharNo: any;
  maskedAadhar: any
  maskedPan: any
  pan: any
  applicationStatusList: any = []
  documentData: any = [
    // { id: 1, name: 'Aadhar Card', status: 'pending', label: 'Aadhar No.', value: '****7067' },
    // { id: 2, name: 'PAN Card', status: 'pending', label: 'PAN No.', value: '****3067M' },
    // { id: 3, name: 'GST Certificate', status: 'pending', label: 'GST number', value: '****7067' },
    // { id: 4, name: 'Memorandum of Agreement', status: 'pending', label: 'Aadhar No.', value: '****7067' },

  ]


  constructor(private router: Router, public colorConfig: ThemeConstantService, public global: GlobalServicesService,
    public http: HttpService, private message: NzMessageService, private acroute: ActivatedRoute,
     public sanitize: DomSanitizer, private modal:NzModalService,
     private fb:FormBuilder) {

  }
  // Chart Data Sets For Dummy 
  themeColors = this.colorConfig.get().colors;
  gray = this.themeColors.limeLight;
  blue = this.themeColors.blue;
  blueLight = this.themeColors.blueLight;
  cyan = this.themeColors.cyan;
  cyanLight = this.themeColors.cyanLight;
  gold = this.themeColors.gold;
  purple = this.themeColors.purple;
  purpleLight = this.themeColors.purpleLight;
  red = this.themeColors.red;
  pink = this.themeColors.pink
  yellow = this.themeColors.yellow;
  skyblue = this.themeColors.skyblue;
  orange = this.themeColors.orange;

  lightGreen = this.themeColors.greenLight
  mediumGreen = this.themeColors.mediumGreen
  darkGreen = this.themeColors.darkGreen
  brick = this.themeColors.brick
  lightPink = this.themeColors.lightPink
  lightestPink = this.themeColors.lightestPink
  maroon = this.themeColors.maroon
  dummyData: number[] = [1];
  dummyDataLabels: string[] = ['No Data To Show'];
  dummyDataColors: Array<any> = [{
    backgroundColor: [this.gray],
    pointBackgroundColor: [this.gray]
  }];
  customersChartLabels: string[] = ['Outstanding Amount', 'Repayment Amount'];

  customersChartData: any = [0, 0];
  customersChartColors: Array<any> = [{
    backgroundColor: [this.darkGreen, this.brick],
    pointBackgroundColor: [this.darkGreen, this.brick]
  }];
  customersChartOptions: any = {
    cutoutPercentage: 75,
    maintainAspectRatio: false,
    //     title: {
    //       display: true,
    //       position: "center",
    //       text: 'Upcoming Meetings'
    //   },
    //   legend: {
    //       display: false
    //   },
    //   centertext: "123"
  }
  customersChartType = 'doughnut';



  authorizedUserData: any = [
    {
      "name": "Romin Irani",
      "uid": "C-00001",
      "regd_on": "Mar 20, 2022 6:05 PM",
      "autherization_status": "Authorized",
      "status": "Pending",
    },
  ]

  // Customer Data Vars
  custSearchValue: any
  custDateValue: any
  custFilterValue: any
  customerTransactionList: any = []
  customerMatrics: any

  // Loan Data Vars
  loanSearchValue: any
  loanDateValue: any
  loanFilterValue: any
  loanDataList: any = []
  loanPage: any = 1;
  loanPageLimit: any = '30';
  loan_total_count: any;


  //Transaction Data Vars
  transactionSearchValue: any
  transactionDateValue: any
  transactionFilterValue: any
  transactionDataList: any = []
  transactionPage: any = 1;
  transactionPageLimit: any = '30';
  transaction_count: any;


  //Transaction Data Vars
  creditSearchValue: any
  creditDateValue: any
  creditFilterValue: any
  creditDataList: any = []
  creditPage: any = 1;
  creditPageLimit: any = '30';
  credit_count: any;




  // Collateral Data Vars
  collateralSearchValue: any
  collateralDateValue: any
  collateralFilterValue: any
  collateralPage: any = 1;
  collateralPageLimit: any = '30';
  cust_total_count: any;
  collateralDataList: any = []

  dashboardCardData: any = [
    { name: 'Total Active Loans', value: 2, src: '../../../assets/images/icons/Group 147222.svg' },
    { name: 'Total Collaterals Pieces', value: 2, src: '../../../assets/images/icons/Group 147194.svg' },
    { name: 'Total Jeweller Partner', value: 2, src: '../../../assets/images/icons/Group 147218.svg' },
  ]
  viewDistTabs = [
    { id: 1, name: 'Dashboard' },
    { id: 2, name: 'Loans' },
    { id: 3, name: 'Collaterals' },
    { id: 4, name: 'Transaction' },
    { id: 5, name: 'Credit Limit' },
    
  ]



  paymentOpt: any = 'today'
  // Modal Actions
  isModalOpen: boolean = false
  isDeleteUser: boolean = false
  isInActiveUser: boolean = false
  isUpdateStatus: boolean = false;

  ngOnInit(): void {
    this.collateralPage = 1
    this.collateralPageLimit = '30'
    this.loanPage = 1
    this.loanPageLimit = '30'
    this.transactionPage = 1
    this.transactionPageLimit = '30'

    this.cardLoader['dashboard'] = true
    setTimeout(() => {
      this.cardLoader['dashboard'] = false
    }, 400);
    this.acroute.queryParams.subscribe((params: any) => {
      if (params['id']) {
        this._currCustomerId = params['id']
      }
      if (params['tabSection']) {
        this.selectedIndex = params['tabSection']
      } else {
        this.selectedIndex = 0
      }
    });

    this.multipleAPICall();
    this.getCustomerDetails();
  }

  handleCancel() {
    this.isDeleteUser = false;
    this.isModalOpen = false;
    this.isUpdateStatus = false;
    this.remarks = null;
    this.currStatus = null
    this.isInActiveUser = false;
    this.isVisible = false;
    this.blankValue = "";
    this.singleFile = null;
    this.frontFile = null;
    this.backFile = null;
    this.kycTitle = null;
  }

  onBack() {
    this.router.navigateByUrl('/customer')
  }

  updateCustomerStatus() {
    this.cardLoader['btnLoader'] = true;
    let params = new FormData()
    params.append('status_id', this.currStatus)
    params.append('remark', this.remarks)
    this.http.activeInActiveCustomer(this._currCustomerId, params).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message);
        this.cardLoader['btnLoader'] = false;
        this.handleCancel()
      } else {
        this.message.error(res?.message)
        this.cardLoader['btnLoader'] = false;
        this.handleCancel()
      }
    }, error => {
      this.cardLoader['btnLoader'] = false;
    })
  }

  onTabChange(tab) {
    this.selectedIndex = tab?.index
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { id: this._currCustomerId, tabSection: this.selectedIndex } });
    this.multipleAPICall()
  }

  multipleAPICall() {

    if (this.selectedIndex == 0) {
      // this.getCustomerDetails()
      this.getCollateralsList();
      this.getLoanByCustomer();
      this.getTransactionByCustomer();
      this.getCreditLimit();

    } else if (this.selectedIndex == 1) {
      this.getLoanByCustomer();
    } else if (this.selectedIndex == 2) {
      this.getCollateralsList();
    } else if (this.selectedIndex == 3) {
      this.getTransactionByCustomer()
    }
    else if (this.selectedIndex == 4) {
      this.getCreditLimit()
    }
  }


  getCollateralsList(tableFilter?) {
    this.api_call_loader['collateraltlistLoader'] = true
    let data = {}
    data['customer_id'] = this._currCustomerId;
    if (this.currDistributor) {
      data['distributor_id'] = this.currDistributor
    }
    if (this.collateralSearchValue) {
      this.collateralPage = 1;
      data['keyword'] = this.collateralSearchValue
    }

    if (tableFilter) {
      this.collateralPage = tableFilter?.pageIndex;
      this.collateralPageLimit = tableFilter?.pageSize;
      data['page'] = this.collateralPage
      data['limit'] = this.collateralPageLimit
    } else {
      data['page'] = this.collateralPage
      data['limit'] = this.collateralPageLimit
    }
    if (this.collateralDateValue?.length > 0) {
      data['from_date'] = moment(this.collateralDateValue[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.collateralDateValue[1]).format("YYYY-MM-DD")
    }
    if (this.colstatus) {
      data['page'] = 1;
      data['status_id'] = this.colstatus;

    }
    this.collateralDataList = []
    this.http.getCollateralsList(data).subscribe((res: any) => {
      if (res?.success) {
        this.collateralDataList = res?.data?.results
        this.cust_total_count = res?.data?.total_count
        this.api_call_loader['collateraltlistLoader'] = false
      } else {
        this.api_call_loader['collateraltlistLoader'] = false;
        this.message.error(res?.message)
      }
    })
  }

  //customer details
  getCustomerDetails() {
    this.api_call_loader['card1'] = true
    this.http.getCustomerAdminDetails(this._currCustomerId).subscribe((res: any) => {
      if (res?.success) {
        this.AdminDetails = res?.data;
        this.addressDetails = res?.data?.customer_details?.address_mapping;
        this.documentData = res?.data?.customer_details?.kycdocument;
        this.kycdetail = res?.data.customer_details?.kycdetail
        this.aadharNo = res?.data.customer_details?.kycdetail?.aadhar_no
        this.pan = res?.data?.customer_details?.kycdetail?.pan_no
        res?.data?.application_status;

        let array = [];
        for (let [key, value] of Object.entries(res?.data?.application_status)) {
          let temp = key.replace(/_/g, " ")
          array.push({ name: temp, value: value })
        }
        this.applicationStatusList = array
        var mask = '';
        if (this.aadharNo) {
          for (let i = 0; i < this.aadharNo.length - 4; i++) {
            mask += '*'
          }
          this.maskedAadhar = mask + this.aadharNo.slice(8, 12)
        }
        if (this.pan) {
          for (let i = 0; i < this.pan.length - 4; i++) {
            mask += '*'
          }
          this.maskedPan = mask + this.pan.slice(6, 10)
        }
        this.total_eligible = res?.data?.matrics;
        // this.distributers = res?.data?.matrics?.distributors
        this.dashboardCardData = this.dashboardCardData.map(item => {
          if (item.name == "Total Active Loans") {
            return { ...item, value: this.total_eligible.total_active_loan ? this.total_eligible.total_active_loan : 0 }
          } else if (item.name == "Total Collaterals Pieces") {
            return { ...item, value: this.total_eligible.total_collateral_loan ? this.total_eligible.total_collateral_loan : 0 }
          } else if (item.name == "Total Jeweller Partner") {
            return { ...item, value: this.total_eligible.distributors ? this.total_eligible.distributors : 0 }
          }
          // this.dashboardCardData = this.dashboardCardData.map(item => {
          //   if(item.name == "Total Active Loans"){
          //    return{...item, value : this.total_eligible.total_active_loan}
          //   }else if(item.name == "Total Collaterals"){
          //    return {...item, value : this.total_eligible.total_collateral_loan}
          //   }else if(item.name == "Total Jeweller Partner"){
          //    return {...item, value : this.total_eligible.distributors}
          //   }
        })
        this.customersChartData = [this.total_eligible?.total_outstanding_loan, this.total_eligible?.total_repayment_amount];
        if (this.customersChartData.every(item => item == 0)) {
          this.isChartData = false;
        } else {
          this.isChartData = true;
        }
        this.api_call_loader['card1'] = false

      } else {
        this.api_call_loader['card1'] = false
        this.message.error(res?.message)
      }

    })
  }



  getLoanByCustomer(tableFilter?) {

    this.api_call_loader['loanlistLoader'] = true
    let data = {};
    data['customer_id'] = this._currCustomerId;
    if (this.loanSearchValue) {
      this.loanPage = 1;
      data['keyword'] = this.loanSearchValue
    }
    if (this.currDistributor) {
      this.loanPage = 1;
      data['distributor_id'] = this.currDistributor
    }
    if (tableFilter) {
      this.loanPage = tableFilter?.pageIndex;
      this.loanPageLimit = tableFilter?.pageSize;
      data['page'] = this.loanPage
      data['limit'] = this.loanPageLimit
    } else {
      data['page'] = this.loanPage
      data['limit'] = this.loanPageLimit
    }
    if (this.loanDateValue?.length > 0) {
      data['from_date'] = moment(this.loanDateValue[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.loanDateValue[1]).format("YYYY-MM-DD")
    }
    if (this.status) {
      data['page'] = 1;
      data['status_id'] = this.status;

    }
    this.loanDataList = []
    this.http.getCustomerLoans(data).subscribe((res: any) => {
      if (res?.success) {
        this.loanDataList = res?.data?.results
        this.loan_total_count = res?.data?.total_count
        this.api_call_loader['loanlistLoader'] = false

      } else {
        this.message.error(res?.message)
        this.api_call_loader['loanlistLoader'] = false
      }
    })
  }

  getTransactionByCustomer(tableFilter?) {
    this.api_call_loader['transactionlistLoader'] = true
    let data = {};
    data['customer_id'] = this._currCustomerId;
    if (this.currDistributor) {
      this.transactionPage = 1;
      data['distributor_id'] = this.currDistributor
    }
    if (this.transactionSearchValue) {
      this.transactionPage = 1;
      data['page'] = this.transactionPage
      data['keyword'] = this.transactionSearchValue
    }

    if (tableFilter) {
      this.transactionPage = tableFilter?.pageIndex;
      this.transactionPageLimit = tableFilter?.pageSize;
      data['page'] = this.transactionPage
      data['limit'] = this.transactionPageLimit
    } else {
      data['page'] = this.transactionPage
      data['limit'] = this.transactionPageLimit
    }
    if (this.transactionDateValue?.length > 0) {
      data['from_date'] = moment(this.transactionDateValue[0]).format("YYYY-MM-DD")
      data['to_date'] = moment(this.transactionDateValue[1]).format("YYYY-MM-DD")
    }
    if (this.currPayStatus) {
      data['payment_status'] = this.currPayStatus
    }
    this.http.getCustomerTransactions(data).subscribe((res: any) => {
      this.customerTransactionList = []
      if (res?.success) {
        this.customerTransactionList = res?.data?.results;
        this.customerTransactionList = this.customerTransactionList.map(item => {
          return { ...item, custName: `${item.customer_details.customer_first_name} ${item.customer_details.customer_last_name}` }
        })

        this.transaction_count = res?.data?.total_count
        this.api_call_loader['transactionlistLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['transactionlistLoader'] = false
      }
    })
  }



  getCreditLimit(tableFilter?) {
    this.api_call_loader['creditlistLoader'] = true
    let data = {};
    data['customer_id'] = this._currCustomerId;
    if (this.currDistributor) {
      this.creditPage = 1;
      data['distributor_id'] = this.currDistributor
    }
    if (this.creditSearchValue) {
      this.creditPage = 1;
      data['page'] = this.creditPage
      data['keyword'] = this.creditSearchValue
    }

    if (tableFilter) {
      this.creditPage = tableFilter?.pageIndex;
      this.creditPageLimit = tableFilter?.pageSize;
      data['page'] = this.creditPage
      data['limit'] = this.creditPageLimit
    } else {
      data['page'] = this.creditPage
      data['limit'] = this.creditPageLimit
    }
    this.http.getCreditLimitCustomer(data).subscribe((res: any) => {
      this.customerTransactionList = []
      if (res?.success) {
        this.customerTransactionList = res?.data?.results;
        this.customerTransactionList = this.customerTransactionList.map(item => {
          return { ...item, custName: `${item.customer_details.customer_first_name} ${item.customer_details.customer_last_name}` }
        })

        this.transaction_count = res?.data?.total_count
        this.api_call_loader['creditlistLoader'] = false
      } else {
        this.message.error(res?.message)
        this.api_call_loader['creditlistLoader'] = false
      }
    })
  }


  transactionResetFilters() {
    this.transactionSearchValue = null;
    this.transactionDateValue = null;
    this.getTransactionByCustomer();
  }

  creditResetFilters() {
    this.creditSearchValue = null;
    this.creditDateValue = null;
    this.getCreditLimit();
  }

  loanDataReset() {
    this.loanSearchValue = null;
    this.loanDateValue = null;
    this.status = null;
    this.getLoanByCustomer();
  }
  collateralResetFilter() {
    this.collateralSearchValue = null;
    this.collateralDateValue = null;
    this.colstatus = null;
    this.getCollateralsList();
  }
  isVisible: boolean = false;
  kycdocumentsData: any;
  blankValue: string = "";
  singleFile: any;
  frontFile: any;
  backFile: any;
  kycTitle: any;
  currentDocumentType = 1;
  jsonData:any;
  ocrResponse:any;
  kycStatus: boolean = false;
  remarks;
  openKycPhotos(item?) {
    this.kycdocumentsData = item;
    this.kycTitle = item?.document_master_name;
    if (item.document_file || (item?.document_file_front && item?.document_file_back)) {
      this.kycStatus = item?.require_front_back;
      this.isVisible = true;
      if (item.document_file) {
        this.singleFile = this.sanitize.bypassSecurityTrustResourceUrl(item.document_file);
      }
      if (item?.document_file_front && item?.document_file_back) {
        this.frontFile = this.sanitize.bypassSecurityTrustResourceUrl(item.document_file_front);
        this.backFile = this.sanitize.bypassSecurityTrustResourceUrl(item.document_file_back);
        // this.jsonData = JSON.parse(item?.api_response);
        this.ocrResponse = JSON.parse(item?.ocr_response)
        
      }
      this.remarks = item.remarks;

    } else {
      this.blankValue = "no Data"
      this.isVisible = true;
    }
    console.log(this.jsonData, this.kycdocumentsData);
    
  }

  isKycResponseModal: any;
  jsonViewAPIResponse = {'type':'','data':null}
  openAPiResponse(data,type){
    if(!data){
      this.message.warning('No API Response')
      return
    }
    this.jsonViewAPIResponse['type'] = (type == 'PAN' ? 'PAN API Response' : 'Aadhar API Response')
    this.jsonViewAPIResponse['data'] = data
    this.isKycResponseModal= true
  }


  debounce: any
  isLoading: boolean = false
  getDistributorList(search?) {
    let data = { 'page': 1, 'limit': 30 }
    if (search) {
      data['keyword'] = search
    }
    clearTimeout(this.debounce);
    this.debounce = setTimeout(() => {
      this.isLoading = true;
      this.http.getDistributorsList(data).subscribe((res: any) => {
        if (res) {
          this.isLoading = false;
          this.distributorList = res?.data?.results
        }
      })
    }, 800);

  }

  //modal
  isVisibleImages = false;
  imageArray = [];
  blockImage: any;
  expandedImage: string = "";
  insideModal: any;
  title: any;

  showModalInvoice(id): void {
    this.fetchAdminCollateralInvoice(id);
  }

  showModalPhoto(id): void {
    this.title = "Images";
    this.fetchAdminCollateralPhotos(id);// this.isVisible = true;
  }


  closeModalData(e) {
    this.insideModal = null;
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

  isPennyHit: boolean = false;
  hitPennyDrop(id){
      this.isPennyHit = true
      let data = {'penny_drop_for':'distributor', 'bank_detail_id':id}
      this.http.hitPennyDropTesting(data).subscribe((res:any)=>{
          if(res.success){
              this.message.success(res.message);
              this.getCustomerDetails();
              this.isPennyHit = false;
              }else{
                  this.isPennyHit = false;
                  this.showLogoutModalConfirm(res.message)
          }
      })
  }

  showLogoutModalConfirm(data): void {
      this.modal.error({
          nzTitle: 'Error',  /*+ this.party_name + '?'*/
          nzContent: data,
          nzFooter:null,
          nzCentered : true
      });
  }

  creditLimitForm : FormGroup;
  isCreditModal : boolean = false;
  isCreditAdd: boolean = false;
  onSubmitCredit(){
  let formData = new FormData();
  formData.append('Loan_Value_Discount','');  
  formData.append('Valuation_Discount','');  
  formData.append('Loan_Value_start_date','');  
  formData.append('Loan_Value_end_date','');  
  formData.append('Valuation_start_date','');  
  formData.append('Valuation_end_date','');  
  }

  createCreditLimitForm(data?){
    if(data){
      this.isCreditAdd = false
    }else{
      this.isCreditAdd = true;
    }

    this.creditLimitForm = this.fb.group({
      Loan_Value_Discount:[data?.Loan_Value_Discount ? data?.Loan_Value_Discount : '',[Validators.required, Validators.pattern("^[0-9]*$")]],
      Valuation_Discount:[data?.Valuation_Discount ? data?.Valuation_Discount : '',[Validators.required, Validators.pattern("^[0-9]*$")]],
      Loan_Value_start_date: [data?.Loan_Value_start_date ? data?.Loan_Value_start_date : '',[Validators.required]],
      Loan_Value_end_date: [data?.Loan_Value_end_date ? data?.Loan_Value_end_date : '',[Validators.required]],
      Valuation_start_date: [data?.Valuation_start_date ? data?.Valuation_start_date : '',[Validators.required]],
      Valuation_end_date: [data?.Valuation_end_date ? data?.Valuation_end_date : '',[Validators.required]],
    })

    this.isCreditModal = true;
    this.creditLimitForm.addControl
  }


  addCustomerCreditLimit(){}
  editCustomerCreditLimit(){}

  ranges = { Today: [new Date(), new Date()], 'This Month': [new Date(), endOfMonth(new Date())] };

  disabledDate = (current: Date): boolean =>
  // Can not select days before today and today
  differenceInCalendarDays(current, new Date()) < 0 || differenceInCalendarDays(current, this.creditLimitForm.get('Loan_Value_start_date').value) < 0 ;
  
  disabledStartTime = () => {
    let arr = [];
     if (moment(this.creditLimitForm.get('date').value).format("YYYY-MM-DD") == moment(new Date).format("YYYY-MM-DD")) {
      let hours = parseInt(moment(new Date()).format("H"));
      for (let i = 0; i <= hours; i++) {
        arr.push(i);
      }
    }
    return arr;
  }

  disabledTime = () => {
    let hours = parseInt(moment(this.creditLimitForm.get('starttime').value).format("H"));
    let arr = [];
    for (let i = 0; i < hours; i++) {
      arr.push(i);
    }
    return arr;

  }
  disabledMinutes = (hour: number) => {
    let hours = parseInt(moment(this.creditLimitForm.get('starttime').value).format("H"));
    let minutes = parseInt(moment(this.creditLimitForm.get('starttime').value).format("mm"));
    let arr = [];
    if (hour === hours) {
      for (let i = 0; i < minutes; i++) {
        arr.push(i);
      }
      return arr;
    } else {
      return [];
    }

  }
  disabledSeconds = (hour: number, minute: number) => {
    let hours = parseInt(moment(this.creditLimitForm.get('starttime').value).format("H"));
    let minutes = parseInt(moment(this.creditLimitForm.get('starttime').value).format("mm"));
    let seconds = parseInt(moment(this.creditLimitForm.get('starttime').value).format("ss"));
    let arr = []
    if (hour === hours && minute === minutes) {
      for (let i = 0; i < seconds; i++) {
        arr.push(i);
      }
      return arr;
    } else {
      return [];
    }
  }

}
