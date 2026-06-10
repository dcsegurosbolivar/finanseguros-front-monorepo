import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { sum } from '@shared/services/test';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'finanseguros-client';
  result = sum(2, 3);
}
