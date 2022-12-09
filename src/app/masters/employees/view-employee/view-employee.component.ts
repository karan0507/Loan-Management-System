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
  isModalOpen:boolean;
  isOkLoading:boolean
  ngOnInit(): void {
   this.getVaultDetails();
  }
  fileList : any = []
  url : any
  details:any;
  cardLoader:boolean;
  employeeId:any;
  getVaultDetails(){
    this.cardLoader=true;
    this.acRoute.queryParams.subscribe((res: any) => {
      if (res?.id) this.employeeId = res.id;
    });
   this.getEmployeesDetail();
  }

  getEmployeesDetail(){
    this.http.getShowEmployee(this.employeeId).subscribe(res => {
      this.cardLoader=false;
      if (res?.success) {
        this.details = res?.data;
        this.url = res?.data?.profile_image
     } else {
        this.message.error(res?.message);
       }
    })
  }

  onStatusChange(data){
    this.isOkLoading=true;
    this.http.makeEmployeeActiveInactive(this.employeeId, data.status).subscribe(res=>{
      if (res?.success) {
        this.getEmployeesDetail();
        this.message.success(res?.message);
        this.isOkLoading=false;
        this.isModalOpen=false;
      } else {
        this.message.error(res?.message);
      }
    }, err=>  this.isOkLoading=false)
  }

}
