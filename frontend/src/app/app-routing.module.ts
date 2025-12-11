import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { AdministratorComponent } from './administrator/administrator.component';
import { KupacComponent } from './kupac/kupac.component';
import { LoginComponent } from './login/login.component';
import { PreduzeceComponent } from './preduzece/preduzece.component';
import { PromenaLozinkeComponent } from './promena-lozinke/promena-lozinke.component';
import { RegisterPreduzeceComponent } from './register-preduzece/register-preduzece.component';
import { PreduzecePrviComponent } from './preduzece-prvi/preduzece-prvi.component';
import { RegisterKupacComponent } from './register-kupac/register-kupac.component';

const routes: Routes = [
  {path: "", component: LoginComponent},
  {path: "kupac", component: KupacComponent},
  {path: "administrator", component: AdministratorComponent},
  {path: "preduzece", component: PreduzeceComponent},
  {path: "adminlogin", component: AdminLoginComponent},
  {path: "registerpreduzece", component: RegisterPreduzeceComponent},
  {path: "promenalozinke", component: PromenaLozinkeComponent}, 
  {path: "preduzecerpvi", component: PreduzecePrviComponent},
  {path : "registerkupac", component: RegisterKupacComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
