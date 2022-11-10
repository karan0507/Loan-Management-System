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
  isModalOpen:boolean;
  isOkLoading:boolean
  ngOnInit(): void {
   this.getVaultDetails();
  }
   
  details:any;
  cardLoader:boolean;
  vaultId:any;
  getVaultDetails(){
    this.cardLoader=true;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.vaultId = res.id;
    });
    this.http.getShowVault(this.vaultId).subscribe(res => {
      this.cardLoader=false;
      if (res?.success) {
        this.details = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

  onStatusChange(data){
    this.isOkLoading=true;
    this.http.makeVaultAcitiveInactive(this.vaultId, data.status).subscribe(res=>{
      if (res?.success) {
        this.getVaultDetails();
        this.message.success(res?.message);
        this.isOkLoading=false;
        this.isModalOpen=false;
      } else {
        this.message.error(res?.message);
      }
    }, err=>  this.isOkLoading=false)
  }
}
