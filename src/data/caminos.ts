import individual from "@/assets/fransury-individual.webp";
import pareja from "@/assets/pareja-manos.webp";
import parejaMobile from "@/assets/pareja-manos-900.webp";
import yoga from "@/assets/fransury-yoga-nueva.webp";
import curso from "@/assets/fransury-yoga-curso-wide.webp";

// Continues the course photo's own top (wall) and bottom (floor) edge tones, so no band shows where a frame is taller than the photo.
const CURSO_PHOTO_BG = "linear-gradient(to right, rgb(228 224 221) 0%, rgb(234 228 226) 12.5%, rgb(232 226 223) 25%, rgb(232 224 220) 37.5%, rgb(230 220 215) 50%, rgb(227 216 211) 62.5%, rgb(222 212 206) 75%, rgb(218 205 201) 87.5%, rgb(203 193 187) 100%) top / 100% 50% no-repeat, linear-gradient(to right, rgb(228 220 217) 0%, rgb(232 224 219) 12.5%, rgb(233 225 220) 25%, rgb(231 222 216) 37.5%, rgb(227 215 207) 62.5%, rgb(224 212 203) 75%, rgb(221 206 198) 87.5%, rgb(204 190 181) 100%) bottom / 100% 50% no-repeat, rgb(228 223 220)";

export const PATH_PHOTOS = {
  individual: { image: individual, position: "object-[50%_20%]", alt: "Fransury González en su espacio de acompañamiento individual" },
  pareja: { image: pareja, imageSrcSet: `${parejaMobile} 900w, ${pareja} 1657w`, position: "object-center", alt: "Manos de una pareja entrelazadas" },
  yoga: { image: yoga, position: "object-[50%_20%]", alt: "Fransury González practicando yoga" },
  curso: { image: curso, position: "object-[50%_68%]", fit: "cover-when-wide" as const, photoBg: CURSO_PHOTO_BG, alt: "Fransury González practicando yoga con bloques sobre un tapete de corcho" },
  ciclica: { image: "/sabiduria-ciclica-hero.webp", position: "object-center", alt: "Fotografía principal de Sabiduría Cíclica, Esencia Femenina" },
};

export const START_OPTIONS = [
  { title: "Quiero comprender por qué me pasa lo que me pasa", href: "/mi-proceso-individual", desc: "Un espacio terapéutico para comprender lo que estás viviendo.", ...PATH_PHOTOS.individual },
  { title: "Mi relación atraviesa un conflicto", href: "/proceso-de-pareja", desc: "Un espacio para observar lo que está ocurriendo y mejorar la comunicación.", ...PATH_PHOTOS.pareja },
  { title: "Quiero calmar mi cuerpo y mi mente", href: "/acompanamiento-individual", desc: "Yoga y meditación en un espacio adaptado a tu momento vital.", ...PATH_PHOTOS.yoga },
  { title: "Quiero aprender yoga desde cero", href: "/curso-iniciacion-yoga", desc: "Habitar el yoga como una práctica del día a día.", ...PATH_PHOTOS.curso },
  { title: "Quiero comprender mi ciclo", href: "/sabiduria-ciclica-esencia-femenina", desc: "Reconecta con tu naturaleza. Recuerda tu ritmo.", ...PATH_PHOTOS.ciclica },
];