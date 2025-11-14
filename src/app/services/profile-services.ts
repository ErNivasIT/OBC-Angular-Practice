import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProfileServices {

  private gistUrl = 'https://gist.githubusercontent.com/ErNivasIT/c3aefee0e94e33aeed9fcf2ca1c84ccb/raw/81eb437724922c4d01e9dbb9825cb93607025a31/profiles.json';


  constructor(private http: HttpClient) {}
  getList(): Observable<any[]> {
    return this.http.get<any[]>(this.gistUrl);
  }
}
