import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { GlobalServicesService } from 'src/app/shared/services/global-services.service';
import { HttpService } from 'src/app/shared/services/http.service';
import { ThemeConstantService } from 'src/app/shared/services/theme-constant.service';
import { th } from 'date-fns/locale';
import * as moment from 'moment';
import { differenceInCalendarDays } from 'date-fns';
import * as FileSaver from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
    selector: 'app-view-distributor',
    templateUrl: './view-distributor.component.html',
    styleUrls: ['./view-distributor.component.css']
})
export class ViewDistributorComponent implements OnInit {
    _currDocumentData: any;
    statusChangeType: any;
    isModalVisible: boolean = false;
    modalAction: any;
    currStatus: any;
    selectedIndex = 0;
    parentMetricDetails: any
    cardLoader = {
        'dashboard': false,
        'btnLoader': false,
        'colList': false,
        'authList': false,
        'loans': false,
        'customer': false,
        'barcode': false,
        'lenders': false,
        'payouts': false,
        'payoutsList': false
    }
    //Stacked Area Chart
    themeColors = this.colorConfig.get().colors;

    stackedAreaChartData: Array<any> = [
        { data: [282131, 211455, 325686, 483121, 401221, 572675, 956520, 574328, 48778, 47870, 55790, 80896, 589895], label: '' }
    ];

    currentstackedAreaChartLabelsIdx = 2;
    stackedAreaChartLabels: Array<any> = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    stackedAreaChartOptions: any = {
        responsive: true,
        hover: {
            mode: 'nearest',
            intersect: true
        },
        elements: {
            line: {
                tension: 0.5
            },
            point: {
                radius: 0
            }
        },
        scales: {
            xAxes: [{
                gridLines: [{
                    display: false,
                }],
                ticks: {
                    fontColor: this.themeColors.grayLight,
                    display: true,
                    beginAtZero: true,
                    fontSize: 13,
                    padding: 10
                }
            }],
            yAxes: [{
                gridLines: {
                    drawBorder: false,
                    drawTicks: false,
                    borderDash: [3, 4],
                    zeroLineWidth: 1,
                    zeroLineBorderDash: [3, 4],
                    scaleLabel: {
                        display: false,
                        labelString: 'Value'
                    }
                },
                ticks: {
                    stepSize: 20,
                    display: true,
                    beginAtZero: true,
                    fontColor: this.themeColors.grayLight,
                    fontSize: 13,
                    padding: 10
                }
            }],
        }
    };
    stackedAreaChartColors: Array<any> = [
        {
            backgroundColor: this.themeColors.blueLight,
            borderColor: this.themeColors.blue,
            pointBackgroundColor: this.themeColors.blue,
            pointBorderColor: this.themeColors.white,
            pointHoverBackgroundColor: this.themeColors.blueLight,
            pointHoverBorderColor: this.themeColors.blueLight
        }
    ];
    stackedAreaChartLegend = false;
    stackedAreaChartType = 'line';
    // Table Data

    authSearch: any;
    authPage: any = 1;
    authLimit: any = '30';
    auth_total_count: any
    authorizedUserData: any = []

    subCardDatas: any = [
        { name: 'Total Amount Outstanding', value: 0 },
        { name: 'Total Principal Amount Paid', value: 0 },
        { name: 'Total Amount Disbursed', value: 0 },
        { name: 'Loan Requests', value: 0 },
        { name: 'Verified Users', value: 0 },
        { name: 'Total Users', value: 0 },
        { name: 'Total Payout', value: 0 },
        { name: 'Payout Percentage', value: 0 },
        {name:'Total Principal Amount',value:0},
        {name:'Total Interest Amount',value:0}
    ]

    //Documents Data:
    documentData: any = []

    // App Status:
    applicationStatusList: any = []
    // Customer Data Vars
    custSearchValue: any
    custDateValue: any
    custFilterValue: any;
    custPage: any = 1
    custLimit: any = '30';
    cust_total_count: any
    customerDataList: any = []

    // Loan Data Vars
    loanSearchValue: any
    loanDateValue: any
    loanFilterValue: any
    loanPage: any = 1;
    loanLimit: any = '30'
    loan_total_count: any
    loanDataList: any = []



