import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PreduzeceComponent } from './preduzece/preduzece.component';
import { KupacComponent } from './kupac/kupac.component';
import { AdministratorComponent } from './administrator/administrator.component';
import { LoginComponent } from './login/login.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { RegisterPreduzeceComponent } from './register-preduzece/register-preduzece.component';
import { PromenaLozinkeComponent } from './promena-lozinke/promena-lozinke.component';
import { PreduzecePrviComponent } from './preduzece-prvi/preduzece-prvi.component';
import { RegisterKupacComponent } from './register-kupac/register-kupac.component';

@NgModule({
  declarations: [
    AppComponent,
    PreduzeceComponent,
    KupacComponent,
    AdministratorComponent,
    LoginComponent,
    AdminLoginComponent,
    RegisterPreduzeceComponent,
    PromenaLozinkeComponent,
    PreduzecePrviComponent,
    RegisterKupacComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
