import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Launchpad } from './views/launchpad/launchpad';
import { TopBar } from "./components/top-bar/top-bar";

// Import UI5 Icons
import '@ui5/webcomponents-icons/dist/home.js';
import '@ui5/webcomponents-icons/dist/action-settings.js';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Launchpad, TopBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('launchpad');
}
