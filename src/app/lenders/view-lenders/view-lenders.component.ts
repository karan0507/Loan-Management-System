import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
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
  constructor(private router: Router, private acRoute : ActivatedRoute, private http: HttpService,  private message: NzMessageService, private sanitize: DomSanitizer) { }
  //modal
  isDocumentModalOpen:boolean=false;
  ngOnInit(): void {
    this.getLenderDetails();
  }

  //get Lenders Details
  lender:any;
  viewId:any;
  cardLoader:boolean;
  getLenderDetails(){
    this.cardLoader= true;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.viewId = res.id;
    });

    this.http.viewLenderDetails(this.viewId).subscribe(res => {
      this.cardLoader=false;
      if (res?.success) {
       this.lender = res?.data;
        
      } else {
        this.message.error(res?.message);
      }
    })
  }

  currentDocumentType: any = 1
  src1:any;
  src2:any;
  documentTitle:string;
  isDoubleSide:boolean;
  onViewDocuments(documentDetails){
    this.documentTitle= documentDetails?.document_name;
    if(documentDetails?.require_front_back){
      this.isDoubleSide= true;
      console.log(this.isDoubleSide)
      this.src1 = this.sanatizeUrlToSafe(documentDetails?.document_file_front)
      this.src2 = this.sanatizeUrlToSafe(documentDetails?.document_file_back)
    }else{
      this.isDoubleSide= false;
      console.log(this.isDoubleSide)
      this.src1 = this.sanatizeUrlToSafe(documentDetails?.document_file)
    }
    this.isDocumentModalOpen=true;
  }

  sanatizeUrlToSafe(value) {
    return this.sanitize.bypassSecurityTrustResourceUrl(value);
  }
}
