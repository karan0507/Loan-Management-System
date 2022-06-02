import { Component, OnInit } from '@angular/core';
import { FormControl} from '@angular/forms';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-branches',
  templateUrl: './branches.component.html',
  styleUrls: ['./branches.component.css']
})
export class BranchesComponent implements OnInit {

  constructor(private modal: NzModalService) { }

  ngOnInit(): void {
    
  }

  showDeleteConfirm(): void {
    this.modal.confirm({
      nzContent: 'This action will delete the details permanently. Are You Sure? ',
      nzTitle: '<b style="color: red;">You are about to delete Branch details with UID as D-00001</b>',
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
}