    // Collateral Data Vars
    colPage: any = 1;
    colLimit: any = '30';
    col_total_count: any
    collateralSearchValue: any
    collateralDateValue: any
    collateralFilterValue: any
    collateralDataList: any = []

    barPage: any = 1;
    barLimit: any = '30';
    bar_total_count: any
    barcodeSearchValue: any
    barcodeDateValue: any
    barcodeFilterValue: any
    barcodeList: any = []

    lenderPage: any = 1;
    lenderLimit: any = '30';
    lender_total_count: any
    lenderSearchValue: any
    lenderDateValue: any
    lenderFilterValue: any
    lenderList: any = []


    payoutPage: any = 1;
    payoutLimit: any = '30';
    payout_total_count: any
    payoutSearchValue: any
    payoutDateValue: any
    payoutFilterValue: any
    payoutList: any = []

    payoutForm: FormGroup
    _currPayoutData: any
    isPayoutSectionOpen: Boolean = false;
    isPayoutAddEdit: boolean = false;
    viewDistTabs = [
        { id: 1, name: 'Dashboard' },
        { id: 2, name: 'Firm Details' },
        { id: 3, name: 'Authorized Users' },
        { id: 4, name: 'Customers' },
        { id: 5, name: 'Loans' },
        { id: 6, name: 'Collaterals' },
        { id: 7, name: 'Bar Codes' },
        { id: 8, name: 'Lenders' },
        { id: 9, name: 'Payouts' }
        // { id: 8, name: 'Payout' }
    ]


    dashboardCardData: any = [
        { name: 'Total Active Customers', value: 0, src: '../../../assets/images/icons/Group 147218.svg' },
        { name: 'Total Active Loans', value: 0, src: '../../../assets/images/icons/Group 147220.svg' },
        { name: 'Loans Due - Next 30 Days', value: 0, src: '../../../assets/images/icons/Group 147222.svg' },
        { name: 'Total Collateral Value (Eligible/Market)', value: 0, src: '../../../assets/images/icons/Group 147194.svg' },
        { name: 'Total Loans Outstanding (Overdue)', value: 0, src: '../../../assets/images/icons/Group 147221.svg' },
        { name: 'Payout Due', value: 0 }
    ]

    recenTransactionData: any = []

    _currentFileName: any;
    distributorFirmDetails: any;

    paymentOpt: any = 'today'
    _currDistributorId: any

    // Modal Actions
    isModalOpen: boolean = false
    isInActiveUser: boolean = false
    isUpdateStatus: boolean = false;

    isAgreementView: boolean = false
    isAgreementUpload: boolean = false
    _curragreementData: any;
    noDataMessage: any = ''
    remarks: any
    // File Upload:
    fileList: NzUploadFile[] = [];
    currDistributorDetails: any;
    _currAuthUserId: any;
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

    constructor(private colorConfig: ThemeConstantService, public http: HttpService, private ac_route: ActivatedRoute,
        private sanitize: DomSanitizer, public global: GlobalServicesService, private router: Router,
        public message: NzMessageService, private fb: FormBuilder, private modal:NzModalService) { }

    ngOnInit(): void {
        this.ac_route.queryParams.subscribe((params: any) => {
            if (params['id']) {
                this._currDistributorId = params['id'];
            }
            if (params['tabSection']) {
                this.selectedIndex = params['tabSection']
            } else {
                this.selectedIndex = 0
            }
        });
        if (this._currDistributorId) {
            this.multipleApiCall()
        }


        this.payoutForm = this.fb.group({
            loan_scheme: ['', [Validators.required]],
            payout_valuation_fees_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
            payout_interest_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
            kvix_valuation_fees_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
            kvix_interest_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
        })
    }

    beforeUploadName = (file: NzUploadFile): boolean => {

        if (!((file?.type == 'pdf') || (file?.type == 'application/pdf'))) {
            this.fileList = [];
            this._currentFileName = null;
            this.message.error('Please check the file type')
            return false
        }
        this.fileList = [];
        this.fileList = this.fileList.concat(file);
        this._currentFileName = file;
        return false;
    };

