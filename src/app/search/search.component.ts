import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './search.html',
  styleUrls: ['./search.component.css'],
})
export class Search {
  searchQuery: string = '';

  @Output() queryChange = new EventEmitter<string>();

  onQueryChange() {
    this.queryChange.emit(this.searchQuery);
  }
}
