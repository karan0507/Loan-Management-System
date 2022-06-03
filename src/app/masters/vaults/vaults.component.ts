import { Component, OnInit } from '@angular/core';
import { FormControl} from '@angular/forms';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-vaults',
  templateUrl: './vaults.component.html',
  styleUrls: ['./vaults.component.css']
})
export class VaultsComponent implements OnInit {

  constructor(private modal: NzModalService) { }

  ngOnInit(): void {
    
  }

  showDeleteConfirm(): void {
    this.modal.confirm({
      nzContent: 'This action will delete the details permanently. Are You Sure? ',
      nzTitle: '<b style="color: red;">You are about to delete Vault details with UID as V-00001</b>',
      nzOkText: 'Yes',
      nzOkType: 'primary',
      nzOkDanger: true,
      nzOnOk: () => console.log('OK'),
      nzCancelText: 'No',
      nzOnCancel: () => console.log('Cancel')
    });
  }

  public noWhitespaceValidator(control: FormControl) {
    const isWhitespace = (control.value || '').trim().length === 0;
    const isValid = !isWhitespace;
    return isValid ? null : { 'whitespace': true };
}

  addBranchModel:boolean;
  deleteModalOpen: boolean = false;
}
