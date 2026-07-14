import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { Header } from './Components/header/header';
import { Footer } from './Components/footer/footer';
import { Login } from './Components/login/login';
import { SignUp } from './Components/sign-up/sign-up';
import { NotFound } from './Components/not-found/not-found';
import { Quiz } from './Components/quiz/quiz';
import { QuizDetails } from './Components/quiz-details/quiz-details';
import { authGuardGuard } from './Guards/auth-guard-guard';

export const routes: Routes = [
    {path:'', redirectTo: 'home',pathMatch:'full'},
    {path:'home' , component :Home},
    {path:'header', component: Header},
    {path:'footer', component: Footer},
    {path:'login', component:Login },
    {path:'sign-up', component: SignUp},
    {path:'quizzes', component: Quiz, canActivate: [authGuardGuard]},
    {path:'quizzes/:id', component: QuizDetails , canActivate: [authGuardGuard]},
    {path:'**', component: NotFound}
];
