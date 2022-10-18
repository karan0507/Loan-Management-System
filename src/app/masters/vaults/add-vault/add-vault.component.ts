import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { ComponentCanDeactivate } from 'src/app/shared/interfaces/component-can-deactivate';

@Component({
  selector: 'app-add-vault',
  templateUrl: './add-vault.component.html',
  styleUrls: ['./add-vault.component.css']
})
export class AddVaultComponent implements OnInit, ComponentCanDeactivate {


  addVaultForm: FormGroup;
  states: any = []
  isDirty =false;

  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) {
  }

  canDeactivate(): boolean{
    return !this.isDirty
  };
  
  isEditMode: boolean;
  // branchLenderToggle:boolean=t; //true for branch; false for lender
  ngOnInit(): void {
    this.route.url.includes('/edit-vault') ? this.isEditMode = true : this.isEditMode = false;
    this.getStates();
    this.getBranches();
    this.getLenderList();
    this.addVaultForm = this.fb.group({
      vaultName: [null, [Validators.required]],
      addressLine1: [null, [!this.isEditMode ? Validators.required : Validators.nullValidator]],
      addressLine2: [null, [!this.isEditMode ? Validators.required : Validators.nullValidator]],
      city: [null, [!this.isEditMode ? Validators.required : Validators.nullValidator]],
      state: [null, [!this.isEditMode ? Validators.required : Validators.nullValidator]],
      pinCode: [null, [!this.isEditMode ? Validators.required : Validators.nullValidator]],
      branchLenderToggle: [1],
      branch_value: [null, [Validators.required]],
      lender_value: [null, [Validators.required]],
      authorizedPersonMobile: [null, [!this.isEditMode ? Validators.required : Validators.nullValidator]],
      authorizedPersonName: [null, [!this.isEditMode ? Validators.required : Validators.nullValidator]],
    });
    this.onToggle();
    this.setValuesForEdit();
  }

  onToggle() {
    if (this.addVaultForm.get('branchLenderToggle').value == 1) {
      this.addVaultForm.get('lender_value').clearValidators()
      this.addVaultForm.get('lender_value').updateValueAndValidity();
      this.addVaultForm.get('branch_value').setValidators([Validators.required])
      this.addVaultForm.get('branch_value').updateValueAndValidity();
      return;
    }
    this.addVaultForm.get('branch_value').clearValidators()
    this.addVaultForm.get('branch_value').updateValueAndValidity();
    this.addVaultForm.get('lender_value').setValidators([Validators.required])
    this.addVaultForm.get('lender_value').updateValueAndValidity();
  }

  isOkLoading = false;

  handleOk(): void {
    this.isOkLoading = true;
    this.isDirty = false;
    let formData = new FormData();
    formData.append('vault_name', this.addVaultForm.get('vaultName').value);
    let isBranch:boolean= this.addVaultForm.get('branchLenderToggle').value == 1? true: false;
    formData.append(isBranch ? 'branch' : 'lender_obj', JSON.stringify(isBranch? this.addVaultForm.get('branch_value').value: this.addVaultForm.get('lender_value').value));
    if (!this.isEditMode) {
      formData.append('address_line_1', this.addVaultForm.get('addressLine1').value);
      formData.append('address_line_2', this.addVaultForm.get('addressLine2').value);
      formData.append('city', this.addVaultForm.get('city').value);
      formData.append('state', this.addVaultForm.get('state').value);
      formData.append('pincode', this.addVaultForm.get('pinCode').value);
      formData.append('authorized_person_name', this.addVaultForm.get('authorizedPersonName').value);
      formData.append('authorized_person_mobile', this.addVaultForm.get('authorizedPersonMobile').value);
      // formData.append('status', this.addVaultForm.get('status').value == "Active" ? 'active' : 'inactive');
      this.http.addNewVault(formData).subscribe(res => {
        this.isOkLoading = false;
        if (res?.success) {
          this.message.success(res?.message);
          this.route.navigate(['/masters/vaults'])
        } else {
          this.message.error(res?.message);
        }
      }, err => this.isOkLoading = false);
    }
    else {
      this.http.editVault(formData, this.editId).subscribe(res => {
        this.isOkLoading = false;
        if (res?.success) {
          this.message.success(res?.message);
          this.route.navigate(['/masters/vaults'])
        } else {
          this.message.error(res?.message);
        }
      }, err => this.isOkLoading = false);
    }

  }

  handleCancel(e: MouseEvent): void {
    this.onReset(e);

    this.route.navigate(['/masters/vaults']);
  }

  editId: any;
  cardLoader: boolean = false;
  setValuesForEdit() {
    if (!this.isEditMode) {
      return;
    }
    this.cardLoader = true;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.editId = res.id;
    });
    this.http.getSpecificVault(this.editId).subscribe(res => {
      if (res?.success) {
        const data = res?.data;
        this.addVaultForm.get('vaultName').setValue(data.vault_name);
        this.addVaultForm.get('addressLine1').setValue(data.address_line_1);
        this.addVaultForm.get('addressLine2').setValue(data.address_line_2);
        this.addVaultForm.get('city').setValue(data.city);
        this.addVaultForm.get('state').setValue(data.state?.state_id);
        this.addVaultForm.get('pinCode').setValue(data.pincode);
        this.addVaultForm.get('authorizedPersonMobile').setValue(data.authorized_person.mobile);
        this.addVaultForm.get('authorizedPersonName').setValue(data.authorized_person.name);
        this.addVaultForm.get('branchLenderToggle').setValue(data.branch?.length > 0 ? 1 : 2);
        let selectedLender: any[] = [];
        let selectedBranch: any[] = [];
        if (data.branch?.length > 0) {
          data.branch?.forEach(branch => {
            selectedBranch.push(branch.branch_id);
          });
          this.addVaultForm.get('branch_value').setValue(selectedBranch);
        } else {
          this.addVaultForm.get('lender_value').setValue(data.lender?.lender_id);
        }
        this.cardLoader = false;
      } else {
        this.message.error(res?.message);
      }
    });
  }


  //get branches
  branchList: any[];
  getBranches() {
    this.http.getBranchList().subscribe(res => {
      if (res?.success) {
        this.branchList = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  onReset(e: MouseEvent) {
    e.preventDefault();
    this.addVaultForm.reset();
    for (const key in this.addVaultForm.controls) {
      if (this.addVaultForm.controls.hasOwnProperty(key)) {
        this.addVaultForm.controls[key].markAsPristine();
        this.addVaultForm.controls[key].updateValueAndValidity();
      }
    }
  }

  lenderList: any[] = [];
  getLenderList() {
    this.http.getChildLendersList(null).subscribe(res => {
      if (res?.success) {
        this.lenderList = res?.data?.results;
      } else {
        this.message.error(res?.message);
      }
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
}
