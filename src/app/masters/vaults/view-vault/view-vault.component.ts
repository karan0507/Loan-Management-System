import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-view-vault',
  templateUrl: './view-vault.component.html',
  styleUrls: ['./view-vault.component.css']
})
export class ViewVaultComponent implements OnInit {

  constructor(private http: HttpService,  private message: NzMessageService, private route: Router,
    private acRoute: ActivatedRoute) { }
  viewDistTabs : any = [{name:'General'}]

  ngOnInit(): void {
   this.getVaultDetails();
  }
   
  details:any;
  getVaultDetails(){
    const loader = this.message.loading('Loading...', { nzDuration: 0 }).messageId;
    let id:any=null;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) id = res.id;
    });
    this.http.getShowVault(id).subscribe(res => {
      this.message.remove(loader);
      if (res?.success) {
        this.details = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

}
