import { Component, OnInit } from '@angular/core';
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
  constructor(private router: Router, private acRoute : ActivatedRoute, private http: HttpService,  private message: NzMessageService) { }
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
      if (res?.lenderAdminId) this.viewId = res.lenderAdminId;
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

  documentDetails:any;
  onViewDocuments(documentDetails){
    this.documentDetails= documentDetails;
    this.isDocumentModalOpen=true;
  }
  
  onBack(){
    this.router.navigateByUrl('/lenders')
  }

}
