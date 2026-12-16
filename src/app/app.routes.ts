import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Login } from './login/login';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { profile } from 'console';
import { Profile } from './pages/profile/profile';
import { Signup } from './signup/signup';
import { Yahoo } from './yahoo/yahoo';
import { ReactiveForm } from './ReactiveForm/reactive-form/reactive-form';

export const routes: Routes = [
    {path:"", component:Home},
    {path:"about", loadComponent : ()=>import('./pages/about/about').then((c)=>c.About)},
    // {path:"about/:id/:name", component:About},
    {path:"contact", component:Contact,
        children : [
            {path:"signup",loadComponent : ()=>import('./signup/signup').then((c)=>c.Signup)},
            {path:"yahoo", component:Yahoo}
        ]
    },
    {path:"login", loadComponent : ()=>import('./login/login').then((c)=>c.Login)},
    {path:"profile", loadComponent : ()=>import('./pages/profile/profile').then((c)=>c.Profile)},
    {path:"form", component: ReactiveForm},
    {path:"**", component:PageNotFound}

];
