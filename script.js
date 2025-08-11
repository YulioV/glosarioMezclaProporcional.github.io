// =======================
// Datos del glosario
// =======================
const marketingTerms = [
  { term: "SEO", definition: "Optimización de motores de búsqueda para mejorar la visibilidad orgánica.", example: "Ajustar títulos y metadescripciones para posicionar mejor en Google.", category: "Estrategia" },
  { term: "Lead", definition: "Contacto potencial interesado en un producto o servicio.", example: "Formulario de registro completado en la web.", category: "Métricas" },
  { term: "Segmentación de mercado", definition: "Dividir un mercado en grupos más pequeños y homogéneos.", example: "Segmentar por edad y ubicación para campañas específicas.", category: "Estrategia" },
  { term: "Buyer Persona", definition: "Representación semi-ficticia del cliente ideal basada en datos reales.", example: "Perfil detallado que incluye motivaciones, necesidades y hábitos.", category: "Estrategia" },
  { term: "Embudo de ventas", definition: "Proceso por el cual un cliente potencial pasa hasta realizar una compra.", example: "Etapas: Descubrimiento → Consideración → Decisión.", category: "Estrategia" },
  { term: "Branding", definition: "Gestión estratégica de la marca para diferenciarla.", example: "Logo, colores, tono de comunicación consistentes.", category: "Marca" },
  { term: "Engagement", definition: "Nivel de interacción y compromiso de la audiencia con la marca.", example: "Comentarios y compartidos en redes sociales.", category: "Métricas" },
  { term: "Fidelización", definition: "Estrategias para retener clientes existentes.", example: "Programas de puntos o recompensas.", category: "Estrategia" },
  { term: "CAC", definition: "Costo de Adquisición de Cliente.", example: "Gasto total en marketing dividido entre nuevos clientes obtenidos.", category: "Métricas" },
  { term: "Retorno de inversión (ROI)", definition: "Medida de rentabilidad de una inversión en marketing.", example: "Ganancia generada ÷ inversión realizada.", category: "Métricas" },
  { term: "Marketing de contenidos", definition: "Creación y distribución de contenido relevante para atraer clientes.", example: "Blog, infografías, videos educativos.", category: "Estrategia" },
  { term: "Inbound marketing", definition: "Atraer clientes mediante contenido de valor y experiencias personalizadas.", example: "SEO + email marketing + automatización.", category: "Estrategia" },
  { term: "Outbound marketing", definition: "Estrategias de marketing que buscan activamente al cliente.", example: "Publicidad en televisión, llamadas en frío.", category: "Estrategia" },
  { term: "Customer Journey", definition: "Recorrido que hace un cliente desde conocer la marca hasta comprar.", example: "Investigación → Comparación → Compra → Postventa.", category: "Estrategia" },
  { term: "Análisis DAFO", definition: "Herramienta de análisis de Debilidades, Amenazas, Fortalezas y Oportunidades.", example: "Evaluación previa a una estrategia de marketing.", category: "Análisis" },
  { term: "Benchmarking", definition: "Comparación con competidores para mejorar estrategias.", example: "Analizar campañas de otras empresas para inspirarse.", category: "Análisis" },
  { term: "KPI", definition: "Indicadores clave de rendimiento para medir resultados.", example: "Tasa de conversión, CTR, ROI.", category: "Métricas" },
  { term: "Marketing relacional", definition: "Enfoque en construir relaciones a largo plazo con clientes.", example: "Newsletter con contenido personalizado.", category: "Estrategia" },
  { term: "Tasa de conversión", definition: "Porcentaje de usuarios que realizan una acción deseada.", example: "Número de ventas ÷ visitas a la página.", category: "Métricas" },
  { term: "Marketing digital", definition: "Uso de canales online para promocionar productos o servicios.", example: "Redes sociales, SEO, email marketing.", category: "Estrategia" },
  { term: "Experiencia de usuario (UX)", definition: "Percepción y satisfacción del usuario al interactuar con una marca.", example: "Diseño de sitio web fácil de usar.", category: "Diseño" },
  { term: "A/B testing", definition: "Pruebas comparativas para evaluar qué versión funciona mejor.", example: "Probar dos versiones de un anuncio para medir resultados.", category: "Análisis" },
  { term: "Gamificación", definition: "Uso de elementos de juego en entornos no lúdicos para motivar.", example: "Puntos y niveles en una app de fidelización.", category: "Estrategia" },
  { term: "Marketing de influencia", definition: "Colaboraciones con personas influyentes para promocionar productos.", example: "Influencers en Instagram mostrando productos.", category: "Estrategia" },
  { term: "Remarketing", definition: "Reimpactar a usuarios que ya interactuaron con tu marca.", example: "Mostrar anuncios de un producto visto pero no comprado.", category: "Estrategia" },
  { term: "Storytelling", definition: "Uso de narrativas para conectar con el público.", example: "Anuncios que cuentan una historia emotiva.", category: "Estrategia" },
  { term: "Top of mind", definition: "La primera marca que un consumidor recuerda en una categoría.", example: "Coca-Cola en refrescos.", category: "Marca" },
  { term: "Cross selling", definition: "Ofrecer productos complementarios a una compra.", example: "Vender fundas junto a un teléfono móvil.", category: "Ventas" },
  { term: "Upselling", definition: "Ofrecer una versión más cara o premium del producto.", example: "Pasar de plan básico a plan premium.", category: "Ventas" },
  { term: "Churn rate", definition: "Tasa de abandono de clientes en un periodo determinado.", example: "Clientes que dejan de pagar una suscripción.", category: "Métricas" },
  { term: "Growth hacking", definition: "Técnicas creativas de bajo coste para acelerar el crecimiento.", example: "Programas de referidos virales.", category: "Estrategia" },
  { term: "Geotargeting", definition: "Segmentación de anuncios por ubicación geográfica.", example: "Mostrar anuncios solo en una ciudad específica.", category: "Segmentación" },
  { term: "Neuromarketing", definition: "Aplicación de la neurociencia para entender el comportamiento del consumidor.", example: "Medir reacciones cerebrales a estímulos publicitarios.", category: "Análisis" },
  { term: "Tasa de rebote", definition: "Porcentaje de usuarios que abandonan un sitio tras una sola página vista.", example: "Visitas que no interactúan con el contenido.", category: "Métricas" },
  { term: "Marketing automation", definition: "Uso de software para automatizar tareas de marketing.", example: "Emails automáticos tras registrarse en una web.", category: "Estrategia" },
  { term: "CPA", definition: "Costo por adquisición de un cliente.", example: "Gasto publicitario ÷ número de clientes conseguidos.", category: "Métricas" },
  { term: "Marketing omnicanal", definition: "Estrategia que integra todos los canales de comunicación.", example: "Experiencia coherente entre tienda física y online.", category: "Estrategia" },
  { term: "Engagement rate", definition: "Porcentaje de interacción sobre el total de seguidores o impresiones.", example: "Likes + comentarios ÷ seguidores.", category: "Métricas" },
  { term: "Net Promoter Score (NPS)", definition: "Métrica para medir la lealtad de los clientes.", example: "Encuesta: ¿Recomendarías nuestro producto?", category: "Métricas" },
  { term: "CTR", definition: "Click Through Rate o tasa de clics.", example: "Clics ÷ impresiones × 100.", category: "Métricas" },
  { term: "Retargeting", definition: "Mostrar anuncios a personas que ya visitaron tu web.", example: "Recordar productos abandonados en el carrito.", category: "Estrategia" },
  { term: "Freemium", definition: "Modelo donde el producto básico es gratis y las funciones avanzadas son de pago.", example: "Aplicaciones con versión gratuita y premium.", category: "Ventas" },
  { term: "Marketing estacional", definition: "Campañas adaptadas a eventos o temporadas.", example: "Promociones en Navidad o Black Friday.", category: "Estrategia" },
  { term: "Lifetime Value (LTV)", definition: "Valor total que un cliente aporta durante su relación con la marca.", example: "Ingresos promedio × tiempo de relación.", category: "Métricas" },
  { term: "Marketing de guerrilla", definition: "Tácticas creativas y de bajo coste para gran impacto.", example: "Intervenciones en espacios públicos.", category: "Estrategia" },
  { term: "Marketing sensorial", definition: "Uso de estímulos para influir en la percepción del cliente.", example: "Olores específicos en una tienda.", category: "Estrategia" },
  { term: "Análisis predictivo", definition: "Uso de datos y algoritmos para anticipar tendencias.", example: "Predecir ventas según historial de compras.", category: "Análisis" },
  { term: "Co-branding", definition: "Asociación entre dos marcas para lanzar un producto conjunto.", example: "Nike y Apple con Nike+iPod.", category: "Estrategia" },
  { term: "Marketing verde", definition: "Estrategias enfocadas en la sostenibilidad y el medio ambiente.", example: "Promocionar productos ecológicos.", category: "Estrategia" },
  { term: "Economía de la atención", definition: "Concepto que describe cómo la atención del consumidor es un recurso escaso y valioso.", example: "Diseñar anuncios cortos y llamativos para captar la atención en redes sociales.", category: "Estrategia" }
];

