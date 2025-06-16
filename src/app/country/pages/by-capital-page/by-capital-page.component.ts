import { Component, inject, resource, signal } from '@angular/core';
import { CountryListComponent } from '../../components/country-list/country-list.component';
import { CountrySearchInputComponent } from '../../components/country-search-input/country-search-input.component';
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop'
import { Country, RestCountry } from '../../interfaces/country.interface';
import { firstValueFrom, of } from 'rxjs';

@Component({
  selector: 'app-by-capital-page',
  imports: [CountryListComponent, CountrySearchInputComponent],
  templateUrl: './by-capital-page.component.html',
})
export default class ByCapitalPageComponent {
  CountryService = inject(CountryService)

  query = signal('');


  /*                                      */
  /*                                      */
  /* realizando la peticion con rxResources */
  /*                                      */
  /*                                      */

  countryResource = rxResource({
    request: () => ({query: this.query()}),
    loader:  ({request}) => {
      if(!request.query) return of([]);
      return this.CountryService.searchByCapital(request.query)

    }
  })

  /*                                      */
  /*                                      */
  /* realizando la peticion con resources */
  /*                                      */
  /*                                      */


  // countryResource = resource({
  //   request: () => ({query: this.query()}),
  //   loader: async ({request}) => {
  //     if(!request.query) return [];
  //     return await firstValueFrom(
  //       this.CountryService.searchByCapital(request.query)
  //     )
  //   }
  // })




  /*                                        */
  /*                                        */
  /* realizando la peticion de forma normal */
  /*                ||                      */
  /*                \/                      */



  // CountryByCapitals = signal<Country[]>([]);
  // isLoading = signal(false);
  // hasError = signal<string | null>(null)

  // searchCapital(event: string){
  //   if(this.isLoading()) return;

  //   this.isLoading.set(true);
  //   this.hasError.set(null);

  //   this.CountryService.getCountrys(event)
  //     .subscribe({
  //       next: (countries) => {
  //           this.isLoading.set(false);
  //           this.CountryByCapitals.set(countries)
  //       },
  //       error: (error) => {
  //         this.CountryByCapitals.set([])
  //         this.isLoading.set(false);
  //         this.hasError.set(error);
  //       }
  //     })
  //   }
}

