/* VARAL PROJECT — catálogo
   Datos reales de la tienda Shopify (varalproject.com). Los IDs de variante
   permiten enviar el carrito directamente al checkout de Shopify. */

const CDN = 'https://cdn.shopify.com/s/files/1/1124/7714/3378/files/';
const STORE = 'https://varalproject.com';

const img = (file, w = 900) => `${CDN}${file}${file.includes('?') ? '&' : '?'}width=${w}`;

const SWATCH = {
  'Negro': '#151413',
  'Blanco': '#F1EEE8',
  'Azul Cielo': '#B7CBE3',
  'Azul Marino': '#1E2840',
  'Gris Claro': '#CFCFCB',
  'Amarillo': '#E9C977',
  'Azul Eléctrico': '#4B4FD4',
  'Azul Índigo': '#2D4263',
  'Verde Oscuro': '#1F4636',
  'Verde oscuro': '#1F4636'
};

/* sizes(ids): ids en el orden de `sizes` del producto */
const PRODUCTS = [
  {
    handle: 'origin-tee',
    name: 'Origin Tee',
    line: 'Origin',
    type: 'Camiseta',
    cat: 'camisetas',
    price: 34,
    fit: 'Boxy',
    symbol: 'YHWH',
    symbolName: 'El Nombre',
    numeral: 'I',
    short: 'El nombre divino en hebreo. La raíz de la fe, en el centro de todo.',
    description: 'ORIGIN gira en torno a YHWH, el nombre divino en hebreo. Una referencia a la raíz de la fe y a aquello que permanece en el centro de todo.',
    fabric: [
      'Algodón peinado de 240 g/m²',
      'Silueta boxy de proporciones amplias',
      'Hombros caídos y corte cuadrado',
      'Caída estructurada, con cuerpo'
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Azul Cielo', ids: [55473189060946, 55473189093714, 55473189126482, 55473189159250, 55473189192018],
        images: ['Mannequin_Image21.png?v=1794865169', 'store-1794747667165-6175843030.png?v=1794865198', 'Gemini_Generated_Image_9rnrll9rnrll9rnr.jpg?v=1795629006', 'Gemini_Generated_Image_qw91ytqw91ytqw91.jpg?v=1795899915'] },
      { name: 'Negro', ids: [55473188897106, 55473188929874, 55473188962642, 55473188995410, 55473189028178],
        images: ['Mannequin_Image24.png?v=1794864332', 'store-1794747667165-4317913880.png?v=1794864617', 'Gemini_Generated_Image_vlqnqovlqnqovlqn.jpg?v=1795900024', 'Gemini_Generated_Image_rbjertrbjertrbje.jpg?v=1795899879'] },
      { name: 'Blanco', ids: [55473188733266, 55473188766034, 55473188798802, 55473188831570, 55473188864338],
        images: ['Mannequin_Image2.png?v=1794864662', 'store-1794747667164-1156294683.png?v=1794865130', 'Gemini_Generated_Image_tx08xmtx08xmtx08.jpg?v=1795899997', 'Gemini_Generated_Image_xvhot9xvhot9xvho.jpg?v=1795899780'] }
    ]
  },
  {
    handle: 'essence-tee',
    name: 'Essence Tee',
    line: 'Essence',
    type: 'Camiseta',
    cat: 'camisetas',
    price: 29,
    fit: 'Regular',
    symbol: 'Corona',
    symbolName: 'La corona de espinas',
    numeral: 'II',
    short: 'La corona de espinas. Memoria del sacrificio, presente en lo cotidiano.',
    description: 'ESSENCE parte de uno de los símbolos más reconocibles de la Pasión de Cristo: la corona de espinas. Un diseño que invita a recordar el sacrificio de Jesús y el significado que permanece más allá de un momento concreto.',
    fabric: [
      'Corte regular',
      'Prenda esencial y versátil',
      'Diseño sobrio, el significado en el centro'
    ],
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Negro', ids: [55582951506258, 55582951604562, 55582951702866, 55582951801170, 55582951899474, 55582951997778, 55582952096082],
        images: ['Mannequin_Image4_da9f13a3-e117-48ee-8cd3-117c2ee862f7.png?v=1795448059', 'Mannequin_Image1_64c9f056-24d5-47b9-b54b-01f3b0a14d2a.png?v=1795448094'] },
      { name: 'Blanco', ids: [55582951276882, 55582951309650, 55582951342418, 55582951375186, 55582951407954, 55582951440722, 55582951473490],
        images: ['Mannequin_Image27.png?v=1795447951', 'store-1794746770816-9861323923.png?v=1795447999'] },
      { name: 'Azul Índigo', ids: [55582951539026, 55582951637330, 55582951735634, 55582951833938, 55582951932242, 55582952030546, 55582952128850],
        images: ['Mannequin_Image5_f8861467-30a0-4bd9-a7b3-7113b9212ba0.png?v=1794864448', 'Mannequin_Image2_8edbb418-1ba3-4303-a872-ce44ac3f8889.png?v=1795447893'] },
      { name: 'Verde oscuro', ids: [55582951571794, 55582951670098, 55582951768402, 55582951866706, 55582951965010, 55582952063314, 55582952161618],
        images: ['Mannequin_Image6_01344748-38ed-49c1-933b-ef26f28bd388.png?v=1795448123', 'Mannequin_Image3_9eea96a6-16d8-4979-a28c-e4358af1071c.png?v=1795448257'] }
    ]
  },
  {
    handle: 'purpose-tee',
    name: 'Purpose Tee',
    line: 'Purpose',
    type: 'Camiseta',
    cat: 'camisetas',
    price: 27,
    fit: 'Regular',
    symbol: 'III',
    symbolName: 'Las tres cruces',
    numeral: 'III',
    short: 'Las tres cruces del Calvario. El sentido de la redención y del propósito.',
    description: 'PURPOSE toma como referencia las tres cruces, un símbolo profundamente ligado al sacrificio de Cristo y al sentido de la redención. Un diseño que invita a reflexionar sobre el propósito, la fe y los valores que dan sentido a nuestra vida.',
    fabric: [
      'Corte regular',
      'Pieza esencial, fácil de integrar en el día a día'
    ],
    sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Azul Índigo', ids: [55643775500626, 55643775598930, 55643775697234, 55643775795538, 55643775893842, 55643775992146, 55643776090450],
        images: ['Mannequin_Image5.png?v=1795447638', 'Mannequin_Image2_65762828-7dbd-47af-bcef-09202a85d8a8.png?v=1795447671', 'Gemini_Generated_Image_7yjcso7yjcso7yjc.jpg?v=1795549937', 'Gemini_Generated_Image_szwei5szwei5szwe.jpg?v=1795552705'] },
      { name: 'Negro', ids: [55643775467858, 55643775566162, 55643775664466, 55643775762770, 55643775861074, 55643775959378, 55643776057682],
        images: ['store-1795710898196-7496014078.png?v=1795711310', 'Mannequin_Image1_a84df03c-33f5-46fd-a342-72c0bd4c9ad5.png?v=1795447612', 'Gemini_Generated_Image_938tsv938tsv938t.jpg?v=1795549937', 'Gemini_Generated_Image_ooicosooicosooic.jpg?v=1795549937'] },
      { name: 'Blanco', ids: [55643775238482, 55643775271250, 55643775304018, 55643775336786, 55643775369554, 55643775402322, 55643775435090],
        images: ['2.png?v=1795447725', 'store-1794747093485-8375069053.png?v=1795447769', 'WhatsApp_Image_2026-11-24_at_20.46.48.jpg?v=1795549948', 'Camiseta_blanca_en_bosque_de_pinos.png?v=1795550440'] },
      { name: 'Verde Oscuro', ids: [55643775533394, 55643775631698, 55643775730002, 55643775828306, 55643775926610, 55643776024914, 55643776123218],
        images: ['store-1795710898196-2178111539.png?v=1795711270', 'Mannequin_Image3_01219904-2439-4308-a2d1-100b128be056.png?v=1795447838', 'Gemini_Generated_Image_s5767ls5767ls576.jpg?v=1795549937', 'Gemini_Generated_Image_qa9f4dqa9f4dqa9f.jpg?v=1795552963'] }
    ]
  },
  {
    handle: 'origin-hoodie',
    name: 'Origin Hoodie',
    line: 'Origin',
    type: 'Sudadera',
    cat: 'sudaderas',
    price: 52,
    fit: 'Oversize',
    symbol: 'YHWH',
    symbolName: 'El Nombre',
    numeral: 'I',
    short: 'YHWH, el nombre revelado en las Escrituras. Para acompañar el día a día.',
    description: 'ORIGIN parte de uno de los nombres más sagrados de la tradición bíblica: YHWH, el nombre de Dios revelado en las Escrituras. Un diseño que conecta con el origen de la fe y con la presencia de Dios, llevando al centro un símbolo cargado de significado.',
    fabric: [
      'Corte oversize',
      'Pieza cómoda y con carácter',
      'Pensada para el día a día'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Azul Marino', ids: [55584314622290, 55584314655058, 55584314687826, 55584314720594, 55584314753362, 55584314786130],
        images: ['Mannequin_Image25.png?v=1795445888', 'store-1794747488118-9428887972.png?v=1795446031', 'Gemini_Generated_Image_wt67q3wt67q3wt67.jpg?v=1795705756', 'Mannequin_Image12_f9727df0-e011-4d10-a0b8-099fd51dc0c8.png?v=1795698044'] },
      { name: 'Gris Claro', ids: [55584314818898, 55584314851666, 55584314884434, 55584314917202, 55584314949970, 55584314982738],
        images: ['Mannequin_Image23.png?v=1794864367', 'Mannequin_Image13.png?v=1794865716', '3c28a122-02b6-4798-bfd2-d7cdbea6907d.webp?v=1795705723', 'Mannequin_Image14.png?v=1795697925'] },
      { name: 'Amarillo', ids: [55584315015506, 55584315081042, 55584315146578, 55584315212114, 55584315277650, 55584315343186],
        images: ['Mannequin_Image3.png?v=1795446089', 'Mannequin_Image1.png?v=1795446123', 'Gemini_Generated_Image_uqybtruqybtruqyb.jpg?v=1795705640', 'Mannequin_Image1_8e519ce8-24cd-4df7-af71-a204da8ef682.png?v=1795697883'] },
      { name: 'Azul Eléctrico', ids: [55584315048274, 55584315113810, 55584315179346, 55584315244882, 55584315310418, 55584315375954],
        images: ['Mannequin_Image4.png?v=1795446158', 'Mannequin_Image2_ef7af11a-396d-4571-bd0a-ee4e00da7b64.png?v=1795446188', 'Gemini_Generated_Image_ebkg71ebkg71ebkg.jpg?v=1795705554', 'Mannequin_Image2_3b92dc9c-0b28-4340-9112-e6576babf88f.png?v=1795697969'] },
      { name: 'Negro', ids: [55584315408722, 55584315441490, 55584315474258, 55584315507026, 55584315539794, 55584315572562],
        images: ['Mannequin_Image22.png?v=1795446838', 'Mannequin_Image13333.png?v=1795447167', 'Gemini_Generated_Image_wbaecrwbaecrwbae.jpg?v=1795705688', 'Mannequin_Image13_1984cf78-c4f2-47b9-beb8-6f6fbe95c6be.png?v=1795698004'] }
    ]
  },
  {
    handle: 'essence-hoodie',
    name: 'Essence Hoodie',
    line: 'Essence',
    type: 'Sudadera',
    cat: 'sudaderas',
    price: 49,
    fit: 'Amplio',
    symbol: 'Corona',
    symbolName: 'La corona de espinas',
    numeral: 'II',
    short: 'La corona de espinas sobre negro. Para quien encuentra en la fe algo más que una estética.',
    description: 'ESSENCE recoge uno de los símbolos más reconocibles de la Pasión: la corona de espinas. Un diseño sobrio que invita a contemplar el sacrificio de Cristo y a llevar presente su significado en lo cotidiano.',
    fabric: [
      'Algodón de gran gramaje',
      'Corte amplio, silueta relajada',
      'Sudadera negra con capucha'
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    colors: [
      { name: 'Negro', ids: [55473201447250, 55473201480018, 55473201512786, 55473201545554, 55473201578322],
        images: ['Mannequin_Image26.png?v=1794863981', 'store-1794747788717-9357737483.png?v=1794864242', 'sudbrill.jpg?v=1795705866', 'Gemini_Generated_Image_y44d7ay44d7ay44d.jpg?v=1795705814'] }
    ]
  }
];

