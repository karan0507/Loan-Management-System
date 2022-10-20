import { Component, Input, Output, EventEmitter, Pipe } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalService } from 'ng-zorro-antd/modal';
import { GlobalServicesService } from '../../services/global-services.service';
import { HttpService } from '../../services/http.service';
import { ThemeConstantService } from '../../services/theme-constant.service';
import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { BrowserTestingModule } from '@angular/platform-browser/testing';
import { formatDate } from '@angular/common';
import { SearchPipe } from '../../pipes/search.pipe';


@Component({
    selector: 'app-quick-view',
    templateUrl: './quick-view.component.html',
    styleUrls: ['./quick-view.component.css']
    
})


export class QuickViewComponent {
    @Input()
    profileImage : string;

    // profileImage2 : string;

    // getImage(){
    //     if(this.profileImage2.length>0){
    //         return this.profileImage2;
    //     } 
    //     return this.profileImage;
    // }
    // drawer button close event pass to header component
    @Output() foldedDrawer = new EventEmitter<{ value: boolean }>();
    //updated profile image pass to header component
    @Output() updatedImage = new EventEmitter<{value:string}>();
    

    profileDetails = [
        { label: 'First Name', data: '', mobile: '', email: '' },
        { label: 'Last Name', data: '' },
        { label: 'Registered as', data: '' },
        { label: 'Mobile no.', data: '' },
        { label: 'Email-ID', data: '' },
    ]
    SelectedFile  = null;
    changePasswordForm : FormGroup;
    _apiCallLoader : boolean = false
    selectedHeaderColor: string;    
    isSideNavDark: boolean;
    isFolded: boolean;
    isChangePassword: boolean = false;
    isOkLoading : boolean = false;
    passwordVisible: boolean = false;
    confirmPasswordVisible: boolean = false;
    imageLoader:boolean=false;
    constructor(private formBuilder: FormBuilder,private themeService: ThemeConstantService, public globalFunction: GlobalServicesService,
        private modal: NzModalService, private http : HttpService, private router : Router, private message: NzMessageService) { }

    ngOnInit(): void {
        // this.profileImage2="";
         
        // this.getLocalData();
        
        this.globalFunction.globalUserData.subscribe(res => {
            if(res){
            let  localstorageData=  JSON.parse(res)?.user_details;
            this.profileDetails[0].data = localstorageData?.first_name;
              this.profileDetails[1].data = localstorageData?.last_name;
              this.profileDetails[2].data = localstorageData?.first_name;
              this.profileDetails[3].data = localstorageData?.mobile;
              this.profileDetails[4].data = localstorageData?.email;
              
            }
            // this.profileDetails[0].data = res?.user_details?.first_name;
            // this.profileDetails[1].data = res?.user_details?.last_name;
            // this.profileDetails[2].data = res?.user_details?.first_name;
            // this.profileDetails[3].data = res?.user_details?.mobile;
            // this.profileDetails[4].data = res?.user_details?.email;
            //this.profileImage.data = res?.user_details?.profile_image;
        })


        this.changePasswordForm = this.formBuilder.group({
            'new_password' : [null,Validators.required],
            'retype_password': [null,this.confirmValidator]

        },
        );
        this.changePasswordForm.reset();
        this.isOkLoading=false;
        this.themeService.isMenuFoldedChanges.subscribe(isFolded => this.isFolded = isFolded);
        this.themeService.isSideNavDarkChanges.subscribe(isDark => this.isSideNavDark = isDark);
        this.themeService.selectedHeaderColor.subscribe(color => this.selectedHeaderColor = color);
    }

    getLocalData(){
        if(localStorage.getItem('kvix_user_data')){
            let  localstorageData=  JSON.parse(localStorage.getItem('kvix_user_data')).user_details;
            this.profileDetails[0].data = localstorageData?.first_name;
              this.profileDetails[1].data = localstorageData?.last_name;
              this.profileDetails[2].data = localstorageData?.first_name;
              this.profileDetails[3].data = localstorageData?.mobile;
              this.profileDetails[4].data = localstorageData?.email;
          }
    }

    changeHeaderColor() {
        this.themeService.changeHeaderColor(this.selectedHeaderColor)
    }

    toggleSideNavDark() {
        this.themeService.toogleSideNavDark(this.isSideNavDark);
    }

    toggleFold() {
        this.themeService.toggleFold(this.isFolded);
    }   

