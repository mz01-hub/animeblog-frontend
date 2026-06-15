import { Component, OnInit, inject, signal, computed, effect, ChangeDetectionStrategy, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PersonajesService } from '../services/personajes.service';
import { Personajes } from '../models/personajes';

@Component({
  selector: 'app-personajes',
  imports: [FormsModule],
  templateUrl: './personajes.html',
  styleUrl: './personajes.css',
  changeDetection: ChangeDetectionStrategy.OnPush, // ✅ Mejora de rendimiento
})
export class PersonajesComponent implements OnInit {

  private personajesService = inject(PersonajesService);

  // 🎯 Signals de control de estado obtenidos de forma reactiva y solo lectura del servicio
  personajes = this.personajesService.personajes;
  cargando = this.personajesService.cargando;
  errorCarga = this.personajesService.error;

  personajeSeleccionado = signal<Personajes | null>(null);
  isEditing = signal<boolean>(false);
  isSidebarCollapsed = signal<boolean>(false);
  
  // Estado de Búsqueda reactivo
  searchQuery = signal<string>('');
  personajesFiltrados = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.personajes();
    
    return this.personajes().filter((p: Personajes) => 
      p.nombre_personaje.toLowerCase().includes(query)
    );
  });

  constructor() {
    // 💡 Efecto reactivo para autoseleccionar el personaje inicial tras la carga
    effect(() => {
      const data = this.personajes(); // Dependencia clave (se re-evalúa al cambiar)
      const isLoading = untracked(this.cargando);
      const seleccionado = untracked(this.personajeSeleccionado);

      // Solo seleccionamos si hay datos, ya no está cargando y NO hay personaje seleccionado aún
      if (data.length > 0 && !isLoading && (!seleccionado || !seleccionado.id)) {
        const shadow = data.find((p: Personajes) => p.nombre_personaje.toLowerCase().includes('shadow'));
        
        untracked(() => { // Ejecuta esto sin trigger de re-evaluación
          if (shadow) {
            this.seleccionarPersonaje(shadow);
          } else {
            this.seleccionarPersonaje(data[0]);
          }
        });
      }
    });
  }

  ngOnInit(): void {
    // 🚀 Llama al servicio, el cual actualizará internamente sus signals
    this.personajesService.listarPersonajes();
  }

  seleccionarPersonaje(personaje: Personajes): void {
    this.personajeSeleccionado.set({ ...personaje }); 
    this.isEditing.set(false);
  }

  nuevoPersonaje(): void {
    this.personajeSeleccionado.set({
      nombre_personaje: '',
      nombre_anime: '',
      imagen: '',
      imagen_type: '',
      gif: '',
      gif_type: '',
      descripcion: '',
      audio: '',
      audio_type: ''
    });
    this.isEditing.set(true);
  }

  toggleSidebar() {
    this.isSidebarCollapsed.update(val => !val);
  }

  editarActual(): void {
    this.isEditing.set(true);
  }

  guardarPersonaje(): void {
    const personajeActual = this.personajeSeleccionado();
    if (!personajeActual) return;

    if (personajeActual.id) {
      this.personajesService.actualizarPersonaje(personajeActual.id, personajeActual).subscribe({
        next: (personajeActualizado) => {
          this.personajeSeleccionado.set(personajeActualizado);
          this.isEditing.set(false);
        },
        error: (e) => console.error('Error actualizando personaje', e)
      });
    } else {
      this.personajesService.crearPersonaje(personajeActual).subscribe({
        next: (personajeCreado) => {
          this.personajeSeleccionado.set(personajeCreado);
          this.isEditing.set(false);
        },
        error: (e) => console.error('Error creando personaje', e)
      });
    }
  }

  cancelarEdicion(): void {
    this.isEditing.set(false);
    const seleccionado = this.personajeSeleccionado();
    const listaPersonajes = this.personajes();

    if (seleccionado && !seleccionado.id) {
        // Estaba creando uno nuevo, volver al primer personaje de la lista si lo hay
        this.personajeSeleccionado.set(null);
        if(listaPersonajes.length > 0) this.seleccionarPersonaje(listaPersonajes[0]);
    } else if (seleccionado?.id) {
        // Estaba editando, restaurar la vista al original recargando desde la lista actual
        const original = listaPersonajes.find((p: Personajes) => p.id === seleccionado.id);
        if (original) this.seleccionarPersonaje(original);
    }
  }

  eliminarPersonaje(id: number | undefined): void {
    if (!id) return;
    if (confirm('¿Seguro de que deseas eliminar este personaje?')) {
      this.personajesService.eliminarPersonaje(id).subscribe({
        next: () => {
          this.personajeSeleccionado.set(null);
        },
        error: (e) => console.error('Error eliminando personaje', e)
      });
    }
  }
}