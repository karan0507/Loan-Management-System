import { NzMessageService } from 'ng-zorro-antd/message';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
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

  constructor(private http: HttpService, private fb: FormBuilder, private message: NzMessageService) { }

  ngOnInit(): void {
    this.payoutForm = this.fb.group({})
    this.getSchemePayoutList();
  }

  _currArrayId: any;
  expandSet = new Set<number>();
  onExpandChange(id: number, checked: boolean, item): void {
    this._currArrayId = id;
    if (checked) {
      this.expandSet.add(id);
      // this.getTransactionDetails(item?.loan_disbursement?.loan_request_id, id)

    } else {
      this.expandSet.delete(id);
    }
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
    this.getSchemeList()
    this.getJwellerPartnerList();
    // this.payoutForm.reset()
    this.isModalOpen = true;
    if (data) {
      this._currPayoutData = data;
      this._currentSchemeId = data?.scheme_type == 'Flat Interest' ? 2 : 1
      this.isEdit = true
      this.createForms(data);
      // this.day_wise_interest.clear()
      // this.payoutForm.get('jweller_partner').patchValue(data?.distributor_firm.pk)
      // this.payoutForm.get('loan_scheme').patchValue(data?.loan_scheme?.pk)
      // this.payoutForm.get('payout_valuation_fees_rate').patchValue(data?.payout_valuation_fees_rate)
      // this.payoutForm.get('payout_interest_rate').patchValue(data?.payout_interest_rate)
      // this.payoutForm.get('kvix_valuation_fees_rate').patchValue(data?.kvix_valuation_fees_rate)
      // data.interests.forEach(element => {
      //   this.addNewInterestTenorWise(element)
      // });
      // this.payoutForm.get('kvix_interest_rate').patchValue(data?.kvix_interest_rate)
    } else {
      this._currentSchemeId = 2
      this.isEdit = false
      this.createForms()
    }

  }

  createForms(data?) {
    // this.payoutForm.value.forEach(element => {
    //   console.log(element);
    // });
    if (this._currPayoutData?.scheme_type == 'Slab Interest' || this._currentSchemeId == 1) {
      console.log(data, typeof (this._currPayoutData));

      this.payoutForm = this.fb.group({
        jweller_partner: [data?.distributor_firm.pk ? data?.distributor_firm.pk : '', [Validators.required]],
        loan_scheme: [data?.loan_scheme?.pk ? data?.loan_scheme?.pk : (this._currPayoutData ? this._currPayoutData[0]?.id : (this._currPayoutData[0] ? this._currPayoutData[0]?.id : '')), [Validators.required]],
        payout_valuation_fees_rate: [data?.payout_valuation_fees_rate ? data?.payout_valuation_fees_rate : 0, [Validators.required, Validators.max(100), Validators.min(0)]],
        kvix_valuation_fees_rate: [data?.kvix_valuation_fees_rate ? data?.kvix_valuation_fees_rate : 0, [Validators.required, Validators.max(100), Validators.min(0)]],
        day_wise_interest: this.fb.array([]),
      })
      if (data) {
        // this._currentSchemeId = data?.scheme_type
        data.interests.forEach(element => {
          this.addNewInterestTenorWise(element)
        });
      } else {
        this.getInterestRate()
      }
    } else {
      console.log('else', data);

      this.payoutForm = this.fb.group({
        jweller_partner: [data?.distributor_firm.pk ? data?.distributor_firm.pk : '', [Validators.required]],
        loan_scheme: [data?.loan_scheme?.pk ? data?.loan_scheme?.pk : (this._currPayoutData ? this._currPayoutData[0]?.id : ''), [Validators.required]],
        payout_valuation_fees_rate: [data?.payout_valuation_fees_rate ? data?.payout_valuation_fees_rate : 0, [Validators.required, Validators.max(100), Validators.min(0)]],
        kvix_valuation_fees_rate: [data?.kvix_valuation_fees_rate ? data?.kvix_valuation_fees_rate : 0, [Validators.required, Validators.max(100), Validators.min(0)]],
        payout_interest_rate: [data?.interests[0]?.payout_interest_rate ? data?.interests[0]?.payout_interest_rate : 0, [Validators.required, Validators.max(100), Validators.min(0)]],
        kvix_interest_rate: [data?.interests[0]?.kvix_interest_rate ? data?.interests[0]?.kvix_interest_rate : 0, [Validators.required, Validators.max(100), Validators.min(0)]],

      })

    }
  }

  handleCancel() {
    this.payoutBtnLoader = false
    this.isModalOpen = false;
    this._currPayoutData = null
    this.payoutForm = this.fb.group({})
    this.isEdit = false;
  }

  payoutBtnLoader: boolean = false
  savePayoutData() {
    this.payoutBtnLoader = true
    let formData = new FormData();
    formData.append('distributor_firm', this.payoutForm.get('jweller_partner').value)
    formData.append('loan_scheme', this.payoutForm.get('loan_scheme').value == 1 ? '35' : '36')
    formData.append('payout_valuation_fees_rate', this.payoutForm.get('payout_valuation_fees_rate').value)
    formData.append('kvix_valuation_fees_rate', this.payoutForm.get('kvix_valuation_fees_rate').value)
    if (this._currPayoutData?.scheme_type == 'Slab Interest' || (this._currentSchemeId == 1)) {
      formData.append('interest_dataset', JSON.stringify(this.payoutForm.get('day_wise_interest').value))
    } else {
      let flat_interest = [{ 'day_wise_interest': null, 'payout_interest_rate': this.payoutForm.get('payout_interest_rate').value, 'kvix_interest_rate': this.payoutForm.get('kvix_interest_rate').value, id: null }];
      formData.append('interest_dataset', JSON.stringify(flat_interest))
    }
    console.log(this._currPayoutData);
    // editDistributorPayoutData
    let temp = this.isEdit ? this.http.editDistributorPayoutData(this._currPayoutData.pk,formData) : this.http.addDistributorPayoutData(formData)
    temp.subscribe((res: any) => {
      if (res.success) {
        this.message.success(res.message);
        this.payoutBtnLoader = false;
        this.handleCancel();
        this.expandSet.clear()
        this.getSchemePayoutList()
      } else {
        this.message.error(res?.message);
        this.payoutBtnLoader = false
      }
    }, error => { this.payoutBtnLoader = false })
  }

  getInterestRate() {
    let id = this.payoutForm.get('loan_scheme').value
    console.log(id);

    this.http.getInterestRatesTenorWise(id).subscribe((res: any) => {
      if (res.success) {
        res.data.forEach(element => {
          this.addNewInterestTenorWise(element)
        });
      }
    })
  }


  addNewInterestTenorWise(data?) {
    this.day_wise_interest.push(this.addInterestTenorWise(data))
  }

  get day_wise_interest(): FormArray {
    return <FormArray>this.payoutForm.get('day_wise_interest');
  }

  getInterestList(form) {
    let temp = FormGroup
    if (form.controls.day_wise_interest.controls.length) {
      return form.controls.day_wise_interest.controls;
    } else {
      return []
    }

  }

  private addInterestTenorWise(data?): FormGroup {
    if (data) {
      if (this.isEdit) {
        return this.fb.group({
          day_wise_interest: [data?.day_wise_interest?.number_of_days ? data?.day_wise_interest?.number_of_days : '0'],
          payout_interest_rate: [data?.payout_interest_rate, [Validators.required]],
          kvix_interest_rate: [data.kvix_interest_rate, [Validators.required]],
          id: [data?.day_wise_interest?.id]
        });


      } else {
        return this.fb.group({
          day_wise_interest: [data?.number_of_days ? data?.number_of_days : '0'],
          payout_interest_rate: [data?.payout_interest_rate, [Validators.required]],
          kvix_interest_rate: [data.kvix_interest_rate, [Validators.required]],
          id: [data?.day_wise_interest?.id]
        });
      }
    } else {
      return this.fb.group({
        day_wise_interest: [data?.day_wise_interest?.number_of_days ? data?.day_wise_interest?.number_of_days : ''],
        payout_interest_rate: ['', [Validators.required]],
        kvix_interest_rate: ['', [Validators.required]],
      });
    }
  }

  _currentSchemeId: any
  checkValue(data) {
    console.log(data)
    this._currPayoutData = this.schemeList.filter(item => item?.id == data);
    console.log(this._currPayoutData)
    this._currentSchemeId = this._currPayoutData[0].scheme_type
    console.log('3id', this._currentSchemeId)
    this.createForms()
    // if(this._currentSchemeId== 2){
    //   this.createForms()
    // }else{

    // }
  }
}
