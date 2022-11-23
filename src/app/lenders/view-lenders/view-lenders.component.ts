import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import * as FileSaver from 'file-saver';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';


@Component({
  selector: 'app-view-lenders',
  templateUrl: './view-lenders.component.html',
  styleUrls: ['./view-lenders.component.css']
})
export class ViewLendersComponent implements OnInit {
  viewDistTabs = [
    { id: 1, name: 'General' }
  ]
  constructor(private router: Router, private acRoute: ActivatedRoute, private http: HttpService, private message: NzMessageService, private sanitize: DomSanitizer) { }
  //modal
  isDocumentModalOpen: boolean = false;
  isModalOpen: boolean = false;
  isOkLoading:boolean=false;
  ngOnInit(): void {
    this.getLenderDetails();
    // this.onDownloadAgreement();
  }

  //get Lenders Details
  lender: any;
  viewId: any;
  cardLoader: boolean;
  getLenderDetails() {
    this.cardLoader = true;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.viewId = res.id;
    });

    this.http.viewLenderDetails(this.viewId).subscribe(res => {
      this.cardLoader = false;
      if (res?.success) {
        this.lender = res?.data;

      } else {
        this.message.error(res?.message);
      }
    })
  }

  currentDocumentType: any = 1
  src1: any;
  src2: any;
  documentTitle: string;
  isDoubleSide: boolean;
  onViewDocuments(documentDetails) {
    this.documentTitle = documentDetails?.document_name;
    if (documentDetails?.require_front_back) {
      this.isDoubleSide = true;
      console.log(this.isDoubleSide)
      this.src1 = this.sanatizeUrlToSafe(documentDetails?.document_file_front)
      this.src2 = this.sanatizeUrlToSafe(documentDetails?.document_file_back)
    } else {
      this.isDoubleSide = false;
      console.log(this.isDoubleSide)
      this.src1 = this.sanatizeUrlToSafe(documentDetails?.document_file)
    }
    this.isDocumentModalOpen = true;
  }

  sanatizeUrlToSafe(value) {
    return this.sanitize.bypassSecurityTrustResourceUrl(value);
  }



  fileToUpload: File = null;

  onFileSelect(files: FileList) {
    const verifyloader = this.message.loading('Uploading File..', { nzDuration: 0 }).messageId;
    this.fileToUpload = files.item(0);
    const formData: FormData = new FormData();
    formData.append('Agreement', this.fileToUpload, this.fileToUpload.name);
    formData.append('lender_id', this.viewId);
    this.http.uploadLenderAgreement(formData).subscribe(res => {
      if (res?.success) {
        this.message.remove(verifyloader);
        this.message.success(res?.message);
      }
      else {
        this.message.remove(verifyloader);
        this.message.error(res?.message);
      }
    }, err => {
      this.message.remove(verifyloader);
    })
  }

  fileUrl: any;
  onDownloadAgreement() {
    this.http.getLenderAgreement(this.viewId).subscribe(res => {
      if (res?.success) {
        this.message.success(res?.message);
        const data = res?.data?.agreement;

        let blob = new Blob([data], {
          type: 'application/pdf' // must match the Accept type
          // type: 'application/octet-stream' // for excel 
        });
        // var link = document.createElement('a');
        // link.href = window.URL.createObjectURL(blob);
        // link.download = 'samplePDFFile.pdf';
        // link.click();
        // window.URL.revokeObjectURL(link.href);

        // var url = new Blob([data], { type: 'application/pdf' });
        FileSaver.saveAs(blob, ('agreement' + '.' + 'pdf'));
        // const blob = new Blob([data]);
        // this.fileUrl = this.sanitize.bypassSecurityTrustResourceUrl(window.URL.createObjectURL(blob));
      }
      else {
        this.message.error(res?.message);
      }
    }, err => { })
  }

  onStatusChange(data){
    this.isOkLoading=true;
    let params = {status_id:data.status}
    this.http.changeLenderStatus(this.viewId, params).subscribe((res : any)=>{
      if (res?.success) {
        this.getLenderDetails();
        this.message.success(res?.message);
        this.isOkLoading=false;
        this.isModalOpen=false;
      } else {
        this.message.error(res?.message);
      }
    }, err=>  this.isOkLoading=false)
  }
  
}
