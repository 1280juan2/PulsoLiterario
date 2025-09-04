import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Calendar, Users, BookOpen, Feather, Palette, Film, Lightbulb, Heart } from "lucide-react";
import heroImage from "@/assets/hero-literary.jpg";
import authorsImage from "@/assets/authors-silhouette.jpg";
import isabelImage from "@/assets/isabelallende.jpg"
import rulfoimage from "@/assets/rulfoimage.jpg"
import magicalRealismImage from "@/assets/magical-realism.jpg";
import cultureImage from "@/assets/culture-connection.jpg";

export const NewspaperLayout = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 8;

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };
//first page
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted to-literary-warm">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Button 
            onClick={prevPage} 
            disabled={currentPage === 1}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </Button>
          
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <Button
                key={i + 1}
                onClick={() => goToPage(i + 1)}
                variant={currentPage === i + 1 ? "default" : "outline"}
                size="sm"
                className="w-10 h-10 p-0"
              >
                {i + 1}
              </Button>
            ))}
          </div>

          <Button 
            onClick={nextPage} 
            disabled={currentPage === totalPages}
            variant="outline"
            className="flex items-center gap-2"
          >
            Siguiente
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Page Content */}
        <Card className="max-w-4xl mx-auto shadow-2xl bg-card">
          {currentPage === 1 && <CoverPage />}
          {currentPage === 2 && <EditorialPage />}
          {currentPage === 3 && <NewsPage />}
          {currentPage === 4 && <AuthorsPage />}
          {currentPage === 5 && <MovementsPage />}
          {currentPage === 6 && <CulturePage />}
          {currentPage === 7 && <CreativePage />}
          {currentPage === 8 && <RecommendationsPage />}
        </Card>
        
        {/* Page Counter */}
        <div className="text-center mt-4 text-muted-foreground">
          Página {currentPage} de {totalPages}
        </div>
      </div>
    </div>
  );
};

