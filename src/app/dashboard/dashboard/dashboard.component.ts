import { Component, OnInit } from '@angular/core';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';
import { differenceInCalendarDays } from 'date-fns/esm';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  api_call_loader:any = {
    'loan':false,
    'loanBook':false,
    'loanGraph':false,
    'loanavg':false,
    'lender':false,
    'jweller':false,
    'income':false,
    'customer':false,
  }
  loanDateFilter: any;
  loanCardData: any = [
    { name: 'Total Loans Disturbed', value: '50000/50' },
    { name: 'Total Collateral Value', value: '50000' },
    { name: 'Total Loans Outstanding(Principal Value)', value: '60000' },
    { name: 'Total Collateral Value Outstanding', value: '50' },
    { name: 'Total Number of Loans closed', value: '50000/50' },
    { name: 'Total Loans Overdue', value: '50' }
  ]

  loanBookDateFilter: any;
  loanBookCardData: any = [
    { name: 'Loans Overdue', value: '50000' },
    { name: 'Collateral Value of Overdue', value: '50000' },
    { name: 'Collateral Cover', value: '50000' }
  ]

  loanAmountFilter: any;
  avgLoanDateFilter : any

  jwellerDateFilter:any
  jwellerPartnerCardData:any = [
    { name: 'No. of Jeweller Partners', value: '100' },
    { name: 'No. of Distributors(O/S Transactions)', value: '50000' },
    { name: 'No. of Jeweller Partners Added', value: '200' },
    { name: 'No. of Active Jeweller Partners (O/S Loans)', value: '350' },
  ]


 lenderDateFilter:any
 lenderPartnerCardData:any = [
    { name: 'Principle value Disbursed', value: '50000' },
    { name: 'Total Income Paid', value: '50000' },
    { name: 'Principle value Outstanding', value: '60000' },
    { name: 'Total Income Payable', value: '5000' },
    { name: 'Principle value + Interest payable', value: '50000' },
    { name: 'Gross Yield / Net Yield', value: '50000/50' }
  ]


 customerDateFilter:any
 customerPartnerCardData:any = [
     { name: 'Total No. Of Customers', value: '40' },
     { name: 'Total No. Of Customers Added', value: '50000' },
     { name: 'No. of Active Customers (O/S Loans)', value: '60000' },
   ]


   incomeDateFilter:any
   incomePartnerCardData:any = [
      { name: 'Total Income Earned', value: '50000' },
      { name: 'Avg Gross Interest Yield', value: '70000' },
      { name: 'Total Interest Income (Overdue)', value: '60000' },
      { name: 'Avg Net Interest Yield', value: '50900' },
      { name: 'Total Valuation Fees', value: '40000' },
      { name: 'Total Processing Fees', value: '50000/50' }
    ]




  themeColors = this.colorConfig.get().colors;
  gray = this.themeColors.limeLight;
  dummyData: number[] = [1];
  dummyDataLabels: string[] = ['No Data To Show'];
  dummyDataColors: Array<any> = [{
    backgroundColor: [this.gray],
    pointBackgroundColor: [this.gray]
  }];
  customersChartType = 'doughnut';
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

  stackedAreaChartData: Array<any> = [
    { data: [2821, 487, 470, 557, 808, 589, 470, 557, 808, 589, 557, 808,], label: 'Loan Disbursed' },
    { data: [487, 2821, 557, 808, 470, 995, 589, 470, 557, 808, 589, 943], label: 'Loan Outstanding' }
  ];

  currentstackedAreaChartLabelsIdx = 2;
  stackedAreaChartLabels: Array<any> = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  stackedAreaChartOptions: any = {
    responsive: true,
    scales: {
      y: {
        title: {
          display: true,
          text: '₹'
        }
      }
    }
    // hover: {
    //   mode: 'nearest',
    //   intersect: true
    // },
    // elements: {
    //   line: {
    //     tension: 0.5
    //   },
    //   point: {
    //     radius: 0
    //   }
    // },
    // scales: {
    //   xAxes: [{
    //     gridLines: [{
    //       display: false,
    //     }],
    //     ticks: {
    //       fontColor: this.themeColors.grayLight,
    //       display: true,
    //       beginAtZero: true,
    //       fontSize: 13,
    //       padding: 10
    //     }
    //   }],
    //   yAxes: [{
    //     gridLines: {
    //       drawBorder: false,
    //       drawTicks: false,
    //       borderDash: [3, 4],
    //       zeroLineWidth: 1,
    //       zeroLineBorderDash: [3, 4],
    //       scaleLabel: {
    //         display: false,
    //         labelString: 'Value'
    //       }
    //     },
    //     ticks: {
    //       stepSize: 20,
    //       display: true,
    //       beginAtZero: true,
    //       fontColor: this.themeColors.grayLight,
    //       fontSize: 13,
    //       padding: 10
    //     }
    //   }],
    // }
  };
  stackedAreaChartColors: Array<any> = [
    {
      backgroundColor: this.themeColors.blueLight,
      borderColor: this.themeColors.blue,
      pointBackgroundColor: this.themeColors.blue,
      pointBorderColor: this.themeColors.white,
      pointHoverBackgroundColor: this.themeColors.blueLight,
      pointHoverBorderColor: this.themeColors.blueLight
    },
    {
      backgroundColor: this.themeColors.grayLightest,
      borderColor: this.themeColors.orange,
      pointBackgroundColor: this.themeColors.orange,
      pointBorderColor: this.themeColors.white,
      pointHoverBackgroundColor: this.themeColors.orange,
      pointHoverBorderColor: this.themeColors.orange
    }
  ];
  stackedAreaChartLegend = false;
  stackedAreaChartType = 'line';


  lineChartData: Array<any> = [
    { data: [221, 487, 470, 557, 808, 589, 470, 557, 808, 589, 557, 808,], label: 'Loan Disbursed' }
  ];

  currentlineChartLabelsIdx = 2;
  lineChartLabels: Array<any> = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  lineChartOptions: any = {
    responsive: true,
    scales: {
      y: {
        title: {
          display: true,
          text: '₹'
        }
      }
    
    }}

  lineChartColors: Array<any> = [
    {
      backgroundColor: this.themeColors.limeShade,
      borderColor: this.themeColors.blue,
      pointBackgroundColor: this.themeColors.blue,
      pointBorderColor: this.themeColors.white,
      pointHoverBackgroundColor: this.themeColors.blueLight,
      pointHoverBorderColor: this.themeColors.blueLight
    },
    {
      backgroundColor: this.themeColors.grayLightest,
      borderColor: this.themeColors.orange,
      pointBackgroundColor: this.themeColors.orange,
      pointBorderColor: this.themeColors.white,
      pointHoverBackgroundColor: this.themeColors.orange,
      pointHoverBorderColor: this.themeColors.orange
    }
  ];
  lineChartLegend = false;
  lineChartType = 'bar';
  constructor(public colorConfig: ThemeConstantService) { }
  ngOnInit(): void {
    this.api_call_loader = {'loan':true,
    'loanBook':true,
    'loanGraph':true,
    'loanavg':true,
    'lender':true,
    'jweller':true,
    'income':true,
    'customer':true,}
    setTimeout(() => {
      this.api_call_loader = {'loan':false,
      'loanBook':false,
      'loanGraph':false,
      'loanavg':false,
      'lender':false,
      'jweller':false,
      'income':false,
      'customer':false,}
    }, 600);
  }

}
