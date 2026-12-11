const productos = [
  {
    id: 'gabardina-siena',
    nombre: 'Gabardina Siena',
    categoria: 'Abrigos',
    etiqueta: 'Edición limitada',
    precio: '$ 248',
    imagen:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
    alt: 'Look de pasarela en tonos tierra',
  },
  {
    id: 'vestido-lune',
    nombre: 'Vestido Lune',
    categoria: 'Vestidos',
    etiqueta: 'Nuevo',
    precio: '$ 186',
    imagen:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    alt: 'Vestido de silueta fluida en exterior',
  },
  {
    id: 'camisa-alba',
    nombre: 'Camisa Alba',
    categoria: 'Esenciales',
    etiqueta: 'Algodón orgánico',
    precio: '$ 92',
    imagen:
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85',
    alt: 'Camisa minimalista de corte amplio',
  },
  {
    id: 'abrigo-no-04',
    nombre: 'Abrigo Nº 04',
    categoria: 'Abrigos',
    etiqueta: 'Pieza de autor',
    precio: '$ 320',
    imagen:
      'https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=900&q=85',
    alt: 'Abrigo de invierno en tonos neutros',
  },
];

function listar() {
  return productos;
}

module.exports = {
  listar,
};
