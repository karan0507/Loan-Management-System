import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { HttpService } from 'src/app/shared/services/http.service';

@Component({
  selector: 'app-view-employee',
  templateUrl: './view-employee.component.html',
  styleUrls: ['./view-employee.component.css']
})
export class ViewEmployeeComponent implements OnInit {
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
    this.http.getShowEmployee(id).subscribe(res => {
      this.message.remove(loader);
      if (res?.success) {
        this.details = res?.data;
      } else {
        this.message.error(res?.message);
      }
    })
  }

}
