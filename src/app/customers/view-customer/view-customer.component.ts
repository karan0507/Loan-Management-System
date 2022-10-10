import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';

@Component({
  selector: 'app-view-customer',
  templateUrl: './view-customer.component.html',
  styleUrls: ['./view-customer.component.css']
})
export class ViewCustomerComponent implements OnInit {
  api_call_loader = {
    'collateraltlistLoader': false,
    'loan_list': false,
    'dist_list': false
  }
  statusList: any = []
  currStatus: any;
  selectedIndex = 0;
  cardLoader = {
    'dashboard': false
  }
  _currCustomerId: any


  applicationStatusList: any = [{}]
  documentData: any = [
    { id: 1, name: 'Aadhar Card', status: 'pending', label: 'Aadhar No.', value: '****7067' },
    { id: 2, name: 'PAN Card', status: 'pending', label: 'PAN No.', value: '****3067M' },
    { id: 3, name: 'GST Certificate', status: 'pending', label: 'GST number', value: '****7067' },
    { id: 4, name: 'Memorandum of Agreement', status: 'pending', label: 'Aadhar No.', value: '****7067' },

  ]


  constructor(private router: Router, public colorConfig: ThemeConstantService, public global: GlobalServicesService,
    public http: HttpService, private message: NzMessageService, private acroute: ActivatedRoute) {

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

  dummyData: number[] = [1];
  dummyDataLabels: string[] = ['No Data To Show'];
  dummyDataColors: Array<any> = [{
    backgroundColor: [this.gray],
    pointBackgroundColor: [this.gray]
  }];
  customersChartLabels: string[] = ['Disbursed Amount', 'Interest', 'Penalty', 'Fees'];
  customersChartData: Array<Number> = [2312321, 3221123, 1213221, 3221322];
  customersChartColors: Array<any> = [{
    backgroundColor: [this.red, this.yellow, this.skyblue, this.purple],
    pointBackgroundColor: [this.red, this.yellow, this.skyblue, this.purple,]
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
  customerDataList: any = [
    {
      "name": "Vansh Mehta",
      "uid": "C-00001",
      "loans": "3",
      "total_disb_amt": "3,00,000",
      "outstanding_amt": "3,00,000",
      "regd_on": "Mar 20, 2022 6:05 PM",
      "autherization_status": "Authorized",
      "status": "Active",
    },
  ]

  // Loan Data Vars
  loanSearchValue: any
  loanDateValue: any
  loanFilterValue: any
  loanDataList: any = [
    {
      "name": "Vansh Mehta",
      "uid": "C-00001",
      "loans": "3",
      "total_disb_amt": "3,00,000",
      "outstanding_amt": "3,00,000",
      "regd_on": "Mar 20, 2022 6:05 PM",
      "tenor_month": "6",
      "autherization_status": "Authorized",
      "status": "Active",
    },
  ]



  // Collateral Data Vars
  collateralSearchValue: any
  collateralDateValue: any
  collateralFilterValue: any
  collateralPage: any = 1;
  collateralPageLimit: any = '30';
  cust_total_count: any
  collateralDataList: any = []


  viewDistTabs = [
    { id: 1, name: 'Dashboard' },
    { id: 2, name: 'Loans' },
    { id: 3, name: 'Collaterals' },
    { id: 4, name: 'Distributors' }]


  dashboardCardData: any = [
    { name: 'Total Active Loans', value: 5, src: '../../../assets/images/icons/Group 147222.svg' },
    { name: 'Total Collaterals', value: 8, src: '../../../assets/images/icons/Group 147194.svg' },
    { name: 'Total Distributors', value: 9, src: '../../../assets/images/icons/Group 147218.svg' },
  ]

  recenTransactionData: any = [
    { date_time: '2022-06-03 11:00am', cust_name: 'Rohit Ghosh', payment_type: 'Cheque', amount: '₹ 22,820' },
    { date_time: '2022-06-03 11:00am', cust_name: 'Rohit Ghosh', payment_type: 'Cheque', amount: '₹ 22,820' },
    { date_time: '2022-06-03 11:00am', cust_name: 'Rohit Ghosh', payment_type: 'Cheque', amount: '₹ 22,820' },
    { date_time: '2022-06-03 11:00am', cust_name: 'Rohit Ghosh', payment_type: 'Cheque', amount: '₹ 22,820' },
    { date_time: '2022-06-03 11:00am', cust_name: 'Rohit Ghosh', payment_type: 'Cheque', amount: '₹ 22,820' }
  ]

  paymentOpt: any = 'today'
  // Modal Actions
  isModalOpen: boolean = false
  isDeleteUser: boolean = false
  isInActiveUser: boolean = false

  ngOnInit(): void {
    this.collateralPage = 1
    this.collateralPageLimit = '30'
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
    this.multipleAPICall()
  }

  handleCancel() {
    this.isDeleteUser = false;
    this.isModalOpen = false;
    this.isInActiveUser = false
  }

  onBack() {
    this.router.navigateByUrl('/customer')
  }

  updateCustomerStatus(data) {
    let params = {}
    params['status_id'] = data
    this.http.activeInActiveCustomer(this._currCustomerId, params).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message);
      } else {
        this.message.error(res?.message)
      }
    })
  }

  onTabChange(tab) {
    this.selectedIndex = tab?.index
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { id: this._currCustomerId, tabSection: this.selectedIndex } });
  }

  multipleAPICall() {
    console.log(this.selectedIndex);
    
    if (this.selectedIndex == 0) {
      this.getCustomerData();
      this.getGraphData();
      this.getApplicationStatus();
      this.getLoansList();
      this.getCollateralsList();
      this.getDistributorsList();
    } else if (this.selectedIndex) {
      this.getLoansList();
    } else if (this.selectedIndex) {
      this.getCollateralsList();
    } else if (this.selectedIndex) {
      this.getDistributorsList();
    }
  }


  // Customer Data
  getCustomerData() {

  }


  // Graph Data
  getGraphData() {

  }


  // Application Status
  getApplicationStatus() {

  }


  // List Data
  getLoansList() {

  }


  // List Data
  getCollateralsList(tableFilter?) {
   this.api_call_loader['collateraltlistLoader'] = true
    let data = {}
    if (tableFilter) {
      console.log(tableFilter?.length > 0);
      
      this.collateralPage = tableFilter?.pageIndex;
      this.collateralPageLimit = tableFilter?.pageSize;
      data['page'] = this.collateralPage
      data['limit'] = this.collateralPageLimit
    } else {
      data['page'] = this.collateralPage
      data['limit'] = this.collateralPageLimit
    }
    this.http.getCollateralsList(data).subscribe((res: any) => {
      if (res?.success) {
        this.collateralDataList = res?.data?.results
        this.cust_total_count = res?.data?.total_count
        this.api_call_loader['collateraltlistLoader'] = false
      }else{
        this.api_call_loader['collateraltlistLoader'] = false;
        this.message.error(res?.message)
      }
    })
  }


  // List Data
  getDistributorsList() {

  }


}
