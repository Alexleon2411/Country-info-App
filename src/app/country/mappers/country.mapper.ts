import type { Country, RestCountry } from "../interfaces/country.interface";


export class CountryMapper  {

  static mapCountry(item: RestCountry): Country{
    return {
      name: item.translations['spa']?.common ||  'Nombre desconocido',
      capital: item.capital?.[0] || 'Sin capital',
      population: item.population || 0,
      cca2: item.cca2 || 'N/A',
      flag: item.flag || '',
      flagSvg: item.flags?.svg || item.flags?.png || '',
      region: item.region || 'N/A',
      subregion: item.subregion || "N/A",
      area: item.area || 0,
      languages: item.languages
    }
  }

  static mapCountries(items: RestCountry[]): Country[]{
    return items.map(this.mapCountry);
  }
}
