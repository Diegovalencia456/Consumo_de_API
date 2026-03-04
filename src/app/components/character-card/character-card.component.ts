import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CharacterService } from '../../services/character.service';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './character-card.component.html',
  styleUrls: ['./character-card.component.css']
})
export class CharacterCardComponent implements OnInit {
  character: Character | null = null;
  loading = true;
  error = false;

  constructor(private characterService: CharacterService) {}

  ngOnInit(): void {
    this.characterService.getCharacter().subscribe({
      next: (data) => {
        this.character = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  getEpisodeNumber(url: string): string {
    return url.split('/').pop() || '';
  }

  getFormattedDate(dateStr: string): string {
    return new Date(dateStr).toISOString().split('T')[0];
  }

  getStatusClass(status: string): string {
    const s = status.toLowerCase();
    if (s === 'alive') return 'alive';
    if (s === 'dead') return 'dead';
    return 'unknown';
  }

  getPaddedId(id: number): string {
    return `#${String(id).padStart(4, '0')}`;
  }
}
