import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-add-edit-scheme',
  templateUrl: './add-edit-scheme.component.html',
  styleUrls: ['./add-edit-scheme.component.css']
})
export class AddEditSchemeComponent implements OnInit {
  schemeForm : FormGroup
  btnLoader : false
  constructor(private fb:FormBuilder, private http: HttpService, private message: NzMessageService, 
    private route: Router, private ac_route: ActivatedRoute) { }

  ngOnInit(): void {
    this.schemeForm = this.fb.group({
      scheme_name: [null, [Validators.required]],
      activate_date : [null, [Validators.required]],
      deactivate_date  : [null, [Validators.required]],
      status:[null, [Validators.required]],
      schemeDetails: this.fb.array([this.createScheme()],Validators.required)
      
    })

  }

  createScheme():FormGroup{

    return this.fb.group({
      min_values:  [null, [Validators.required]],
      max_values:  [null, [Validators.required]],
      rate_of_interest:  [null, [Validators.required]],
      compoundedBy:  [null, [Validators.required]],
    })
  }

  addSchemeDetails() {
    this.schemeDetails.push(this.createScheme());
  }
  deleteSchemeDetails() {
    this.schemeDetails.length>1? this.schemeDetails.removeAt(this.schemeDetails.length-1): '';
  }

  get schemeDetails():FormArray{
    return <FormArray> this.schemeForm.get('schemeDetails');
  }

  handleOkSubmit(){
    // this.message.success("New Scheme has been added successfully")
    // this.route.navigateByUrl('/masters/scheme')
   console.log('sheme' ,this.schemeForm.value)
  }

}
