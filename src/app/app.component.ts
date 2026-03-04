import { Component } from '@angular/core';
import { CharacterCardComponent } from './components/character-card/character-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CharacterCardComponent],
  template: `<app-character-card></app-character-card>`,
  styles: [`
    :host { display: block; }
  `]
})
export class AppComponent {}