const LOGO = 'https://varalproject.com/cdn/shop/files/logo_varal_project_listo_-_copia.png?v=1793464356&width=520';

const LOOKBOOK = [
  { file: 'Gemini_Generated_Image_938tsv938tsv938t.jpg?v=1795549937', caption: 'Purpose Tee · Negro', handle: 'purpose-tee' },
  { file: 'Gemini_Generated_Image_uqybtruqybtruqyb.jpg?v=1795705640', caption: 'Origin Hoodie · Amarillo', handle: 'origin-hoodie' },
  { file: 'Gemini_Generated_Image_szwei5szwei5szwe.jpg?v=1795552705', caption: 'Purpose Tee · Azul Índigo', handle: 'purpose-tee' },
  { file: 'Gemini_Generated_Image_qw91ytqw91ytqw91.jpg?v=1795899915', caption: 'Origin Tee · Azul Cielo', handle: 'origin-tee' },
  { file: 'Camiseta_blanca_en_bosque_de_pinos.png?v=1795550440', caption: 'Purpose Tee · Blanco', handle: 'purpose-tee' },
  { file: 'sudbrill.jpg?v=1795705866', caption: 'Essence Hoodie · Negro', handle: 'essence-hoodie' },
  { file: 'Gemini_Generated_Image_qa9f4dqa9f4dqa9f.jpg?v=1795552963', caption: 'Purpose Tee · Verde Oscuro', handle: 'purpose-tee' },
  { file: 'Gemini_Generated_Image_ebkg71ebkg71ebkg.jpg?v=1795705554', caption: 'Origin Hoodie · Azul Eléctrico', handle: 'origin-hoodie' }
];
