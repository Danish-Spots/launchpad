import { Component } from '@angular/core';
import { ButtonComponent } from '@fundamental-ngx/core/button';

@Component({
  selector: 'app-launchpad',
  imports: [ButtonComponent],
  templateUrl: './launchpad.html',
  styleUrl: './launchpad.scss',
})
export class Launchpad {
  visible: boolean = false;
}
