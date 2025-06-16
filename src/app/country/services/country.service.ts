import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {  RestCountry } from '../interfaces/country.interface';
import { catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import type { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { RestRegion } from '../interfaces/region.interface';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private http = inject(HttpClient)
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();

  searchByCapital(event: string): Observable<Country[]>{
    event = event.toLocaleLowerCase();
    if(this.queryCacheCapital.has(event)) {
      console.log('el; valor ya existe');

      return of(this.queryCacheCapital.get(event) ?? []);
    }
    return  this.http.get<RestCountry[]>(`${API_URL}/capital/${event}`).pipe(
      map((resCountries) => CountryMapper.mapCountries(resCountries)),
      tap((countries) => this.queryCacheCapital.set(event, countries)),
      delay(3000),
      catchError((error) => {
        return throwError(() => new Error(`No se encontro ninguna capital con el query '${event}'`))
      })
    )
  }

  searchByCountry(event: string){
    event = event.toLocaleLowerCase();

    if(this.queryCacheCountry.has(event)){
      console.log('el valor ya ha sigo agregado');
      return of(this.queryCacheCountry.get(event)) ?? [];
    }
    return  this.http.get<RestCountry[]>(`${API_URL}/name/${event}`).pipe(
      map((resCountries) => CountryMapper.mapCountries(resCountries)),
      tap((countries) => this.queryCacheCountry.set(event, countries)),
      delay(3000),
      catchError((error) => {
        return throwError(() => new Error(`No se encontro ninguna capital con el query '${event}'`))
      })
    )
  }

  searchByRegion(event: string){
    event = event.toLowerCase();
    console.log("info received",   event)
    return  this.http.get<RestCountry[]>(`${API_URL}/region/${event}`).pipe(
      map((RestRegion) => CountryMapper.mapCountries(RestRegion)),
      catchError((error) => {
        return throwError(() => new Error(`No se a encontrado ninguna region con el siguiente query ${event}`))
      })
    )
  }


  searchCountryByAlphaCode(code: string){
     return  this.http.get<RestCountry[]>(`${API_URL}/alpha/${code}`).pipe(
      map((resCountries) => CountryMapper.mapCountries(resCountries)),
      map(contries => contries.at(0)),
      catchError((error) => {
        return throwError(() => new Error(`No se encontro ninguna capital con el query '${code}'`))
      })
    )
  }

}
