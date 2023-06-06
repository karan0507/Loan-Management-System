import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';
import { differenceInCalendarDays } from 'date-fns/esm';
import * as moment from 'moment';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  isLoanCount : boolean = false;
  loanCountList : any= []
  distributorFilter: any;
  currentBranchFilter: any = 0;
  statusList: any = []
  renderChartJs: boolean = false;
  renderChartJs2: boolean = false;
  api_call_loader: any = {
    'loan': false,
    'loanBook': false,
    'loanGraph': false,
    'loanavg': false,
    'lender': false,
    'jweller': false,
    'income': false,
    'customer': false,
    'loanTable':false,
    'jwellerTable':false,
    'customerTable':false,
  }
  loanDateFilter: any;
  loanCardData: any = [
    { name: 'Total Loans Disbursed', value: 0 },
    { name: 'Total Collateral Value', value: 0 },
    { name: 'Total Loans Outstanding(Principal Value)', value: '0' },
    { name: 'Total Collateral Value Outstanding', value: '0' },
    { name: 'Total Number of Loans closed', value: 0 },
    { name: 'Total Loans Overdue', value: '0' }
  ]

  loanBookDateFilter: any;
  loanBookCardData: any = [
    { name: 'Loans Overdue', value: 0 },
    { name: 'Collateral Value of Overdue', value: 0 },
    { name: 'Collateral Cover', value: 0 }
  ]

  loanAmountFilter: any;
  avgLoanDateFilter: any

  jwellerDateFilter: any
  jwellerPartnerCardData: any = [
    { name: 'No. of Jeweller Partners', value: '0' },
    // { name: 'No. of Distributors(O/S Transactions)', value: 0 },
    { name: 'No. of Jeweller Partners Added', value: '0' },
    { name: 'No. of Active Jeweller Partners (O/S Loans)', value: '0' },
  ]

  lenderDateFilter: any
  lenderPartnerCardData: any = [
    { name: 'Gross Yield / Net Yield', value: 0 }
  ]

  customerDateFilter: any
  customerPartnerCardData: any = [
    { name: 'Total No. Of Customers', value: '0' },
    { name: 'Total No. Of Customers Added', value: '0' },
    { name: 'No. of Active Customers (O/S Loans)', value: '0' },
  ]
  incomeDateFilter: any
  incomePartnerCardData: any = [
    { name: 'Total Income Earned', value: 0 },
    { name: 'Avg Gross Interest Yield', value: '0' },
    { name: 'Total Interest Income (Overdue)', value: '0' },
    { name: 'Avg Net Interest Yield', value: '0' },
    { name: 'Total Valuation Fees', value: '0' },
    { name: 'Total Processing Fees', value: 0 }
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

  lineChartDataVariables = [
    { 'loan_disburded_amount': 0, 'loan_disburded_count': 0 },
    { 'loan_outstanding_amount': 0, 'loan_outstanding_count': 0 }]
  stackedAreaChartData: any = [
    { data: [], label: 'Loan Disbursed' },
    { data: [], label: 'Loan Outstanding' }
  ];

  currentstackedAreaChartLabelsIdx = 2;
  stackedAreaChartLabels: any = [];
  stackedAreaChartOptions: any = {
    responsive: true,
    options: {
      scales: {
        scales: {
          x: {
            type: 'linear'
          }
        },
        xAxes: [{
          type: 'time'
        }]
      }
    },
    scales: {
      y: {
        title: {
          display: true,
          text: '₹',
          // start: 0,
          // fill: "start",

        }
      }
    },
    yAxes: [{
      ticks: {
        reverse: false,
      }
    }]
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
      borderColor: this.themeColors.limeShade,
      pointBackgroundColor: this.themeColors.blue,
      pointBorderColor: this.themeColors.white,
      pointHoverBackgroundColor: this.themeColors.limeShade,
      pointHoverBorderColor: this.themeColors.limeShade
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
    { data: [], label: 'Loan Disbursed' }
  ];

  currentlineChartLabelsIdx = 2;
  lineChartLabels: Array<any> = [];
  lineChartOptions: any = {
    responsive: true,
    scales: {
      y: {
        title: {
          display: true,
          text: '₹'
        }
      }

    }
  }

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
  constructor(public colorConfig: ThemeConstantService, private http: HttpService, private message: NzMessageService, public global: GlobalServicesService) { }
  _currUserId: any;
  ngOnInit(): void {
    // this._currUserId =  JSON.stringify(localStorage.getItem('kvix_user_data')).user_details
    this.onMultipleApiCall()
  }

  onMultipleApiCall(type?) {
    if (type == 'reset') {
      this.distributorFilter = null;
      this.currentBranchFilter = null;
      this.loanDateFilter = null;
      this.loanBookDateFilter = null;
      this.loanAmountFilter = null;
      this.avgLoanDateFilter = null;
      this.jwellerDateFilter = null;
      this.lenderDateFilter = null;
      this.customerDateFilter = null;
      this.incomeDateFilter = null;
    }
    if (this.currentBranchFilter == 0) {
      this.global.setBranchDetails(this.currentBranchFilter);
    } else if (this.currentBranchFilter == null || this.currentBranchFilter == undefined) {
      this.currentBranchFilter = 0
      this.global.setBranchDetails(this.currentBranchFilter)
    } else {
      this.global.setBranchDetails(this.currentBranchFilter)
    }
    this.getLoanCardData()
    this.getLoanBookData()
    this.getLoanAmountLineChartData()
    this.getAvgLoanBookBarChartData()
    this.getDashboardJwellerList()
    this.getLenderPartnerData()
    this.getCustomerData()
    this.getIncomeData()
    this.getLoanTable()
    this.getCustomerTable()
    this.getDistributorTable()
  }

  getLoanCardData() {
    this.api_call_loader['loan'] = true
    let data = {}

    if (this.loanDateFilter) {
      data['start_date'] = moment(this.loanDateFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.loanDateFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }

    this.http.getDashboardLoanData(data).subscribe((res: any) => {
      if (res.success) {
        this.loanCardData[0].value = res?.data?.loan_disbursed_amount ? res?.data?.loan_disbursed_amount : 0;
        this.loanCardData[0].value2 = res?.data?.loan_disbursed_count ? res?.data?.loan_disbursed_count : 0;
        this.loanCardData[1].value = res?.data?.collateral_value ? res?.data?.collateral_value : 0;
        this.loanCardData[2].value = res?.data?.loan_outstanding_amount ? res?.data?.loan_outstanding_amount : 0;
        this.loanCardData[3].value = res?.data?.collateral_outstanding_value ? res?.data?.collateral_outstanding_value : 0;
        this.loanCardData[4].value2 = res?.data?.loan_close_count ? res?.data?.loan_close_count : 0;
        this.loanCardData[4].value = res?.data?.loan_close_amount ? res?.data?.loan_close_amount : 0;
        this.loanCardData[5].value = res?.data?.loan_overdue ? res?.data?.loan_overdue : 0;
        this.api_call_loader['loan'] = false
      } else {
        this.api_call_loader['loan'] = false
      }
    })
  }

  getLoanBookData() {
    let data = {}
    if (this.loanBookDateFilter) {
      data['start_date'] = moment(this.loanBookDateFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.loanBookDateFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }

    this.http.getDashboardLoanBook(data).subscribe((res: any) => {
      if (res.success) {
        this.loanBookCardData = [
          { name: 'Loans Overdue', value: res.data.loan_over_due },
          { name: 'Collateral Value of Overdue', value: res.data['collateral_value of_overdue'] },
          { name: 'Collateral Cover', value: res.data.collateral_cover }
        ]
      }
    })
  }

  getLoanAmountLineChartData() {
    this.api_call_loader['loanGraph'] = true
    let data = {}
    this.stackedAreaChartData[0]['data'] = []
    this.stackedAreaChartData[1]['data'] = []
    this.stackedAreaChartLabels = []
    if (this.loanAmountFilter) {
      data['start_date'] = moment(this.loanAmountFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.loanAmountFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }

    this.http.getDashboardLineChartData(data).subscribe((res: any) => {
      if (res.success) {
        this.lineChartDataVariables[0]['loan_disburded_amount'] = res?.data?.loan_disburded_amount
        this.lineChartDataVariables[0]['loan_disburded_count'] = res?.data?.loan_disburded_count
        this.lineChartDataVariables[1]['loan_outstanding_amount'] = res?.data?.loan_outstanding_amount
        this.lineChartDataVariables[1]['loan_outstanding_count'] = res?.data?.loan_outstanding_count
        if (res?.data?.line_chart_data) {

          for (let i = 0; i < res?.data?.line_chart_data.length; i++) {
            this.stackedAreaChartLabels.push(this.getMonthName((new Date(res?.data?.line_chart_data[i]?.year_month).getMonth())) + ' ' + (new Date(res?.data?.line_chart_data[i]?.year_month).getFullYear()))
            this.stackedAreaChartData[0]['data'].push({ x: this.getMonthName((new Date(res?.data?.line_chart_data[i]?.year_month).getMonth())) + ' ' + (new Date(res?.data?.line_chart_data[i]?.year_month).getFullYear()), y: res?.data?.line_chart_data[i].disbursement_amount })
            this.stackedAreaChartData[1]['data'].push({ x: this.getMonthName((new Date(res?.data?.line_chart_data[i]?.year_month).getMonth())) + ' ' + (new Date(res?.data?.line_chart_data[i]?.year_month).getFullYear()), y: res?.data?.line_chart_data[i].outstanding_amount })
          }
        }
        console.log(this.stackedAreaChartData, this.stackedAreaChartLabels)
        this.renderChartJs = true
        this.api_call_loader['loanGraph'] = false
      } else {
        this.api_call_loader['loanGraph'] = false
      }
    }, error => {
      this.api_call_loader['loanGraph'] = false
    })

  }


  getMonthName(monthNumber) {
    const date = new Date();
    date.setMonth(monthNumber);
    let str = date.toLocaleString('en-US', {
      month: 'long',
    });
    return str.substring(0, 3)
  }


  avgLoanBookData = { loan_avg: 0, line_chart_data: [] }
  getAvgLoanBookBarChartData() {
    this.api_call_loader['loanavg'] = true
    let data = {}
    if (this.avgLoanDateFilter) {
      data['start_date'] = moment(this.avgLoanDateFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.avgLoanDateFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }
    this.lineChartData[0]['data'] = [];
    this.lineChartLabels = []
    this.http.getDashboardAverageLoanBook(data).subscribe((res: any) => {
      if (res.success) {
        this.avgLoanBookData['loan_avg'] = res.data.loan_average_book
        if (res?.data?.line_chart_data) {


          for (let i = 0; i < res?.data?.line_chart_data.length; i++) {
            this.lineChartLabels.push(this.getMonthName((new Date(res?.data?.line_chart_data[i]?.year_month).getMonth())) + ' ' + (new Date(res?.data?.line_chart_data[i]?.year_month).getFullYear()))
            this.lineChartData[0]['data'].push({ x: this.getMonthName((new Date(res?.data?.line_chart_data[i]?.year_month).getMonth())) + ' ' + (new Date(res?.data?.line_chart_data[i]?.year_month).getFullYear()), y: res?.data?.line_chart_data[i].loan_amount })
            // this.lineChartData[1]['data'].push({ x: this.getMonthName((new Date(res?.data?.line_chart_data[i]?.year_month).getMonth())) + ' ' + (new Date(res?.data?.line_chart_data[i]?.year_month).getFullYear()), y: res?.data?.line_chart_data[i].outstanding_amount })
          }

          // res?.data?.line_chart_data?.forEach(element => {
          //   this.lineChartLabels.push(this.getMonthName((new Date(element?.year_month).getMonth())) + ' ' + (new Date(element?.year_month).getFullYear()))
          // })
          // res?.data?.line_chart_data?.forEach(element => {
          //   this.lineChartData[0]['data'].push({ x: this.lineChartLabels[(new Date(element?.year_month).getMonth())], y: element.loan_amount })
          // });

        }
        console.log('in it', this.lineChartData);
        this.renderChartJs2 = true
        this.api_call_loader['loanavg'] = false
      } else {
        this.api_call_loader['loanavg'] = false
      }
    }, error => {
      this.api_call_loader['loanavg'] = false
    })
  }

  getDashboardJwellerList() {
    this.api_call_loader['jweller'] = true
    let data = {}
    if (this.jwellerDateFilter) {
      data['start_date'] = moment(this.jwellerDateFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.jwellerDateFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }
    this.http.getDashboardJwellerList(data).subscribe((res: any) => {
      if (res.success) {
        this.jwellerPartnerCardData[0]['value'] = res?.data?.no_of_jeweler_partner
        this.jwellerPartnerCardData[1]['value'] = res?.data?.no_of_jeweler_partner_added
        this.jwellerPartnerCardData[2]['value'] = res?.data?.no_of_active_jewelers
        this.api_call_loader['jweller'] = false
      } else { this.api_call_loader['jweller'] = false }
    }, error => {
      this.api_call_loader['jweller'] = false
    })
  }

  getLenderPartnerData() {
    this.api_call_loader[''] = true
    let data = {}
    if (this.lenderDateFilter) {
      data['start_date'] = moment(this.lenderDateFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.lenderDateFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }
    this.http.getDashboardLenderData(data).subscribe((res: any) => {
      if (res.success) {
        this.lenderPartnerCardData[0].value = res.data.gross_yild_net_yild
      }
    })
  }

  getCustomerData() {
    this.api_call_loader['customer'] = true
    let data = {}
    if (this.customerDateFilter) {
      data['start_date'] = moment(this.customerDateFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.customerDateFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }
    this.http.getDashboardCustomerData(data).subscribe((res: any) => {
      if (res.success) {
        this.customerPartnerCardData[0]['value'] = res?.data?.no_of_customers
        this.customerPartnerCardData[1]['value'] = res?.data?.no_of_customers_added
        this.customerPartnerCardData[2]['value'] = res?.data?.no_of_customers_outstanding
        this.api_call_loader['customer'] = false
      } else {
        this.api_call_loader['customer'] = false
      }
    }, error => {
      this.api_call_loader['customer'] = false
    })
  }

  getIncomeData() {
    this.api_call_loader['income'] = true
    let data = {}
    if (this.incomeDateFilter) {
      data['start_date'] = moment(this.incomeDateFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.incomeDateFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }
    this.http.getDashboardIncomeData(data).subscribe((res: any) => {
      if (res.success) {
        this.incomePartnerCardData = [
          { name: 'Total Income Earned', value: res.data?.total_income_earned ? res?.data?.total_income_earned : 0 },
          { name: 'Avg Gross Interest Yield', value: res?.data?.average_gross_yeild_intrest ? res.data.average_gross_yeild_intrest : 0 },
          { name: 'Total Interest Income (Overdue)', value: res?.data?.total_intrest_income_earned ? res.data.total_intrest_income_earned : 0 },
          { name: 'Avg Net Interest Yield', value: res?.data?.average_net_yeild_intrest ? res.data.average_net_yeild_intrest : 0 },
          { name: 'Total Valuation Fees', value: res?.data?.total_valuation_fees ? res.data.total_valuation_fees : 0 },
          { name: 'Total Processing Fees', value: res?.data?.total_processing_fees ? res.data.total_processing_fees : 0 }
        ]

        this.api_call_loader['income'] = false
      }
    })
  }

  // List APIs 
  loan_total_count: any;
  loanPage: any;
  loanPageSize: any;
  loanDateTabeFilter : any
  loanTableList: any = []
  getLoanTable(tableFilter?) {
    this.api_call_loader['loanTable'] = true
    let data = {}
 
    if (this.loanDateTabeFilter) {
      data['start_date'] = moment(this.loanDateTabeFilter[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.loanDateTabeFilter[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }

    this.http.getDashboardLoanTable(data).subscribe((res: any) => {
      if (res.success) {
        this.loanTableList = res.data
        this.api_call_loader['loanTable'] = false
      } else {
        this.api_call_loader['loanTable'] = false
      }
    })
  }

  distributorTableList: any = [];
  distributor_total_count: any;
  distributorPage = 1
  distributorPageSize = 30;
  distributorDateTabeFilter : any
  jewelerDate : any
  jewelerSearchValue : any;
  jewelerStatus:any;
  getDistributorTable(tableFilter?) {
    this.api_call_loader['jwellerTable'] = true
    let data = {}

    if (this.jewelerDate) {
      data['start_date'] = moment(this.jewelerDate[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.jewelerDate[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }
    if(this.jewelerStatus){
      data['status'] = this.jewelerStatus
    }

    if(this.jewelerSearchValue){
      this.distributorPage = 1
      data['keyword'] = this.jewelerSearchValue;
    }

    if (tableFilter) {
      this.distributorPage = tableFilter?.pageIndex;
      this.distributorPageSize = tableFilter?.pageSize;
      data['page'] = this.distributorPage
      data['limit'] = this.distributorPageSize
    } else {
      data['page'] = this.distributorPage
      data['limit'] = this.distributorPageSize
    }

    this.http.getDashboardDistributorTable(data).subscribe((res: any) => {
      if (res.success) {
        this.distributorTableList = res.data;
        this.distributor_total_count = res.total_count;
        this.api_call_loader['jwellerTable'] = false
      } else {
        this.api_call_loader['jwellerTable'] = false
      }
    })
  }

  customerTableList: any = []
  customer_total_count: any;
  customerPage = 1
  customerPageSize = 30;
  customerDateTabeFilter : any
  customerDate : any
  customerSearchValue : any;
  customerStatus:any;
  getCustomerTable(tableFilter?) {
    this.api_call_loader['customerTable'] = true
    let data = {}

    if (this.customerDate) {
      data['start_date'] = moment(this.customerDate[0]).format("YYYY-MM-DD")
      data['end_date'] = moment(this.customerDate[1]).format("YYYY-MM-DD")
    }
    if (this.currentBranchFilter) {
      data['branch_id'] = this.currentBranchFilter
    }
    if (this.distributorFilter) {
      data['distributor_firm'] = this.distributorFilter
    }
    if(this.customerSearchValue){
      data['keyword'] = this.customerSearchValue
    }
    if(this.customerStatus){
      data['status'] = this.customerStatus 
    }

     if (tableFilter) {
      this.customerPage = tableFilter?.pageIndex;
      this.customerPageSize = tableFilter?.pageSize;
      data['page'] = this.customerPage
      data['limit'] = this.customerPageSize
    } else {
      data['page'] = this.customerPage
      data['limit'] = this.customerPageSize
    }

    this.http.getDashboarCutomerTable(data).subscribe((res: any) => {
      if (res.success) {
        this.customerTableList = res.data;
        console.log(this.customerTableList);
        
        this.customer_total_count = res.total_count;
        this.api_call_loader['customerTable'] = false
      } else {
        this.api_call_loader['customerTable'] = false
      }
    })
  }

}