import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-vault',
  templateUrl: './add-vault.component.html',
  styleUrls: ['./add-vault.component.css']
})
export class AddVaultComponent implements OnInit {

  
  addVaultForm: FormGroup;

  // Select Lists 
  lenderList :any = []
  states : any = []

  constructor(private fb: FormBuilder, private http: HttpService, private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) { 
  }

  isEditMode: boolean;

  ngOnInit(): void {
    this.route.url.includes('/edit-vault') ? this.isEditMode = true : this.isEditMode = false;

    this.addVaultForm = this.fb.group({
      vaultName: ['', [Validators.required]],
      addressLine1: ['', [!this.isEditMode? Validators.required: Validators.nullValidator]],
      addressLine2: ['', [!this.isEditMode? Validators.required: Validators.nullValidator]],
      city: ['', [!this.isEditMode? Validators.required: Validators.nullValidator]],
      state: ['', [!this.isEditMode? Validators.required: Validators.nullValidator]],
      pinCode: ['', [!this.isEditMode? Validators.required: Validators.nullValidator]],
      assignBranch: ['', [Validators.required]],
      branch_lender : [1],
      branch_lender_value:[null, [Validators.required]],
      AuthorizedPersonMobile: ['',  [!this.isEditMode? Validators.required: Validators.nullValidator]],
      AuthorizedPersonName: ['',  [!this.isEditMode? Validators.required: Validators.nullValidator]],
      status: ['', [!this.isEditMode? Validators.required: Validators.nullValidator]]
    });

    this.getBranches();
    this.setValuesForEdit();
  }

 
  isOkLoading = false;

  handleOk(): void {
    this.isOkLoading = true;
    let formData = new FormData();
    formData.append('vault_name', this.addVaultForm.get('vaultName').value);
    let branch:any[]=[this.addVaultForm.get('assignBranch').value];
    formData.append('branches_assigned', JSON.stringify(branch));
    if(!this.isEditMode){
      formData.append('address_line_1', this.addVaultForm.get('addressLine1').value);
      formData.append('address_line_2', this.addVaultForm.get('addressLine2').value);
      formData.append('city', this.addVaultForm.get('city').value);
      formData.append('state', this.addVaultForm.get('state').value);
      formData.append('pincode', this.addVaultForm.get('pinCode').value);
      formData.append('status', this.addVaultForm.get('status').value == "Active" ? 'active' : 'inactive');

      this.http.addNewVault(formData).subscribe(res => {
        this.isOkLoading = false;
        if (res?.success) {
          this.message.success(res?.message);
          this.route.navigate(['/masters/vaults'])
        } else {
          this.message.error(res?.message);
        } 
      });
    }
    else{
      this.http.editVault(formData, this.editId).subscribe(res => {
        this.isOkLoading = false;
        if (res?.success) {
          this.message.success(res?.message);
          this.route.navigate(['/masters/vaults']) 
        } else {
          this.message.error(res?.message); 
        } 
      });
    }
    
  }

  handleCancel(e: MouseEvent): void {
    this.onReset(e);

    this.route.navigate(['/masters/vaults']);
  }

  editId: any;
  cardLoader:boolean=false;
  setValuesForEdit() {
    if (!this.isEditMode) {
      return;
    }
    this.cardLoader=true;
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
        this.addVaultForm.get('state').setValue(data.state);
        this.addVaultForm.get('pinCode').setValue(data.pincode);
        this.addVaultForm.get('assignBranch').setValue(data.branch[0]);
        this.addVaultForm.get('AuthorizedPersonMobile').setValue(data.authorized_person.mobile);
        this.addVaultForm.get('AuthorizedPersonName').setValue(data.authorized_person.name);
        this.cardLoader=false;
      } else {
        this.message.error(res?.message);
      }
    });
  }


   //get branches
   branchList:any[];
   getBranches(){
     this.http.getBranchList().subscribe(res=>{
       if (res?.success) {
         this.branchList = res?.data?.results;
       } else {
         this.message.error(res?.message);
       }
     })
   }

   onReset(e:MouseEvent){
    e.preventDefault();
    this.addVaultForm.reset();
    for (const key in this.addVaultForm.controls) {
      if (this.addVaultForm.controls.hasOwnProperty(key)) {
        this.addVaultForm.controls[key].markAsPristine();
        this.addVaultForm.controls[key].updateValueAndValidity();
      }
    }
   }

   getLenderList(){
    // this.http.getLendersList
   }

   getStates(){
    this.http.getStates().subscribe((res:any)=>{
      if (res?.success) {
        this.states = res?.data
      } else {
        this.message.error(res?.message)
      }
    })
   }
}
