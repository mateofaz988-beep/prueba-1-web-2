import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductoService } from '../../services/producto-services';
import { Producto } from '../../models/producto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private productoService = inject(ProductoService);


  productoForm = new FormGroup({
    codigo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    }),
    nombre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(4)]
    }),
    precio: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0.01)]
    }),
    stock: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)]
    }),
    categoria: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

 
  get f() {
    return this.productoForm.controls;
  }

  registrar() {
    if (this.productoForm.valid) {
     
      const nuevoProducto = this.productoForm.getRawValue() as Producto;

      this.productoService.postProducto(nuevoProducto).subscribe({
        next: (res) => {
          console.log('Producto registrado con éxito', res);
          alert('¡Producto guardado correctamente!');
          this.productoForm.reset();
        },
        error: (err) => {
          console.error('Error al registrar', err);
          alert('Error al conectar con el servidor');
        }
      });
    } else {
   
      this.productoForm.markAllAsTouched();
    }
  }
}