import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';

@Component({
  selector: 'app-view-loan',
  templateUrl: './view-loan.component.html',
  styleUrls: ['./view-loan.component.css']
})
export class ViewLoanComponent implements OnInit {
    api_call_loader = {
        'collateraltlistLoader': false,
        'trans_list': false,
        'button': false
      }
      currStatus: any;
      selectedIndex = 0;
      cardLoader = {
        'dashboard': false
      }
      loanId: any
    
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

  loanChartLabels: string[] = ['Disbursed Amount', 'Interest', 'Penalty', 'Fees'];
  loanChartData: Array<Number> = [2312321, 3221123, 1213221, 3221322];
  loanChartColors: Array<any> = [{
    backgroundColor: [this.red, this.yellow, this.skyblue, this.purple],
    pointBackgroundColor: [this.red, this.yellow, this.skyblue, this.purple,]
  }];
  loanChartOptions: any = {
    cutoutPercentage: 75,
    maintainAspectRatio: false,
  }
  loanChartType = 'doughnut';

  // Customer Data Vars
  transSearchValue: any
  transDateValue: any
  transFilterValue: any
  transDataList: any = [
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
  packageSearchValue: any
  packageDateValue: any
  packageFilterValue: any
  packageDataList: any = [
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

loanDetails : any = [
  {title:'',value:''}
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
    { id: 2, name: 'Transactions' },
    { id: 3, name: 'Collaterals' }]


  dashboardCardData: any = [
    { name: 'Tenor (Days)', value: 5, src: '../../../assets/images/icons/Group 147222.svg' },
    { name: 'Interest Rate', value: '8 %', src: '../../../assets/images/icons/Group 147194.svg' },
    { name: 'Due Date', value: '5th Nov 2022', src: '../../../assets/images/icons/Group 147218.svg' },
  ]


  // Modal Actions
  isModalOpen: boolean = false
  isDeleteUser: boolean = false
  isInActiveUser: boolean = false
  loanStatus:any;
  ngOnInit(): void {
    this.collateralPage = 1
    this.collateralPageLimit = '30'
    this.cardLoader['dashboard'] = true
    setTimeout(() => {
      this.cardLoader['dashboard'] = false
    }, 400);
    this.acroute.queryParams.subscribe((params: any) => {
      if (params['id']) {
        this.loanId = params['id']
      }
      if (params['tabSection']) {
        this.selectedIndex = params['tabSection']
      } else {
        this.selectedIndex = 0
      }
    });
    this.multipleAPICall()
  }

  onStatusChange(){
    this.api_call_loader['button']=true;
    this.http.changeLoanStatus(this.loanId, this.loanStatus).subscribe(res=>{
      if (res?.success) {
        this.message.success(res?.message);
        this.api_call_loader['button']=false;
        this.isModalOpen=false;
      } else {
        this.message.error(res?.message);
      }
    }, err=>  this.api_call_loader['button']=false)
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
    this.http.activeInActiveCustomer(this.loanId, params).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message);
      } else {
        this.message.error(res?.message)
      }
    })
  }

  onTabChange(tab) {
    this.selectedIndex = tab?.index
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { id: this.loanId, tabSection: this.selectedIndex } });
  }

  multipleAPICall() {
    console.log(this.selectedIndex);
    
    if (this.selectedIndex == 0) {
      this.getTransactionData();
      this.getGraphData();
      this.getPackageData();
      this.getColletaralData();

    } else if (this.selectedIndex) {
      // this.getLoansList();
    } else if (this.selectedIndex) {
    //   this.getCollateralsList();
    } else if (this.selectedIndex) {
    //   this.getDistributorsList();
    }
  }


  // Customer Data
  getTransactionData() {

  }

  // Customer Data
  getPackageData() {

  }

  // Customer Data
  getColletaralData() {

  }


  // Graph Data
  getGraphData() {

  }




}
