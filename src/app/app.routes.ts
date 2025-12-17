import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './auth/auth.guard';
import { unauthGuard } from './auth/unauth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent, canActivate: [unauthGuard] },
    { path: 'signup', component: SignupComponent, canActivate: [unauthGuard] },
    { path: 'forgot-password', component: ForgotPasswordComponent, canActivate: [unauthGuard] },
    { path: 'reset-password', component: ResetPasswordComponent, canActivate: [unauthGuard] },
    {
        path: 'home',
        component: MainLayoutComponent,
        canActivate: [authGuard],
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: DashboardComponent }
        ]
    }
];
