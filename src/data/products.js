// Catálogo simulado de TechMarket. Nombres, precios y categorías tomados de los
// wireframes (Laptop Pro 14, Smartphone X, Audífonos Air, Monitor Ultra 27,
// Teclado Mecánico, Mouse Pro) y de los filtros definidos (marcas Nova, Orbit, Sonic, Pixel).

export const CATEGORIES = [
  { id: 'audifonos', name: 'Audífonos', icon: 'Headphones' },
  { id: 'teclados', name: 'Teclados', icon: 'Keyboard' },
  { id: 'mouse', name: 'Mouse', icon: 'Mouse' },
  { id: 'accesorios', name: 'Accesorios', icon: 'Cable' },
  { id: 'computadoras', name: 'Computadoras', icon: 'Laptop' },
  { id: 'moviles', name: 'Móviles', icon: 'Smartphone' },
  { id: 'monitores', name: 'Monitores', icon: 'Monitor' },
]

export const BRANDS = ['Nova', 'Orbit', 'Sonic', 'Pixel']

const W = { '1': '1 año', '2': '2 años' }

export const PRODUCTS = [
  // Computadoras
  { id: 'laptop-pro-14', name: 'Laptop Pro 14', category: 'computadoras', brand: 'Nova', price: 4599, badges: ['Más vendido'], stock: 8, added: 3, relevance: 100, tone: '#0B1B3B',
    desc: 'Rendimiento profesional en un formato ligero. Diseñada para productividad, creatividad y movilidad durante todo el día.',
    specs: { Procesador: '8 núcleos / 4.2 GHz', Memoria: '16 GB RAM', Almacenamiento: '512 GB SSD', Pantalla: '14" IPS 2.5K', 'Sistema operativo': 'OS Pro', Batería: 'Hasta 14 h' }, warranty: W[2] },
  { id: 'laptop-air-13', name: 'Laptop Air 13', category: 'computadoras', brand: 'Orbit', price: 3299, badges: ['Nuevo'], stock: 12, added: 30, relevance: 82, tone: '#475569',
    desc: 'Ultradelgada y silenciosa, ideal para clases, trabajo remoto y estudio en cualquier lugar.',
    specs: { Procesador: '6 núcleos / 3.8 GHz', Memoria: '8 GB RAM', Almacenamiento: '256 GB SSD', Pantalla: '13" FHD', 'Sistema operativo': 'OS Pro', Batería: 'Hasta 12 h' }, warranty: W[1] },
  { id: 'pc-gamer-x', name: 'PC Gamer X', category: 'computadoras', brand: 'Pixel', price: 5899, badges: [], stock: 4, added: 12, relevance: 70, tone: '#1D4ED8',
    desc: 'Torre gamer con refrigeración líquida e iluminación RGB para juegos exigentes y edición de video.',
    specs: { Procesador: '12 núcleos / 5.0 GHz', Memoria: '32 GB RAM', Almacenamiento: '1 TB SSD', Gráficos: '12 GB GDDR6', 'Sistema operativo': 'OS Pro' }, warranty: W[2] },
  // Móviles
  { id: 'smartphone-x', name: 'Smartphone X', category: 'moviles', brand: 'Orbit', price: 2899, badges: ['Nuevo'], stock: 15, added: 28, relevance: 95, tone: '#0B1B3B',
    desc: 'Pantalla OLED de 6.5", triple cámara y batería para todo el día.',
    specs: { Procesador: '8 núcleos / 3.2 GHz', Memoria: '12 GB RAM', Almacenamiento: '256 GB', Pantalla: '6.5" OLED 120 Hz', Cámara: '50 + 12 + 8 MP', Batería: '5000 mAh' }, warranty: W[1] },
  { id: 'smartphone-lite', name: 'Smartphone Lite', category: 'moviles', brand: 'Nova', price: 1199, oldPrice: 1399, badges: ['Oferta'], stock: 20, added: 9, relevance: 76, tone: '#22D3EE',
    desc: 'Lo esencial a buen precio: buena cámara, batería duradera y pantalla amplia.',
    specs: { Procesador: '8 núcleos / 2.4 GHz', Memoria: '6 GB RAM', Almacenamiento: '128 GB', Pantalla: '6.6" FHD+', Cámara: '48 MP', Batería: '5000 mAh' }, warranty: W[1] },
  { id: 'tablet-tab-11', name: 'Tablet Tab 11', category: 'moviles', brand: 'Sonic', price: 1699, badges: [], stock: 7, added: 15, relevance: 60, tone: '#475569',
    desc: 'Tablet de 11" para lectura, clases virtuales y entretenimiento.',
    specs: { Procesador: '8 núcleos / 2.8 GHz', Memoria: '8 GB RAM', Almacenamiento: '128 GB', Pantalla: '11" 2K', Batería: '8000 mAh' }, warranty: W[1] },
  // Audífonos
  { id: 'audifonos-air', name: 'Audífonos Air', category: 'audifonos', brand: 'Sonic', price: 599, badges: ['Más vendido'], stock: 25, added: 6, relevance: 98, tone: '#0B1B3B',
    desc: 'Inalámbricos con cancelación de ruido y micrófono doble para clases y llamadas nítidas.',
    specs: { Tipo: 'Over-ear inalámbrico', Conexión: 'Bluetooth 5.3', Micrófono: 'Sí, doble', Batería: 'Hasta 30 h', Cancelación: 'Activa (ANC)' }, warranty: W[1] },
  { id: 'audifonos-study-mic', name: 'Audífonos Study Mic', category: 'audifonos', brand: 'Nova', price: 149, oldPrice: 189, badges: ['Oferta'], stock: 40, added: 18, relevance: 88, tone: '#1D4ED8',
    desc: 'Livianos, con micrófono incorporado. Pensados para clases virtuales y estudio.',
    specs: { Tipo: 'On-ear', Conexión: 'USB-C / 3.5 mm', Micrófono: 'Sí, con cancelación', Batería: 'No aplica (cable)', Cancelación: 'Pasiva' }, warranty: W[1] },
  { id: 'audifonos-gamer-71', name: 'Audífonos Gamer 7.1', category: 'audifonos', brand: 'Pixel', price: 329, badges: [], stock: 10, added: 22, relevance: 74, tone: '#22D3EE',
    desc: 'Sonido envolvente 7.1 y micrófono desmontable para juegos competitivos.',
    specs: { Tipo: 'Over-ear', Conexión: 'USB / 3.5 mm', Micrófono: 'Sí, desmontable', Batería: 'No aplica (cable)', Cancelación: 'Pasiva' }, warranty: W[2] },
  { id: 'earbuds-mini', name: 'Earbuds Mini', category: 'audifonos', brand: 'Orbit', price: 249, badges: ['Nuevo'], stock: 0, added: 29, relevance: 66, tone: '#475569',
    desc: 'Intraurales compactos con estuche de carga y control táctil.',
    specs: { Tipo: 'In-ear inalámbrico', Conexión: 'Bluetooth 5.3', Micrófono: 'Sí', Batería: 'Hasta 24 h con estuche', Cancelación: 'Pasiva' }, warranty: W[1] },
  // Teclados
  { id: 'teclado-mecanico', name: 'Teclado Mecánico', category: 'teclados', brand: 'Pixel', price: 329, badges: ['Más vendido'], stock: 14, added: 10, relevance: 92, tone: '#0B1B3B',
    desc: 'Switches mecánicos táctiles, retroiluminación RGB y formato TKL compacto.',
    specs: { Formato: 'TKL (sin numérico)', Switches: 'Mecánicos táctiles', Conexión: 'USB-C', Iluminación: 'RGB', Distribución: 'Español latino' }, warranty: W[2] },
  { id: 'teclado-ergo', name: 'Teclado Ergo', category: 'teclados', brand: 'Nova', price: 279, badges: [], stock: 9, added: 14, relevance: 71, tone: '#475569',
    desc: 'Diseño ergonómico con reposamuñecas para largas jornadas de trabajo.',
    specs: { Formato: 'Completo ergonómico', Switches: 'Membrana silenciosa', Conexión: 'Inalámbrico 2.4 GHz', Iluminación: 'No', Distribución: 'Español latino' }, warranty: W[1] },
  { id: 'teclado-slim', name: 'Teclado Slim', category: 'teclados', brand: 'Orbit', price: 129, oldPrice: 159, badges: ['Oferta'], stock: 30, added: 5, relevance: 64, tone: '#1D4ED8',
    desc: 'Teclado delgado y silencioso, se conecta hasta con tres equipos.',
    specs: { Formato: 'Compacto', Switches: 'Tijera', Conexión: 'Bluetooth multi-dispositivo', Iluminación: 'No', Distribución: 'Español latino' }, warranty: W[1] },
  { id: 'teclado-gamer-pro', name: 'Teclado Gamer Pro', category: 'teclados', brand: 'Sonic', price: 459, badges: ['Nuevo'], stock: 6, added: 27, relevance: 68, tone: '#22D3EE',
    desc: 'Teclado completo con rueda multimedia, macros y switches lineales rápidos.',
    specs: { Formato: 'Completo', Switches: 'Mecánicos lineales', Conexión: 'USB-C', Iluminación: 'RGB por tecla', Distribución: 'Español latino' }, warranty: W[2] },
  // Mouse
  { id: 'mouse-pro', name: 'Mouse Pro', category: 'mouse', brand: 'Nova', price: 249, badges: [], stock: 18, added: 11, relevance: 90, tone: '#0B1B3B',
    desc: 'Mouse inalámbrico de precisión con sensor de 16 000 DPI y batería recargable.',
    specs: { Sensor: '16 000 DPI', Conexión: 'Inalámbrico 2.4 GHz + Bluetooth', Botones: '7 programables', Peso: '75 g', Batería: 'Hasta 70 h' }, warranty: W[2] },
  { id: 'mouse-inalambrico-go', name: 'Mouse Inalámbrico Go', category: 'mouse', brand: 'Orbit', price: 69, oldPrice: 89, badges: ['Oferta'], stock: 50, added: 4, relevance: 86, tone: '#1D4ED8',
    desc: 'Compacto y silencioso, ideal para llevar con la laptop a clases.',
    specs: { Sensor: '1 600 DPI', Conexión: 'Inalámbrico 2.4 GHz', Botones: '3', Peso: '60 g', Batería: 'Pila AA (12 meses)' }, warranty: W[1] },
  { id: 'mouse-gamer-rgb', name: 'Mouse Gamer RGB', category: 'mouse', brand: 'Pixel', price: 189, badges: ['Más vendido'], stock: 22, added: 16, relevance: 80, tone: '#22D3EE',
    desc: 'Sensor óptico de alta velocidad, iluminación RGB y agarre texturizado.',
    specs: { Sensor: '12 000 DPI', Conexión: 'USB', Botones: '6 programables', Peso: '85 g', Batería: 'No aplica (cable)' }, warranty: W[2] },
  { id: 'mouse-vertical', name: 'Mouse Vertical', category: 'mouse', brand: 'Sonic', price: 139, badges: ['Nuevo'], stock: 11, added: 26, relevance: 58, tone: '#475569',
    desc: 'Agarre vertical que reduce la tensión de la muñeca en el teletrabajo.',
    specs: { Sensor: '4 000 DPI', Conexión: 'Inalámbrico 2.4 GHz', Botones: '6', Peso: '110 g', Batería: 'Recargable USB-C' }, warranty: W[1] },
  // Monitores
  { id: 'monitor-ultra-27', name: 'Monitor Ultra 27', category: 'monitores', brand: 'Orbit', price: 1499, badges: ['Más vendido'], stock: 9, added: 8, relevance: 94, tone: '#0B1B3B',
    desc: 'Monitor QHD de 27" con colores precisos para trabajo, diseño y juego.',
    specs: { Pantalla: '27" IPS', Resolución: '2560 × 1440 (QHD)', Frecuencia: '144 Hz', Conexiones: 'HDMI, DisplayPort, USB-C', Ajuste: 'Altura e inclinación' }, warranty: W[2] },
  { id: 'monitor-office-24', name: 'Monitor Office 24', category: 'monitores', brand: 'Nova', price: 649, oldPrice: 749, badges: ['Oferta'], stock: 16, added: 13, relevance: 78, tone: '#475569',
    desc: 'Pantalla Full HD con filtro de luz azul para largas jornadas.',
    specs: { Pantalla: '24" IPS', Resolución: '1920 × 1080 (FHD)', Frecuencia: '75 Hz', Conexiones: 'HDMI, VGA', Ajuste: 'Inclinación' }, warranty: W[1] },
  { id: 'monitor-gamer-32', name: 'Monitor Gamer 32', category: 'monitores', brand: 'Pixel', price: 1899, badges: ['Nuevo'], stock: 5, added: 25, relevance: 69, tone: '#1D4ED8',
    desc: 'Curvo de 32" a 165 Hz para una inmersión total en tus juegos.',
    specs: { Pantalla: '32" VA curvo', Resolución: '2560 × 1440 (QHD)', Frecuencia: '165 Hz', Conexiones: 'HDMI, DisplayPort', Ajuste: 'Inclinación' }, warranty: W[2] },
  // Accesorios
  { id: 'hub-usb-c-7en1', name: 'Hub USB-C 7 en 1', category: 'accesorios', brand: 'Orbit', price: 159, badges: [], stock: 35, added: 7, relevance: 84, tone: '#475569',
    desc: 'Amplía tu laptop con HDMI 4K, USB 3.0, lector de tarjetas y carga de 100 W.',
    specs: { Puertos: 'HDMI, 3× USB-A, USB-C PD, SD, microSD', Carga: '100 W', Compatibilidad: 'Laptops y tablets USB-C' }, warranty: W[1] },
  { id: 'soporte-laptop', name: 'Soporte para Laptop', category: 'accesorios', brand: 'Nova', price: 99, oldPrice: 129, badges: ['Oferta'], stock: 28, added: 2, relevance: 62, tone: '#1D4ED8',
    desc: 'Soporte de aluminio regulable que eleva la pantalla a la altura de los ojos.',
    specs: { Material: 'Aluminio', Altura: '6 niveles', Compatibilidad: 'Laptops de 10" a 17"' }, warranty: W[1] },
  { id: 'webcam-hd', name: 'Webcam HD', category: 'accesorios', brand: 'Sonic', price: 199, badges: ['Nuevo'], stock: 13, added: 24, relevance: 72, tone: '#0B1B3B',
    desc: 'Cámara Full HD con micrófono y enfoque automático para clases y reuniones.',
    specs: { Resolución: '1080p 30 fps', Micrófono: 'Sí, estéreo', Conexión: 'USB', Compatibilidad: 'Windows, macOS' }, warranty: W[1] },
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)
export const getCategory = (id) => CATEGORIES.find((c) => c.id === id)
export const countByCategory = (id) => PRODUCTS.filter((p) => p.category === id).length
export const formatPrice = (n) => 'S/ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
