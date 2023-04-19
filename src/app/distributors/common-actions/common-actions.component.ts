import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadFile } from 'ng-zorro-antd/upload';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-common-actions',
  templateUrl: './common-actions.component.html',
  styleUrls: ['./common-actions.component.css']
})
export class CommonActionsComponent implements OnInit {
  @Input() isModalOpen: boolean = false;
  @Input() action: any;
  @Input() _currDocumentData: any;
  @Input() isAuthUser: boolean;
  @Output() close = new EventEmitter<any>();
  isCarousel: boolean = false;
  index: any = 0
  verifyStatus = 1
  remarks: any;
  // Document Type:
  isDoubleSide: boolean = false;
  currentDocumentType: any = 1
  fileList: any = [];
  _currentFileName: any
  _currentFileName2: any;
  fileListSecond: any = []
  src1: any
  src2: any
  isBankDoc: boolean = false;
  btnLoader: boolean = false;
  imageArray: any = []
  constructor(public http: HttpService, public message: NzMessageService, public sanitize: DomSanitizer) { }

  ngOnInit(): void {
    if (this.isAuthUser) {
    } else {
 
      if(this._currDocumentData.document_file){
        if (Array.isArray(this._currDocumentData.document_file)) {
          console.log(Array.isArray(this._currDocumentData.document_file));
          
          this._currDocumentData.document_file.forEach(element => {
            this.imageArray.push(this.sanatizeUrlToSafe(element))
          });
          this.isCarousel = true
        } else {
          this.isCarousel = false
        }
      }else{
        this.isCarousel = false
      }
    }
    if (this._currDocumentData?.isBankDoc) {
      this.isBankDoc = true;
    } else {
      this.isBankDoc = false
    }

    if (this._currDocumentData?.require_front_back) {
      this.isDoubleSide = true;
    } else {
      this.isDoubleSide = false;
    }
    if (this.isBankDoc) {
      this.src1 = this.sanatizeUrlToSafe(this._currDocumentData?.upload_cheque)
    } else {
      if (this.action == 'view') {
        if (this._currDocumentData?.require_front_back) {
          this.src1 = this.sanatizeUrlToSafe(this._currDocumentData?.document_file_front)
          this.src2 = this.sanatizeUrlToSafe(this._currDocumentData?.document_file_back)
        } else {
          this.src1 = this.sanatizeUrlToSafe(this._currDocumentData?.document_file)
        }
      }
    }
  }

  handleCancel(type?) {
    this.isModalOpen = false;
    if(type !== 'noAction'){
      this.close.emit(false)
    }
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
    if (!((file?.type == 'pdf') || (file?.type == 'application/pdf') || (file?.type == 'img') || (file?.type == 'jpeg') || (file?.type == 'image/jpeg') || (file?.type == 'jpg') || (file?.type == 'image/png'))) {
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
      // formData.append('distributor_user', this._currDocumentData?.distributor_user)
      if (this.isBankDoc) {
        formData.append('upload_cheque', this._currentFileName);
        this.http.uploadDistBankDoc(this._currDocumentData.id, formData).subscribe((res: any) => {
          if (res.success) {
            this.message.success(res?.message)
            this.btnLoader = false;
            this.handleCancel()
          } else {
            this.btnLoader = false;
            this.message.error(res?.message)
            this.handleCancel();
          }
        })
      } else {

        if (this._currDocumentData?.kyc_document_id) {
          formData.append('id', this._currDocumentData?.kyc_document_id)
        }

        formData.append('document_master', this._currDocumentData?.document_master)
        if (this._currDocumentData?.require_front_back) {
          formData.append('document_file_front', this._currentFileName);
          if (this._currentFileName2 && (this._currentFileName2?.status !== 'removed')) {
            formData.append('document_file_back', this._currentFileName2)
          }
        } else {
          formData.append('document_file', this._currentFileName)
        }
        if (this.isAuthUser) {
          formData.append('distributor_user', this._currDocumentData?.distributor_user)
        } else {
          formData.append('distributor_firm', this._currDocumentData?.distributor_firm)
        }
        let url = this.isAuthUser ? this.http.uploadAuthUserKycDocs(formData) : this.http.uploadDistributorKycDocuments(formData)
        url.subscribe((res: any) => {
          if (res?.success) {
            this.message.success(res?.message)
            this.btnLoader = false;
            this.handleCancel()
          } else {
            this.btnLoader = false;
            this.message.error(res?.message)
            this.handleCancel();
          }
        })
      }
    }
    else if (type == 'verify') {
      this.btnLoader = true;
      let formData = new FormData();
      if (this.isBankDoc) {

        formData.append('document_status', (this.verifyStatus == 1 ? 'Approved' : 'Rejected'))
        formData.append('distributor_firm_id', this._currDocumentData.distributor_firm_id)
        formData.append('bank_id', this._currDocumentData.id)
        formData.append('remark', this.remarks)
        this.http.updateDistFirmBankStatus(formData).subscribe((res: any) => {
          if (res?.success) {
            this.message.success(res?.message);
            this.btnLoader = false;
            this.handleCancel();
          } else {
            this.message.success(res?.message);
            this.btnLoader = false;
            this.handleCancel();
          }
        })


      } else {
        formData.append('distributor_firm', this._currDocumentData?.distributor_firm)
        formData.append('kyc_document_id', this._currDocumentData?.kyc_document_id)
        formData.append('document_status', (this.verifyStatus == 1 ? 'Approved' : 'Rejected'))
        this.http.veryifyDistributorDocument(formData).subscribe((res: any) => {
          if (res?.success) {
            this.message.success(res?.message);
            this.btnLoader = false;
            this.handleCancel();
          } else {
            this.message.success(res?.message);
            this.btnLoader = false;
            this.handleCancel();
          }
        })
      }
    }
  }


  carouselChange(index: number) {
    this.index = index;
  }

}