const publicidadTerms = [
  { term: "CPC", definition: "Costo por clic en campañas publicitarias.", example: "Google Ads cobra por cada clic recibido.", category: "Métricas" },
  { term: "Anuncio display", definition: "Publicidad gráfica en sitios web o apps.", example: "Banner lateral en un portal de noticias.", category: "Formatos" },
  { term: "Publicidad nativa", definition: "Anuncios integrados de forma natural en el contenido.", example: "Artículo patrocinado en un blog.", category: "Formatos" },
  { term: "Anuncio pre-roll", definition: "Video publicitario que aparece antes de un contenido principal.", example: "Publicidad antes de un video de YouTube.", category: "Formatos" },
  { term: "Pauta programática", definition: "Compra automatizada de espacios publicitarios.", example: "Software que optimiza en tiempo real la compra de anuncios.", category: "Estrategia" },
  { term: "Reach", definition: "Número de personas únicas que ven un anuncio.", example: "10.000 usuarios alcanzados en Facebook Ads.", category: "Métricas" },
  { term: "Impresiones", definition: "Número total de veces que se muestra un anuncio.", example: "200.000 impresiones en una campaña display.", category: "Métricas" },
  { term: "Publicidad exterior", definition: "Anuncios en espacios públicos físicos.", example: "Carteles, vallas publicitarias y mupis.", category: "Formatos" },
  { term: "Bumper ads", definition: "Videos cortos publicitarios de hasta 6 segundos.", example: "Anuncios rápidos en YouTube.", category: "Formatos" },
  { term: "Spot publicitario", definition: "Anuncio audiovisual breve emitido en medios.", example: "Comercial de TV de 30 segundos.", category: "Formatos" },
  { term: "Publicity", definition: "Cobertura mediática obtenida sin pago directo.", example: "Noticia en un diario sobre el lanzamiento de un producto.", category: "Relaciones públicas" },
  { term: "Endorsement", definition: "Apoyo de una celebridad o influencer a un producto.", example: "Deportista anunciando una bebida energética.", category: "Estrategia" },
  { term: "Brand awareness", definition: "Nivel de reconocimiento de una marca.", example: "Campaña para que el público identifique un logo.", category: "Métricas" },
  { term: "Call to Action (CTA)", definition: "Mensaje que impulsa a realizar una acción.", example: "Botón de 'Compra ahora'.", category: "Estrategia" },
  { term: "Publicidad en redes sociales", definition: "Anuncios pagados en plataformas sociales.", example: "Campañas en Instagram y TikTok.", category: "Estrategia" },
  { term: "Publicidad en buscadores", definition: "Anuncios que aparecen en motores de búsqueda.", example: "Google Ads con palabras clave específicas.", category: "Estrategia" },
  { term: "CPM", definition: "Costo por mil impresiones.", example: "Pagar 5 USD por cada mil vistas del anuncio.", category: "Métricas" },
  { term: "Targeting", definition: "Definición del público objetivo de un anuncio.", example: "Segmentar por edad, ubicación e intereses.", category: "Estrategia" },
  { term: "Retargeting", definition: "Mostrar anuncios a personas que ya interactuaron con la marca.", example: "Anuncio recordatorio tras visitar un e-commerce.", category: "Estrategia" },
  { term: "Product placement", definition: "Incluir un producto en un contenido audiovisual.", example: "Coche de marca en una película.", category: "Formatos" },
  { term: "Publicidad de guerrilla", definition: "Campañas creativas y de bajo coste con alto impacto.", example: "Intervenciones en la vía pública.", category: "Estrategia" },
  { term: "Publicidad emocional", definition: "Anuncios que apelan a sentimientos para conectar con el público.", example: "Campaña que evoca nostalgia.", category: "Estrategia" },
  { term: "Test A/B en publicidad", definition: "Probar dos versiones de un anuncio para medir resultados.", example: "Dos creatividades distintas para un mismo público.", category: "Análisis" },
  { term: "Publicidad móvil", definition: "Anuncios diseñados para dispositivos móviles.", example: "Banner en una app.", category: "Formatos" },
  { term: "Publicidad contextual", definition: "Anuncios que se muestran según el contenido de la página.", example: "Publicidad de viajes en un blog de turismo.", category: "Estrategia" },
  { term: "Ad verification", definition: "Verificación de que un anuncio se muestra correctamente.", example: "Herramientas que detectan fraude publicitario.", category: "Métricas" },
  { term: "Publicidad interactiva", definition: "Formatos que permiten al usuario interactuar con el anuncio.", example: "Encuestas dentro de un anuncio.", category: "Formatos" },
  { term: "Overlay ads", definition: "Banners superpuestos sobre el contenido.", example: "Publicidad flotante en videos.", category: "Formatos" },
  { term: "Publicidad multisensorial", definition: "Anuncios que involucran varios sentidos.", example: "Stands con muestras físicas y sonidos ambientales.", category: "Estrategia" },
  { term: "Copy publicitario", definition: "Texto persuasivo de un anuncio.", example: "Frases que destacan beneficios clave.", category: "Creatividad" },
  { term: "Brief publicitario", definition: "Documento que resume objetivos y pautas de una campaña.", example: "Incluye público objetivo, mensaje y presupuesto.", category: "Planificación" },
  { term: "Publicidad institucional", definition: "Promoción de la imagen de una empresa o entidad.", example: "Campaña sobre valores corporativos.", category: "Estrategia" },
  { term: "Publicidad comparativa", definition: "Anuncios que comparan con competidores.", example: "Marca A mostrando ventajas frente a Marca B.", category: "Estrategia" },
  { term: "Publicidad segmentada", definition: "Campañas dirigidas a nichos específicos.", example: "Anuncio para gamers en Twitch.", category: "Estrategia" },
  { term: "Publicidad masiva", definition: "Difusión a gran escala sin segmentación.", example: "Anuncios en televisión nacional.", category: "Estrategia" },
  { term: "Media planning", definition: "Planificación estratégica de medios para anuncios.", example: "Seleccionar TV, radio y digital para una campaña.", category: "Planificación" },
  { term: "Publicidad programática", definition: "Automatización de compra de anuncios digitales.", example: "Plataformas que optimizan pujas en tiempo real.", category: "Estrategia" },
  { term: "Publicidad display", definition: "Uso de gráficos y banners en medios digitales.", example: "Banners animados en sitios web.", category: "Formatos" },
  { term: "Publicidad viral", definition: "Anuncios diseñados para ser compartidos masivamente.", example: "Videos divertidos que circulan en redes.", category: "Estrategia" },
  { term: "Publicidad subliminal", definition: "Mensajes ocultos o indirectos que buscan influir.", example: "Imágenes fugaces en un video.", category: "Controversial" },
  { term: "Publicidad testimonial", definition: "Uso de testimonios de clientes reales.", example: "Videos de clientes recomendando un producto.", category: "Estrategia" },
  { term: "Publicidad corporativa", definition: "Promoción de la marca en general, no de un producto específico.", example: "Campaña que resalta historia y valores.", category: "Estrategia" },
  { term: "Publicidad patrocinada", definition: "Anuncios que financian un contenido o evento.", example: "Marca patrocinando un torneo deportivo.", category: "Estrategia" },
  { term: "Publicidad ATL", definition: "Above The Line, campañas masivas en medios tradicionales.", example: "TV, radio, prensa.", category: "Medios" },
  { term: "Publicidad BTL", definition: "Below The Line, acciones directas y personalizadas.", example: "Activaciones en puntos de venta.", category: "Medios" },
  { term: "Publicidad OOH", definition: "Out Of Home, anuncios fuera del hogar.", example: "Pantallas digitales en estaciones.", category: "Medios" },
  { term: "Publicidad DOOH", definition: "Digital Out Of Home, publicidad exterior digital.", example: "Pantallas LED con anuncios dinámicos.", category: "Medios" },
  { term: "Publicidad interactiva en TV", definition: "Anuncios que permiten interacción desde el mando o móvil.", example: "Votar o pedir más información durante un anuncio en TV.", category: "Formatos" },
  { term: "Publicidad en podcasts", definition: "Menciones o spots dentro de programas de audio.", example: "Locutor promocionando un producto durante el episodio.", category: "Formatos" },
  { term: "Publicidad programática avanzada", definition: "Uso de inteligencia artificial y datos en tiempo real para optimizar la compra y entrega de anuncios digitales.", example: "Campañas que ajustan pujas y creatividades automáticamente según el comportamiento del usuario.", category: "Estrategia" }
];