    uploadAgreement() {
        let data = new FormData()
        data.append('distributor_firm_id', this._currDistributorId);
        data.append('agreement', this._currentFileName)
        this.http.uploadDistributorAgreement(data).subscribe((res: any) => {
            if (res?.success) {
                this.message.success(res?.message)
                this.isModalOpen = false;
                this.isAgreementUpload = false;
                this._currentFileName = null;
            } else {
                this.message.error(res?.message)
                this.isModalOpen = false;
                this.isAgreementUpload = false;
                this._currentFileName = null;
            }
        })
    }

    handleCancel() {
        this.isModalOpen = false;
        this._currArrayId = null;
        this._currTransactionData = null;
        this.isStatusModal = false;
        this._currPayoutData = null;
        this.isPayoutAddEdit = false;
        this.isPayoutSectionOpen = false;
        this.payoutForm.reset()
        this.isInActiveUser = false
        this.isAgreementUpload = false;
        this.isAgreementView = false;
        this.isUpdateStatus = false;
        this.currStatus = null
        this.remarks = null
        this._curragreementData = null;
    }

    getAgreement() {
        this.http.getDistributorAgreement(this._currDistributorId).subscribe((res: any) => {
            if (res?.success) {
                if (res?.data) {
                    // this._curragreementData = res?.data?.agreement
                    this._curragreementData = this.sanitize.bypassSecurityTrustResourceUrl(res?.data?.agreement)
                }
            } else {
                this.noDataMessage = res?.message
            }
        })
    }

    schemeList: any = []
    debounce: any
    isLoading: boolean = false
    getSchemeList(keyword?) {
        let data = {}
        data['page'] = 1;
        data['limit'] = 30;
        if (keyword) {
            data['keyword'] = keyword
        }
        this.isLoading = true
        clearTimeout(this.debounce);
        this.debounce = setTimeout(() => {
            this.http.getSchemesList(data).subscribe((res: any) => {
                if (res.success) {
                    this.schemeList = res?.data?.results
                    this.isLoading = false
                } else {
                    this.isLoading = false
                }
            })
        }, 800);

    }

    onTabChange(tab) {
        this.selectedIndex = tab?.index
        this.router.navigate([this.router.url.split('?')[0]], { queryParams: { id: this._currDistributorId, tabSection: this.selectedIndex } });
        this.multipleApiCall()
    }

    updateDistributorStatus() {
        this.cardLoader['btnLoader'] = true;
        let data = new FormData();
        data.append('status_id', this.currStatus)
        data.append('remarks', this.remarks);
        let httpUrl
        if (this.statusChangeType == 'firm') {
            httpUrl = this.http.activeInActiveDistributor(this._currDistributorId, data)
        } else {
            httpUrl = this.http.approveRejectAuthUser(this._currAuthUserId, data)
        }
        httpUrl.subscribe((res: any) => {
            if (res?.success) {
                this.message.success(res?.message);
                this.cardLoader['btnLoader'] = false;
                this.handleCancel();
                this.getDistributorAuthorizedUsersList()
            } else {
                this.cardLoader['btnLoader'] = false;
                this.message.error(res?.message)
            }
        }, error => {
            this.cardLoader['btnLoader'] = false;
            this.handleCancel();
        })
    }

    multipleApiCall() {
        this.getDistributorDashboardMetrics()
        if (this.selectedIndex == 0) {
            // this.getDistributorDashboardMetrics();
            this.getDistributorDashboardDetails()
            this.getDistributorAuthorizedUsersList()
            this.getDistributorCustomerList()
            this.getDistributorLoansList()
            this.getDistributorCollateralsList()
            this.getDistributorBarcodesList()
            this.getDistributorLendersList()
            this.getDistributorPayout();
            this.getPayoutList()
        } else if (this.selectedIndex == 1) {
            this.getDistributorDashboardDetails();
        } else if (this.selectedIndex == 2) {
            this.getDistributorAuthorizedUsersList();
        } else if (this.selectedIndex == 3) {
            this.getDistributorCustomerList();
        } else if (this.selectedIndex == 4) {
            this.getDistributorLoansList();
        } else if (this.selectedIndex == 5) {
            this.getDistributorCollateralsList();
        } else if (this.selectedIndex == 6) {
            this.getDistributorBarcodesList();
        } else if (this.selectedIndex == 7) {
            this.getDistributorLendersList();
        }
        else if (this.selectedIndex == 8) {
            this.getDistributorPayout();
            this.getPayoutList()
        }
        // else if(this.selectedIndex == 6){
        //     this.getDistributorDashboardDetails();
        // }
    }


