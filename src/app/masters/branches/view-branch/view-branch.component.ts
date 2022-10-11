import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-view-branch',
  templateUrl: './view-branch.component.html',
  styleUrls: ['./view-branch.component.css']
})
export class ViewBranchComponent implements OnInit {

  constructor(private http: HttpService,  private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) { }
  viewDistTabs : any = [{name:'General'}]

  ngOnInit(): void {
   this.getBranchDetails();
  }
   
  details:any;
  cardLoader:boolean;
  getBranchDetails(){
    this.cardLoader=true;
    let id:any=null;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) id = res.id;
    });
    this.http.getShowBranch(id).subscribe(res => {
      this.cardLoader=false;
      if (res?.success) {
        this.details = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

}
