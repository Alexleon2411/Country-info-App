import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { NotFoundComponent } from "../../../shared/components/not-found/not-found.component";
import { Location, NgFor } from '@angular/common';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

@Component({
  selector: 'app-country-page',
  imports: [NotFoundComponent,  NgFor, CommonModule],
  templateUrl: './country-page.component.html',
})
export class CountryPageComponent {
  CountryService = inject(CountryService)

  countryCode = inject(ActivatedRoute).snapshot.params['countryCode'];
  constructor(private location: Location) {}

  countryResource = rxResource({
    request: () => ({code: this.countryCode}),
    loader: ({request}) => {
      return this.CountryService.searchCountryByAlphaCode(request.code);
    }
  })
  goBack(){
    this.location.back();
  }
}