    getDistributorDashboardMetrics() {
        if (this.cardLoader['dashboard']) {
            return
        }
        this.cardLoader['dashboard'] = true
        this.http.getDistributorDashboardMetrics(this._currDistributorId).subscribe((res: any) => {
            if (res?.success) {

                this.parentMetricDetails = res?.data
                this.currDistributorDetails = res?.data?.distributor_firm_details ? res?.data?.distributor_firm_details : ''
                this.recenTransactionData = res?.data?.customer_recent_transactions
                this.dashboardCardData[0].value = res?.data?.total_active_customers ? res?.data?.total_active_customers : 0;
                this.dashboardCardData[1].value = res?.data?.total_active_loans ? res?.data?.total_active_loans : 0;
                this.dashboardCardData[2].value = res?.data?.loans_due_next_30_days ? res?.data?.loans_due_next_30_days : 0;
                this.dashboardCardData[3].value = res?.data?.total_collateral_value_all_loan ? res?.data?.total_collateral_value_all_loan : 0;
                this.dashboardCardData[4].value = res?.data?.total_outstanding_amount_overdue ? res?.data?.total_outstanding_amount_overdue : 0;
                this.dashboardCardData[5].value = res?.data?.total_payout_due_amount ? res?.data?.total_payout_due_amount : 0;

                // Sub Card Data
                this.subCardDatas[0].value = res?.data?.total_outstanding_amount_all_loan ? res?.data?.total_outstanding_amount_all_loan : 0
                this.subCardDatas[1].value = res?.data?.total_principal_amount_paid_all_loan ? res?.data?.total_principal_amount_paid_all_loan : 0
                this.subCardDatas[2].value = res?.data?.total_amount_disbursed_all_loan ? res?.data?.total_amount_disbursed_all_loan : 0
                this.subCardDatas[3].value = res?.data?.total_loan_requests ? res?.data?.total_loan_requests : 0
                this.subCardDatas[4].value = res?.data?.total_verified_customers ? res?.data?.total_verified_customers : 0;
                this.subCardDatas[5].value = res?.data?.total_customers ? res?.data?.total_customers : 0;
                this.subCardDatas[6].value = res?.data?.total_payout_amount ? res?.data?.total_payout_amount : 0
                this.subCardDatas[7].value = res?.data?.total_payout_percentage ? res?.data?.total_payout_percentage : 0;
                this.subCardDatas[8].value = res?.data?.total_principal_amount ? res?.data?.total_principal_amount : 0;
                this.subCardDatas[9].value = res?.data?.total_intrest_amount ? res?.data?.total_intrest_amount : 0;
                let array = [];
                for (let [key, value] of Object.entries(res?.data?.application_status_steps)) {
                    let temp = key.replace(/_/g, " ")
                    array.push({ name: temp, value: value })
                }
                this.applicationStatusList = array;
                this.cardLoader['dashboard'] = false
            } else {
                this.cardLoader['dashboard'] = false
            }
            this.cardLoader['dashboard'] = false
        }, error => {
            this.cardLoader['dashboard'] = false
        })
    }


    getDistributorDashboardDetails() {
        this.http.getDistributorDashboardDetails(this._currDistributorId).subscribe((res: any) => {
            if (res?.success) {
                this.distributorFirmDetails = res?.data;
            }
        })
    }


