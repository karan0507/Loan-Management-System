import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-edit-distributor',
  templateUrl: './add-edit-distributor.component.html',
  styleUrls: ['./add-edit-distributor.component.css']
})
export class AddEditDistributorComponent implements OnInit {
  distributorForm: FormGroup
  firmType: []
  loadBtn: boolean = false;
  states: []

  // Edit Distributors Vars
  currentDistributorID: any
  isEdit: boolean = false;
  currentDistributorDetials
  switchValue: boolean = false;
  branchList: any = []
  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private router: Router,
    private ac_route: ActivatedRoute) { }

  ngOnInit(): void {

    this.ac_route.queryParams.subscribe((res: any) => {
      if (res['id']) {
        this.currentDistributorID = res['id']
        this.isEdit = true;
        if(this.isEdit){
          this.getDistributorsDetaisl()
        }
      }
     
    })

    this.distributorForm = this.fb.group({
      firmname: [null, [Validators.required]],
      firm_type: [null, [Validators.required]],
      adddr_1: [null, [Validators.required]],
      addr_2: [null, [Validators.required]],
      city: [null, [Validators.required]],
      state: [null, [Validators.required]],
      pincode: [null, [Validators.required]],
      license: [null, [Validators.required]],
      license_copy: [null, [Validators.required]],
      branchId: [null, [Validators.required]],
      acc_name: [null, [Validators.required]],
      bank_name: [null, [Validators.required]],
      ac_number: [null, [Validators.required]],
      ifsc_code: [null, [Validators.required]],
      branch: [null, [Validators.required]],
      daily_credit_limit: [null],
      max_appr_limit: [null],
      no_disbursement: [null],
      overall_credit: [null],
      switch: [false, [Validators.required]]
    })
  }

  submitDistributorDetails(value) {
    console.log(this.distributorForm.value.firmname);
    this.loadBtn = true;
    let data = new FormData();
    data.append('firm_name', this.distributorForm.get('firmname').value);
    data.append('firm_type', this.distributorForm.get('firm_type').value);
    data.append('address_line_1', this.distributorForm.get('adddr_1').value);
    data.append('address_line_2', this.distributorForm.get('addr_2').value);
    data.append('city', this.distributorForm.get('city').value);
    data.append('state', this.distributorForm.get('state').value);
    data.append('pincode', this.distributorForm.get('pincode').value);
    data.append('acc_name', this.distributorForm.get('pincode').value);
    data.append('bank_name', this.distributorForm.get('bank_name').value);
    data.append('account_number', this.distributorForm.get('ac_number').value);
    data.append('ifsc', this.distributorForm.get('ifsc_code').value);
    data.append('branch', this.distributorForm.get('branch').value);
    data.append('is_active', this.distributorForm.get('switch').value ? 'Active' : 'Inactive')

    console.log(data);

    this.http.addEditDistributor(data).subscribe((res: any) => {
      if (res?.success) {
        this.message.success(res?.message)
        this.loadBtn = false;
        this.router.navigateByUrl('/distributors')
      } else {
        this.message.error(res?.message)
        this.loadBtn = false;

      }
    })
  }


  getFirmType() {
    this.http.getFirmType().subscribe((res: any) => {
      this.firmType = res?.data
    })
  }

  getStates() {
    this.http.getStates().subscribe((res: any) => {
      if (res?.success) {
        this.states = res?.data
      } else {
        this.message.error(res?.message)
      }
    })
  }

  getDistributorsDetaisl() {
    this.http.getDistributorsDetails(this.currentDistributorID).subscribe((res: any) => {
      if (res?.success) {
        this.currentDistributorDetials = res?.data
        this.distributorForm.get('firm_name').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('firm_type').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('address_line_1').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('address_line_2').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('city').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('state').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('pincode').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('acc_name').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('bank_name').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('account_number').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('ifsc').patchValue(this.currentDistributorDetials?.firstname)
        this.distributorForm.get('branch').patchValue(this.currentDistributorDetials?.firstname)
      }
    })
  }

  getBranches() {
    this.http.getBranchList().subscribe((res: any) => {
      if (res?.success) {
        this.branchList = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }
}
