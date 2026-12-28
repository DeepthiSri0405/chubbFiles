import { inject } from "@angular/core";
import { Auth } from "./auth";
import { Router } from "express";
import { CanActivateFn } from "@angular/router";

export const authGuard:CanActivateFn=()=>{
    const authService=inject(Auth)
    const router=inject(Router)
    if(authService.checklogin()){
        return true
    }
    return router.createUrlTree(['/login'])
}