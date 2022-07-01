import { Component, OnInit } from '@angular/core';
import { FormControl} from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-vaults',
  templateUrl: './vaults.component.html',
  styleUrls: ['./vaults.component.css']
})
export class VaultsComponent implements OnInit {

  constructor(private http: HttpService, private message: NzMessageService) { }
  api_call_loader = {
    'listLoader': false,
    'button': false
  }
  //  Table attributes
  page: any
  globalPageSize: any;
  total_count: any
  searchValue: any
  vaultsList: any;


  ngOnInit(): void {
    this.page = 1;
    this.globalPageSize = '30';
    this.getVaultsList()
  }

  getVaultsList(tableFilter?) {
    this.api_call_loader['listLoader'] = true
    let data = {}
    if (tableFilter) {
      this.page = tableFilter?.page
      this.globalPageSize = tableFilter?.globalPageSize
      data['page'] = this.page
      data['size'] = this.globalPageSize
    } else {
      data['page'] = this.page
      data['size'] = this.globalPageSize
    }
    if (this.searchValue) {
      data['page'] = 1
      data['search'] = this.searchValue
    }
    this.api_call_loader['listLoader'] = false

    // this.http.getVaultList().subscribe((res: any) => {
    //   if (res?.success) {
    //     this.vaultsList = res?.data
    //     this.api_call_loader['listLoader'] = false
    //   } else {
    //     this.message.error(res?.message)
    //     this.api_call_loader['listLoader'] = false
    //   }
    // })
  }

  resetFilters() {
    this.searchValue = null;
    this.page = 1;
  }

  public noWhitespaceValidator(control: FormControl) {
    const isWhitespace = (control.value || '').trim().length === 0;
    const isValid = !isWhitespace;
    return isValid ? null : { 'whitespace': true };
}

  addBranchModel:boolean;
  deleteModalOpen: boolean = false;
}
