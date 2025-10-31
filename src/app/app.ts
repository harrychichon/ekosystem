import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Search } from './search/search.component';
import { Filter } from './filter/filter.component';
import { GlossaryCard } from './glossary-card/glossary-card.component';
import { GlossaryDomain, GlossaryEntry } from './models/glossary-entry';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Search, Filter, GlossaryCard],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly title = signal('Dev Glossary');
  protected readonly searchQuery = signal<string>('');
  protected readonly selectedDomains = signal<GlossaryDomain[]>([]);
  protected readonly allEntries = signal<GlossaryEntry[]>([]);

  protected readonly filteredEntries = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const domains = this.selectedDomains();
    const entries = this.allEntries();

    return entries.filter((entry) => {
      // Filter by search query - search in term and both language definitions
      const matchesQuery =
        query === '' ||
        entry.term.toLowerCase().includes(query) ||
        entry.definition.en.toLowerCase().includes(query) ||
        entry.definition.sv.toLowerCase().includes(query);

      // Filter by domains (if none selected, show all)
      // If domains are selected, entry must have ALL selected domains (can have more)
      const matchesDomains = domains.length === 0 || domains.every((domain) => entry.domains.includes(domain));

      return matchesQuery && matchesDomains;
    });
  });

  ngOnInit(): void {
    this.http.get<GlossaryEntry[]>('/glossary-data.json').subscribe({
      next: (data) => this.allEntries.set(data),
      error: (err) => console.error('Error loading glossary data:', err),
    });
  }

  protected onSearch(query: string): void {
    this.searchQuery.set(query);
  }

  protected onFilterChange(domains: GlossaryDomain[]): void {
    this.selectedDomains.set(domains);
  }
}
