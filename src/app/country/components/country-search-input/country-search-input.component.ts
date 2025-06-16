import { Component, ElementRef, input, output, ViewChild } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './country-search-input.component.html',
})
export class CountrySearchInputComponent {
  placeholder = input.required<string>();
  value = output<string>();
  @ViewChild('txtCapital') inputElement!: ElementRef<HTMLInputElement>;

  
  onChange(event: string){
    console.log(event);
  }


  clearInput(){
    this.inputElement.nativeElement.value = '';
    this.inputElement.nativeElement.focus();

  }

}
