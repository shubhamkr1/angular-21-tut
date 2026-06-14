import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { buildLoginForm } from './login.form';

@Component({
    selector :'app-login',
    standalone : true,
    imports : [ReactiveFormsModule],
    templateUrl : './login.html',
   
})

export class LoginComponent {
    form : FormGroup ;

    constructor(fb : FormBuilder){
        this.form = buildLoginForm(fb);
    }

    showFieldErrors(field: string): boolean {
        const control = this.form.get(field);
        return !!(control?.invalid && control?.touched);
    }

    hasError(field: string, error: string): boolean {
        return !!this.form.get(field)?.errors?.[error];
    }

    onSubmit(){
        if(this.form.valid){
            console.log(this.form.value);
        }
    }
}