import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { getEventWithPoint } from 'ng-zorro-antd/resizable';

@Directive({
  selector: '[allowDecimal]'
})
export class AllowDecimalDirective {

  
   regExp : RegExp = new RegExp(/^[0-9]+(\.[0-9]*){0,1}$/g);
   private specialKeys: Array<string> = ['Backspace','ArrowLeft','ArrowRight'];
  constructor(private _el: ElementRef) { }

  @HostListener('keypress', ['$event'])onKeyPresss(event: KeyboardEvent) {
    if (this.specialKeys.indexOf(event.key) !== -1) {
      return;
    }
    const inputValue: string = this._el.nativeElement.value.concat(event.key);
    if ( inputValue && !String(inputValue).match(this.regExp)) {
      event.preventDefault()
    }
   
  }
  @HostListener('paste', ['$event']) onPaste(event) {
    const clipboardData = (event.originalEvent || event).clipboardData.getData('text/plain');
    if (clipboardData) {
        if(!this.regExp.test(clipboardData)) {
            event.preventDefault();
        }
    }

}

 
}




    
  

  