    getDistributorAuthorizedUsersList(tableFilter?) {
        if (this.cardLoader['authList']) { return }
        let data = {};
        this.cardLoader['authList'] = true
        if (this.authSearch) {
            this.authPage = 1;
            data['keyword'] = this.authSearch
        }
        if (this._currDistributorId) {
            data['distributor_firm'] = this._currDistributorId;
        }
        if (tableFilter) {
            this.authPage = tableFilter?.pageIndex;
            this.authLimit = tableFilter?.pageSize;
            data['page'] = this.authPage
            data['limit'] = this.authLimit
        } else {
            data['page'] = this.authPage
            data['limit'] = this.authLimit
        }
        // this.authorizedUserData = []
        this.http.getDistributorAuthorizedUsersList(this._currDistributorId, data).subscribe((res: any) => {
            if (res?.success) {
                this.authorizedUserData = res?.data?.results
                this.auth_total_count = res?.data?.total_count;
                this.cardLoader['authList'] = false

            } else {
                this.cardLoader['authList'] = false
            }

        }, error => {
            this.cardLoader['authList'] = false
        })
    }

    getDistributorCustomerList(tableFilter?) {
        if (this.cardLoader['customer']) { return }
        this.cardLoader['customer'] = true
        let data = {}
        if (this.custSearchValue) {
            this.custPage = 1;
            data['keyword'] = this.custSearchValue
        }
        if (this.custDateValue?.length > 0) {
            this.custPage = 1;
            data['from_date'] = moment(this.custDateValue[0]).format("YYYY-MM-DD")
            data['to_date'] = moment(this.custDateValue[1]).format("YYYY-MM-DD")
        }
        if (this.custFilterValue) {
            this.custPage = 1;
            data['status_id'] = this.custFilterValue
        }
        if (tableFilter) {
            this.custPage = tableFilter?.pageIndex;
            this.custLimit = tableFilter?.pageSize;
            data['page'] = this.custPage
            data['limit'] = this.custLimit
        } else {
            data['page'] = this.custPage
            data['limit'] = this.custLimit
        }

        data['distributor_firm'] = this._currDistributorId;
        this.customerDataList = []

        this.http.getCustomersList(data).subscribe((res: any) => {
            if (res?.success) {
                this.customerDataList = res?.data?.results
                this.cust_total_count = res?.data?.total_count
                this.cardLoader['customer'] = false
            } else {
                this.cardLoader['customer'] = false
            }

        }, error => {
            this.cardLoader['customer'] = false
        })
    }


    getDistributorLoansList(tableFilter?) {

        if (this.cardLoader['loans']) {
            return
        }
        this.cardLoader['loans'] = true;

        let data = {}
        if (this.loanSearchValue) {
            this.loanPage = 1;
            // data['page'] = this.loanPage
            data['keyword'] = this.loanSearchValue
        }
        if (this.loanDateValue?.length > 0) {
            this.loanPage = 1;
            data['from_date'] = moment(this.loanDateValue[0]).format("YYYY-MM-DD")
            data['to_date'] = moment(this.loanDateValue[1]).format("YYYY-MM-DD")
        }
        if (this.loanFilterValue) {
            this.loanPage = 1;
            data['status_id'] = this.loanFilterValue
        }
        if (tableFilter) {
            this.loanPage = tableFilter?.pageIndex;
            this.loanLimit = tableFilter?.pageSize;
            data['page'] = this.loanPage
            data['limit'] = this.loanLimit
        } else {
            data['page'] = this.loanPage
            data['limit'] = this.loanLimit
        }

        data['distributor_id'] = this._currDistributorId;
        this.loanDataList = []
        this.http.getDistributorLoansList(data).subscribe((res: any) => {
            if (res?.success) {
                this.loanDataList = res?.data?.results
                this.loan_total_count = res?.data?.total_count
                this.cardLoader['loans'] = false
            } else {
                this.cardLoader['loans'] = false
            }
        }, error => {
            this.cardLoader['loans'] = false
        })
    }

