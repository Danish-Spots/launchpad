import { Component, signal } from '@angular/core';
import { ShellBar } from '@fundamental-ngx/ui5-webcomponents-fiori/shell-bar';
import { Avatar, Button, Label, Text } from '@fundamental-ngx/ui5-webcomponents';
import { ShellBarBranding } from '@fundamental-ngx/ui5-webcomponents-fiori/shell-bar-branding';
import { UserMenu } from '@fundamental-ngx/ui5-webcomponents-fiori/user-menu';
import { UserMenuAccount } from '@fundamental-ngx/ui5-webcomponents-fiori/user-menu-account';
import { UserMenuItem } from '@fundamental-ngx/ui5-webcomponents-fiori/user-menu-item';
import { Tile } from '../tile/tile';

import { Card } from '@fundamental-ngx/ui5-webcomponents/card';
import { CardHeader } from '@fundamental-ngx/ui5-webcomponents/card-header';

@Component({
  selector: 'app-top-bar',
  imports: [ShellBar, Button, ShellBarBranding, Avatar, UserMenu, UserMenuAccount, UserMenuItem, Tile, Card, CardHeader, Text],
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.scss',
})
export class TopBar {
  // Example for now
  userInitials = 'EA';

  currentSite = 'Launchpad'

  menuOpen = signal(false);

  appTiles = [
    {
      name: "YtScDl",
      description: "Download and convert to mp3, youtube and soundcloud sources"
    },
    {
      name: "YtScDl",
      description: "Download and convert to mp3, youtube and soundcloud sources"
    },
  ];

  onProfileClicked() {
    this.menuOpen.set(true);
  }

  onProfileMenuDismiss() {
    this.menuOpen.set(false);
  }
}
