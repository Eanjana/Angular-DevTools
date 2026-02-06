import { Component, signal } from '@angular/core';
import { PerformanceDemo } from './components/performance-demo/performance-demo';

@Component({
  selector: 'app-root',
  imports: [ PerformanceDemo],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('devTools');
}
