import { DomSanitizer } from '@angular/platform-browser';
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

  // Chart Data Sets For Dummy 
  themeColors = this.colorConfig.get().colors;
  gray = this.themeColors.gray;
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
  green = this.themeColors.green;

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

  loanChartLabels: string[] = ['Total Outstanding', 'Total Loan Amt', 'Total Interest', 'Total Fees', 'Total Delayed', 'Repayments', 'Disbursed Amount'];
  loanChartData: any = [0, 0, 0, 0, 0, 0, 0];
  loanChartColors: Array<any> = [{
    backgroundColor: [this.lightGreen, this.lightPink, this.darkGreen, this.brick,this.mediumGreen,this.lightestPink, this.maroon],
    pointBackgroundColor:  [this.lightGreen, this.lightPink, this.darkGreen, this.brick,this.mediumGreen,this.lightestPink, this.maroon]
  }];
  loanChartOptions: any = {
    cutoutPercentage: 75,
    maintainAspectRatio: false,
  }
  loanChartType = 'doughnut';

  viewDistTabs = [
    { id: 1, name: 'Dashboard' },
    { id: 2, name: 'Transactions' },
    { id: 3, name: 'Collaterals' }]


  dashboardCardData: any = [
    { name: 'Tenor (Days)', value: 5, src: '../../../assets/images/icons/Group 147222.svg' },
    { name: 'Interest Rate', value: '8 %', src: '../../../assets/images/icons/Group 147194.svg' },
    { name: 'Due Date', value: '5th Nov 2022', src: '../../../assets/images/icons/Group 147218.svg' },
  ]
  loanAgreement: any;
  isModalVisible: boolean = false;
  constructor(private router: Router, public colorConfig: ThemeConstantService, public global: GlobalServicesService,
    public http: HttpService, private message: NzMessageService, private acroute: ActivatedRoute, private sanitisee: DomSanitizer) {

  }
  // Modal Actions
  isModalOpen: boolean = false

  loanStatus: any;
  api_call_loader = {
    'button': false
  }
  selectedIndex = 0;
  cardLoader = {
    'dashboard': false
  }
  loanId: any
  ngOnInit(): void {
    this.cardLoader['dashboard'] = true;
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
    this.getLoanMetrics()
  }
  onBack() {
    this.router.navigateByUrl('/lms/loans')
  }

  onStatusChange(data) {
    this.api_call_loader['button'] = true;
    let formData = new FormData();
    formData.append('loan_request_id', this.loanId);
    formData.append('loan_status_id', data.status);
    formData.append('remark', data.remark);
    this.http.changeLoanStatus(formData).subscribe(res => {
      if (res?.success) {
        this.message.success(res?.message);
        this.api_call_loader['button'] = false;
        this.getLoanMetrics();
        this.isModalOpen = false;
      } else {
        this.message.error(res?.message);
      }
    }, err => this.api_call_loader['button'] = false)
  }

  handleCancel() {
    this.isModalVisible = false;
    this.isModalOpen = false;
  }


  onTabChange(tab) {
    this.selectedIndex = tab?.index
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { id: this.loanId, tabSection: this.selectedIndex } });
  }

  // get loan data
  loanDetails: any;
  getLoanMetrics() {
    this.http.getLMSLoanMetrics(this.loanId).subscribe(res => {
      if (res?.success) {
        this.loanAgreement = this.sanitisee.bypassSecurityTrustResourceUrl(res?.data?.metrics_data?.loan_agreement)
        this.cardLoader['dashboard'] = false
        this.loanDetails = res?.data?.metrics_data;
        this.loanChartData[0] = this.loanDetails?.utilized_amount;
        this.loanChartData[1] = this.loanDetails?.loan_amount;
        this.loanChartData[2] = this.loanDetails?.interest_amount;
        this.loanChartData[3] = this.loanDetails?.fees_amount;
        this.loanChartData[4] = this.loanDetails?.total_delayed_charges;
        this.loanChartData[5] = this.loanDetails?.repayment_amount;
        this.loanChartData[6] = this.loanDetails?.disbursed_amount;
        console.log(this.loanChartData);

      } else {
        this.message.error(res?.message);
      }
    }, err => this.message.error(err?.message))
  }

  // Graph Data
  getGraphData() {

  }




}
