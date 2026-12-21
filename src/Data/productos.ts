type Producto = {
  id: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  precio: string;
  icono: string;
  color: string;
};

export const productos: Producto[] = [
  {
    id: "sombrero-paja-toquilla",
    categoria: "Sombreros",
    nombre: "Sombrero de paja toquilla",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    precio: "$45.00",
    icono: "👒",
    color: "#F4E7C9"
  },
  {
    id: "jarron-ceramica",
    categoria: "Cerámica",
    nombre: "Jarrón de cerámica",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    precio: "$28.50",
    icono: "🏺",
    color: "#E9F0ED"
  },
  {
    id: "aretes-filigrana",
    categoria: "Joyería",
    nombre: "Aretes de filigrana",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    precio: "$35.00",
    icono: "📿",
    color: "#F1EDF5"
  },
  {
    id: "macana-gualaceo",
    categoria: "Textiles",
    nombre: "Macana de Gualaceo",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    precio: "$60.00",
    icono: "🧣",
    color: "#F9EAE4"
  },
  {
    id: "taza-barro",
    categoria: "Cerámica",
    nombre: "Taza de barro",
    descripcion: "Ideal para el café de la mañana o un agua de pitimas.",
    precio: "$8.75",
    icono: "☕",
    color: "#F4E7C9"
  },
  {
    id: "bolso-paja",
    categoria: "Accesorios",
    nombre: "Bolso de paja",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    precio: "$22.00",
    icono: "👜",
    color: "#EDF1E4"
  },
  {
    id: "figura-madera",
    categoria: "Madera",
    nombre: "Figura tallada en madera",
    descripcion: "Figura artesanal tallada y pulida a mano.",
    precio: "$18.00",
    icono: "🪵",
    color: "#E9DFD0"
  },
  {
    id: "alfombra-artesanal",
    categoria: "Textiles",
    nombre: "Alfombra artesanal",
    descripcion: "Alfombra tejida a mano con diseños tradicionales.",
    precio: "$38.00",
    icono: "🧶",
    color: "#F3E5D8"
  },
  {
    id: "chocolate-artesanal",
    categoria: "Alimentos",
    nombre: "Chocolate artesanal",
    descripcion: "Chocolate ecuatoriano elaborado con cacao fino de aroma.",
    precio: "$12.50",
    icono: "🍫",
    color: "#EAD9D0"
  }
];