    getDistributorCollateralsList(tableFilter?) {
        if (this.cardLoader['colList']) {
            return
        }
        this.cardLoader['colList'] = true
        let data = {};
        if (this.collateralSearchValue) {
            this.colPage = 1;
            data['keyword'] = this.collateralSearchValue
        }
        if (this.collateralDateValue?.length > 0) {
            this.colPage = 1;
            data['from_date'] = moment(this.collateralDateValue[0]).format("YYYY-MM-DD")
            data['to_date'] = moment(this.collateralDateValue[1]).format("YYYY-MM-DD")
        }
        if (this.collateralFilterValue) {
            this.colPage = 1;
            data['status_id'] = this.collateralFilterValue
        }
        if (tableFilter) {
            this.colPage = tableFilter?.pageIndex;
            this.colLimit = tableFilter?.pageSize;
            data['page'] = this.colPage
            data['limit'] = this.colLimit
        } else {
            data['page'] = this.colPage
            data['limit'] = this.colLimit
        }

        this.collateralDataList = []
        this.http.getDistributorCollateralsList(this._currDistributorId, data).subscribe((res: any) => {
            if (res?.success) {
                this.collateralDataList = res?.data?.results
                this.col_total_count = res?.data?.total_count;
                this.cardLoader['colList'] = false
            } else {
                this.cardLoader['colList'] = false
            }
        }, error => {
            this.cardLoader['colList'] = false;
        })
    }

    getDistributorBarcodesList(tableFilter?) {
        if (this.cardLoader['barcode']) { return }
        this.cardLoader['barcode'] = true
        let data = {};
        if (this.barcodeSearchValue) {
            this.barPage = 1;
            data['keyword'] = this.barcodeSearchValue
        }
        if (this.barcodeDateValue?.length > 0) {
            this.barPage = 1;
            data['from_date'] = moment(this.barcodeDateValue[0]).format("YYYY-MM-DD")
            data['to_date'] = moment(this.barcodeDateValue[1]).format("YYYY-MM-DD")
        }
        if (this.barcodeFilterValue) {
            this.barPage = 1;
            data['status_id'] = this.barcodeFilterValue
        }
        if (tableFilter) {
            this.barPage = tableFilter?.pageIndex;
            this.barLimit = tableFilter?.pageSize;
            data['page'] = this.barPage
            data['limit'] = this.barLimit
        } else {
            data['page'] = this.barPage
            data['limit'] = this.barLimit
        }

        this.barcodeList = []
        this.http.getDistributorBarcodesList(this._currDistributorId, data).subscribe((res: any) => {
            if (res?.success) {
                this.barcodeList = res?.data?.results
                this.bar_total_count = res?.data?.total_count
                this.cardLoader['barcode'] = false
            } else {
                this.cardLoader['barcode'] = false
            }
        }, error => {
            this.cardLoader['barcode'] = false
        })
    }

    getDistributorLendersList(tableFilter?) {

        if (this.cardLoader['lenders']) { return }
        this.cardLoader['lenders'] = true
        let data = {};
        if (this.lenderSearchValue) {
            this.lenderPage = 1;
            data['keyword'] = this.lenderSearchValue
        }
        if (tableFilter) {
            this.lenderPage = tableFilter?.pageIndex;
            this.lenderLimit = tableFilter?.pageSize;
            data['page'] = this.lenderPage
            data['limit'] = this.lenderLimit
        } else {
            data['page'] = this.lenderPage
            data['limit'] = this.lenderLimit
        }

        data['distributor_id'] = this._currDistributorId
        this.lenderList = []
        this.http.getDistributorLenderList(data).subscribe((res: any) => {
            if (res?.success) {
                this.lenderList = res?.data?.results
                this.lender_total_count = res?.data?.total_count
                this.cardLoader['lenders'] = false
            } else {
                this.cardLoader['lenders'] = false
            }
        }, error => {
            this.cardLoader['lenders'] = false
        })
    }


    isVisibleImages = false;

    imageArray = [];
    blockImage: any;
    expandedImage: string = "";
    invoiceArray = [];
    insideModal: any;
    title1: any;

    showModalInvoice(invoices): void {
       
        this.fetchAdminCollateralInvoice(invoices);
    }

    showModalPhoto(photos): void {
        this.title1 = "Images";
        this.insideModal = true;
        this.isVisibleImages = true;
        this.fetchAdminCollateralPhotos(photos);// this.isVisible = true;

    }
    onChangeImage(s) {
        this.expandedImage = s;
        this.blockImage = "";
    }
    cancelModal() {
        this.insideModal = null;
        this.isVisibleImages = false;
        this.imageArray = [];
        this.blockImage = "";
        this.expandedImage = "";
        // this.isVisibleInvoice=false;
        this.invoiceArray = [];

    }

