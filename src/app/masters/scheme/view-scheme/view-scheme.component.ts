import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-view-scheme',
  templateUrl: './view-scheme.component.html',
  styleUrls: ['./view-scheme.component.css']
})
export class ViewSchemeComponent implements OnInit {
  daywise_interest : any = [];
  total_count2 : any
  payoutList : any = []
  feesTypeList : any = []
  constructor(private http: HttpService,  private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) { }
  viewDistTabs : any = [{name:'General'}]
  total_count : any
  isModalOpen:boolean;
  isOkLoading:boolean
  ngOnInit(): void {
   this.getSchemeDetails();
  }
   
  details:any;
  schemeList:any[];
  cardLoader:boolean;
  schemeId:any;
  jewllerPartnerList:any = []
  getSchemeDetails(){
    this.cardLoader=true;    
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.schemeId = res.id;
    });
    this.http.getShowScheme(this.schemeId).subscribe(res => {
      this.cardLoader=false;
      if (res?.success) {
        this.details = res?.data;
        this.feesTypeList = res?.data?.fees;
        this.payoutList = res?.data?.payout
        this.daywise_interest = res?.data?.day_wise_interest;
        this.total_count2 = res?.data?.day_wise_interest?.length;
        this.schemeList= this.details.loan_schemes;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  onStatusChange(data){
    this.isOkLoading=true;
    this.http.makeSchemeAcitiveInactive(this.schemeId, data.status).subscribe(res=>{
      if (res?.success) {
        this.getSchemeDetails();
        this.message.success(res?.message);
        this.isOkLoading=false;
        this.isModalOpen=false;
      } else {
        this.message.error(res?.message);
      }
    }, err=>  this.isOkLoading=false)
  }
}