// Page 1 - Cover Page
const CoverPage = () => (
  <div className="p-8 bg-gradient-to-br from-primary via-accent to-secondary text-primary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
    </div>

    <div className="relative z-10">
      <div className="text-center mb-8">
        <h1 className="text-6xl font-bold mb-4 font-serif tracking-tight">
          PULSO ESTUDIANTIL
        </h1>
        <div className="flex items-center justify-center gap-2 text-lg mb-6">
          <Calendar className="w-5 h-5" />
          <span>Agosto 2025 | Volumen 1, Número 3</span>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-lg p-6 mb-8">
          <h2 className="text-4xl font-bold mb-3">
            Periodico Digital Literario
          </h2>
          <p className="text-xl opacity-90">
          En este número, Pulso Estudiantil analiza el realismo mágico como fenómeno literario.
Se presentan sus orígenes en la narrativa latinoamericana, sus principales exponentes y las formas en que lo fantástico se integra en la vida cotidiana.
          </p>
        </div>
      </div>

      {/* En Esta Edición ampliada */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
        <h3 className="text-2xl font-bold mb-4">Realismo mágico: su origen, contexto y proyección en la literatura latinoamericana.</h3>
        <p className="text-lg leading-relaxed">
        Un movimiento que combina lo cotidiano con lo fantástico, dejando huella en la narrativa universal
        </p>
      </div>
    </div>
  </div>
);

// Page 2 - Editorial
import React from "react";

const EditorialPage: React.FC = () => {
  return (
    <div className="flex gap-8 p-8">
      {/* Contenido principal */}
      <div className="flex-1 max-w-3xl">
        {/* Encabezado */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-primary mb-2 font-serif">
            Editorial
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </header>

        {/* Texto principal */}
        <div className="prose prose-lg max-w-none">
          <p className="text-xl leading-relaxed mb-6 text-foreground font-medium">
            Crónica de una muerte anunciada: Artículo que muestra sus
            características de una manera cruda y objetiva.
          </p>

          <p className="leading-relaxed mb-6 text-foreground">
            La obra maestra de Gabriel García Márquez, <i>Crónica de una muerte anunciada</i>, se distingue por su brutal
            honestidad y su estructura inusual, que la asemeja más a un reportaje
            periodístico que a una novela tradicional. Publicada en 1981, esta
            obra no solo narra los eventos que llevan al asesinato de Santiago
            Nasar, sino que disecciona la anatomía de un crimen colectivo,
            desnudando la hipocresía social y la inacción de un pueblo entero. La
            característica más sobresaliente del libro es su narrativa fragmentada
            y no lineal. Desde la primera línea, el lector sabe el desenlace.
          </p>

          <div className="bg-muted rounded-lg p-6 my-8">
            <p className="text-lg italic text-center text-foreground">
              "El día en que lo iban a matar, Santiago Nasar se levantó a las
              cinco y media de la mañana..."
            </p>
          </div>

          <p className="leading-relaxed mb-6 text-foreground">
            Este texto inicial no le resta intriga sino que la intensifica. La
            novela se convierte en una investigación forense, donde el narrador,
            un amigo del difunto, recopila testimonios, anécdotas y detalles para
            reconstruir lo sucedido. El suspense no reside en "quién lo hizo",
            sino en por qué nadie lo impidió.
          </p>

          <p className="leading-relaxed mb-6 text-foreground">
            El estilo literario de Márquez es excepcional, ya que muestra una
            narrativa que es a la vez cruda y poética. La obra es un retrato fiel
            a la realidad, donde se despoja de innecesariedades y se muestra lo
            ocurrido tal como es: sin adornos, solo hechos.
          </p>

          <p className="leading-relaxed text-foreground">
            El artículo es sin duda una muestra del excepcional estilo de
            Márquez; también es un reflejo social de la violencia por omisión y
            complicidad colectiva.
          </p>
        </div>
      </div>

      {/* Sidebar "Notas al Margen" */}
      <div className="w-72 relative">
        <div className="sticky top-20">
          <div className="bg-accent/20 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold mb-4 text-primary">
              Notas al Margen
            </h3>

            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-4">
                <p className="text-sm font-semibold text-foreground">Origen</p>
                <p className="text-xs text-muted-foreground">
                  “Editorial” viene del latín <i>editio</i>, que significa publicar o dar a conocer.
                </p>
              </div>

              <div className="border-l-4 border-secondary pl-4">
                <p className="text-sm font-semibold text-foreground">Función</p>
                <p className="text-xs text-muted-foreground">
                  Un editorial refleja la voz colectiva del periódico, no de un autor en particular.
                </p>
              </div>

              <div className="flex items-center gap-3 mt-4 text-muted-foreground">
                <Users className="w-5 h-5" />
                <span>Equipo Editorial • Pulso Estudiantil</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorialPage;

// Page3.tsx - Noticias Literarias
// Page 3 - Literary News with Sidebar
const NewsPage = () => (
  <div className="p-8 flex flex-col md:flex-row gap-8">
    {/* Main Content */}
    <div className="flex-1 space-y-8">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-bold text-primary mb-2 font-serif">Noticias Literarias</h1>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
      </header>

      {/* Main Story */}
      <Card className="p-6 bg-gradient-to-r from-literary-warm to-muted">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-8 h-8 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-3 text-foreground">El vuelo del gato</h2>
            <p className="text-lg text-muted-foreground mb-4">Fernando Butazzoni</p>
            <p className="leading-relaxed text-foreground">
              Obra excepcional que trata la violencia política y conflictos armados, además de las relaciones humanas entre los protagonistas y su entorno.
            </p>
          </div>
        </div>
      </Card>

      {/* Secondary Stories */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
              <Feather className="w-6 h-6 text-secondary-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">Aura</h3>
              <p className="text-sm text-muted-foreground">Carlos Fuentes</p>
            </div>
          </div>
          <p className="text-foreground leading-relaxed">
            Aura de Carlos Fuentes mezcla lo real con lo fantástico, mostrando la vida de Felipe Montero y la misteriosa Aura. La obra destaca por su atmósfera intensa y el simbolismo presente en cada detalle.
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Palette className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">La muerte de Artemio Cruz</h3>
              <p className="text-sm text-muted-foreground">Carlos Fuentes</p>
            </div>
          </div>
          <p className="text-foreground leading-relaxed">
          La muerte de Artemio Cruz de Carlos Fuentes narra los recuerdos de un hombre al borde de la muerte, explorando sus decisiones y ambiciones. La obra destaca por su crítica a la sociedad mexicana y la introspección de su protagonista.
          </p>
        </Card>
      </div>
    </div>

    {/* Sidebar */}
    <div className="w-72 sticky top-20 space-y-6">
      <Card className="p-6 bg-accent/20 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-primary">Datos Rápidos</h3>
        <ul className="list-disc list-inside text-foreground space-y-2 text-sm">
          <li>En 2025, se cumplen 100 años de la primera edición de un clásico latinoamericano.</li>
          <li>El premio Cervantes ha sido otorgado a 8 autores latinoamericanos.</li>
          <li>Aura fue publicada en 1962 y sigue siendo un referente del realismo mágico.</li>
          <li>Carlos Fuentes ganó múltiples premios internacionales por su narrativa innovadora.</li>
        </ul>
      </Card>
    </div>
  </div>
);

// Page 4 - Key Authors
const AuthorsPage = () => (
  <div className="p-8 space-y-12 overflow-y-auto">
    <header className="text-center mb-8">
      <h1 className="text-5xl font-bold text-primary mb-2 font-serif">Autores Clave</h1>
      <p className="text-xl text-muted-foreground">de la Literatura Latinoamericana</p>
      <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4"></div>
    </header>

    {/* === Gabriel García Márquez === */}
    <Card className="p-8 bg-gradient-to-r from-literary-warm via-background to-muted">
      <div className="grid md:grid-cols-3 gap-6 items-center">
        <div className="text-center">
          <img 
            src={authorsImage} 
            alt="Gabriel García Márquez" 
            className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg"
          />
        </div>
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-3 text-foreground">Gabriel García Márquez</h2>
          <p className="text-lg text-muted-foreground mb-4">(1927-2014)</p>
          <p className="leading-relaxed text-foreground mb-6">
            Gabriel García Márquez de Colombia y su novela Cien años de soledad hecha en 1967 es la obra más representativa del realismo mágico.
            En ella mezcla fantasía y mito con la vida diaria de la familia Buendía.
            García Márquez fue “uno de los principales autores del realismo mágico” y Cien años de soledad es “una de las más representativas de esta corriente literaria”.
            Este éxito sirvió para hacer extensivo el término de realismo mágico a toda la literatura latinoamericana posterior.
          </p>
        </div>
      </div>

      {/* Obras de Gabriel */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2 text-foreground">Cien Años de Soledad</h3>
          <p className="text-sm text-muted-foreground mb-3">(1967)</p>
          <p className="text-sm leading-relaxed text-foreground">
            Narra la historia de la familia Buendía y el pueblo ficticio de Macondo,
            a lo largo de siete generaciones, explorando temas como el tiempo, el amor,
            la soledad, la guerra, el destino y la historia de América Latina.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2 text-foreground">El Amor en los Tiempos del Cólera</h3>
          <p className="text-sm text-muted-foreground mb-3">(1985)</p>
          <p className="text-sm leading-relaxed text-foreground">
            Narra la historia de amor entre Florentino Ariza y Fermina Daza, desde su juventud hasta la vejez.
            Explora la persistencia del amor, incluso a través de adversidades y largos períodos de separación.
          </p>
        </Card>
      </div>
    </Card>

    {/* === Isabel Allende === */}
    <Card className="p-8 bg-gradient-to-r from-literary-warm via-background to-muted">
      <div className="grid md:grid-cols-3 gap-6 items-center">
        <div className="text-center">
          <img 
            src={isabelImage} 
            alt="Isabel Allende" 
            className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg"
          />
        </div>
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-3 text-foreground">Isabel Allende</h2>
          <p className="text-lg text-muted-foreground mb-4">(1942- )</p>
          <p className="leading-relaxed text-foreground mb-6">
            Isabel Allende de Chile comenzó con La casa de los espíritus hecha en 1982, la novela que es una saga familiar realista en la que se presentan hechos sobrenaturales como fantasmas y premoniciones.
            Generalmente sus obras —entre ellas Cuentos de Eva Luna— pasan por alto la historia y la cultura local y mezclan lo mágico con la historia.
            La casa de los espíritus y Cuentos de Eva luna “se consideran los símbolos fundamentales del realismo mágico” en la literatura latinoamericana.
            Allende hace uso del realismo mágico y habla de política y tradición desde un punto de vista de lo fantástico.
          </p>
        </div>
      </div>

      {/* Obras de Isabel */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2 text-foreground">La Casa de los Espíritus</h3>
          <p className="text-sm text-muted-foreground mb-3">(1982)</p>
          <p className="text-sm leading-relaxed text-foreground">
            Una saga familiar que combina elementos mágicos y políticos en Chile,
            explorando generaciones de una familia marcada por el amor, la tragedia y la lucha social.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2 text-foreground">Cuentos de Eva Luna</h3>
          <p className="text-sm text-muted-foreground mb-3">(1989)</p>
          <p className="text-sm leading-relaxed text-foreground">
            Una colección de relatos breves que entrelazan lo fantástico y lo cotidiano,
            donde personajes marginales y heroínas fuertes viven historias llenas de pasión y realismo mágico.
          </p>
        </Card>
      </div>
    </Card>

    {/* === Juan Rulfo === */}
    <Card className="p-8 bg-gradient-to-r from-literary-warm via-background to-muted">
      <div className="grid md:grid-cols-3 gap-6 items-center">
        <div className="text-center">
          <img 
            src={rulfoimage} 
            alt="Juan Rulfo" 
            className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg"
          />
        </div>
        <div className="md:col-span-2">
          <h2 className="text-3xl font-bold mb-3 text-foreground">Juan Rulfo</h2>
          <p className="text-lg text-muted-foreground mb-4">(1917-1986)</p>
          <p className="leading-relaxed text-foreground mb-6">
            Juan Rulfo de México es novelista y cuentista, creador de Pedro Páramo en el año 1955.
            El texto, con sus voces de fantasmas y paisajes hermosos, está en un pueblo que, aunque realista,
            yuxtapone varias formas narrativas de ruptura con el relato tradicional.
            Pedro Páramo es “considerada una de las que precedieron al boom latinoamericano” a causa de lo que el realismo mágico forma parte.
            Su estilo austero, poético y mágico ha influido en generaciones de escritores posteriores.
          </p>
        </div>
      </div>

      {/* Obras de Juan Rulfo */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2 text-foreground">Pedro Páramo</h3>
          <p className="text-sm text-muted-foreground mb-3">(1955)</p>
          <p className="text-sm leading-relaxed text-foreground">
            Una novela que mezcla el realismo con lo sobrenatural, narrando la llegada de un hombre al pueblo fantasma de Comala para buscar a su padre.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2 text-foreground">El Llano en Llamas</h3>
          <p className="text-sm text-muted-foreground mb-3">(1953)</p>
          <p className="text-sm leading-relaxed text-foreground">
            Una colección de cuentos ambientados en el México rural, retratando la dureza de la vida campesina con un estilo poético y realista.
          </p>
        </Card>
      </div>
    </Card>
  </div>
);


// Page 5 - Literary Movements
// Page 5 - Literary Movements
const MovementsPage = () => (
  <div className="p-8">
    <header className="text-center mb-8">
      <h1 className="text-5xl font-bold text-primary mb-2 font-serif">Movimientos Literarios</h1>
      <p className="text-xl text-muted-foreground">y Géneros de América Latina</p>
      <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4"></div>
    </header>

    <div className="space-y-8">
      {/* Timeline Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Línea de Tiempo Literaria</h2>
        <p className="text-muted-foreground">
          [Sugerencia: Diseño de línea de tiempo horizontal o vertical]
        </p>
      </div>

      {/* Main Movement */}
      <Card className="p-8 bg-gradient-to-br from-literary-warm to-muted relative overflow-hidden">
        <div className="absolute top-4 right-4">
          <img 
            src={magicalRealismImage} 
            alt="Realismo mágico" 
            className="w-32 h-32 object-cover rounded-lg shadow-lg"
          />
        </div>
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-foreground">Realismo Mágico</h3>
              <p className="text-lg text-muted-foreground">Mitad del siglo XX – Presente</p>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-foreground mb-4">
            El realismo mágico es una corriente literaria nacida en América Latina durante la mitad del siglo XX, vinculada al vanguardismo. 
            Se caracteriza por mostrar lo irreal o fantástico como algo habitual en la vida de los personajes. 
            El narrador relata sucesos extraordinarios —fantasmas, poderes mágicos como volar o leer la mente— con naturalidad, 
            sin sorpresa, haciendo que lo fantástico parezca trivial.
          </p>
          <p className="text-lg leading-relaxed text-foreground mb-4">
            Entre sus rasgos comunes destacan la narración impasible ante lo sobrenatural, 
            la consistencia descriptiva de lo mágico, las descripciones detalladas de paisajes y emociones, 
            y el uso de la cultura popular como parte central de la narración.
          </p>
          <div className="bg-white/50 p-4 rounded-lg">
            <p className="font-semibold text-foreground">Características principales:</p>
            <ul className="list-disc list-inside text-foreground mt-2">
              <li>Narrador impasible</li>
              <li>Lo fantástico presentado como natural</li>
              <li>Elementos mágicos aceptados sin explicación</li>
              <li>Personajes que viven lo mágico sin asombro</li>
              <li>Entornos realistas con detalles maravillosos</li>
              <li>Enfoque sensorial y cultural</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Other Movements */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-secondary-foreground" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Literatura Indígena</h3>
              <p className="text-sm text-muted-foreground">Ancestral - Presente</p>
            </div>
          </div>
          <p className="leading-relaxed text-foreground mb-4">
            Expresión literaria de los pueblos originarios de América Latina, transmitida oralmente 
            durante siglos y posteriormente recopilada en textos. Sus relatos integran cosmovisiones, 
            mitos, leyendas y tradiciones culturales propias, funcionando como memoria viva de la identidad ancestral.
          </p>
          <div className="bg-muted p-3 rounded">
            <p className="text-sm font-semibold text-foreground">Elementos clave:</p>
            <p className="text-sm text-foreground mt-1">
              Mitos y leyendas, cosmovisión espiritual, oralidad, y fuerte vínculo con la naturaleza.
            </p>
          </div>
          <div className="mt-4 text-xs text-muted-foreground">
            
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Boom Latinoamericano</h3>
              <p className="text-sm text-muted-foreground">1960s - 1970s</p>
            </div>
          </div>
          <p className="leading-relaxed text-foreground mb-4">
            Movimiento literario que proyectó a nivel internacional a autores latinoamericanos 
            como Gabriel García Márquez, Mario Vargas Llosa, Julio Cortázar y Carlos Fuentes. 
            Se caracterizó por la experimentación narrativa, el realismo mágico y la exploración 
            de temas políticos y sociales.
          </p>
          <div className="bg-muted p-3 rounded">
            <p className="text-sm font-semibold text-foreground">Impacto mundial:</p>
            <p className="text-sm text-foreground mt-1">
              Internacionalizó la literatura latinoamericana y consolidó su identidad cultural en el panorama global.
            </p>
          </div>
          <div className="mt-4 text-xs text-muted-foreground">
            
          </div>
        </Card>
      </div>

      {/* Timeline Suggestion */}
    </div>
  </div>
);


// Page 6 - Culture and Literature
// Page 6 - Cultura y Realismo Mágico
const CulturePage = () => (
  <div className="p-8">
    <header className="text-center mb-8">
      <h1 className="text-5xl font-bold text-primary mb-2 font-serif">Cultura y Literatura</h1>
      <p className="text-xl text-muted-foreground">Realismo Mágico y Tradición Latinoamericana</p>
      <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4"></div>
    </header>

    <div className="grid md:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="md:col-span-2 space-y-6">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Film className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold text-foreground">Mitos y Leyendas</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="leading-relaxed text-foreground mb-4">
                El realismo mágico va de la mano con las raíces culturales de Latinoamérica: mitos, leyendas, creencias y espiritualidades se entrelazan con la narrativa cotidiana.
              </p>
              <p className="leading-relaxed text-foreground">
                Muchos autores usan estos elementos vernáculos para reflexionar sobre temas contemporáneos. Por ejemplo, "Cien años de soledad" se inscribe en gran parte dentro de los mitos colombianos, conectando la historia de la familia Buendía con tradiciones locales.
              </p>
            </div>
            <div className="text-center">
              <img 
                src={cultureImage} 
                alt="Mitos y Leyendas" 
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
              <p className="text-xs text-muted-foreground mt-2">
              
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-8 h-8 text-secondary" />
            <h2 className="text-3xl font-bold text-foreground">Creencias y Folclore</h2>
          </div>
          <p className="leading-relaxed text-foreground mb-4">
            Las creencias populares, como la presencia de fantasmas o la santería, se presentan como naturales dentro de la vida diaria en la literatura de realismo mágico. Esto permite que lo extraordinario conviva con lo ordinario.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-bold text-foreground mb-2">Costumbres y Tradiciones</h4>
              <p className="text-sm text-foreground">
                La narrativa difunde la cultura latinoamericana mostrando la historia colectiva, la espiritualidad y los mitos a través de la literatura.
              </p>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-bold text-foreground mb-2">Espacios y Elementos Fantásticos</h4>
              <p className="text-sm text-foreground">
                Espacios realistas se mezclan con detalles fantásticos que se presentan sin explicación, creando un mundo donde lo mágico parece cotidiano.
              </p>
            </div>
          </div>
          <div className="mt-4 text-xs text-muted-foreground">
           
          </div>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <Card className="p-6 bg-accent/10">
          <h3 className="text-xl font-bold mb-4 text-foreground">Datos Curiosos</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <p className="text-sm font-semibold text-foreground">Mitología Viva</p>
              <p className="text-xs text-muted-foreground">
                Los mitos y leyendas se presentan como parte de la vida cotidiana en la narrativa latinoamericana.
              </p>
            </div>
            <div className="border-l-4 border-secondary pl-4">
              <p className="text-sm font-semibold text-foreground">Creencias Espirituales</p>
              <p className="text-xs text-muted-foreground">
                Elementos como fantasmas, magia y rituales se aceptan naturalmente dentro de los relatos.
              </p>
            </div>
            <div className="border-l-4 border-accent pl-4">
              <p className="text-sm font-semibold text-foreground">Identidad Cultural</p>
              <p className="text-xs text-muted-foreground">
                A través del realismo mágico, se transmiten las costumbres y tradiciones de Latinoamérica.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold mb-4 text-foreground">Próximos Eventos</h3>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
                15
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Exposición "Todo se sabe: el cuento de la creación de Gabo"</p>
                <p className="text-xs text-muted-foreground">Desde el 23 de abril de 2025</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-secondary-foreground font-bold">
                22
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Festival de la Luz de Antigua 2025</p>
                <p className="text-xs text-muted-foreground">18 y 19 de julio de 2025</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

// Page 7 - Creative Section
const CreativePage = () => (
  <div className="p-8">
    <header className="text-center mb-8">
      <h1 className="text-5xl font-bold text-primary mb-2 font-serif">Sección Creativa</h1>
      <p className="text-xl text-muted-foreground">Espacio Libre para la Imaginación</p>
      <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4"></div>
    </header>

    <div className="space-y-8">
      {/* Short Story Section */}
      <Card className="p-8 bg-gradient-to-br from-literary-warm to-muted">
        <div className="flex items-center gap-3 mb-6">
          <Feather className="w-8 h-8 text-primary" />
          <h2 className="text-3xl font-bold text-foreground">Cuento Breve</h2>
        </div>
        <div className="max-w-3xl">
          <h3 className="text-2xl font-bold mb-4 text-foreground">"Como agua para chocolate"</h3>
          <p className="text-sm text-muted-foreground mb-6">Por: Laura Esquivel</p>
          
          <div className="prose prose-lg max-w-none">
            <p className="leading-relaxed text-foreground mb-4">
              Como agua para chocolate de Laura Esquivel: En esta novela, la protagonista, Tita, cocina sus emociones. Los sentimientos intensos que ella tiene se transmiten a quienes comen sus platillos. Por ejemplo, su pena provoca que los invitados a una boda lloren desconsoladamente al probar su pastel, lo que demuestra cómo lo mágico (los sentimientos en la comida) se integra en la vida diaria de la familia.



            </p>
            <p className="leading-relaxed text-foreground mb-4">
              
            </p>
            <div className="bg-white/50 p-4 rounded-lg my-6">
              <p className="text-lg italic text-center text-foreground">
                "Lo malo de llorar cuando uno pica cebolla no es el simple hecho de llorar, sino que a veces uno empieza, como quien dice, se pica, y ya no puede parar. No sé si a ustedes les ha pasado pero a mí la mera verdad sí. Infinidad de veces. Mamá decía que era porque yo soy igual de sensible a la cebolla que Tita, mi tía abuela."
              </p>
            </div>
            <p className="leading-relaxed text-foreground">
              Este texto es una muestra de cómo la autora Laura Esquivel utiliza la cocina como un elemento mágico para expresar sus sentimientos.
            </p>
          </div>
        </div>
      </Card>

      {/* Poetry Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="w-6 h-6 text-accent" />
            <h3 className="text-2xl font-bold text-foreground">Poesía</h3>
          </div>
          <div className="text-center">
            <h4 className="text-xl font-bold mb-4 text-foreground">"Si alguien llama a tu puerta"</h4>
            <div className="space-y-3 text-foreground">
              <p className="italic">Si alguien llama a tu puerta, amiga mía,
y algo en tu sangre late y no reposa,</p>
              <p className="italic">y en tu tallo de agua, temblorosa,
la fuente es una líquida de armonía.</p>
              <p className="italic">Si alguien llama a tu puerta y todavía
te sobra tiempo para ser hermosa,</p>
              <p className="italic">Si alguien llama a tu puerta y todavía
te sobra tiempo para ser hermosa,</p>
              <br />
              <p className="italic">Si alguien llama a tu puerta una mañana
sonora de palomas y campanas,</p>
              <p className="italic">y aún crees en el dolor y en la poesía,</p>
              <p className="italic">Si aún la vida es verdad y el verso existe.
Si alguien llama a tu puerta y estás triste,</p>
              <p className="italic">abre, que es el amor, amiga mía.</p>
            </div>
            <p className="text-sm text-muted-foreground mt-4">— Gabriel Garcia Marquez</p>
          </div>
        </Card>

        
      </div>

      {/* Comic Strip Placeholder */}
      
    </div>
  </div>
);

// Page 8 - Recommendations
const RecommendationsPage = () => (
  <div className="flex gap-8 p-8">
    {/* Main Content */}
    <div className="flex-1 max-w-3xl">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-bold text-primary mb-2 font-serif">Recomendaciones Literarias</h1>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
      </header>

      <div className="space-y-8">
        {/* Book Recommendation 1 */}
        <Card className="p-6 bg-gradient-to-r from-literary-warm to-muted">
          <h2 className="text-3xl font-bold mb-3 text-foreground">Cien Años de Soledad</h2>
          <p className="text-sm text-muted-foreground mb-4">Gabriel García Márquez (1967)</p>
          <p className="leading-relaxed text-foreground">
            La obra maestra del realismo mágico, perfecta para adentrarse en el universo de Macondo y comprender la esencia de la narrativa latinoamericana.
          </p>
        </Card>

        {/* Book Recommendation 2 */}
        <Card className="p-6 bg-gradient-to-r from-muted to-literary-warm">
          <h2 className="text-3xl font-bold mb-3 text-foreground">La Casa de los Espíritus</h2>
          <p className="text-sm text-muted-foreground mb-4">Isabel Allende (1982)</p>
          <p className="leading-relaxed text-foreground">
            Una saga familiar que combina elementos mágicos con hechos históricos, explorando la política y la tradición chilena a través del realismo mágico.
          </p>
        </Card>

        {/* Book Recommendation 3 */}
        <Card className="p-6 bg-gradient-to-r from-literary-warm to-muted">
          <h2 className="text-3xl font-bold mb-3 text-foreground">Pedro Páramo</h2>
          <p className="text-sm text-muted-foreground mb-4">Juan Rulfo (1955)</p>
          <p className="leading-relaxed text-foreground">
            Una novela breve pero intensa, donde lo real y lo sobrenatural se mezclan para crear un pueblo lleno de voces y misterios que marcaron la narrativa mexicana.
          </p>
        </Card>

        {/* Optional Recommendations */}
        <div className="bg-muted rounded-lg p-6">
          <h3 className="text-xl font-bold mb-3 text-foreground">Otras Lecturas Sugeridas</h3>
          <ul className="list-disc list-inside text-foreground space-y-2">
            <li>Aura — Carlos Fuentes</li>
            <li>El Llano en llamas — Juan Rulfo</li>
            <li>Como agua para chocolate — Laura Esquivel</li>
            <li>Crónica de una muerte anunciada — Gabriel García Márquez</li>
          </ul>
        </div>
      </div>
    </div>

    {/* Sidebar */}
    <div className="w-72 relative">
      <div className="sticky top-20">
        <div className="bg-accent/20 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-primary">Notas al Margen</h3>

          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <p className="text-sm font-semibold text-foreground">Tip de Lectura</p>
              <p className="text-xs text-muted-foreground">
                Leer en orden cronológico de publicación ayuda a entender la evolución del realismo mágico.
              </p>
            </div>

            <div className="border-l-4 border-secondary pl-4">
              <p className="text-sm font-semibold text-foreground">Enfoque</p>
              <p className="text-xs text-muted-foreground">
                Presta atención a cómo cada autor mezcla lo cotidiano con lo extraordinario.
              </p>
            </div>

            <div className="flex items-center gap-3 mt-4 text-muted-foreground">
              <BookOpen className="w-5 h-5" />
              <span>Selección del Equipo Editorial • Pulso Estudiantil</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

