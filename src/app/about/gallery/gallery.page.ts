import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonImg, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.page.html',
  styleUrls: ['./gallery.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonCard,
    IonCardContent,
    IonImg,
    IonButton,
    RouterLink
  ],
})
export class GalleryPage {
  pacientes = [
  {
    nombre: 'Paciente 1',
    descripcion: 'Recibió atención rápida y eficaz en nuestro hospital. Venía preocupado por un golpe en la cabeza, pero gracias a la coordinación perfecta y a la alta eficiencia del sistema informático de MediConnect, los médicos pudieron acceder a su historial de manera inmediata, registrar sus síntomas y ordenar estudios sin demoras. La rapidez y precisión del sistema permitió un diagnóstico confiable en tiempo récord, demostrando cómo la tecnología puede mejorar la experiencia del paciente y la eficiencia de todo el hospital.',
    img: '/assets/paciente1.jpg'
  },
  {
    nombre: 'Paciente 2',
    descripcion: 'Gracias al sistema de MediConnect, los niños no tienen que preocuparse por largos tiempos de espera en sus consultas médicas. Nuestro sistema automatizado organiza las citas con precisión, evitando solapamientos y tiempos muertos, lo que permite que cada paciente sea atendido puntualmente. Además, la información del historial médico está centralizada y disponible para cada especialista, asegurando que cada decisión clínica sea rápida, informada y confiable, haciendo que la experiencia familiar sea mucho más cómoda y segura.',
    img: '/assets/paciente2.jpg'
  },
  {
    nombre: 'Paciente 3',
    descripcion: 'Una experiencia cómoda y confiable en todas sus consultas gracias a MediConnect. Nuestro sistema avanzado gestiona toda la información del paciente de manera centralizada, optimiza la asignación de recursos médicos y permite que los profesionales accedan a los datos clínicos al instante. Esto se traduce en atención más rápida, diagnósticos precisos y una experiencia sin estrés para los pacientes, demostrando que la tecnología puede elevar la calidad del cuidado médico al siguiente nivel.',
    img: '/assets/paciente3.jpg'
  }
];
}
