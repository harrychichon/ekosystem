import { Component, Input, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { GlossaryEntry, GlossaryDomain } from '../models/glossary-entry';

type Language = 'en' | 'sv';

@Component({
  selector: 'app-glossary-card',
  standalone: true,
  imports: [MatCardModule, MatChipsModule, MatButtonModule],
  templateUrl: './glossary-card.html',
  styleUrls: ['./glossary-card.css'],
})
export class GlossaryCard {
  @Input({ required: true }) entry!: GlossaryEntry;

  protected readonly currentLanguage = signal<Language>('en');

  protected toggleLanguage(): void {
    this.currentLanguage.set(this.currentLanguage() === 'en' ? 'sv' : 'en');
  }

  protected get currentDefinition(): string {
    return this.entry.definition[this.currentLanguage()];
  }

  protected get languageLabel(): string {
    return this.currentLanguage() === 'en' ? 'EN' : 'SV';
  }

  protected get switchToLanguage(): string {
    return this.currentLanguage() === 'en' ? 'SV' : 'EN';
  }
}
