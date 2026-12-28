import { __decorate } from "tslib";
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
let App = class App {
    title = signal('router-app');
};
App = __decorate([
    Component({
        imports: [RouterOutlet, RouterLinkWithHref, Navbar],
        selector: 'app-root',
        styleUrl: './app.css',
        templateUrl: './app.html',
    })
], App);
export { App };
