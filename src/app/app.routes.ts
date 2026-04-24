import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Register } from './register/register';
import { CreateHero } from './create-hero/create-hero';
import { LadingPage } from './lading-page/lading-page';
import { PageNotFound } from './page-not-found/page-not-found';



export const routes: Routes = [
    {path: 'home' , component: Home},
    {path: 'login' , component: Login},
    { path: 'register', component: Register},
    {path: 'create_hero' , component: CreateHero},
    {path: '' , component: LadingPage},
    {path: '**' , component: PageNotFound}






];