    onCloseDrawer(){
       this.foldedDrawer.emit({
        value : false
       })
    }

    // onSendImage(){
    //   this.sendImage.emit({
    //     value : this.profileImage2
    //   })
    // }

    showLogoutModalConfirm(): void {
        this.modal.confirm({
            nzTitle: 'Are you sure ',  /*+ this.party_name + '?'*/
            nzContent: 'You want to logout',
            nzOkText: 'Yes, Logout',
            nzOkType: 'primary',
            nzOkDanger: true,
            nzOnOk: () => this.logoutUserFunction(),
            nzCancelText: 'No',
            nzOnCancel: () => console.log('Cancel')
        });
    }

    logoutUserFunction() {
        this._apiCallLoader = true
        this.modal.closeAll()
        this.http.logoutUserAPI().subscribe((res) => {
            // this.globalFunction.sendUserData(null);
            this.router.navigate(['/authentication/login']);
            this._apiCallLoader = false
            localStorage.clear();
            this.message.success(res?.message)
        }, (err) => {
            if (JSON.parse(localStorage.getItem('kvix_user_data'))) {
                this.router.navigate(['/authentication/login']);
            }
            this._apiCallLoader = false
        })
    }


    showChangePasswordModal(){
        this.isChangePassword = true;
    }

   // change password     
    onClickSubmit(id: string){
        this.isOkLoading=true;
        if(this.changePasswordForm.valid){
             if(this.changePasswordForm.value.new_password!=this.changePasswordForm.value.retype_password){
                this.message.error("please Make sure both field are correct");
                this.isOkLoading=false;
                return;
             }
             let formData = new FormData();
              let id1 ;
             if (JSON.parse(localStorage.getItem('kvix_user_data'))){
                 id1 = JSON.parse(localStorage.getItem('kvix_user_data')).user_details.id;
               }
               formData.append('id',id1);
               formData.append('new_password',this.changePasswordForm.get('new_password').value);
               formData.append('confirm_password',this.changePasswordForm.get('retype_password').value);
            //   let postData = {
            //     id : id1,
            //     new_password : this.changePasswordForm.value.new_password,
            //     confirm_password : this.changePasswordForm.value.retype_password
            //   }
              this.changePasswordForm.reset();
              this._apiCallLoader=true;
              this.http.changeUserInternalPassword(formData).subscribe((res)=>{
                if(res?.success){
                this._apiCallLoader=false;
                this.isOkLoading=false;
                this.message.success(res?.message);
                this.isOkLoading=false;
                this.handleCancel();
                } else{
                    this.message.error(res?.message);
                    this.isOkLoading=false;
                    this._apiCallLoader=false;
                }
         })
        }  
      
    }

    validateConfirmPassword(){
        setTimeout(()=>this.changePasswordForm.controls.confirm.updateValueAndValidity())
    }
    
    confirmValidator = (control: FormControl): { [s: string]: boolean } => {
        if (!control.value) {
          return { error: true, required: true };
        } else if (control.value !== this.changePasswordForm.controls.new_password.value) {
          return { confirm: true, error: true };
        }
        return {};
      };

    handleCancel() : void{
        this.isChangePassword=false;
        this.changePasswordForm.reset();
    }
   

  // select profile image and upload
   
    onFileSelected(event : Event){
        let file = <HTMLInputElement>event.target;
        if(file.files[0].type.substring(0,5)!=='image'){
            alert("please upload an Image File");
          return;
        }
        if(file.files.length<0){
           this.message.error("please select an Image File first");
           return;
        }
           this.SelectedFile= file.files[0];
        //    file.files[0]=null;
           const formData = new FormData();
           formData.append('image',this.SelectedFile);
           this.http.userImageChange(formData).subscribe((res)=>{
            if(res?.success){
             this.message.success(res?.message);
             this.profileImage=res?.data.admin_user_updated_profile_image;

              this.changePhoto();
             this.updatedImage.emit({
                value : this.profileImage
             })}
            
            else{
                this.message.error(res?.message);
             }
             this.handleCancel(); 
             
              })
    }

     changePhoto(){
        let  localData=  JSON.parse(localStorage.getItem('kvix_user_data'));
          localStorage.clear();
            localData.user_details.profile_image=this.profileImage;
            localStorage.setItem('kvix_user_data',JSON.stringify(localData));
           
    }
    
    
}

