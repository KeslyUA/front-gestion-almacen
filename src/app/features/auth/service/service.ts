
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";


@Injectable({ providedIn: 'root' })
export class serviceLogin{

constructor(private http : HttpClient){}

private url = "https://localhost:7257/Login";


login(dato:any):Observable<any>{
    return this.http.post<any>(this.url,dato);
}

}