import { HttpClient } from "@angular/common/http";
import { Injectable, inject, signal } from "@angular/core";
import { Personajes } from "../models/personajes";
import { Observable, tap, catchError, throwError } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class PersonajesService {
    private readonly apiUrl = 'http://127.0.0.1:8081/api/personajes';
    private http = inject(HttpClient);

    // 👇 Estado interno con signals
    private _personajes = signal<Personajes[]>([]);
    private _cargando = signal<boolean>(false);
    private _error = signal<string | null>(null);

    // 👇 Signals expuestos (solo lectura) usando asReadonly()
    personajes = this._personajes.asReadonly();
    cargando = this._cargando.asReadonly();
    error = this._error.asReadonly();

    listarPersonajes(): void {
        this._cargando.set(true);
        this._error.set(null);

        this.http.get<Personajes[]>(this.apiUrl).pipe(
            tap(data => {
                this._personajes.set(data);
                this._cargando.set(false);
            }),
            catchError(err => this.manejarError(err))
        ).subscribe();
    }

    obtenerPersonajePorId(id: number): Observable<Personajes> {
        return this.http.get<Personajes>(`${this.apiUrl}/${id}`);
    }

    crearPersonaje(personaje: Personajes): Observable<Personajes> {
        return this.http.post<Personajes>(this.apiUrl, personaje).pipe(
            tap(() => this.listarPersonajes()) // Recargar la lista
        );
    }

    actualizarPersonaje(id: number, personaje: Personajes): Observable<Personajes> {
        return this.http.put<Personajes>(`${this.apiUrl}/${id}`, personaje).pipe(
            tap(() => this.listarPersonajes()) // Recargar la lista
        );
    }

    eliminarPersonaje(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            tap(() => this.listarPersonajes()) // Recargar la lista
        );
    }

    private manejarError(error: any) {
        console.error('Error en PersonajesService:', error);
        this._error.set('No se pudieron cargar los personajes. Verifica que el backend esté ejecutándose en el puerto 8081.');
        this._cargando.set(false);
        this._personajes.set([]);
        return throwError(() => new Error('API error'));
    }
}