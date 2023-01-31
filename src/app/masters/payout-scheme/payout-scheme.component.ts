import { NzMessageService } from 'ng-zorro-antd/message';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payout-scheme',
  templateUrl: './payout-scheme.component.html',
  styleUrls: ['./payout-scheme.component.css']
})
export class PayoutSchemeComponent implements OnInit {
  payoutList: any = [];
  cardLoader = { 'payouts': false }
  payout_total_count: any;
  payoutPage = 1;
  payoutLimit = '30';
  payoutSearchValue: any;

  isModalOpen: boolean = false;
  isEdit: boolean = false;

  payoutForm: FormGroup;

  constructor(private http: HttpService, private fb: FormBuilder, private message:NzMessageService) { }

  ngOnInit(): void {
    this.payoutForm = this.fb.group({
      jweller_partner: ['', [Validators.required]],
      loan_scheme: ['', [Validators.required]],
      payout_valuation_fees_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
      payout_interest_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
      kvix_valuation_fees_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
      kvix_interest_rate: ['', [Validators.required, Validators.max(100), Validators.min(0)]],
    })
    this.getSchemePayoutList();
  }

  getSchemePayoutList(tableFilter?) {
    if (this.cardLoader['payouts']) { return }
    this.cardLoader['payouts'] = true
    let data = {};
    // if (this.payoutSearchValue) {
    //   this.payoutPage = 1;
    //   data['keyword'] = this.payoutSearchValue
    // }
    if (tableFilter) {
      this.payoutPage = tableFilter?.pageIndex;
      this.payoutLimit = tableFilter?.pageSize;
      data['page'] = this.payoutPage
      data['limit'] = this.payoutLimit
    } else {
      data['page'] = this.payoutPage
      data['limit'] = this.payoutLimit
    }

    // data['distributor_firm'] = this._currDistributorId
    this.payoutList = []
    this.http.getDistributorPayoutList(data).subscribe((res: any) => {
      if (res?.success) {
        this.payoutList = res?.data
        this.payout_total_count = res?.total_count
        this.cardLoader['payouts'] = false
      } else {
        this.cardLoader['payouts'] = false
      }
    }, error => {
      this.cardLoader['payouts'] = false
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

  debounce2: any;
  distributorList: any = []
  getJwellerPartnerList(keyword?) {
    let data = {}
    data['page'] = 1;
    data['limit'] = 30;
    if (keyword) {
      data['keyword'] = keyword
    }
    this.isLoading = true
    clearTimeout(this.debounce2);
    this.debounce2 = setTimeout(() => {
      this.http.getDistributorsList(data).subscribe((res: any) => {
        if (res.success) {
          this.distributorList = res?.data?.results
          this.isLoading = false
        } else {
          this.isLoading = false
        }
      })
    }, 800);

  }

  _currPayoutData: any
  openPayoutModal(data?) {
    this.payoutForm.reset()
    if (data) {
      this._currPayoutData = data
      this.getSchemeList()
      this.getJwellerPartnerList()
      this.isEdit = true
      this.payoutForm.get('jweller_partner').patchValue(data?.distributor_firm.pk)
      this.payoutForm.get('loan_scheme').patchValue(data?.loan_scheme?.pk)
      this.payoutForm.get('payout_valuation_fees_rate').patchValue(data?.payout_valuation_fees_rate)
      this.payoutForm.get('payout_interest_rate').patchValue(data?.payout_interest_rate)
      this.payoutForm.get('kvix_valuation_fees_rate').patchValue(data?.kvix_valuation_fees_rate)
      this.payoutForm.get('kvix_interest_rate').patchValue(data?.kvix_interest_rate)
    }
    this.isModalOpen = true;
  }

  handleCancel() {
    this.payoutBtnLoader = false
    this.isModalOpen = false;
    this.isEdit = false;
  }

  payoutBtnLoader: boolean = false
    savePayoutData() {
        this.payoutBtnLoader = true
        let formData = new FormData();

        formData.append('distributor_firm', this.payoutForm.get('jweller_partner').value)
        formData.append('loan_scheme', this.payoutForm.get('loan_scheme').value)
        formData.append('payout_valuation_fees_rate', this.payoutForm.get('payout_valuation_fees_rate').value)
        formData.append('payout_interest_rate', this.payoutForm.get('payout_interest_rate').value)
        formData.append('kvix_valuation_fees_rate', this.payoutForm.get('kvix_valuation_fees_rate').value)
        formData.append('kvix_interest_rate', this.payoutForm.get('kvix_interest_rate').value)

        let url = this.isEdit ? this.http.editDistributorPayoutData(this._currPayoutData.pk, formData) : this.http.addDistributorPayoutData(formData)
        url.subscribe((res: any) => {
            if (res.success) {
                this.message.success(res.message);
                this.payoutBtnLoader = false;
                this.handleCancel();
                this.getSchemePayoutList()
            } else {
                this.message.error(res?.message);
                this.payoutBtnLoader = false
            }
        },error=>{ this.payoutBtnLoader = false})
    }
}
