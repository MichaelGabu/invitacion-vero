// El programa incluye datos de muestra editables.
window.invitacionVero = {
  nombre: "Veronica",
  fechaISO: "2027-02-27T18:30:00-05:00",
  fecha: "Sábado 27 de febrero de 2027",
  hora: "6:30 p. m.",
  lugar: "Salón Social Villas del Rosario",
  direccion: "Transversal 38A # 29B-61 Sur · Bogotá",
  // Ubicación de la celebración.
  mapa: "https://www.google.com/maps/place/Sal%C3%B3n+Comunal+Villa+Del+Rosario/@4.5976113,-74.1191489,20z/data=!4m10!1m2!2m1!1sSal%C3%B3n+social+villas+del+rosario!3m6!1s0x8e3f992df9d2aacf:0x95d117d3e2369a62!8m2!3d4.5977323!4d-74.1187692!15sCiBTYWzDs24gc29jaWFsIHZpbGxhcyBkZWwgcm9zYXJpb1oiIiBzYWzDs24gc29jaWFsIHZpbGxhcyBkZWwgcm9zYXJpb5IBC2V2ZW50X3ZlbnVlmgEjQ2haRFNVaE5NRzluUzBWSlEwRm5TVU5HWDJZeU1FTlJFQUXgAQD6AQQIABBE!16s%2Fg%2F1wf22xhh?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  oracion: "Con inmensa gratitud a Dios por el maravilloso milagro de su vida, por cuidar cada uno de sus pasos y concedernos la dicha de verla llegar a sus 15 años, queremos abrir las puertas de nuestro corazón para compartir con ustedes este momento tan esperado y lleno de ilusión. Cada persona invitada hoy ha sido muy importante en su historia, ha dejado una huella especial en su camino y ocupa un lugar invaluable en su vida. Por ello, nos encantaría contar con su valiosa presencia para celebrar juntos una noche mágica, repleta de amor, alegría y recuerdos que quedarán grabados como inolvidables para todos. ¡Los esperamos!",
  familia: "Juan Jaramillo y Julieth Cortes",
  vestuario: "Formal de noche",
  ellas: "Largo o midi.",
  ellos: "Oscuro con camisa clara.",
  coloresReservados: [
    { nombre: "Dorado", color: "#E5B452" },
    { nombre: "Lila", color: "#C6A1E4" },
    { nombre: "Rosado", color: "#F2A7BD" },
  ],
  fechaLimite: "13 de febrero de 2027",
  itinerario: [
    { titulo: "Bienvenida", hora: "6:30 p. m.", descripcion: "Nos encontramos en el jardín para el cóctel de bienvenida." },
    { titulo: "Entrada de Vero", hora: "7:00 p. m.", descripcion: "Se abren las puertas y empieza mi noche de quince." },
    { titulo: "Fotos", hora: "6:00 p. m.", descripcion: "Una foto contigo bajo los faroles del jardín." },
    { titulo: "Brindis", hora: "6:30 p. m.", descripcion: "Unas palabras de mis padres y un brindis por lo que viene." },
    { titulo: "Cena", hora: "7:00 p. m.", descripcion: "Compartiremos la mesa en el salón principal." },
    { titulo: "Vals y fiesta", hora: "8:00 p. m.", descripcion: "Después de mi primer vals, la pista es de todos." },
    { titulo: "Despedida", hora: "11:00 p. m.", descripcion: "Un último abrazo antes de volver a casa." },
  ],
  fotos: [], canciones: [],
  // Cada entrada reemplaza una foto del álbum, en el orden indicado.
  // Ejemplo: [{ src: "./album/vero-01.webp", alt: "Vero en el jardín" }]
  // Con la lista vacía se muestran los tres retratos de muestra.
  album: [],
  // El enlace general muestra esta familia mientras no haya una fuente de invitados.
  // Para recuperar la entrada general, cambie invitadoMuestra a null.
  invitadoMuestra: { nombre: "Familia Rivera", asientos: 3 },
  invitadosCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRdhe7k3UYa8CNk5-Xo0m8rFw-ox27kYgFp8swOPcfYHAIIBFGXQmfm4RQCNt1offFsitQgVheEHIqI/pub?gid=0&single=true&output=csv",
  whatsapp: "+57 314 2640567", // Número de confirmación de asistencia.
  proyectoFirebase: "", coleccionInvitados: "guests", soloConCodigo: false,
};