// =======================
// Renderizado de términos
// =======================
function renderTerms() {
  const marketingContainer = document.getElementById("marketing-terms");
  const publicidadContainer = document.getElementById("publicidad-terms");
  marketingContainer.innerHTML = "";
  publicidadContainer.innerHTML = "";

  marketingTerms.forEach(t => marketingContainer.appendChild(createCard(t)));
  publicidadTerms.forEach(t => publicidadContainer.appendChild(createCard(t)));

  document.getElementById("countMarketing").textContent = marketingTerms.length;
  document.getElementById("countPublicidad").textContent = publicidadTerms.length;
}

function createCard(termObj) {
  const div = document.createElement("div");
  div.className = "card";
  const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  const isFav = favs.includes(termObj.term);
  div.innerHTML = `
    <h3>${termObj.term} 
      <span class="favorite ${isFav ? 'active' : ''}" onclick="toggleFavorite('${termObj.term}', this)">★</span>
    </h3>
    <p>${termObj.definition}</p>
    <small>${termObj.example}</small>
  `;
  return div;
}

function toggleFavorite(term, element) {
  let favs = JSON.parse(localStorage.getItem("favorites") || "[]");
  if (favs.includes(term)) {
    favs = favs.filter(f => f !== term);
    element.classList.remove('active');
  } else {
    favs.push(term);
    element.classList.add('active');
  }
  localStorage.setItem("favorites", JSON.stringify(favs));
}

function showRandomTerm() {
  const allTerms = [...marketingTerms, ...publicidadTerms];
  const random = allTerms[Math.floor(Math.random() * allTerms.length)];
  document.getElementById("random-term").innerHTML = `<strong>${random.term}:</strong> ${random.definition}`;
}

// Buscador dinámico
document.getElementById("searchInput").addEventListener("input", e => {
  const query = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(query) ? "" : "none";
  });
});

// Alternar modo oscuro/claro
document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Cargar tema guardado
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

renderTerms();
showRandomTerm();
