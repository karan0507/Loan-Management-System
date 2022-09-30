import { DomSanitizer } from '@angular/platform-browser';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NzUploadFile } from 'ng-zorro-antd/upload';

@Component({
  selector: 'app-common-actions',
  templateUrl: './common-actions.component.html',
  styleUrls: ['./common-actions.component.css']
})
export class CommonActionsComponent implements OnInit {
  @Input() isModalOpen: boolean = false;
  @Input() action: any;
  @Input() _currDocumentData: any;
  @Output() close = new EventEmitter<any>();

  // Document Type:
  isDoubleSide: boolean = false;
  currentDocumentType: any = 1
  fileList: any = [];
  _currentFileName: any
  _currentFileName2: any;
  fileListSecond: any = []
  constructor(public http : HttpService, public message: NzMessageService, public sanitize:DomSanitizer) { }

  ngOnInit(): void {
    console.log(this.isModalOpen, this.action, this._currDocumentData);
    if (this._currDocumentData?.document_master?.require_front_back) {
      this.isDoubleSide = true;
    } else {
      this.isDoubleSide = false;
    }
  }

  handleCancel() {
    this.isModalOpen = false;
    this.close.emit(false)
  }

  sanatizeUrlToSafe(value) {
    return this.sanitize.bypassSecurityTrustResourceUrl(value);
  }

  beforeUploadName = (file: NzUploadFile): boolean => {
    this.fileList = [];
    this.fileList = this.fileList.concat(file);
    this._currentFileName = file;
    // this.generateBase64View(file)
    return false;
  };

  beforeUpload = (file: NzUploadFile): boolean => {
    this.fileListSecond = [];
    this.fileListSecond = this.fileListSecond.concat(file);
    this._currentFileName2 = file;
    // this.generateBase64View(file)
    return false;
  };
}
