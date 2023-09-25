import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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

  selectedIndex: any;
  viewTabsSet: any = [
    { id: 1, name: 'Android' },
    { id: 2, name: 'iOS' },
  ]
  constructor(private http: HttpService, private message: NzMessageService, private fb: FormBuilder, private router: Router,
    private acRuote: ActivatedRoute) { }

  ngOnInit(): void {
    this.acRuote.queryParams.subscribe((params: any) => {
      if (params['tabSection']) {
        this.selectedIndex = params['tabSection'];
      } else {
        this.selectedIndex = 0;
      }
      if (this.selectedIndex == 0) {
        this.getAppVersionListl();
      } else {
        this.getIOSVersionListl();
      }
    })

  }


  onTabChange(tab) {

    this.selectedIndex = tab?.index
    this.router.navigate([this.router.url.split('?')[0]], { queryParams: { tabSection: this.selectedIndex } });
    this.appVersionList = [];
    this.selectedIndex == 0 ? this.getAppVersionListl() : this.getIOSVersionListl();
  }

  getAppVersionListl(tableFilter?) {
    this.isLoader['list'] = true
    let data = {}
    this.http.getAndroidVersionList().subscribe((res: any) => {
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

  getIOSVersionListl(tableFilter?) {
    this.isLoader['list'] = true
    let data = {}
    this.http.getIOSVersionList().subscribe((res: any) => {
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
    let url;
    if (this.selectedIndex == 0) {
      form.append('version_number', this.appForm.get('version_number').value)
      form.append('is_update_compulsory', this.appForm.get('is_update_compulsory').value)
      url = this.http.addewAppVersion(form)
    } else {
      form.append('ios_version_number', this.appForm.get('ios_version_number').value)
      form.append('is_ios_update_compulsory', this.appForm.get('is_ios_update_compulsory').value);
      url = this.http.addIOSVersion(form)
    }

    url.subscribe((res: any) => {
      if (res.success) {

        this.message.success(res.message)
        this.isModalOpen = false;
        this.isLoader['btn'] = false
        this.selectedIndex == 0 ? this.getAppVersionListl() : this.getIOSVersionListl();
      } else {
        this.message.error(res.message);
        this.isLoader['btn'] = false

      }
    }, err => {
      this.isLoader['btn'] = false
    })
  }

  createNewVersion() {
    console.log(this._currAppVersion);

    this.isModalOpen = true;
    if (this.selectedIndex == 0) {
      this.appForm = this.fb.group({
        version_number: [this._currAppVersion, [Validators.required]],
        is_update_compulsory: [false, []],
      })
    } else {
      this.appForm = this.fb.group({
        ios_version_number: [this._currAppVersion, [Validators.required]],
        is_ios_update_compulsory: [false, []],
      })

    }

  }

  handleCancel() {
    this.isModalOpen = false;
    this.appForm.reset()
  }
}
