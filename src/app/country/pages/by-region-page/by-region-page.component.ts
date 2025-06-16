import { Component, computed, inject, output, signal } from '@angular/core';
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

@Component({
  selector: 'app-by-region-page',
  imports: [CountryListComponent],
  templateUrl: './by-region-page.component.html',
})
export class ByRegionPageComponent {
  countryService = inject(CountryService);
  query = signal('');
  onRegionChange(value: string) {
    console.log('this is the value', value)
  }

  // Método para limpiar selección
  countryResources = rxResource({
    request: () => ({query: this.query() }),
    loader: ({request}) => {
      if(!request.query) return of([]);
      return this.countryService.searchByRegion(request.query)
    }
  })


}
