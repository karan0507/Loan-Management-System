import { HttpService } from 'src/app/shared/services/http.service';
import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';
import { NzMessageService } from 'ng-zorro-antd/message';
import { BehaviorSubject, ReplaySubject, Observable } from 'rxjs';

@Injectable({
      providedIn: 'root'
})
export class GlobalServicesService {
      public globalUserData = new ReplaySubject<any>();
      public globalBranchData = new BehaviorSubject<any>('')
      public statusList: any = []
      constructor(private message: NzMessageService, private http: HttpService) { }
      public searchList: any = [];
      debounce: any;

      public amountFromatterFinction(value) {
            var val: any
            val = Math.abs(value)
            if (val >= 10000000) {
                  val = (val / 10000000) + ' Cr';
            } else if (val >= 100000) {
                  val = (val / 100000) + ' Lacs';
            } else if (val >= 1000) {
                  val = (val / 1000) + ' Thousand';
            }
            if (typeof val == 'string') {

            } else {
                  val = val
            }
            return val;
      }

      sendUserData(data: any) {
            this.globalUserData.next(data);
      }

      setBranchDetails(data) {
            this.globalBranchData.next(data)
      }

      setBranchID(data) {
            this.globalBranchData.next(data)
      }

      exportMasterSectionModuleImg(res, section, file_formate) {
            var data = new Blob([res], { type: 'text/plain;charset=utf-8' });
            const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;

            FileSaver.saveAs(data, (section + '.' + file_formate));
            this.message.success('File Downloaded');
            this.message.remove(generateloader);
      }

      lmsGlobalExportLists(fileName, data) {
            const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
            FileSaver.saveAs(data, (fileName + `.csv`))
            this.message.remove(generateloader);
      }

      closeLoader() {
            const generateloader = this.message.loading('Generating File..', { nzDuration: 0 }).messageId;
            this.message.remove(generateloader);
      }

      exportMasterSectionModule(res, section, file_formate?) {
            const pdfBlob = new Blob([res], { type: "application/pdf" })
            const blob = new Blob([res], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.download = section + '.pdf';
            link.href = URL.createObjectURL(blob);
            link.click();
      }


      debounceMethod(type?, search?) {
            clearTimeout(this.debounce);
            this.debounce = setTimeout(() => {
                  this.getDataForKeyEvent(type, search);
            }, 500);
      }

      isLoading: boolean = false;
      getDataForKeyEvent(type, search?, delivery_type?, id?) {
            this.searchList = [];
            this.isLoading = true;
            clearTimeout(this.debounce);
            this.debounce = setTimeout(() => {
                  let data = {}
                  if (type == 'branch') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        // data['status_id'] = 1
                        this.http.getBranchList(data).subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results;
                                    this.isLoading = false;
                              }
                        })
                  }
                  if (type == 'distributor') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        data['status_id'] = 1
                        this.http.getDistributorsList(data).subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'customer') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        // data['status_id'] = 1
                        this.http.getCustomersList(data).subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results;
                                    this.isLoading = false;
                              }
                        })
                  }
                  if (type == 'loan') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        // data['status_id'] = 1
                        this.http.getLMSLoansList(data).subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'vault') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        // data['status_id'] = 1
                        this.http.getVaultList(data).subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'lender') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        // data['status_id'] = 1
                        this.http.getChildLendersList(data).subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'role') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        data['status_id'] = 1
                        this.http.getRoles().subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'designation') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        data['status_id'] = 1
                        this.http.getDesignations().subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'team') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        data['status_id'] = 1
                        this.http.getTeamDepartments().subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'manager') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        data['status_id'] = 1
                        this.http.getReportingManagers().subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'state') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        data['status_id'] = 1
                        this.http.getStates().subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data;
                                    this.isLoading = false;
                              }
                        })

                  }
                  if (type == 'delivery_partner') {
                        if (search) {
                              data['keyword'] = search;
                        }
                        if (delivery_type == 'PICKUP') {
                              data['delivery_type'] = "PICKUP";
                        }
                        if (delivery_type == 'DROP') {
                              data['delivery_type'] = "DROP";
                        }
                        data['status_id'] = 17;
                        data['role'] = 9;
                        this.http.getEmployeeList(data).subscribe((res: any) => {
                              if (res?.success) {
                                    this.searchList = res?.data?.results
                                    this.isLoading = false;
                              }
                        })

                  }
            }, 500);
            return this.searchList;

      }

      globalLoader: boolean = false;
      getStatus(gateway?, currStatus?) {
            this.statusList = []
            this.globalLoader = true;
            let data = { status: gateway }
            this.http.getStatusForActions(data).subscribe((res: any) => {
                  if (res?.success) {
                        this.globalLoader = false;
                        if (currStatus == 'Approved' && (gateway == 'for_distributor' || gateway == 'for_distributor_user' || gateway == 'for_customer')) {
                              this.statusList = [res?.data?.find(item => item?.name == 'Block')]
                        } else {
                              this.statusList = res?.data
                        }

                  }
            })
      }

}
