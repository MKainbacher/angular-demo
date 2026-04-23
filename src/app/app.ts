import { Component, signal } from '@angular/core';
import { MainLayout } from './components/main-layout';

@Component({
  selector: 'app-root',
  imports: [MainLayout],
  templateUrl: './app.html'
})
export class App {
  protected readonly navEntries = [1, 2, 3];
  protected readonly title = signal('demo-app');
}
