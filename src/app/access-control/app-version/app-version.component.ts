import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-app-version',
  templateUrl: './app-version.component.html',
  styleUrls: ['./app-version.component.css']
})
export class AppVersionComponent implements OnInit {
  appVersionList: any = []
  isModalOpen: boolean = false;
  isLoader = { 'list': false, 'btn': false }
  appForm: FormGroup;
  _currAppVersion: any;
  constructor(private http: HttpService, private message: NzMessageService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.getAppVersionListl();
  }

  getAppVersionListl(tableFilter?) {
    this.isLoader['list'] = true
    let data = {}
    this.http.getAppVersionListl(data).subscribe((res: any) => {
      if (res.success) {
        this.appVersionList = res.data;
        this._currAppVersion = res.latest_app_version;
        this.isLoader['list'] = false
      } else {
        this.isLoader['list'] = false
      }
    }, error => {
      this.isLoader['list'] = false
    })
  }

  addNewVersion() {
    this.isLoader['btn'] = true
    let form = new FormData();
    form.append('version_number', this.appForm.get('version_number').value)
    form.append('is_update_compulsory', this.appForm.get('is_update_compulsory').value)
    form.append('ios_version_number', this.appForm.get('ios_version_number').value)
    form.append('is_ios_update_compulsory', this.appForm.get('is_ios_update_compulsory').value)
    

    this.http.addewAppVersion(form).subscribe((res: any) => {
      if (res.success) {

        this.message.success(res.message)
        this.isModalOpen = false;
        this.isLoader['btn'] = false
        this.getAppVersionListl()
      } else {
        this.message.error(res.message);
        this.isLoader['btn'] = false

      }
    }, err => {
      this.isLoader['btn'] = false
    })
  }

  createNewVersion() {console.log(this._currAppVersion);
  
    this.isModalOpen = true;
    this.appForm = this.fb.group({
      version_number: [this._currAppVersion, [Validators.required]],
      is_update_compulsory : [false,[]],
      ios_version_number : [this._currAppVersion, [Validators.required]],
      is_ios_update_compulsory : [false,[]],
    })
  }

  handleCancel() {
    this.isModalOpen = false;
    this.appForm.reset()
  }
}