    fetchAdminCollateralPhotos(photos) {
        if (photos) {
            this.imageArray = photos;
            // if (this.imageArray) {
            //     this.blockImage = this.imageArray[0].collateral_photo_image;
            // }
        }
    }
    fetchAdminCollateralInvoice(id) {
        if (id) {
            this.invoiceArray = id;

        }
    }
    index: any = 0
    carouselChange(index: number) {
        this.index = index;
    }

    openDocuments(file) {
        window.open(file)
    }


    // Get Payout Details
    getDistributorPayout(tableFilter?) {

        if (this.cardLoader['payouts']) { return }
        this.cardLoader['payouts'] = true
        let data = {};
        if (this.payoutSearchValue) {
            this.payoutPage = 1;
            data['keyword'] = this.payoutSearchValue
        }
        if (tableFilter) {
            this.payoutPage = tableFilter?.pageIndex;
            this.payoutLimit = tableFilter?.pageSize;
            data['page'] = this.payoutPage
            data['limit'] = this.payoutLimit
        } else {
            data['page'] = this.payoutPage
            data['limit'] = this.payoutLimit
        }

        data['distributor_firm'] = this._currDistributorId
        // this.payoutList = []
        this.http.getDistributorPayoutList(data).subscribe((res: any) => {
            if (res?.success) {
                this.payoutList = res?.data
                console.log(this.payoutList);
                
                this.payout_total_count = res?.total_count
                this.cardLoader['payouts'] = false
            } else {
                this.cardLoader['payouts'] = false
            }
        }, error => {
            this.cardLoader['payouts'] = false
        })
    }

    payoutListPage = 1;
    payoutListLimit = 30;
    payoutTotalCount: any
    payoutListData: any = []
    getPayoutList(tableFilter?) {
        let data = {}
        // if (this.searchValue) {
        //   this.page = 1;
        //   data['search_param'] = this.searchValue
        // }
        // if (this.dateFilterValues) {
        //   this.page = 1;
        //   data['start_date'] = moment(this.dateFilterValues[0]).format("YYYY-MM-DD")
        //   data['end_date'] = moment(this.dateFilterValues[1]).format("YYYY-MM-DD")
        // }
        data['distributor_firm'] = this._currDistributorId
        if (tableFilter) {
            this.payoutListPage = tableFilter?.pageIndex;
            this.payoutListLimit = tableFilter?.pageSize;
            data['page'] = this.payoutListPage
            data['limit'] = this.payoutListLimit
        } else {
            data['page'] = this.payoutListPage
            data['limit'] = this.payoutListLimit
        }
        this.cardLoader['payoutsList'] = false
        this.http.getPayoutList(data).subscribe((res: any) => {
            if (res?.success) {
                this.payoutTotalCount = res?.total_count;
                this.payoutListData = res?.data;
                this.cardLoader['listLoader'] = false

            } else {
                this.message.error(res?.message)
                this.cardLoader['listLoader'] = false
            }
        })
    }

    openPayoutModal(data) {
        this.payoutForm.reset()
        if (data) {
            this._currPayoutData = data
            this.getSchemeList()
            this.isPayoutAddEdit = true
            this.payoutForm.get('loan_scheme').patchValue(data?.loan_scheme?.pk)
            this.payoutForm.get('payout_valuation_fees_rate').patchValue(data?.payout_valuation_fees_rate)
            this.payoutForm.get('payout_interest_rate').patchValue(data?.payout_interest_rate)
            this.payoutForm.get('kvix_valuation_fees_rate').patchValue(data?.kvix_valuation_fees_rate)
            this.payoutForm.get('kvix_interest_rate').patchValue(data?.kvix_interest_rate)
        }

        this.isModalOpen = true;
        this.isPayoutSectionOpen = true
    }
    payoutBtnLoader: boolean = false
    savePayoutData() {
        this.payoutBtnLoader = true
        let formData = new FormData();

        formData.append('distributor_firm', this._currDistributorId)
        formData.append('loan_scheme', this.payoutForm.get('loan_scheme').value)
        formData.append('payout_valuation_fees_rate', this.payoutForm.get('payout_valuation_fees_rate').value)
        formData.append('payout_interest_rate', this.payoutForm.get('payout_interest_rate').value)
        formData.append('kvix_valuation_fees_rate', this.payoutForm.get('kvix_valuation_fees_rate').value)
        formData.append('kvix_interest_rate', this.payoutForm.get('kvix_interest_rate').value)

        let url = this.isPayoutAddEdit ? this.http.editDistributorPayoutData(this._currPayoutData.pk, formData) : this.http.addDistributorPayoutData(formData)
        url.subscribe((res: any) => {
            if (res.success) {
                this.message.success(res.message);
                this.payoutBtnLoader = false;
                this.handleCancel();
                this.getDistributorPayout()
            } else {
                this.message.error(res?.message);
                this.payoutBtnLoader = false
            }
        })
    }


