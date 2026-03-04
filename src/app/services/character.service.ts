import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character } from '../models/character.model';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {
  private apiUrl = 'https://rickandmortyapi.com/api/character/310';

  constructor(private http: HttpClient) {}

  getCharacter(): Observable<Character> {
    return this.http.get<Character>(this.apiUrl);
  }
}
