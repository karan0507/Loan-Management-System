import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
      rate_of_interest : [null, [Validators.required]],
      schemDetails1  : [null, [Validators.required]],
      tenor:[null, [Validators.required]],
      schemDetails2:[null, [Validators.required]], 
      min_gold:[null, [Validators.required]],
      status:[null, [Validators.required]],
    })

  }

  handleOkSubmit(){
    this.message.success("New Scheme has been added successfully")
    this.route.navigateByUrl('/masters/scheme')
  }

}
