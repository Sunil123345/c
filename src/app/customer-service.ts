import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {

   private apiurl = 'https://localhost:7094/api/Customer';
   private insurl='https://localhost:7094/api/Customer';
   private countryurl='https://localhost:7094/api/Customer/countries';
   private stateurl='https://localhost:7094/api/Customer/states';
   private cityurl='https://localhost:7094/api/Customer/cities';

  constructor(private http: HttpClient) {}


  getCountries() {
    return this.http.get<any[]>(`${this.countryurl}`);
  }

  getStates(cid: number) {
    return this.http.get<any[]>(`${this.stateurl}/${cid}`);
  }

  getCities(stid: number) {
    return this.http.get<any[]>(`${this.cityurl}/${stid}`);
  }

  getCustomers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiurl);
  }

    addCustomer(customer: any) {
    return this.http.post(this.insurl, customer);
  }

  updateCustomer(custid: number, customer: any) {
    return this.http.put(`${this.apiurl}/${custid}`, customer);
  }

  deleteCustomer(custid: number) {
    return this.http.delete(`${this.apiurl}/${custid}`);
  }
  
}