    expandSet = new Set<number>();
    onExpandChange(id: number, checked: boolean, item): void {
        if (checked) {
            this.expandSet.add(id);
            this._currArrayId = id;
            this.getTransactionDetails(item?.loan_disbursement?.loan_request_id, id)
        } else {
            this.expandSet.delete(id);
        }
    }



    schemeExpandSet = new Set<number>();
    onSchemePayoutExpandChange(id: number, checked: boolean, item): void {
        if (checked) {
            this.schemeExpandSet.add(id);
        } else {
            this.schemeExpandSet.delete(id);
        }
    }

    getTransactionDetails(loan_id, id) {
        if (!loan_id) { return }
        let data = {}
        data['loan_request_id'] = loan_id
        this.api_call_loader['transactionList'] = true
        this.http.getTransactionDetailPayout(data).subscribe((res: any) => {
            if (res.success) {
                this.payoutListData[id]['transactionListDetails'] = res?.data;
                this.api_call_loader['transactionList'] = false
                // this.message.error(res.message);
            } else {
                this.api_call_loader['transactionList'] = false
                this.message.error(res.message);
            }
        })
    }

    saveInvoice(data) {
        FileSaver.saveAs(data, 'Files')
    }

    isStatusModal: boolean = false;

    api_call_loader = { 'button': false, 'transactionList': false }
    _currTransactionData: any;
    _currArrayId: any
    payoutId: any
    handleSumbit() {
        this.api_call_loader['button'] = true;
        let formData = new FormData();
        formData.append('payout', this.payoutId);
        formData.append('transaction_id', this.statusChangeForm.get('transaction_id').value);
        formData.append('paid_at', moment(this.statusChangeForm.get('paid_at').value).format("YYYY-MM-DD HH:mm:ss"));
        this.http.changePayoutStatus(formData).subscribe((res: any) => {
            if (res.success) {
                this.message.success(res.message);
                this.api_call_loader['button'] = false;
                this.getTransactionDetails(this._currTransactionData?.loan_disbursement?.loan_request_id, this._currArrayId)
                this._currArrayId = null;
                this._currTransactionData = null;
                this.isModalOpen = false;
                this.isStatusModal = false
            } else {
                this.message.error(res.message);
                this.api_call_loader['button'] = false;
            }
        })
    }
    statusChangeForm: FormGroup
    openModal(id, item) {
        this._currTransactionData = item;
        this.isModalOpen = true;
        this.payoutId = id;
        this.statusChangeForm = this.fb.group({
            transaction_id: [null, [Validators.required]],
            paid_at: [null, [Validators.required]],
        })
    }

    isPennyHit: boolean = false;
    hitPennyDrop(id){
        this.isPennyHit = true
        let data = {'penny_drop_for':'distributor', 'bank_detail_id':id}
        this.http.hitPennyDropTesting(data).subscribe((res:any)=>{
            if(res.success){
                this.message.success(res.message);
                this.getDistributorDashboardDetails();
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

    isAPIResponseModal : boolean = false;
    apiResponseData:any;
    openAPIResponseModal(data){
        console.log(JSON.stringify(data));
        if(!data){
            this.message.error('No API Response Available')
            return
        }
        this.apiResponseData = data
        this.isAPIResponseModal  = true

    }
}
