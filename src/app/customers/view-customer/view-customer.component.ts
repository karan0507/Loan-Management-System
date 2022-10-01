import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';

@Component({
  selector: 'app-view-customer',
  templateUrl: './view-customer.component.html',
  styleUrls: ['./view-customer.component.css']
})
export class ViewCustomerComponent implements OnInit {
statusList:any = []
currStatus : any;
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
applicationStatusList : any = [{}]
documentData : any = [
  {id:1, name:'Aadhar Card',status:'pending', label:'Aadhar No.', value:'****7067'},
  {id:2, name:'PAN Card',status:'pending',label:'PAN No.', value:'****3067M'},
  {id:3, name:'GST Certificate',status:'pending', label:'GST number', value:'****7067'},
  {id:4, name:'Memorandum of Agreement',status:'pending', label:'Aadhar No.', value:'****7067'},

] 

dummyData: number[] = [1];
dummyDataLabels: string[] = ['No Data To Show'];
dummyDataColors: Array<any> = [{
    backgroundColor: [this.gray],
    pointBackgroundColor: [this.gray]
}];
customersChartType = 'doughnut';

  constructor(private router: Router, public colorConfig : ThemeConstantService, public global : GlobalServicesService, public http: HttpService) { }
 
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
  collateralDataList: any = [
    {
      "name": "Vansh Mehta",
      "uid": "C-00001",
      "no_of_pieces": "3",
      "net_weight": "3,00,000",
      "serial_no": "3,00,000",
      "colat_status": "Authorized",
      "status": "Active",
    }
  ]


  viewDistTabs = [
    { id: 1, name: 'Dashboard' },
    { id: 2, name: 'Loans' },
    { id: 3, name: 'Collaterals' },
    { id: 4, name: 'Distributors' }]


  dashboardCardData: any = [
    { name: 'Total Active Loans', value: 5,src:'../../../assets/images/icons/Group 147222.svg' },
    { name: 'Total Collaterals', value: 8,src:'../../../assets/images/icons/Group 147194.svg' },
    { name: 'Total Distributors', value: 9, src:'../../../assets/images/icons/Group 147218.svg' },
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
  }

  handleCancel() {
    this.isDeleteUser = false;
    this.isModalOpen = false;
    this.isInActiveUser = false
  }

  onBack(){
    this.router.navigateByUrl('/customer')
  }

  updateCustomerStatus(data){
    console.log(data);
    
  }
}
