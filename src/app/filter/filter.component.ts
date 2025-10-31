import { MatChipListbox, MatChipOption } from '@angular/material/chips';
import { GLOSSARY_DOMAINS, GlossaryDomain } from '../models/glossary-entry';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [MatChipListbox, MatChipOption, FormsModule],
  templateUrl: './filter.html',
})
export class Filter {
  selectedDomains: GlossaryDomain[] = [];

  filters: readonly GlossaryDomain[] = GLOSSARY_DOMAINS;

  @Output() filterChange = new EventEmitter<GlossaryDomain[]>();

  onSelectionChange(): void {
    console.log('Filter selection changed:', this.selectedDomains);
    this.filterChange.emit(this.selectedDomains);
  }
}
