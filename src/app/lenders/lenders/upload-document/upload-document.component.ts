import { DomSanitizer } from '@angular/platform-browser';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { saveAs } from 'file-saver';
import { Observable, Observer } from 'rxjs';

@Component({
  selector: 'app-upload-document',
  templateUrl: './upload-document.component.html',
  styleUrls: ['./upload-document.component.css']
})
export class UploadDocumentComponent implements OnInit {

  @Input() isModalOpen: boolean = false;
  @Input() action: any;
  @Input() currDocumentData: any;
  @Input() lenderId: any;
  @Output() close = new EventEmitter<any>();

  verifyStatus = 1
  remarks: any;
  // Document Type:
  isDoubleSide: boolean = false;
  currentDocumentType: any = 1
  fileList: any = [];
  _currentFileName: any
  _currentFileName2: any;
  fileListSecond: any = []
  src1:any
  src2:any

  btnLoader: boolean = false;
  constructor(public http: HttpService, public message: NzMessageService, public sanitize: DomSanitizer) { }

  ngOnInit(): void {
    console.log(this.isModalOpen, this.action, this.currDocumentData, this.lenderId);
    if (this.currDocumentData?.require_front_back) {
      this.isDoubleSide = true;
    } else {
      this.isDoubleSide = false;
    }
    if(this.action == 'view'){
      if(this.currDocumentData?.require_front_back){
        this.src1 = this.sanatizeUrlToSafe(this.currDocumentData?.document_file_front)
        this.src2 = this.sanatizeUrlToSafe(this.currDocumentData?.document_file_back)
      }else{
        this.src1 = this.sanatizeUrlToSafe(this.currDocumentData?.document_file)
      }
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
    if (!((file?.type == 'pdf') || (file?.type == 'application/pdf') || (file?.type == 'img') || (file?.type == 'jpeg') || (file?.type == 'png') || (file?.type == 'image/jpeg') || (file?.type == 'image/png'))) {
      this.fileList = [];
      this._currentFileName = null;
      this.message.error('Please check the file type')
      return false
    }
    this.fileList = [];
    this.fileList = this.fileList.concat(file);
    this._currentFileName = file;
    return false;
  };

  beforeUpload = (file: NzUploadFile): boolean => {
    if (!((file?.type == 'pdf') || (file?.type == 'application/pdf') || (file?.type == 'img') || (file?.type == 'jpeg') || (file?.type == 'png') || (file?.type == 'image/jpeg') || (file?.type == 'image/png'))) {
      this.fileListSecond = [];
      this._currentFileName2 = null;
      this.message.error('Please check the file type')
      return false
    }
    this.fileListSecond = [];
    this.fileListSecond = this.fileListSecond.concat(file);
    this._currentFileName2 = file;
    // this.generateBase64View(file)
    return false;
  };

  handleSubmit(type) {
    if (type == 'upload') {
      this.btnLoader = true;
      let formData = new FormData();

      formData.append('lender_id', this.lenderId)
      formData.append('document_master_id', this.currDocumentData?.document_master)

      if (this.currDocumentData?.require_front_back) {
        formData.append('document_file_front', this._currentFileName);
        if (this._currentFileName2 && (this._currentFileName2?.status !== 'removed')) {
          formData.append('document_file_back', this._currentFileName2)
        }
      } else {
        formData.append('document_file', this._currentFileName)
      }
      this.http.uploadLenderKYCDocument(formData).subscribe((res: any) => {
        if (res?.success) {
          this.message.success(res?.message)
          this.btnLoader = false;
          this.handleCancel()
        } else {
          this.btnLoader = false;
          this.message.error(res?.message)
        }
      }, err=> this.btnLoader=false)
    }
    else if(type == 'verify'){
      this.btnLoader = true;
      let formData = new FormData();
      formData.append('lender_id', this.lenderId);
      formData.append('document_master', this.currDocumentData?.document_master);
      formData.append('document_status', (this.verifyStatus == 1 ? 'Approved' : 'Rejected'));
      formData.append('remarks', this.remarks);
      this.http.veryifyLenderDocument(formData).subscribe((res:any)=>{
        if(res?.success){
          this.message.success(res?.message);
          this.btnLoader = false;
          this.handleCancel();
        }
      }, err=> this.btnLoader=false)
    }
  }

  base64Image: any;
  onDownload(imageSide){
    const generateloader = this.message.loading('Downloading File..', { nzDuration: 0 }).messageId;
    let imageUrl:string;
    switch (imageSide) {
      case 1:
        imageUrl=this.src1;
        break;
    
      case 2:
        imageUrl=this.src2;
        break;

      case '':
        imageUrl=this.src1;
        break;
    
      default:
        break;
    }
    // saveAs(imageUrl)
    this.message.remove(generateloader);

  }
}
