import { HttpService } from 'src/app/shared/services/http.service';
import { GlobalServicesService } from './../../../shared/services/global-services.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-loan',
  templateUrl: './add-loan.component.html',
  styleUrls: ['./add-loan.component.css']
})
export class AddLoanComponent implements OnInit {
  distributorFilter : any
  addLoanForm: FormGroup;
  isDirty =false;
  currentLoanId:any
  currLoandData : any;
  api_loading = {card:false,button:false}
  constructor(private fb: FormBuilder,private ac_route: ActivatedRoute, public global:GlobalServicesService, private http:HttpService) { 
  }
  canDeactivate(): boolean{
    return !this.isDirty
  }
  ngOnInit(): void {
    this.ac_route.queryParams.subscribe((params: any) => {
      if (params['id']) {
        this.currentLoanId = params['id']
      }
    })
    this.addLoanForm = this.fb.group({
      customer_id:['',[Validators.required]],
      distributor_id:['',[Validators.required]],
      collateral: this.fb.group({
        grossWeight: ['', [Validators.required]],
        netWeight: ['', [Validators.required]],
        purityPercent: ['', [Validators.required]],
        pureGold: ['', [Validators.required]],
        goldRate: ['', [Validators.required]],
        noOfpieces: ['', [Validators.required]],
      }),
      bank: this.fb.group({
        bankName: [''],
        acNum: ['', [Validators.pattern("^[0-9]*$")]],
        acHolderName: [''],
        ifscCode: [''],
        branch: [''],
        upiID: [''],
      }),
      documents: this.fb.group({
        picturesFile: ['', [Validators.required]],
        invoiceFile: ['', [Validators.required]],
      }),
      scheme: this.fb.group({
        tenor: ['', [Validators.required]],
        interestScheme: ['', [Validators.required]],
      })
    });
  }

  isConfirmLoading = false;

  handleOk(): void {
    this.isConfirmLoading = true;
    setTimeout(() => {
      this.isConfirmLoading = false;
    }, 1000);
  }

  submitForm(): void {
    console.log('submit', this.addLoanForm.value);
  }

  resetForm(e: MouseEvent): void {
    e.preventDefault();
    this.addLoanForm.reset(); 
    for (const key in this.addLoanForm.controls) {
      if (this.addLoanForm.controls.hasOwnProperty(key)) {
        this.addLoanForm.controls[key].markAsPristine();
        this.addLoanForm.controls[key].updateValueAndValidity();
      }
    }
  }

  getLoanDetails(){
    let data = {loan_request_id : this.currentLoanId}
    this.http.getLoanDetails(data).subscribe((res:any)=>{
      if(res.success){
        this.currLoandData = res.data
      }
    })
  }


}
