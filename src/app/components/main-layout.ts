import {Component, input, signal} from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDrawerContainer, MatDrawer, MatDrawerContent } from '@angular/material/sidenav';

import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-main-layout',
    templateUrl: './main-layout.html',
    styleUrl: './main-layout.scss',
    imports: [MatToolbar, MatDrawerContainer, MatDrawer, MatDrawerContent, MatIconButton, MatIcon, RouterOutlet, RouterLink]
})
export class MainLayout {
    public navEntries = input.required<number[]>();

    protected sidenavOpened = signal(false);

    log(navEntry: number) {
        console.log('Clicked on:', navEntry)
    }
}