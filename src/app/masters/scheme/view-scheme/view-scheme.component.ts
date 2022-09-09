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

  constructor(private http: HttpService,  private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) { }
  viewDistTabs : any = [{name:'General'}]
  total_count : any
  ngOnInit(): void {
   this.getVaultDetails();
  }
   
  details:any;
  schemeList:any[];
  getVaultDetails(){
    const loader = this.message.loading('Loading...', { nzDuration: 0 }).messageId;
    let id:any=null;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) id = res.id;
    });
    this.http.getShowScheme(id).subscribe(res => {
      this.message.remove(loader);
      if (res?.success) {
        this.details = res?.data;
        this.schemeList= this.details.loan_schemes;
      } else {
        this.message.error(res?.message);
      }
    })
  }


}
