import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
let Navbar = class Navbar {
};
Navbar = __decorate([
    Component({
        imports: [RouterLink, RouterLinkActive],
        selector: 'app-navbar',
        styleUrl: './navbar.css',
        templateUrl: './navbar.html',
    })
], Navbar);
export { Navbar };
