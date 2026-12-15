// Motor de dibujo del Editor de videos 2D (copiado tal cual del editor).
const W=1080,H=1920,FPS=30,INK='#1E1E24';
// zona segura: normal, 'todas' (P.zona='todas': la que sirve en Facebook, Instagram, TikTok y YouTube = 15 % arriba, 35 % abajo, 11 % izquierda, 18 % derecha) o 'todasCentro' (igual pero 18 % a los dos lados, todo centrado)
const ZONAS={normal:{top:220,bottom:420,left:80,right:80},todas:{top:288,bottom:672,left:120,right:192},todasCentro:{top:288,bottom:672,left:192,right:192},meta:{top:269,bottom:672,left:65,right:65}};let SAFE=ZONAS.normal;
const zonaAncha=()=>P.zona&&P.zona!=='normal',CX=()=>(SAFE.left+W-SAFE.right)/2;
const COL={amarillo:'#FFD93D',verde:'#6BCB77',azul:'#4D96FF',coral:'#FF6B6B',crema:'#F4F1EA',naranja:'#FF8C42',blanco:'#FFFFFF',tinta:'#1E1E24'};
const FONDOS=['#FFD93D','#6BCB77','#4D96FF','#FF6B6B','#F4F1EA','#FF8C42'];
const CABEZAS=['#4D96FF','#FF6B6B','#6BCB77','#FFD93D','#FF8C42','#B37BFF','#F4F1EA'];
const POSES={empuja:'Empuja el aire (mimo)',timon:'Maneja un timón imaginario',silencio:'Hace silencio (dedo en la boca)',soborno:'Ofrece un billete',sentado:'Sentado (trono o banco)',juega:'Juega ajedrez (sentado de lado)',cerdo:'Carga un cerdo',corre:'Corre',duerme:'Duerme (acostado)',tijeras:'Con tijeras',cava:'Cava con pala',escopeta:'Con escopeta (camina)',entrega:'Entrega un papel',parado:'Parado',saluda:'Saluda',piensa:'Piensa',celebra:'Celebra','señala':'Señala',camina:'Camina',triste:'Triste',carga:'Carga una caja'};
const ESPECIES={persona:'Persona',oso:'Oso pardo',osoPolar:'Oso polar'};
const CARAS={feliz:'Feliz',dormido:'Ojos cerrados (como dormido)',sorpresa:'Sorpresa',serio:'Serio',triste:'Triste',enojado:'Enojado',picaro:'Pícaro',asustado:'Asustado',preocupado:'Preocupado',mareado:'Mareado (ojos en espiral)'};
const ACCS={ninguno:'Ninguno',gorra:'Gorra',lazo:'Lazo',lentes:'Lentes',flor:'Flor',diadema:'Diadema',sombrerito:'Sombrerito de dama',cofia:'Cofia blanca',casco:'Casco de minero',parche:'Parche en el ojo'};
const PELOS={ninguno:'Ninguno',melena:'Melena larga',mono:'Moño',trenzas:'Trenzas',colitas:'Dos colitas',corto:'Corto'};
const COLPELO=['#5A3E2B','#2B2B33','#E3B04B','#C0602B','#DADDE2'],COLACC=['#FF6B6B','#FF7EB6','#4D96FF','#6BCB77','#FFD93D','#B37BFF','#FFFFFF'];
const TAMS={grande:'Grande',mediano:'Mediano',pequeno:'Pequeño'};
const MOVS={paneo:'Deslizar de lado (de siempre)',acerca:'Acercarse despacio',aleja:'Alejarse despacio',diagonal:'Deslizar y acercarse',sube:'Subir despacio',baja:'Bajar despacio',golpe:'Acercón rápido',quieta:'Quieta'};
const ENTRADAS={pop:'Pop (rebote)',zoom:'Zoom',slide:'Deslizar',ninguna:'Ninguna'};
const ICONOS={carro90:'Carro de los años 90 (modo: parado, anda, cruza = entra rápido y frena, atras = retrocede despacio; chofer)',multa:'Papel de multa ("tachado": true = equis roja)',hipopotamo:'Hipopótamo (modo: parado, camina, come, bosteza; grupo: cuántos; crias; leonTachado)',caiman:'Caimán ("modo": "sale" = sale del agua; "botella": true = botella que cae y se rompe)',hombreCaiman:'Hombre Caimán (cabeza de hombre con sombrero; "gotas": segundo = se transforma con gotas)',pocimas:'Dos pócimas (roja y blanca)',pocimaBlanca:'Pócima blanca',balsaOro:'Balsa muisca de oro (figura del Museo del Oro)',esmeralda:'Esmeralda',medallaLezo:'Medalla inglesa de 1741 (Lezo de rodillas; "tachado": true la tacha)',dosMedallas:'Dos medallas (una alemana y una inglesa)',trono:'Trono ("tachado": true lo tacha)',cerdo:'Cerdo (de lado)',calentador:'Calentador de cama antiguo (cobre)',carbon:'Montón de carbón',paginaSignos:'Página llena de signos de puntuación',pizarra:'Pizarra con tiza (texto)',periodicoCarne:'Periódico: lluvia de carne',gato:'Gato comiendo carne',caballo:'Caballo (galopa, salta, jinete doblado o sin jinete)',carro:'Carro antiguo de 1904 (con chofer y pasajero)',veneno:'Frasco de veneno para ratas',manzana:'Manzana podrida con gusanito',medalla:'Medalla de oro',nevera:'Nevera de hielo antigua',neveraOro:'Nevera abierta llena de oro',pepitas:'Batea con pepitas de oro',periodicoPerro:'Periódico: perro alcalde',periodicoChina:'Periódico de China: perro alcalde',bosco:'Bosco (perro negro sentado)',boscoCamina:'Bosco caminando',boscoFeliz:'Bosco celebrando',urna:'Urna de votos',estatuaBosco:'Estatua de Bosco',monedaBarba:'Moneda de la barba',tijeras:'Tijeras',billete:'Billete del emperador Norton',sacos:'Sacos de arroz',periodico:'Periódico',guerrero:'Guerrero de terracota (tamaño real)',imanFlota:'Imán con llaves y monedas flotando (truco de mago)',turco:'El Turco: muñeco de ajedrez con su mueble (tamaño real; opciones: puertas, brazo, corte, desliza, llave, polvo)',cabezaBarro:'Cabeza de barro en la tierra',tinaja:'Tinaja de barro',pedazos:'Pedazos de barro y flechas',balde:'Balde vacío',conejos:'Conejos saltando',jaulas:'Jaulas con conejos',carruaje:'Carruaje con caballo',tulipanMaceta:'Tulipán en maceta (tamaño real)',tulipan:'Tulipán rayado',bulbo:'Bulbo bajo tierra',casona:'Casa holandesa',check:'Check',documento:'Documento con sello',equis:'Equis',estrella:'Estrella',corazon:'Corazón',reloj:'Reloj',bombillo:'Bombillo',flecha:'Flecha',luna:'Luna',eclipse:'Luna en eclipse',barco:'Barco',canasta:'Canasta',libro:'Libro',torre:'Torre Eiffel',tomate:'Tomate',pastillas:'Frasco de pastillas',perro:'Perro',emu:'Emú',ganso:'Ganso',babuino:'Babuino',babuinoPalanca:'Babuino con palancas',babuinoCarrito:'Babuino con carrito',tren:'Tren de vapor'};
const GRAF={ninguno:'Ninguno',icono:'Icono',numero:'Número grande',barras:'Barras',lista:'Lista',celular:'Celular con zonas'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const uid=()=>Math.random().toString(36).slice(2,9);

// ===================== proyecto =====================
const nuevaEscena=(o={})=>Object.assign({id:uid(),fondo:'#FFD93D',entrada:'pop',segundos:4,ajustarVoz:true,titulo:'',tamTitulo:110,colorTitulo:INK,voz:'',audioId:null,escenario:'ninguno',
  grafico:{tipo:'ninguno',icono:'estrella',colorIcono:'#FF8C42',iconoArriba:false,valor:100,prefijo:'',sufijo:'',barras:[],lista:[]},personajes:[]},o);
const pj=(o={})=>Object.assign({color:'#4D96FF',pose:'parado',cara:'feliz',accesorio:'ninguno',tam:'grande',mirar:1,ropa:'moderno',colorRopa:'',cejas:false,barba:'ninguna',colorBarba:'',pelo:'ninguno',colorPelo:'',colorAcc:'',especie:'persona'},o);
const ejemplo=()=>({titulo:'Mi video',musicaId:null,volumen:0.1,subtitulos:true,sombreado:true,paneo:true,zona:'todas',escenas:[
  nuevaEscena({fondo:'#FF6B6B',entrada:'pop',segundos:3.5,titulo:'¡20% de tu energía!',voz:'Sabías que tu cerebro usa el veinte por ciento de tu energía?',
    grafico:{...nuevaEscena().grafico,tipo:'icono',icono:'bombillo'},personajes:[pj({pose:'celebra',cara:'sorpresa'})]}),
  nuevaEscena({fondo:'#F4F1EA',entrada:'slide',segundos:4,titulo:'Peso vs. energía',tamTitulo:100,voz:'Aunque pesa apenas un dos por ciento de tu cuerpo.',
    grafico:{...nuevaEscena().grafico,tipo:'barras',barras:[{etiqueta:'Peso',valor:2,color:'#6BCB77'},{etiqueta:'Energía',valor:20,color:'#FF6B6B'}]}}),
  nuevaEscena({fondo:'#6BCB77',entrada:'zoom',segundos:4,titulo:'Cuídalo así',voz:'Duerme bien, toma agua y muévete un poco cada día.',
    grafico:{...nuevaEscena().grafico,tipo:'lista',lista:['Duerme bien','Toma agua','Muévete a diario']},personajes:[pj({color:'#FF6B6B',pose:'saluda',accesorio:'lazo',tam:'pequeno'})]})
]});
let P=ejemplo(), sel=0;
const AUD={}; // id -> {name,dataUrl,buf,dur}

// ===================== tiempo =====================
const durEsc=s=>{const a=s.audioId&&AUD[s.audioId];return (a&&s.ajustarVoz)?Math.max(2,Math.round((a.dur+0.4)*10)/10):s.segundos};
const framesEsc=s=>Math.max(1,Math.round(durEsc(s)*FPS));
const totalFrames=()=>P.escenas.reduce((a,s)=>a+framesEsc(s),0);
const inicioEsc=i=>P.escenas.slice(0,i).reduce((a,s)=>a+framesEsc(s),0);
const fmt=f=>{const t=f/FPS;return Math.floor(t/60)+':'+(t%60).toFixed(1).padStart(4,'0')};

// ===================== motor de dibujo =====================
const SPR=new Map();
function spring(f,d=10,k=100){if(f<=0)return 0;const key=f+'|'+d+'|'+k;if(SPR.has(key))return SPR.get(key);
  let x=0,v=0;const n=Math.ceil(f*4),dt=1/(FPS*4);for(let i=0;i<n;i++){const a=-k*(x-1)-d*v;v+=a*dt;x+=v*dt}
  if(SPR.size>20000)SPR.clear();SPR.set(key,x);return x}
const lerp=(t,a,b,c,d)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return c+(d-c)*u};
const font=(px,w=700)=>`${w} ${px}px Fredoka, Nunito, sans-serif`;
function wrapText(ctx,text,maxW){const words=String(text).split(/\s+/).filter(Boolean),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width<=maxW||!cur)cur=t;else{lines.push(cur);cur=w}}if(cur)lines.push(cur);return lines}
function withPop(ctx,p,cx,cy,fn){if(p<=0.001)return;ctx.save();ctx.globalAlpha*=Math.min(1,p*2);ctx.translate(cx,cy);ctx.scale(p,p);ctx.translate(-cx,-cy);fn();ctx.restore()}

const ROPAS={kogui:'Kogui (túnica y gorro blancos, mochila cruzada; Sierra Nevada)',mimo:'Mimo (cara blanca, camiseta a rayas, tirantes y boina)',transito:'Agente de tránsito (años 90: camisa azul claro, gorra y corbata)',bata:'Bata blanca de médico (corbata oscura)',sotana:'Sotana negra de cura (alzacuello blanco y botones)',mangasCamisa:'En mangas de camisa (camisa blanca, pantalón oscuro y botas; 1812)',caciqueDorado:'Cacique muisca cubierto de oro (corona de plumas y pectoral)',explorador:'Explorador de 1499 (jubón, calzas, botas y gorra con pluma)',indigena:'Indígena (túnica con franjas, collar y cintillo)',indigenaMujer:'Indígena mujer (manta larga con franjas y collar)',oficialAleman:'Oficial de los años 40 (uniforme gris verdoso, gorra de plato, sin símbolos)',papa:'Papa (túnica blanca, capa roja y mitra)',diacono:'Ayudante de iglesia (túnica blanca)',colonial:'Comerciante de 1790 (casaca, chaleco y sombrero de tres puntas)',jinete:'Jinete (blusa de seda de colores, gorrita, pantalón blanco y botas)',corredor:'Corredor de 1904 (camiseta con número y pantaloneta)',carvajal:'Carvajal (camisa, pantalón cortado y boina)',minero:'Minero (1890: camisa a cuadros, tirantes y sombrero)',zar:'Zar Pedro (uniforme verde y sombrero)',boyardo:'Ruso antiguo (abrigo largo y gorro de piel)',guardiaRuso:'Guardia ruso (abrigo rojo)',emperador:'Emperador Norton (charreteras y sombrero con pluma)',policia:'Policía antiguo (1860)',holandes:'Holandés de 1637 (sombrero y cuello blanco)',holandesa:'Holandesa de 1637 (cofia y delantal)',ninguna:'Ninguna',china:'Túnica china',kimono:'Kimono',samurai:'Armadura samurái',rey:'Rey (corona y capa)',romano:'Soldado romano',medieval:'Caballero medieval',vestido:'Vestido de época',reina:'Reina o emperatriz (vestido largo, corona y capa)',campesino:'Campesino',campesino74:'Campesino chino (1974)',formal:'Traje formal antiguo',soldado:'Soldado (uniforme años 40)',moderno:'Ropa moderna (camisa y jean)',traje:'Traje moderno',galo:'Galo (guerrero celta)',barroco:'Caballero del siglo XVII (peluca y cuello blanco)',napoleon:'Napoleón (casaca azul y bicornio)',imperio:'Oficial de Napoleón (charreteras y bicornio con pluma)'};
const COLROPA={kogui:'#F4F2EA',mimo:'#f7f5ef',transito:'#a9cdea',bata:'#f7f7f2',sotana:'#1f1d24',mangasCamisa:'#f6f3ea',caciqueDorado:'#E8B52E',explorador:'#8B2E2E',indigena:'#EFE3C8',indigenaMujer:'#D9573F',oficialAleman:'#6b7563',papa:'#f6f3ea',diacono:'#f4f1ea',colonial:'#7a3b2a',jinete:'#2F8F5B',corredor:'#F6F3EA',carvajal:'#F4EFE2',minero:'#B8342C',zar:'#2F6B4F',boyardo:'#7B3F2A',guardiaRuso:'#A8342C',emperador:'#2C4A8C',policia:'#26324F',holandes:'#2F2F3D',holandesa:'#3F5F6E',china:'#C0392B',kimono:'#3B5BA9',samurai:'#8E2C2C',rey:'#7D3C98',romano:'#C0392B',medieval:'#9AA3AD',vestido:'#B37BFF',campesino:'#E2CFA0',campesino74:'#4F6F8F',formal:'#2B2B33',soldado:'#8C8A55',moderno:'#FF8C42',traje:'#5A6170',galo:'#4E8A3E',barroco:'#7B2D3A',napoleon:'#2C3E78',imperio:'#2C3E78'};
const BARBAS={ninguna:'Ninguna',bigote:'Bigote',barba:'Barba y bigote',barbaLarga:'Barba larga'};
const PIERNAS={normales:'Normales',palo:'De palo (desde la rodilla)',palo1:'Una pierna de palo (la izquierda)'};
const ORO='#F2C14E';
// ===== conejo de granja (lo usan los iconos conejos/jaulas/carruaje y los personajes con conejos:true) =====
const COLCON=['#FFFFFF','#B8B0A8','#A0704A','#E8D8C0','#7A706A','#D9A066'];
function conejo(ctx,x,y,sc,dir,t,col,fase=0,salta=true,rot=0){
  const hop=salta?Math.max(0,Math.sin(t*9+fase))*16:0;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(dir*sc,sc);ctx.translate(0,-hop);
  ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=4;
  const el=(ex,ey,rx,ry,a,f)=>{ctx.beginPath();ctx.ellipse(ex,ey,rx,ry,a,0,7);ctx.fillStyle=f;ctx.fill();ctx.stroke()};
  const ore=Math.sin(t*5+fase)*0.12,osc=col==='#FFFFFF'||col==='#E8D8C0'?'#D8CFC4':'rgba(0,0,0,0.18)';
  el(12,-60,7,20,-0.5+ore,col);el(22,-60,7,21,-0.15-ore,col);ctx.save();ctx.lineWidth=0;[[12,-60,-0.5+ore],[22,-60,-0.15-ore]].forEach(([a,b,r])=>{ctx.beginPath();ctx.ellipse(a,b,3,13,r,0,7);ctx.fillStyle='#F7B6C2';ctx.fill()});ctx.restore();
  el(-16,-12,17,11,0,col);el(-2,-24,28,21,-0.1,col);el(-28,-30,8,8,0,'#FFFFFF');
  el(22,-40,15,14,0,col);el(18,-6,8,5,0,col);
  ctx.save();ctx.beginPath();ctx.ellipse(-2,-24,28,21,-0.1,0,7);ctx.clip();ctx.fillStyle=osc;ctx.beginPath();ctx.ellipse(-2,-8,30,10,0,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle=INK;ctx.beginPath();ctx.arc(28,-43,3.2,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(29,-44.3,1.1,0,7);ctx.fill();
  ctx.fillStyle='#F28CA0';ctx.beginPath();ctx.arc(36.5,-38,3,0,7);ctx.fill();
  ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(34,-36);ctx.lineTo(46,-33);ctx.moveTo(34,-37);ctx.lineTo(46,-40);ctx.stroke();
  ctx.restore()}
let ICOG={},TBG=400;
// guerrero de terracota: base en (cx,by), alto h (dibujo en 100x260)
function tcGuerrero(ctx,cx,by,h,v=0){const k=h/260;ctx.save();ctx.translate(cx-50*k,by-260*k);ctx.scale(k,k);ctx.lineJoin='round';ctx.lineCap='round';
  const M=['#A98468','#9E7C64','#B08A6C'][v%3],CL='#C4A386',OS='#7E604A';
  const f=(d,c,w=3.2)=>{const q=new Path2D(d);ctx.fillStyle=c;ctx.fill(q);ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(q)};
  const l=(d,c,w)=>{ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke(new Path2D(d))};
  f('M16 248 L84 248 L84 260 L16 260 Z',OS);
  f('M34 196 L48 196 L47 236 L35 236 Z',M);f('M52 196 L66 196 L65 236 L53 236 Z',M);
  f('M28 234 L49 234 L49 248 L26 248 Z',OS);f('M51 234 L72 234 L74 248 L51 248 Z',OS);
  f('M28 118 L72 118 L82 206 L18 206 Z',M);l('M38 130 L34 200 M62 130 L66 200',OS,2);
  l('M30 98 L21 140 L27 170',INK,15);l('M30 98 L21 140 L27 170',M,9);
  l('M70 98 L80 136 L64 150',INK,15);l('M70 98 L80 136 L64 150',M,9);
  f('M30 92 L70 92 L75 162 L25 162 Z',CL);
  for(let r=0;r<5;r++)for(let c=0;c<5;c++){ctx.beginPath();ctx.arc(32+c*9+(r%2)*2,104+r*12,1.9,0,7);ctx.fillStyle=OS;ctx.fill()}
  l('M25 162 L75 162',INK,3);f('M27 174 A4.5 4.5 0 1 1 27.1 174 Z',M,2.4);f('M62 151 A5 5 0 1 1 62.1 151 Z',M,2.4);
  f('M43 74 L57 74 L57 94 L43 94 Z',M);f('M30 90 Q50 84 70 90 L70 98 Q50 92 30 98 Z',OS,2.5);
  f('M70 58 A20 21 0 1 1 30 58 A20 21 0 1 1 70 58 Z',M);
  f('M58 40 Q72 26 74 40 Q70 48 60 46 Z',OS,2.6);f('M34 46 Q50 34 66 44 L66 40 Q50 30 34 42 Z',OS,2);
  f('M30 60 A4 6 0 1 1 30.1 60 Z',M,2.2);
  l('M39 57 L45 56 M55 56 L61 57',INK,2.4);ctx.fillStyle=INK;[42,58].forEach(x=>{ctx.beginPath();ctx.arc(x,61,2.2,0,7);ctx.fill()});
  l('M50 60 L48 68 L52 69',OS,2);l('M41 73 Q45 69 50 72 Q55 69 59 73',INK,2.6);l('M47 78 L53 78',OS,2);
  ctx.restore()}


function dibPersonaje0(ctx,c,cx,by,alto,lf){
  const t=lf/30,dg=-Math.abs(Math.sin(t*3.2))*24,resp=Math.sin(t*3)*4,sw=Math.sin(t*8)*25,s=7.8,k=alto/300,pose=c.pose==='cerdo'?'carga':c.pose,ropa=c.ropa==='campesino74'?'campesino':c.ropa==='minero'?'moderno':c.ropa==='explorador'?'formal':c.ropa==='indigena'||c.ropa==='caciqueDorado'?'campesino':c.ropa==='kogui'?'campesino':c.ropa==='indigenaMujer'?'vestido':c.ropa==='colonial'?'formal':c.ropa||'ninguna',col=c.colorRopa||COLROPA[c.ropa];
  const B={parado:['M100 140 L72 180 L66 220','M100 140 L128 180 L134 220'],saluda:['M100 140 L72 180 L66 220',`M100 140 L150 118 L${180+sw/3} 74`],
    piensa:['M100 140 L72 180 L66 220','M100 140 L135 165 L112 112'],celebra:[`M100 140 L58 118 L${36+sw/4} 78`,`M100 140 L142 118 L${164-sw/4} 78`],
    'señala':['M100 140 L72 180 L66 220','M100 140 L145 135 L188 128'],camina:[`M100 140 L${85-sw/2} 180 L${80-sw} 215`,`M100 140 L${115+sw/2} 180 L${120+sw} 215`],
    triste:['M100 145 L80 190 L78 228','M100 145 L120 190 L122 228'],carga:['M100 140 L66 160 L56 178','M100 140 L134 160 L144 178'],entrega:['M100 140 L72 180 L66 220','M100 140 L142 170 L182 152'],escopeta:['M100 140 L84 168 L98 176','M100 140 L138 150 L150 121'],cava:[`M100 140 L82 158 L74 ${169+dg}`,`M100 140 L124 176 L118 ${216+dg}`]};
  const L=(pose==='camina'||pose==='carga'||pose==='escopeta')?[`M100 215 L${92+sw/2} 255 L${88+sw} 292`,`M100 215 L${108-sw/2} 255 L${112-sw} 292`]:pose==='celebra'?['M100 215 L80 255 L72 292','M100 215 L120 255 L128 292']:['M100 215 L88 255 L84 292','M100 215 L112 255 L116 292'];
  if(ropa!=='ninguna')L.forEach((d,i)=>L[i]=d.replace(/^M100 215/,`M${i?111:89} 210`));
  if(ropa!=='ninguna')B[pose]=B[pose].map((d,i)=>d.replace(/^M100 1\d\d/,`M${i?123:77} 136`));
  if(ropa!=='ninguna')B.escopeta=['M77 136 L80 168 L98 176','M123 136 L142 150 L150 121'];if(ropa!=='ninguna'&&pose==='camina')B.camina=[`M77 136 L${70-sw/2} 178 L${66-sw} 214`,`M123 136 L${130+sw/2} 178 L${134+sw} 214`];
  const salto=pose==='celebra'?-Math.abs(Math.sin(t*6))*20:0,cy=pose==='triste'?92:80,blink=lf%90<4?0.15:1,n=cy+36,ms=pose==='camina'?sw*0.15:0;
  ctx.save();ctx.translate(cx,by+salto+resp*0.3);ctx.scale(k*(c.mirar===-1?-1:1),k);ctx.translate(-100,-300);
  ctx.lineCap='round';ctx.lineJoin='round';
  if(FXon('sombras')&&FXC){const dx=Math.max(-50,Math.min(50,(cx-FXC.luz[0])/7))*(c.mirar===-1?-1:1),g=ctx.createRadialGradient(100+dx*0.6,296,0,100+dx*0.6,296,80);g.addColorStop(0,'rgba(0,0,0,0.38)');g.addColorStop(0.55,'rgba(0,0,0,0.18)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.translate(100+dx*0.6,296);ctx.scale(1,0.18);ctx.translate(-100-dx*0.6,-296);ctx.fillStyle=g;ctx.fillRect(-80,216,360,160);ctx.restore()}else{ctx.fillStyle='rgba(0,0,0,0.12)';ctx.beginPath();ctx.ellipse(100,296,45,7,0,0,7);ctx.fill();}
  const st=(d,w=s)=>{ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(new Path2D(d))};
  const ln=(d,cl,w)=>{ctx.lineWidth=w;ctx.strokeStyle=cl;ctx.stroke(new Path2D(d))};
  const fillSt=(d,fill,w=s*0.6)=>{const p=new Path2D(d);ctx.fillStyle=fill;ctx.fill(p);ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)};
  const circ=(x,y,r,f,w=s*0.4)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=f;ctx.fill();if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  // manga o pantalón: tela gruesa sobre el brazo/pierna (fr = qué tanto lo cubre)
  const manga=(d,cl,w,fr)=>{const m=d.match(/-?[\d.]+/g).map(Number),p=[[m[0],m[1]],[m[2],m[3]],[m[4],m[5]]];let q;
    if(fr<=0.5){const u=fr*2;q=`M${p[0][0]} ${p[0][1]} L${p[0][0]+(p[1][0]-p[0][0])*u} ${p[0][1]+(p[1][1]-p[0][1])*u}`}
    else{const u=(fr-0.5)*2;q=`M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]} L${p[1][0]+(p[2][0]-p[1][0])*u} ${p[1][1]+(p[2][1]-p[1][1])*u}`}
    ln(q,INK,w+s*1.1);ln(q,cl,w)};
  const tunica=(top,bot,wt,wb,cl)=>fillSt(`M${100-wt} ${top} Q100 ${top-10} ${100+wt} ${top} L${100+wb+ms} ${bot} Q100 ${bot+10} ${100-wb+ms} ${bot} Z`,cl);
  const caja=(x,y,w,h)=>{fillSt(`M${x} ${y} L${x+w} ${y} L${x+w} ${y+h} L${x} ${y+h} Z`,'#B07A45',s*0.55);
    ln(`M${x+4} ${y+h*0.34} L${x+w-4} ${y+h*0.34} M${x+4} ${y+h*0.67} L${x+w-4} ${y+h*0.67}`,'rgba(30,30,36,0.35)',3);
    fillSt(`M${x-3} ${y-8} L${x+w+3} ${y-8} L${x+w+3} ${y+6} L${x-3} ${y+6} Z`,'#7A4A28',s*0.45);
    const cx=x+w/2,cy=y+h*0.55,L=w*0.26;fillSt(`M${cx-L} ${cy-7} L${cx+L*0.4} ${cy-7} Q${cx+L} ${cy} ${cx+L*0.4} ${cy+7} L${cx-L} ${cy+7} Z`,ORO,s*0.3);ln(`M${cx-L*0.55} ${cy-7} L${cx-L*0.55} ${cy+7}`,'#B07A45',3)};
  const tiembla=c.cara==='asustado'?Math.sin(t*45)*1.5:0;
  if(/^oso/.test(c.especie||'')&&pose==='camina'){
    // oso en cuatro patas, de lado (mira a la derecha; mirar -1 lo voltea)
    const PO=c.especie==='osoPolar',PE=PO?'#F4F1EA':'#8B5A2B',CL=PO?'#E2DACB':'#D2A06B',OS=PO?'#2B2B33':'#4A2E1A',pa=Math.sin(t*8)*14,bo=Math.abs(Math.sin(t*8))*3;
    const pata=d=>{ln(d,INK,s*4.6);ln(d,PE,s*3.4)};
    const pie=(x,y)=>{ctx.beginPath();ctx.ellipse(x+4,y,15,8,0,0,7);ctx.fillStyle=OS;ctx.fill();ctx.lineWidth=s*0.45;ctx.strokeStyle=INK;ctx.stroke()};
    ctx.save();ctx.translate(100,296);ctx.scale(0.86,0.86);ctx.translate(-112,-296-bo);
    // patas del fondo (más oscuras)
    ctx.globalAlpha*=0.85;[[56,-pa],[146,pa]].forEach(([x,o])=>{pata(`M${x} 214 L${x+o*0.5} 252 L${x+o} 286`);pie(x+o,290)});ctx.globalAlpha/=0.85;
    ctx.beginPath();ctx.ellipse(98,206,84,50,0,0,7);ctx.fillStyle=PE;ctx.fill();ctx.lineWidth=s*0.8;ctx.strokeStyle=INK;ctx.stroke();
    fillSt('M118 164 Q140 146 160 168 Z',PE,0);
    ctx.beginPath();ctx.ellipse(104,226,50,24,0,0,7);ctx.fillStyle=PO?'rgba(200,190,170,0.35)':'rgba(210,160,107,0.45)';ctx.fill();
    fillSt('M16 196 Q4 190 10 182 Q20 182 22 192 Z',PE,s*0.45);
    [[42,pa],[132,-pa]].forEach(([x,o])=>{pata(`M${x} 218 L${x+o*0.5} 254 L${x+o} 286`);pie(x+o,290)});
    // cabeza
    const hy=176+Math.sin(t*8)*2;
    circ(160,hy-30,13,PE,s*0.55);circ(160,hy-30,6,CL,0);
    circ(168,hy,34,PE,s*0.75);
    ctx.beginPath();ctx.ellipse(198,hy+10,18,13,0,0,7);ctx.fillStyle=CL;ctx.fill();ctx.lineWidth=s*0.4;ctx.strokeStyle=INK;ctx.stroke();
    ctx.beginPath();ctx.ellipse(212,hy+4,7,5.5,0,0,7);ctx.fillStyle=INK;ctx.fill();
    ctx.save();ctx.translate(0,hy-8);ctx.scale(1,blink);ctx.translate(0,-(hy-8));ctx.fillStyle=INK;ctx.beginPath();ctx.arc(180,hy-8,5,0,7);ctx.fill();ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(178.5,hy-9.5,1.6,0,7);ctx.fill();ctx.restore();
    st(c.cara==='triste'?`M196 ${hy+22} Q202 ${hy+16} 208 ${hy+22}`:`M194 ${hy+16} Q202 ${hy+24} 210 ${hy+16}`,s*0.4);
    ctx.restore();
  }else if(/^oso/.test(c.especie||'')){
    const PO=c.especie==='osoPolar',PE=PO?'#F4F1EA':'#8B5A2B',CL=PO?'#E2DACB':'#D2A06B',OS=PO?'#2B2B33':'#4A2E1A',ls=(pose==='camina'||pose==='carga')?sw*0.35:0;
    const pata=d=>{ln(d,INK,s*4.4);ln(d,PE,s*3.2)};
    [`M84 238 L${84+ls} 286`,`M116 238 L${116-ls} 286`].forEach(pata);
    [[84+ls,290],[116-ls,290]].forEach(([x,y])=>{ctx.beginPath();ctx.ellipse(x,y,17,9,0,0,7);ctx.fillStyle=OS;ctx.fill();ctx.lineWidth=s*0.5;ctx.strokeStyle=INK;ctx.stroke()});
    ctx.beginPath();ctx.ellipse(100+ms,192,54,72,0,0,7);ctx.fillStyle=PE;ctx.fill();ctx.lineWidth=s*0.8;ctx.strokeStyle=INK;ctx.stroke();
    ctx.beginPath();ctx.ellipse(100+ms,204,32,46,0,0,7);ctx.fillStyle=CL;ctx.fill();
    ctx.save();ctx.translate(tiembla,cy-80+resp*0.2);
    [[62,44],[138,44]].forEach(([x,y])=>{circ(x,y,17,PE,s*0.6);circ(x,y,8,CL,0)});
    circ(100,80,47,PE,s*0.8);
    ctx.beginPath();ctx.ellipse(100,100,24,18,0,0,7);ctx.fillStyle=CL;ctx.fill();ctx.lineWidth=s*0.4;ctx.strokeStyle=INK;ctx.stroke();
    ctx.beginPath();ctx.ellipse(100,91,9,6.5,0,0,7);ctx.fillStyle=INK;ctx.fill();
    ctx.save();ctx.translate(0,72);ctx.scale(1,blink);ctx.translate(0,-72);
    if(c.cara==='picaro'){ctx.fillStyle=INK;[82,118].forEach(x=>{ctx.beginPath();ctx.ellipse(x,72,6,3.2,0,0,7);ctx.fill()})}
    else{const r=c.cara==='sorpresa'||c.cara==='asustado'?7:5.5;ctx.fillStyle=INK;ctx.beginPath();ctx.arc(82,72,r,0,7);ctx.arc(118,72,r,0,7);ctx.fill();
      ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(80,70,1.8,0,7);ctx.arc(116,70,1.8,0,7);ctx.fill()}
    ctx.restore();
    st('M100 97 L100 103',s*0.35);
    if(c.cara==='sorpresa'||c.cara==='asustado'){ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(100,110,5,6,0,0,7);ctx.fill()}
    else st({feliz:'M90 104 Q100 114 110 104',serio:'M92 108 L108 108',triste:'M90 111 Q100 102 110 111',enojado:'M90 111 Q100 103 110 111',picaro:'M90 106 Q102 112 112 102'}[c.cara]||'M90 104 Q100 114 110 104',s*0.45);
    if(c.cara==='enojado'||c.cara==='triste')st(c.cara==='enojado'?'M72 60 L92 66 M108 66 L128 60':'M72 64 L92 60 M108 60 L128 64',s*0.5);
    ctx.restore();
    const BO={parado:['M72 150 L62 190 L66 222','M128 150 L138 190 L134 222'],saluda:['M72 150 L62 190 L66 222',`M128 150 L160 120 L${168+sw/3} 78`],
      piensa:['M72 150 L62 190 L66 222','M128 150 L142 170 L118 122'],celebra:[`M72 150 L46 122 L${32+sw/4} 82`,`M128 150 L154 122 L${168-sw/4} 82`],
      'señala':['M72 150 L62 190 L66 222','M128 150 L160 146 L192 140'],camina:[`M72 150 L${64-sw/2} 190 L${62-sw} 220`,`M128 150 L${136+sw/2} 190 L${138+sw} 220`],
      triste:['M74 156 L66 200 L68 232','M126 156 L134 200 L132 232'],carga:['M74 150 L52 176 L44 196','M126 150 L148 176 L156 196']};
    if(pose==='carga')caja(42,164,116,72);
    (BO[pose]||BO.parado).forEach(d=>{pata(d);const q=d.match(/-?[\d.]+/g).map(Number);circ(q[4],q[5],11,OS,s*0.45)});
  }else{
  // ---- detrás del cuerpo
  if(ropa==='rey')fillSt(`M70 ${n+6} L130 ${n+6} L${152+ms*2} 290 Q100 298 ${48+ms*2} 290 Z`,'#C0392B');
  // ---- piernas (de palo: muslo normal y de la rodilla para abajo un palo de madera)
  const PALO=(c.piernas==='palo'||c.piernas==='palo1')?L.map(d=>d.match(/-?[\d.]+/g).map(Number)):null;
  if(PALO)PALO.forEach((q,i)=>{L[i]=`M${q[0]} ${q[1]} L${(q[0]+q[2])/2} ${(q[1]+q[3])/2} L${q[2]} ${q[3]}`});
  L.forEach(d=>st(d));
  if(ropa==='samurai')L.forEach(d=>manga(d,'#3A3A48',22,0.8));
  if(ropa==='medieval')L.forEach(d=>manga(d,'#7D858F',14,0.92));
  if(ropa==='galo')L.forEach(d=>manga(d,'#A0522D',18,0.88));
  if(ropa==='campesino')L.forEach(d=>manga(d,'#7A5230',18,0.85));
  if(ropa==='soldado'){L.forEach(d=>manga(d,'#77744A',18,0.72));L.forEach(d=>manga(d,'#4A3A2A',16,0.93))}
  if(ropa==='moderno')L.forEach(d=>manga(d,'#3B5BA9',18,0.9));
  if(ropa==='traje')L.forEach(d=>manga(d,col,16,0.92));
  if(ropa==='formal')L.forEach(d=>manga(d,'#2B2B33',16,0.9));
  if(ropa==='holandes'){L.forEach(d=>manga(d,'#F4F1EA',13,0.92));L.forEach(d=>manga(d,col,20,0.6))}
  if(ropa==='barroco'){L.forEach(d=>manga(d,'#F4F1EA',13,0.92));L.forEach(d=>manga(d,'#3A3A48',19,0.55))}
  if(ropa==='napoleon'||ropa==='imperio'){L.forEach(d=>manga(d,'#1E1E24',18,0.95));L.forEach(d=>manga(d,'#F4F1EA',17,0.58))}
  st(`M100 ${cy+42} L100 215`);
  if(PALO)PALO.forEach(q=>{const d=`M${q[2]} ${q[3]} L${q[4]} ${q[5]}`;ln(d,INK,s*2.1);ln(d,'#B07A45',s*1.0);circ(q[4],q[5],s*0.75,INK,0)});
  // ---- ropa del torso
  if(ropa==='china'){tunica(n,272,26,46,col);ln(`M${58+ms} 262 Q100 272 ${142+ms} 262`,ORO,6);
    fillSt(`M88 ${n} L114 ${n+36} L106 ${n+42} L84 ${n+8} Z`,ORO,s*0.4);fillSt('M66 172 L134 172 L136 186 L64 186 Z',ORO,s*0.5)}
  if(ropa==='kimono'){tunica(n,284,24,34,col);
    [[84,150],[116,212],[86,240],[112,262],[118,160]].forEach(([x,y])=>circ(x,y,4,'#FFFFFF',0));
    fillSt(`M86 ${n} L112 ${n+46} L120 ${n+40} L96 ${n} Z`,'#FFFFFF',s*0.4);fillSt('M71 166 L129 166 L131 192 L69 192 Z','#E8453C',s*0.5);ln('M88 179 L112 179',ORO,4)}
  if(ropa==='samurai'){fillSt(`M72 ${n+4} L128 ${n+4} L132 196 L68 196 Z`,col);
    for(let y=n+20;y<194;y+=14)ln(`M74 ${y} L126 ${y}`,ORO,3);
    ['M66 196 L88 196 L86 242 L60 237 Z','M90 196 L110 196 L111 244 L89 244 Z','M112 196 L134 196 L140 237 L114 242 Z'].forEach(d=>fillSt(d,col,s*0.5));ln('M64 218 L136 218',ORO,3);
    fillSt(`M56 ${n+8} L80 ${n+4} L82 ${n+40} L58 ${n+44} Z`,col,s*0.5);fillSt(`M144 ${n+8} L120 ${n+4} L118 ${n+40} L142 ${n+44} Z`,col,s*0.5)}
  if(ropa==='rey'){tunica(n,240,24,34,col);fillSt('M70 186 L130 186 L131 196 L69 196 Z',ORO,s*0.4);ln(`M100 ${n+14} L100 238`,ORO,4)}
  if(ropa==='romano'){tunica(n,236,24,32,col);
    for(let x=72;x<128;x+=11)fillSt(`M${x} 194 L${x+9} 194 L${x+9} 232 L${x} 232 Z`,'#8B5A2B',s*0.35);
    fillSt(`M70 ${n+2} L130 ${n+2} L128 196 Q100 204 72 196 Z`,'#C9923B');st(`M84 ${n+28} Q100 ${n+38} 116 ${n+28} M100 ${n+38} L100 188`,s*0.35)}
  if(ropa==='medieval'){tunica(n,240,26,32,col);
    for(let y=n+14;y<236;y+=12)for(let x=76;x<126;x+=10)ln(`M${x} ${y} q5 6 10 0`,'rgba(30,30,36,0.35)',2);
    fillSt(`M78 ${n+2} L122 ${n+2} L128 236 L72 236 Z`,'#F4F1EA',s*0.5);ln('M100 150 L100 222 M84 176 L116 176','#E8453C',9);fillSt('M74 196 L126 196 L127 204 L73 204 Z','#8B5A2B',s*0.35)}
  if(ropa==='vestido'){fillSt(`M76 178 Q100 170 124 178 Q${150+ms} 230 ${160+ms*2} 286 Q100 300 ${40+ms*2} 286 Q${50+ms} 230 76 178 Z`,col);
    for(let x=48;x<=152;x+=13)circ(x+ms*2,288+(Math.abs(x-100)<40?5:0),6,'#FFFFFF',s*0.25);
    fillSt(`M80 ${n+2} Q100 ${n-6} 120 ${n+2} L116 184 L84 184 Z`,col);fillSt(`M76 ${n+4} Q100 ${n+22} 124 ${n+4} Q100 ${n+10} 76 ${n+4} Z`,'#FFFFFF',s*0.3);
    fillSt('M100 180 L86 170 L86 190 Z M100 180 L114 170 L114 190 Z','#FF6B6B',s*0.3)}
  if(ropa==='soldado'){fillSt(`M74 ${n+2} Q100 ${n-6} 126 ${n+2} L128 214 L72 214 Z`,col);
    fillSt(`M88 ${n} L100 ${n+16} L112 ${n} Z`,'#77744A',s*0.35);
    fillSt(`M78 ${n+22} L94 ${n+22} L94 ${n+38} L78 ${n+38} Z M106 ${n+22} L122 ${n+22} L122 ${n+38} L106 ${n+38} Z`,'#7E7C4C',s*0.3);
    ln('M72 200 L128 200','#5A3E2B',8);fillSt('M94 195 L106 195 L106 205 L94 205 Z',ORO,s*0.25);
    [n+48,n+62,n+76].forEach(y=>circ(100,y,2.6,ORO,0))}
  if(ropa==='moderno'){fillSt(`M76 ${n+2} Q100 ${n-6} 124 ${n+2} L127 210 L73 210 Z`,col);
    fillSt(`M86 ${n} L100 ${n+12} L114 ${n} Z`,'#FFFFFF',s*0.3);ln(`M100 ${n+12} L100 206`,'rgba(30,30,36,0.35)',3);[n+28,n+46].forEach(y=>circ(100,y,2.4,'#FFFFFF',0))}
  if(ropa==='traje'){fillSt(`M74 ${n+2} Q100 ${n-6} 126 ${n+2} L130 218 L70 218 Z`,col);
    fillSt(`M88 ${n} L112 ${n} L100 ${n+40} Z`,'#FFFFFF',s*0.3);fillSt(`M97 ${n+6} L103 ${n+6} L105 ${n+34} L100 ${n+40} L95 ${n+34} Z`,'#C0392B',s*0.25);
    st(`M88 ${n} L100 ${n+40} L112 ${n}`,s*0.35);[n+52,n+68].forEach(y=>circ(100,y,2.6,INK,0))}
  if(ropa==='galo'){tunica(n,226,24,32,col);
    ctx.save();ctx.clip(new Path2D(`M${100-24} ${n} L${100+24} ${n} L${132+ms} 226 L${68+ms} 226 Z`));for(let x=64;x<140;x+=16)ln(`M${x} ${n} L${x+ms} 226`,'rgba(255,230,120,0.45)',4);for(let y=n+14;y<226;y+=16)ln(`M60 ${y} L140 ${y}`,'rgba(30,30,36,0.25)',4);ctx.restore();
    ln('M70 196 L130 196','#5A3E2B',7);circ(100,196,5,ORO,s*0.25);
    ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.beginPath();ctx.arc(100,n+2,15,0.35,Math.PI-0.35);ctx.stroke();ctx.lineWidth=4.5;ctx.strokeStyle=ORO;ctx.stroke();circ(87,n+8,3.5,ORO,s*0.2);circ(113,n+8,3.5,ORO,s*0.2)}
  if(ropa==='campesino'){fillSt(`M76 ${n+2} Q100 ${n-6} 124 ${n+2} L128 212 L72 212 Z`,col);ln('M72 204 L128 204','#A0522D',6);
    st(`M100 ${n+4} L100 ${n+30} M95 ${n+10} L105 ${n+10} M95 ${n+20} L105 ${n+20}`,s*0.3);fillSt('M78 236 L90 236 L90 248 L78 248 Z','#C9A36B',s*0.3)}
  if(ropa==='formal'){fillSt(`M74 ${n+2} Q100 ${n-6} 126 ${n+2} L130 205 L${138+ms} 252 L114 214 L86 214 L${62+ms} 252 L70 205 Z`,col);
    fillSt(`M90 ${n+2} L110 ${n+2} L100 ${n+36} Z`,'#FFFFFF',s*0.3);fillSt(`M100 ${n+6} L88 ${n} L88 ${n+12} Z M100 ${n+6} L112 ${n} L112 ${n+12} Z`,'#E8453C',s*0.3);
    [n+48,n+62].forEach(y=>circ(100,y,2.6,ORO,0))}
  if(ropa==='napoleon'||ropa==='imperio'){fillSt(`M74 ${n+2} Q100 ${n-6} 126 ${n+2} L130 205 L${136+ms} 252 L114 214 L86 214 L${64+ms} 252 L70 205 Z`,col);
    fillSt(`M90 ${n+4} L110 ${n+4} L112 212 L88 212 Z`,'#F4F1EA',s*0.3);fillSt(`M86 ${n} Q100 ${n+9} 114 ${n} L112 ${n-6} Q100 ${n+1} 88 ${n-6} Z`,'#C0392B',s*0.3);
    [n+30,n+50,n+70].forEach(y=>{circ(84,y,2.8,ORO,0);circ(116,y,2.8,ORO,0)});
    if(ropa==='imperio'){fillSt(`M58 ${n+6} Q70 ${n-6} 86 ${n+2} L84 ${n+13} Q70 ${n+15} 58 ${n+6} Z`,ORO,s*0.3);fillSt(`M142 ${n+6} Q130 ${n-6} 114 ${n+2} L116 ${n+13} Q130 ${n+15} 142 ${n+6} Z`,ORO,s*0.3);ln('M74 198 L126 198','#C0392B',7)}}
  if(ropa==='barroco'){tunica(n,232,25,35,col);ln(`M100 ${n+20} L100 228`,ORO,4);[n+36,n+52,n+68].forEach(y=>circ(108,y,2.8,ORO,0));ln(`M${66+ms} 224 Q100 233 ${134+ms} 224`,ORO,5);
    fillSt(`M74 ${n+1} Q100 ${n-6} 126 ${n+1} L130 ${n+25} Q114 ${n+31} 100 ${n+14} Q86 ${n+31} 70 ${n+25} Z`,'#FFFFFF',s*0.35)}
  if(ropa==='holandes'){tunica(n,228,25,35,col);ln(`M100 ${n+20} L100 222`,'rgba(255,255,255,0.25)',3);[n+38,n+52,n+66].forEach(y=>circ(100,y,2.8,ORO,0));ln(`M${69+ms} 198 L${131+ms} 198`,'#8B5A2B',7);fillSt('M93 193 L107 193 L107 204 L93 204 Z',ORO,s*0.25)}
  if(ropa==='holandesa'){fillSt(`M76 178 Q100 170 124 178 Q${146+ms} 230 ${156+ms*2} 286 Q100 298 ${44+ms*2} 286 Q${54+ms} 230 76 178 Z`,col);
    fillSt(`M80 ${n+2} Q100 ${n-6} 120 ${n+2} L117 184 L83 184 Z`,col);fillSt(`M85 182 L115 182 L${127+ms} 272 Q100 280 ${73+ms} 272 Z`,'#F4F1EA',s*0.4);ln('M80 182 L120 182','#F4F1EA',7)}
  if(ropa==='holandes'||ropa==='holandesa'){const q=[];for(let i=0;i<=8;i++)q.push([66+i*8.5,n+6+Math.sin(i/8*Math.PI)*13]);q.forEach(([x,y])=>circ(x,y,9,'#FFFFFF',s*0.28));fillSt(`M68 ${n+2} Q100 ${n-6} 132 ${n+2} Q100 ${n+22} 68 ${n+2} Z`,'#FFFFFF',0)}
  // ---- cabeza
  ctx.save();ctx.translate(tiembla,cy-80+resp*0.2);
  const pe=c.pelo||'ninguno',cp=c.colorPelo||'#5A3E2B',ca=c.colorAcc||(c.accesorio==='flor'?'#FF7EB6':'#FF6B6B');
  if(pe==='melena')fillSt('M54 70 Q46 104 50 134 Q66 142 80 130 L120 130 Q134 142 150 134 Q154 104 146 70 Z',cp,s*0.4);
  if(pe==='mono')circ(100,30,21,cp,s*0.4);
  if(pe==='colitas')[[38,66],[162,66]].forEach(([x,y])=>{fillSt(`M${x} ${y-24} Q${x+(x<100?-22:22)} ${y+6} ${x} ${y+34} Q${x+(x<100?12:-12)} ${y+6} ${x} ${y-24} Z`,cp,s*0.4);circ(x+(x<100?8:-8),y-18,6,ca,s*0.3)});
  if(pe==='trenzas')[54,146].forEach(x=>{for(let y=98;y<=162;y+=16)fillSt(`M${x-13} ${y} Q${x} ${y-13} ${x+13} ${y} Q${x} ${y+13} ${x-13} ${y} Z`,cp,s*0.35);fillSt(`M${x} 176 L${x-10} 168 L${x-10} 184 Z M${x} 176 L${x+10} 168 L${x+10} 184 Z`,ca,s*0.3)});
  if(ropa==='barroco')[[58,66],[50,86],[54,108],[62,127],[142,66],[150,86],[146,108],[138,127],[72,44],[128,44]].forEach(([x,y])=>circ(x,y,15,c.colorPelo||'#5A3E2B',s*0.35));
  circ(100,80,44,c.color,s);
  if(ropa==='barroco')[[66,52],[82,41],[100,37],[118,41],[134,52]].forEach(([x,y])=>circ(x,y,12,c.colorPelo||'#5A3E2B',s*0.3));
  if(pe!=='ninguno'){fillSt('M56 74 Q54 28 100 30 Q146 28 144 74 Q138 50 116 48 Q104 58 90 48 Q64 50 56 74 Z',cp,s*0.4);
    if(pe==='corto')fillSt('M57 70 Q50 98 58 118 L68 114 Q62 94 66 66 Z M143 70 Q150 98 142 118 L132 114 Q138 94 134 66 Z',cp,s*0.4);
    if(pe==='mono')ln('M84 36 Q100 28 116 36',ca,6)}
  if(ropa==='holandes'){fillSt('M66 50 L72 6 Q100 -4 128 6 L134 50 Z','#26262F',s*0.5);ln('M69 36 L131 36','#8B5A2B',8);fillSt('M30 52 Q100 30 170 52 Q172 62 150 60 Q100 46 50 60 Q28 62 30 52 Z','#26262F',s*0.5)}
  if(ropa==='holandesa'){fillSt('M52 90 Q40 24 100 28 Q160 24 148 90 L138 88 Q142 48 100 48 Q58 48 62 88 Z','#FFFFFF',s*0.4)}
  const cara=c.cara,cb=c.colorBarba||(c.barba==='barbaLarga'?'#DADDE2':'#5A3E2B');
  ctx.save();ctx.translate(0,80);ctx.scale(1,blink);ctx.translate(0,-80);
  if(cara==='asustado')[85,115].forEach(x=>{circ(x,78,9,'#FFFFFF',3);circ(x,78,3.5,INK,0)});
  else if(cara==='picaro'){ctx.fillStyle=INK;[85,115].forEach(x=>{ctx.beginPath();ctx.ellipse(x,80,6,3.5,0,0,7);ctx.fill()});st('M78 75 L92 76 M108 76 L122 75',s*0.4)}
  else{ctx.fillStyle=INK;ctx.beginPath();ctx.arc(85,78,5.5,0,7);ctx.arc(115,78,5.5,0,7);ctx.fill()}
  ctx.restore();
  const bj=(c.barba==='bigote'||c.barba==='barba')?6:0;ctx.save();ctx.translate(0,bj);
  if(cara==='sorpresa'){ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(100,98,7,9,0,0,7);ctx.fill()}
  else st({feliz:'M86 92 Q100 108 114 92',serio:'M88 98 L112 98',preocupado:'M86 101 Q93 95 100 100 Q107 105 114 99',triste:'M86 104 Q100 90 114 104',enojado:'M87 105 Q100 95 113 105',
    picaro:'M86 96 Q102 106 117 90',asustado:'M84 100 Q88 94 92 100 Q96 106 100 100 Q104 94 108 100 Q112 106 116 100'}[cara]||'M86 92 Q100 108 114 92',s*0.7);ctx.restore();
  const CEJ={feliz:'M76 64 Q85 59 94 64 M106 64 Q115 59 124 64',sorpresa:'M76 58 Q85 52 94 58 M106 58 Q115 52 124 58',serio:'M76 64 L94 64 M106 64 L124 64',preocupado:'M76 64 Q86 62 95 55 M105 55 Q114 62 124 64',
    triste:'M76 66 L94 60 M106 60 L124 66',enojado:'M75 59 L95 69 M105 69 L125 59',picaro:'M76 66 L94 67 M106 61 Q116 52 125 58',asustado:'M76 63 L94 55 M106 55 L124 63'};
  if(c.cejas||['enojado','picaro','asustado','preocupado'].includes(cara))st(CEJ[cara]||CEJ.feliz,s*0.6);
  if(cara==='asustado')fillSt('M138 58 Q145 72 138 77 Q131 72 138 58 Z','#9FD3FF',s*0.35);
  if(cara==='enojado')ln('M128 50 L136 58 M136 50 L128 58','#E8453C',4);
  const bigote='M82 95 Q91 86 100 92 Q109 86 118 95 Q109 99 100 95 Q91 99 82 95 Z';
  if(c.barba==='bigote')fillSt(bigote,cb,s*0.4);
  if(c.barba==='barba'){fillSt('M60 84 Q62 128 100 134 Q138 128 140 84 Q132 110 116 111 L84 111 Q68 110 60 84 Z',cb,s*0.5);fillSt(bigote,cb,s*0.4)}
  if(c.barba==='barbaLarga'){fillSt('M64 92 Q66 120 84 132 Q96 160 100 178 Q104 160 116 132 Q134 120 136 92 Q126 112 112 111 L88 111 Q74 112 64 92 Z',cb,s*0.5);
    fillSt('M82 88 Q91 80 100 85 Q109 80 118 88 Q126 100 128 114 Q116 97 100 90 Q84 97 72 114 Q74 100 82 88 Z',cb,s*0.4)}
  // sombreros y cascos
  if(ropa==='china'){fillSt('M64 50 Q100 16 136 50 Z',INK,s*0.4);fillSt('M52 46 L66 40 L66 50 Z M148 46 L134 40 L134 50 Z',INK,s*0.3);circ(100,26,6,ORO)}
  if(ropa==='samurai'){fillSt('M56 58 Q100 2 144 58 Z','#3A3A48',s*0.5);fillSt('M48 54 L152 54 L148 62 L52 62 Z','#3A3A48',s*0.4);
    fillSt('M54 60 L40 92 L64 86 Z M146 60 L160 92 L136 86 Z','#3A3A48',s*0.4);fillSt('M100 34 Q76 22 66 -2 Q86 16 100 22 Q114 16 134 -2 Q124 22 100 34 Z',ORO,s*0.35)}
  if(ropa==='rey'){fillSt('M64 50 L62 18 L80 34 L92 8 L100 28 L108 8 L120 34 L138 18 L136 50 Z',ORO,s*0.55);[80,100,120].forEach(x=>circ(x,42,4.5,'#E8453C',s*0.2))}
  if(ropa==='romano'){fillSt('M64 38 Q100 -20 136 38 Q100 12 64 38 Z','#E8453C',s*0.45);fillSt('M58 58 Q100 4 142 58 Z','#C9923B',s*0.5);
    fillSt('M58 56 L56 92 L70 88 L71 58 Z M142 56 L144 92 L130 88 L129 58 Z','#C9923B',s*0.4)}
  if(ropa==='medieval'){fillSt('M56 60 Q100 2 144 60 Z','#AEB6BF',s*0.5);fillSt('M54 56 L146 56 L146 64 L54 64 Z','#8D96A0',s*0.4);fillSt('M96 62 L104 62 L103 88 L97 88 Z','#8D96A0',s*0.35)}
  if(ropa==='galo'){['M58 62 Q46 92 52 132 L62 130 Q58 96 66 66 Z','M142 62 Q154 92 148 132 L138 130 Q142 96 134 66 Z'].forEach(d=>fillSt(d,'#D9822B',s*0.4));
    ln('M50 100 L62 100 M50 114 L62 114 M138 100 L150 100 M138 114 L150 114','rgba(30,30,36,0.5)',3);
    fillSt('M54 74 Q46 42 70 30 Q80 14 96 24 Q110 10 122 24 Q144 22 148 46 Q152 62 146 74 Q136 54 118 52 Q100 60 82 52 Q64 54 54 74 Z','#D9822B',s*0.45)}
  if(ropa==='campesino'){fillSt('M70 50 Q72 16 100 14 Q128 16 130 50 Z','#E3C565',s*0.45);ln('M72 42 L128 42','#A0522D',5);fillSt('M36 52 Q100 34 164 52 Q100 66 36 52 Z','#E3C565',s*0.45)}
  if(ropa==='soldado'){fillSt('M58 56 L54 100 L70 96 L70 60 Z M142 56 L146 100 L130 96 L130 60 Z',col,s*0.35);
    fillSt('M58 58 Q60 20 100 18 Q140 20 142 58 Z',col,s*0.5);fillSt('M56 56 L150 58 Q156 64 148 66 L56 64 Z','#5A5A3A',s*0.4);circ(100,36,6.5,ORO,s*0.25)}
  if(ropa==='formal'){fillSt('M70 44 L72 2 L128 2 L130 44 Z',col,s*0.45);ln('M72 36 L128 36','#E8453C',6);fillSt('M54 46 Q100 36 146 46 L146 51 Q100 42 54 51 Z',col,s*0.4)}
  if(ropa==='napoleon'||ropa==='imperio'){if(ropa==='imperio')fillSt('M64 36 Q100 -18 136 36 Q100 8 64 36 Z','#FFFFFF',s*0.3);
    fillSt('M28 56 Q48 42 68 32 Q100 0 132 32 Q152 42 172 56 Q100 40 28 56 Z','#1E1E24',s*0.45);if(ropa==='imperio')ln('M36 53 Q100 38 164 53',ORO,4);
    circ(122,32,9,'#2C5FBF',s*0.25);circ(122,32,6,'#FFFFFF',0);circ(122,32,3,'#C0392B',0)}
  if(c.accesorio==='gorra')fillSt('M58 62 Q100 18 142 62 L170 66 L58 66 Z','#FF6B6B',s*0.8);
  if(c.accesorio==='lazo')fillSt('M120 40 L145 25 L145 55 Z M120 40 L135 62 L110 60 Z',ca,s*0.6);
  if(c.accesorio==='flor'){for(let a=0;a<5;a++)circ(128+Math.cos(a*1.257)*9,40+Math.sin(a*1.257)*9,8,ca,s*0.3);circ(128,40,5,'#FFD93D',s*0.25)}
  if(c.accesorio==='diadema'){ctx.beginPath();ctx.arc(100,80,45,-2.55,-0.59);ctx.lineWidth=13;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=8;ctx.strokeStyle=ca;ctx.stroke()}
  if(c.accesorio==='sombrerito'){fillSt('M66 46 Q68 14 100 12 Q132 14 134 46 Z','#F4E3B5',s*0.45);fillSt('M67 36 Q100 30 133 36 L134 46 L66 46 Z',ca,s*0.35);fillSt('M44 50 Q100 30 156 50 Q100 62 44 50 Z','#F4E3B5',s*0.45);circ(130,36,7,ca,s*0.3)}
  if(c.accesorio==='casco'){const cc=c.colorAcc||'#FFC93C';fillSt('M58 62 Q60 14 100 12 Q140 14 142 62 Z',cc,s*0.45);ln('M100 14 L100 60','rgba(0,0,0,0.2)',5);fillSt('M42 60 L158 60 Q162 70 150 72 L50 72 Q38 70 42 60 Z',cc,s*0.4);circ(100,40,10,'#FFF3B0',s*0.3)}
  if(c.accesorio==='cofia'){fillSt('M62 56 Q100 18 138 56 Q100 44 62 56 Z','#FFFFFF',s*0.4);for(let x=64;x<=136;x+=12)circ(x,56-Math.sin((x-64)/72*Math.PI)*12,5,'#FFFFFF',s*0.25)}
  if(c.accesorio==='parche'){st('M60 66 Q100 56 140 70',s*0.5);ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(115,78,12,10,0,0,7);ctx.fill()}
  if(c.accesorio==='lentes'){ctx.fillStyle='rgba(255,255,255,0.35)';ctx.lineWidth=s*0.6;ctx.strokeStyle=INK;[85,115].forEach(x=>{ctx.beginPath();ctx.arc(x,78,13,0,7);ctx.fill();ctx.stroke()});st('M98 78 L102 78',s*0.6)}
  ctx.restore();
  // ---- brazos y mangas
  if(pose==='carga')caja(54,152,92,58);
  if(pose==='cava'){ctx.save();ctx.translate(0,dg);ln('M66 160 L172 274',INK,14);ln('M66 160 L172 274','#A0703F',8);ln('M60 154 L74 168',INK,16);ctx.translate(172,274);ctx.rotate(Math.atan2(114,106)-Math.PI/2);fillSt('M-15 -6 L15 -6 L15 20 Q0 38 -15 20 Z','#8E979F',s*0.45);ln('M-8 0 L-8 18','rgba(255,255,255,0.5)',3);ctx.restore()}
  if(pose==='escopeta'){ln('M68 208 L122 151',INK,17);ln('M68 208 L122 151','#8B5A2B',11);ln('M114 160 L180 90',INK,10);ln('M114 160 L180 90','#5A5F66',5);circ(118,156,4,ORO,0)}
  B[pose].forEach(d=>st(d));
  const MG={china:[col,26,0.8],kimono:[col,30,0.8],samurai:['#3A3A48',16,0.7],rey:[col,16,0.8],romano:[col,14,0.3],medieval:['#7D858F',14,0.85],vestido:[col,22,0.25],campesino:[col,16,0.55],formal:[col,14,0.85],soldado:[col,16,0.85],moderno:[col,16,0.45],traje:[col,14,0.88],galo:[col,16,0.5],barroco:[col,17,0.82],holandes:[col,17,0.82],holandesa:[col,16,0.82],napoleon:[col,15,0.86],imperio:[col,15,0.86]}[ropa];
  if(MG)B[pose].forEach(d=>manga(d,...MG));
  if(pose==='entrega'){ctx.save();ctx.translate(184,150+Math.sin(t*3)*3);ctx.rotate(-0.12);fillSt('M-4 -30 L42 -30 L42 26 L-4 26 Z','#FBF0D0',s*0.4);[-18,-7,4].forEach(y=>ln(`M4 ${y} L34 ${y}`,INK,2.5));circ(30,17,6,'#C0392B',s*0.2);ctx.restore();circ(182,152,8,c.color,s*0.4)}
  if(pose==='piensa'){ctx.globalAlpha*=lerp(Math.sin(t*2),-1,1,0.5,1);ctx.fillStyle='#fff';ctx.lineWidth=4;[[160,40,8],[178,18,12]].forEach(([x,y,r])=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke()})}
  }
  if(P.sombreado!==false){const d=c.mirar===-1?-1:1,hy=cy+resp*0.2,hx=100+tiembla;let g;ctx.globalAlpha=1;ctx.globalCompositeOperation='source-atop';
    // cuerpo y ropa como cilindro: luz a la izquierda, sombra a la derecha; sombra de la cabeza sobre el pecho
    ctx.save();ctx.beginPath();ctx.rect(30,n+8,140,300-n);ctx.clip();
    g=ctx.createLinearGradient(100-42*d,0,100+42*d,0);g.addColorStop(0,'rgba(255,255,255,0.16)');g.addColorStop(0.42,'rgba(255,255,255,0)');g.addColorStop(0.58,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${c.especie==='osoPolar'?0.08:0.28})`);ctx.fillStyle=g;ctx.fillRect(30,n,140,310);
    g=ctx.createRadialGradient(100+5*d,n+6,0,100+5*d,n+6,42);g.addColorStop(0,'rgba(0,0,0,0.24)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(40,n-40,120,100);ctx.restore();
    // cabeza: sombra abajo a la derecha y brillo arriba a la izquierda
    ctx.save();ctx.beginPath();ctx.arc(hx,hy,64,0,7);ctx.clip();
    g=ctx.createRadialGradient(hx-14*d,hy-16,4,hx-6*d,hy-8,72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(0.42,'rgba(0,0,0,0)');g.addColorStop(0.72,`rgba(0,0,0,${c.especie==='osoPolar'?0.12:0.36})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(hx-64,hy-64,128,128);
    g=ctx.createRadialGradient(hx-17*d,hy-19,0,hx-17*d,hy-19,22);g.addColorStop(0,'rgba(255,255,255,0.55)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(hx-50,hy-50,100,100);ctx.restore();
    ctx.globalCompositeOperation='source-over'}
  ctx.restore();
}
// Con sombreado el personaje se dibuja aparte y luego se pega (así el sombreado solo cae sobre él).
const OFF={};
// hipo: saltito periódico con globito "¡hip!" (cada HIPO_PER s desde hipoDesde)
let TITB=0;const HIPO_PER=1.6;
function hipoFase(c,t){if(!c||!c.hipo)return -1;const d=c.hipoDesde!=null?c.hipoDesde:0.3;if(t<d||(c.hipoHasta!=null&&t>c.hipoHasta))return -1;return (t-d)%HIPO_PER}
function dibPersonaje(ctx,c,cx,by,alto,lf){dibPersonajeBase(ctx,c,cx,by,alto,lf);if(!c._as&&!c._hip&&!c._inc&&P.efectos!==false)marcaPersonaje(ctx,c,cx,by,alto,lf)}
// signos sobre la cabeza (! sorpresa o susto, ? piensa o preocupado, rayitas de enojo, estrellitas al celebrar) y polvito al sentarse
function marcaPersonaje(ctx,c,cx,by,alto,lf){const t=lf/30,s=alto/300,dir=c.mirar===-1?-1:1,sent=c.pose==='sentado'||c.pose==='juega';
  if(sent&&t<0.7){ctx.save();const a=1-t/0.7;for(let i=0;i<5;i++){const dx=(i-2)*alto*0.09+(c.pose==='juega'?dir*alto*0.12:0);ctx.fillStyle=`rgba(225,212,190,${0.55*a})`;ctx.beginPath();ctx.arc(cx+dx+(i-2)*t*40*s,by-8*s-t*30*s,(10+t*40)*s,0,7);ctx.fill()}ctx.restore()}
  let tipo=null;if(c.cara==='sorpresa'||c.cara==='asustado')tipo='!';else if(c.pose==='piensa'||c.cara==='preocupado')tipo='?';else if(c.cara==='enojado')tipo='enojo';else if(c.pose==='celebra')tipo='estrellas';
  if(!tipo||c.especie&&c.especie!=='persona')return;
  const d=t-0.25;if(d<0||d>2.6)return;const a=d>2.3?1-(d-2.3)/0.3:1,pop=d<0.18?Math.sin(d/0.18*Math.PI/2)*1.25:1+(Math.max(0,0.3-d)*0.8),bob=Math.sin(t*5)*4*s;
  let hy=by-alto*(sent?0.86:1.06),hx=cx+dir*alto*(tipo==='enojo'||tipo==='estrellas'?0.08:0.26);{const T=ctx.getTransform(),sy=y=>T.transformPoint(new DOMPoint(cx,y)).y;if(TITB&&sy(hy-75*s)<TITB+12){hy=by-alto*(sent?0.66:0.84);hx=cx+dir*alto*0.38;if(sy(hy-75*s)<TITB+12)return}}const mx=Math.max(SAFE.left+40,Math.min(W-SAFE.right-40,hx));
  ctx.save();ctx.globalAlpha*=a;ctx.translate(mx,hy+bob);ctx.scale(pop*s,pop*s);ctx.lineJoin='round';
  if(tipo==='!'||tipo==='?'){ctx.font='700 110px Fredoka, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.rotate(dir*0.12);ctx.lineWidth=16;ctx.strokeStyle=INK;ctx.strokeText(tipo,0,0);ctx.fillStyle=tipo==='!'?'#FF6B6B':'#FFD93D';ctx.fillText(tipo,0,0);
    if(tipo==='!'&&c.cara==='asustado'){ctx.fillStyle='#7EC8F5';ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-70,10);ctx.quadraticCurveTo(-86,40,-70,50);ctx.quadraticCurveTo(-54,40,-70,10);ctx.fill();ctx.stroke()}}
  else if(tipo==='enojo'){ctx.strokeStyle='#E63946';ctx.lineWidth=11;ctx.lineCap='round';for(let i=0;i<4;i++){ctx.save();ctx.rotate(i*Math.PI/2+Math.PI/4);ctx.beginPath();ctx.moveTo(10,-14);ctx.quadraticCurveTo(22,-4,10,6);ctx.stroke();ctx.restore()}}
  else{for(let i=0;i<3;i++){const an=t*2+i*2.1,x=Math.cos(an)*60,y=Math.sin(an)*26-10,k=14+6*Math.sin(t*6+i);ctx.save();ctx.translate(x,y);ctx.fillStyle='#FFD93D';ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();for(let j=0;j<10;j++){const rr=j%2?k*0.45:k;ctx.lineTo(Math.cos(j*Math.PI/5-Math.PI/2)*rr,Math.sin(j*Math.PI/5-Math.PI/2)*rr)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}}
  ctx.restore()}
function dibPersonajeBase(ctx,c,cx,by,alto,lf){
  if(c.pose==='sentado'&&!c._as){const as=c.asiento||'trono';if(as==='cama'){dibCama(ctx,cx,by,alto*0.62,c.mirar||1,'atras');const c2=(P.diseno==='plano'&&typeof PLANO!=='undefined')?c:{...c,pose:'parado'};dibPersonaje(ctx,{...c2,_as:1},cx,by,alto,lf);dibCama(ctx,cx,by,alto*0.62,c.mirar||1,'frente');return}else if(as!=='ninguno')dibTrono(ctx,cx,by,alto*(as==='banco'?0.62:0.86),as);if(P.diseno!=='plano'||typeof PLANO==='undefined')c={...c,pose:'parado'};dibPersonaje(ctx,{...c,_as:1,asiento:c.asiento},cx,by,alto,lf);return}
  if(c.hipo&&!c._hip){const ph=hipoFase(c,lf/30),j=ph>=0&&ph<0.28?Math.sin(ph/0.28*Math.PI)*alto*0.06:0;
    ctx.save();ctx.translate(0,-j);dibPersonaje(ctx,{...c,_hip:1},cx,by,alto,lf);ctx.restore();
    if(ph>=0&&ph<0.85){const a=ph<0.6?1:1-(ph-0.6)/0.25,sc=0.55+0.45*Math.min(1,ph/0.12),dir=c.hipoLado||(Math.abs(cx-W/2)<80?(c.mirar===-1?-1:1):(cx>W/2?1:-1)),bb=by-alto*0.8-ph*30;const mw=alto*0.32,lim=x=>Math.max(SAFE.left+mw,Math.min(W-SAFE.right-mw,x));let bx=cx+dir*alto*0.4;if(Math.abs(lim(bx)-bx)>mw*0.4)bx=cx-dir*alto*0.4;bx=lim(bx);
      ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.translate(bx,bb);ctx.scale(sc,sc);ctx.font=`600 ${Math.round(alto*0.13)}px Fredoka, sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
      const w=ctx.measureText('¡hip!').width+alto*0.09,h=alto*0.17;ctx.fillStyle='#FFFFFF';ctx.strokeStyle=INK;ctx.lineWidth=Math.max(3,alto*0.012);
      ctx.beginPath();ctx.moveTo(-dir*w*0.12,0);ctx.lineTo(-dir*w*0.38,h/2+h*0.42);ctx.lineTo(-dir*w*0.02,0);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.roundRect(-w/2,-h/2,w,h,h/2);ctx.fill();ctx.stroke();
      ctx.fillStyle=INK;ctx.fillText('¡hip!',0,2);ctx.restore()}
    return}
  if(c.inclina&&!c._inc){const t=lf/30,d0=c.inclinaDesde||0,e=c.enderezaEn,r=x=>Math.max(0,Math.min(1,x)),ez=x=>x*x*(3-2*x);let k=ez(r((t-d0)/0.45));if(e!=null)k*=1-ez(r((t-e)/0.35));
    const ang=(c.inclina*Math.PI/180)*k*(c.mirar===-1?-1:1);ctx.save();ctx.translate(cx,by);ctx.rotate(ang);ctx.translate(-cx,-by);dibPersonaje(ctx,{...c,_inc:1},cx,by,alto,lf);ctx.restore();return}
  if(c.pose==='duerme'&&!c.dormido){const s=alto/300,t=lf/30,sent=false;
    if(FXon('sombras')){ctx.save();ctx.translate(cx,by+6*s);ctx.scale(1,0.1);const r=sent?alto*0.35:alto*0.6,gr=ctx.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba(0,0,0,0.4)');gr.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gr;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()}
    ctx.save();if(!sent){ctx.translate(cx+alto*0.45,by-alto*0.03);ctx.rotate(-Math.PI/2+Math.sin(t*1.6)*0.006);ctx.translate(-cx,-by)}
    const c2={...c,pose:'parado',dormido:sent?'sentado':true,cara:c.cara||'feliz',mirar:1};
    if(P.diseno==='plano'&&typeof PLANO!=='undefined'&&PLANO.soporta(c2))PLANO.dibujar(ctx,c2,cx,by,alto,lf,null);else dibPersonaje(ctx,{...c2,cara:'serio'},cx,by,alto,lf);
    ctx.restore();
    ctx.save();ctx.fillStyle='#FFFFFF';ctx.strokeStyle=INK;ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle';
    const zx=sent?cx+alto*0.12:cx-alto*0.32,zy=sent?by-alto*0.75:by-alto*0.3;
    for(let i=0;i<3;i++){const k=(t*0.45+i/3)%1,x=zx+k*60*s,y=zy-k*170*s,px=(34+k*40)*s;ctx.globalAlpha=Math.min(1,(1-k)*2.2);ctx.font=font(px);ctx.lineWidth=8*s;ctx.strokeText('Z',x,y);ctx.fillText('Z',x,y)}
    ctx.restore();return}
  if(P.diseno!=='plano'||typeof PLANO==='undefined'){if(c.ropa==='mimo')c={...c,ropa:'moderno',colorRopa:c.colorRopa||'#f7f5ef'};if(c.ropa==='transito')c={...c,ropa:'policia'};if(c.pose==='empuja'||c.pose==='timon')c={...c,pose:'señala'};if(c.pose==='silencio')c={...c,pose:'piensa'};if(c.pose==='soborno')c={...c,pose:'entrega'};if(c.pose==='corre')c={...c,pose:'camina'};if(c.cara==='mareado')c={...c,cara:'asustado'};if(c.cara==='dormido')c={...c,cara:'serio'};if(c.ropa==='papa')c={...c,ropa:'rey'};if(c.ropa==='oficialAleman')c={...c,ropa:'soldado',colorRopa:c.colorRopa||'#6b7563'};if(c.ropa==='diacono')c={...c,ropa:'campesino'};if(c.ropa==='sotana')c={...c,ropa:'campesino',colorRopa:c.colorRopa||'#1f1d24'};if(c.ropa==='mangasCamisa')c={...c,ropa:'moderno',colorRopa:c.colorRopa||'#f6f3ea'};if(c.ropa==='corredor'||c.ropa==='carvajal'||c.ropa==='jinete')c={...c,ropa:'moderno'}}
  if(c.pose==='tijeras'&&P.diseno!=='plano')c={...c,pose:'señala'};
  // diseño plano (personajes del 3D): solo si el proyecto lo pide con "diseno":"plano"
  if(P.diseno==='plano'&&typeof PLANO!=='undefined'&&PLANO.soporta(c)){
    globalThis.BOCA_HABLA=c.habla?bocaNivel(lf):null;PLANO.dibujar(ctx,c,cx,by,alto,lf,FXon('sombras')&&FXC?Math.max(-30,Math.min(30,(cx-FXC.luz[0])/12)):null);globalThis.BOCA_HABLA=null;
    if(c.cara==='mareado'){const s=alto/300,t=lf/30,hx=cx+Math.sin(t*2.6)*7*s,hy=by-alto*0.93;ctx.save();for(let i=0;i<3;i++){const a=t*3+i*2.094,x=hx+Math.cos(a)*62*s,y=hy+Math.sin(a)*14*s,r=11*s;ctx.beginPath();for(let j=0;j<10;j++){const rr=j%2?r*0.45:r,aa=-Math.PI/2+j*Math.PI/5;ctx.lineTo(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr)}ctx.closePath();ctx.fillStyle='#FFD93D';ctx.fill();ctx.lineWidth=3*s;ctx.strokeStyle=INK;ctx.stroke()}ctx.restore()}
    if(c.conejos)dibConejosPersonaje(ctx,c,cx,by,alto,lf);return}
  if(P.sombreado===false)return dibPersonaje0(ctx,c,cx,by,alto,lf);
  const k=alto/300,w=Math.ceil(280*k),h=Math.ceil(400*k);let o=OFF.c;if(!o)o=OFF.c=document.createElement('canvas');
  if(o.width<w||o.height<h){o.width=Math.max(o.width,w);o.height=Math.max(o.height,h)}
  const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,o.width,o.height);dibPersonaje0(x,c,140*k,380*k,alto,lf);
  ctx.drawImage(o,0,0,w,h,cx-140*k,by-380*k,w,h);
  if(c.conejos)dibConejosPersonaje(ctx,c,cx,by,alto,lf);
}
function dibConejosPersonaje(ctx,c,cx,by,alto,lf){const k=alto/300;
  if(c.conejos){const t=lf/30,d=c.mirar===-1?-1:1;
    [[-118,0,1,0],[-64,6,1,2],[62,4,-1,1],[116,0,-1,3]].forEach(([dx,dy,dr,i])=>conejo(ctx,cx+dx*k,by+dy*k,0.75*k,dr,t,COLCON[i],i*1.3));
    [[-26,-70,1,-1.25,4],[22,-128,-1,1.25,1]].forEach(([dx,dy,dr,r,i])=>conejo(ctx,cx+dx*k+Math.sin(t*7+i)*2*k,by+dy*k,0.62*k,dr,t,COLCON[i],0,false,r))}
}
const ESCENARIOS={sierra:'Sierra Nevada de Santa Marta: selva de montaña con neblina y picos nevados',sierraPava:'Sierra Nevada: una pava cruza volando de golpe',sierraRama:'Sierra Nevada: pava posada en una rama',escalinata:'Escalera de piedra que sube por la selva hasta la neblina',escalinataHojas:'Escalones de piedra de cerca, tapados de hojas',teyuna:'Teyuna (Ciudad Perdida): terrazas redondas de piedra en la sierra',teyunaSelva:'Teyuna tapada por la selva',teyunaViva:'Teyuna en el año 800: casas de paja y gente tayrona',bogota:'Calle de Bogotá (años 90): edificios de ladrillo, Monserrate, semáforo y paso peatonal',bogotaTarde:'Calle de Bogotá al atardecer',bogotaRisa:'Calle de Bogotá con vecinos riéndose en las ventanas',rioBosteza:'Río Magdalena con un hipopótamo grande bostezando en la orilla',haciendaCamionHipo:'Hacienda: camión que se va y un hipopótamo grande que se queda',rioHipo:'Río Magdalena: un hipopótamo sale del agua de golpe',rioHipos:'Río Magdalena lleno de hipopótamos asomados',rioTardeHipos:'Río Magdalena al atardecer con mamá hipopótamo y crías',hacienda:'Hacienda con laguna, cerca y portón (Magdalena Medio)',haciendaCamion:'Hacienda: camión con jaulas de animales que se va',plazaSanPedro:'Plaza de San Pedro (Vaticano) con gente y banderas de Venezuela',plazaSanPedroTarde:'Plaza de San Pedro al atardecer',hospital:'Cuarto de hospital (ventana, monitor, suero)',rio:'Río Magdalena de día (orilla con palmera y matorrales)',rioTarde:'Río Magdalena al atardecer',rioCaiman:'Río Magdalena con un caimán nadando',rioTardeCaiman:'Río Magdalena al atardecer: un caimán cruza de golpe',caracas:'Calle colonial de Caracas con iglesia y el Ávila (tarde, 1812)',caracasTiembla:'Calle de Caracas temblando (caen tejas y polvo)',caracasRuinas:'Caracas en ruinas tras el terremoto (iglesia caída, escombros, polvo)',guatavita:'Laguna de Guatavita (cráter en el páramo)',guatavitaCeremonia:'Laguna de Guatavita en la ceremonia de El Dorado (balsa, hogueras)',guatavitaCorte:'Laguna de Guatavita con el corte para vaciarla (obreros, agua baja)',guatavitaDerrumbe:'Laguna de Guatavita: derrumbe en el corte y el agua sube',guatavitaTarde:'Laguna de Guatavita al atardecer (corte viejo en el borde)',cueva:'Cueva oscura con luz en la entrada y vasija de barro',cartagena:'Murallas de Cartagena de Indias (1741)',cartagenaTarde:'Murallas de Cartagena al atardecer',cartagenaFlota:'Cartagena con la flota inglesa atacando',cartagenaFlotaTarde:'Cartagena con la flota inglesa al atardecer',palafitos:'Lago de Maracaibo con palafitos y canoas (1499)',palafitosTarde:'Lago de Maracaibo con palafitos al atardecer',palafitosNoche:'Lago de Maracaibo de noche con el Relámpago del Catatumbo',palafitosPiratas:'Lago de Maracaibo de noche con barcos piratas y rayos',cubierta:'Cubierta de barco de noche (tormenta a lo lejos)',sanJuan:'San Juan de Puerto Rico de noche con barcos en llamas (1595)',playaDesembarco:'Playa de Normandía con barcos y lanchas (1944)',playaGuerra:'Playa vacía de Calais con búnker (1944)',libreriaVzla:'Librería en Venezuela (ventana con palmeras)',basilica:'Iglesia antigua por dentro (Roma, 897)',tiber:'Río Tíber con puente romano',tiberOndas:'Río Tíber con ondas en el agua',celda:'Celda de cárcel de noche',patioBerlin:'Patio de Berlín (1904) con vecinos en las ventanas',patioBerlinTarde:'Patio de Berlín al atardecer',granja:'Granja de Kentucky (1876) con olla de jabón',granjaTarde:'Granja de Kentucky al atardecer',granjaCarne:'Granja con lluvia de carne',granjaZopilotes:'Granja con zopilotes muy alto',cieloZopilotes:'Cielo con zopilotes',cieloVomito:'Cielo: zopilotes soltando trozos',establo:'Establo de caballos (de día)',establoNoche:'Establo de noche (farol y luna)',hipodromo:'Hipódromo de 1923 (tribuna, pista de pasto y meta)',hipodromoTarde:'Hipódromo al atardecer',cuartoBajoNoche:'Cuarto antiguo con ventana baja, de noche (luna y vela)',estadio1904:'Estadio olímpico de 1904 (pista y tribuna)',caminoTierra:'Camino de tierra con polvo y sol (1904)',huerto:'Huerto de manzanos',alaska:'Alaska: montañas nevadas y glaciar',alaskaTarde:'Alaska al atardecer',playaNome:'Playa de Nome con oro (1899)',bigBen:'Big Ben al atardecer (1949)',bigBenBandada:'Big Ben con bandada de estorninos',bigBenNoche:'Big Ben de noche',bigBenGuerra:'Big Ben en la guerra (apagado, reflectores)',esfera:'Reloj del Big Ben de cerca',esferaPajaros:'Reloj: estorninos llegando al minutero',esferaLlena:'Reloj: minutero lleno de estorninos',esferaLibre:'Reloj: estorninos saliendo volando',salaRadio:'Sala antigua con radio',maquinaria:'Maquinaria del reloj',sunol:'Calle de Sunol (día)',sunolTarde:'Calle de Sunol (atardecer)',barPueblo:'Bar del pueblo',correo:'Correo de Sunol',cuartoBajo:'Cuarto antiguo con ventana baja',calleRusa:'Calle rusa con nieve',puertaRusa:'Puerta de ciudad rusa con nieve',puerto:'Puerto con muelle ancho',puertoBarcos:'Puerto lleno de barcos',cuartoPobre:'Cuarto antiguo casi vacío',sfCalle:'Calle de San Francisco (1859)',sfCalleTarde:'Calle de San Francisco al atardecer',redaccion:'Oficina de periódico antiguo',bahia:'Bahía de San Francisco sin puente',bahiaPuente:'Bahía con el puente construido',congreso:'Congreso a lo lejos',campoSeco:'Campo seco con caquis (China 1974)',pozo:'Campo seco con el pozo',pozoTarde:'Campo con el pozo al atardecer',hueco:'Dentro del pozo (tierra roja)',excavacion:'Excavación con filas de guerreros',cazadero:'Campo de caza con castillo (1807)',cazaderoTarde:'Campo de caza al atardecer',canal:'Canal holandés con molino',canalTarde:'Canal holandés al atardecer',taberna:'Taberna holandesa (1637)',tulipanes:'Campo de tulipanes con molino',ninguno:'Ninguno (color liso)',faisanes:'Río con la isla y dos orillas',faisanesTarde:'Río con la isla al atardecer',islaFaisanes:'En la isla (monumento)',islaFaisanesTarde:'En la isla al atardecer',palacio:'Palacio',palacioNoche:'Palacio de noche (velas y luna)',salonShow:'Salón de exhibición con telón y palcos (1826)',museo:'Museo viejo con vitrinas y polvo (1854)',museoFuego:'Museo en llamas de noche (1854)',cuarto:'Cuarto antiguo con estantes',mercado:'Mercado',batalla:'Campo de batalla',mar:'Mar con barcos',aldea:'Aldea',castillo:'Castillo',bosque:'Bosque de noche',selva:'Selva de día',capitolio:'Capitolio de noche',capitolioDia:'Capitolio de día',tamesis:'Río Támesis sucio (Londres 1858)',alcantarilla:'Cloaca vieja de ladrillo',alcantarillaNueva:'Alcantarilla nueva con faroles',estacion:'Estación de tren (1880)',estacionTarde:'Estación de tren al atardecer',estacionTren:'Estación con tren de pasajeros',estacionTardeTren:'Estación con tren al atardecer',iran:'Irán (montañas secas y casas de barro)',estudio:'Escritorio de creadora (día)',estudioNoche:'Escritorio de creadora (noche)',kiruna:'Kiruna: calle con nieve e iglesia roja',kirunaLejos:'Kiruna de lejos con la montaña de la mina',kirunaGrietas:'Kiruna: calle con grietas y cerca de peligro',kirunaDerribo:'Kiruna: casas tumbándose con excavadora',mina:'Túnel de la mina por dentro',iglesiaRuedas:'Iglesia de Kiruna sobre ruedas (2025)',kirunaNueva:'Centro nuevo de Kiruna con la iglesia'};
// ===== fondos con profundidad (P.fx: neblina, degradados, sombras, luz, papel) =====
// piso = línea donde empieza el piso; luz = de dónde viene la luz; aire = color de la neblina; noche/dentro cambian la luz
const ESC_FX={sierra:{piso:1110,luz:[860,420],aire:'228,242,246'},sierraPava:{piso:1110,luz:[860,420],aire:'228,242,246'},sierraRama:{piso:1110,luz:[860,420],aire:'228,242,246'},escalinata:{piso:1000,luz:[860,420],aire:'228,242,246'},escalinataHojas:{piso:1000,luz:[860,420],aire:'228,242,246'},teyuna:{piso:1110,luz:[860,420],aire:'228,242,246'},teyunaSelva:{piso:1110,luz:[860,420],aire:'228,242,246'},teyunaViva:{piso:1110,luz:[860,420],aire:'230,240,236'},bogota:{piso:1100,luz:[880,440],aire:'228,238,248'},bogotaRisa:{piso:1100,luz:[880,440],aire:'228,238,248'},bogotaTarde:{piso:1100,luz:[160,700],aire:'255,200,170'},plazaSanPedro:{piso:1100,luz:[880,460],aire:'235,240,248'},plazaSanPedroTarde:{piso:1100,luz:[180,700],aire:'255,205,170'},hospital:{piso:1150,luz:[330,640],aire:'235,245,240',dentro:1,ventana:[110,560,300,330]},rio:{piso:1150,luz:[880,430],aire:'228,240,250'},rioBosteza:{piso:1150,luz:[880,430],aire:'228,240,250'},haciendaCamionHipo:{piso:1150,luz:[880,430],aire:'228,240,250'},rioHipo:{piso:1150,luz:[880,430],aire:'228,240,250'},rioHipos:{piso:1150,luz:[880,430],aire:'228,240,250'},rioTardeHipos:{piso:1150,luz:[820,760],aire:'255,200,160'},hacienda:{piso:1150,luz:[880,430],aire:'228,240,250'},haciendaCamion:{piso:1150,luz:[880,430],aire:'228,240,250'},rioCaiman:{piso:1150,luz:[880,430],aire:'228,240,250'},rioTarde:{piso:1150,luz:[820,760],aire:'255,200,160'},rioTardeCaiman:{piso:1150,luz:[820,760],aire:'255,200,160'},caracas:{piso:1100,luz:[880,470],aire:'240,232,215'},caracasTiembla:{piso:1100,luz:[880,470],aire:'240,232,215'},caracasRuinas:{piso:1100,luz:[880,470],aire:'236,226,206'},guatavita:{piso:1150,luz:[880,440],aire:'225,240,250'},guatavitaCeremonia:{piso:1150,luz:[870,470],aire:'250,236,210'},guatavitaCorte:{piso:1150,luz:[190,430],aire:'225,240,250'},guatavitaDerrumbe:{piso:1150,luz:[190,430],aire:'235,225,205'},guatavitaTarde:{piso:1150,luz:[180,650],aire:'255,200,160'},cueva:{piso:1150,luz:[880,640],aire:'90,80,70',dentro:1},cartagena:{piso:1110,luz:[880,430],aire:'225,240,250'},cartagenaFlota:{piso:1110,luz:[880,430],aire:'225,240,250'},cartagenaTarde:{piso:1110,luz:[190,720],aire:'255,200,160'},cartagenaFlotaTarde:{piso:1110,luz:[190,720],aire:'255,200,160'},palafitos:{piso:1150,luz:[900,560],aire:'225,240,250'},palafitosTarde:{piso:1150,luz:[860,700],aire:'255,200,140'},palafitosNoche:{piso:1150,luz:[540,760],aire:'60,60,110',noche:1,rayos:0,brillo:0},palafitosPiratas:{piso:1150,luz:[540,760],aire:'60,60,110',noche:1,rayos:0,brillo:0},cubierta:{piso:1150,luz:[880,730],aire:'60,60,110',noche:1,rayos:0},sanJuan:{piso:1150,luz:[820,960],aire:'120,60,60',noche:1,rayos:0},playaDesembarco:{piso:1090,luz:[860,430],aire:'222,232,240'},playaGuerra:{piso:1090,luz:[860,430],aire:'222,232,240'},libreriaVzla:{piso:1150,luz:[810,870],aire:'255,232,190',dentro:1,ventana:[640,720,340,300]},basilica:{piso:1150,luz:[135,750],aire:'255,220,170',dentro:1,ventana:[80,640,110,170]},tiber:{piso:1150,luz:[880,430],aire:'225,240,255'},tiberOndas:{piso:1150,luz:[880,430],aire:'225,240,255'},celda:{piso:1150,luz:[740,720],aire:'60,70,110',dentro:1,noche:1,ventana:[640,620,200,200]},patioBerlin:{piso:1110,luz:[820,440],aire:'230,238,248'},patioBerlinTarde:{piso:1110,luz:[230,560],aire:'255,200,170'},granja:{piso:1110,luz:[880,420],aire:'228,240,250'},granjaCarne:{piso:1110,luz:[880,420],aire:'228,240,250'},granjaZopilotes:{piso:1110,luz:[880,420],aire:'228,240,250'},granjaTarde:{piso:1110,luz:[860,790],aire:'255,200,170'},cieloZopilotes:{piso:1940,luz:[880,380],aire:'225,240,255'},cieloVomito:{piso:1940,luz:[880,380],aire:'225,240,255'},establo:{piso:1120,luz:[210,760],aire:'255,228,185',dentro:1,ventana:[100,650,220,220]},establoNoche:{piso:1120,luz:[890,630],aire:'60,60,110',dentro:1,noche:1,rayos:0},hipodromo:{piso:1110,luz:[870,420],aire:'226,240,250'},hipodromoTarde:{piso:1110,luz:[170,560],aire:'255,200,170'},cuartoBajoNoche:{piso:1150,luz:[233,725],aire:'60,60,110',dentro:1,noche:1,rayos:0},estadio1904:{piso:1110,luz:[880,420],aire:'230,240,250'},caminoTierra:{piso:1110,luz:[860,430],aire:'250,235,200'},huerto:{piso:1110,luz:[880,420],aire:'228,240,250'},alaska:{piso:1110,luz:[860,430],aire:'225,238,250'},alaskaTarde:{piso:1110,luz:[190,690],aire:'255,200,170'},playaNome:{piso:1110,luz:[880,420],aire:'228,238,246'},kiruna:{piso:1110,luz:[880,640],aire:'225,235,248'},kirunaLejos:{piso:1110,luz:[880,640],aire:'225,235,248'},kirunaGrietas:{piso:1110,luz:[880,640],aire:'225,235,248'},kirunaDerribo:{piso:1110,luz:[880,640],aire:'225,235,248'},mina:{piso:1110,luz:[540,700],aire:'255,200,140',dentro:1,rayos:0},iglesiaRuedas:{piso:1110,luz:[880,420],aire:'225,242,255'},kirunaNueva:{piso:1110,luz:[880,420],aire:'225,242,255'},bigBen:{piso:1108,luz:[180,640],aire:'255,205,170'},bigBenBandada:{piso:1108,luz:[180,640],aire:'255,205,170'},bigBenNoche:{piso:1108,luz:[180,640],aire:'70,90,140',noche:1,rayos:0},bigBenGuerra:{piso:1108,luz:[180,640],aire:'120,60,60',noche:1,rayos:0},esfera:{piso:1940,luz:[900,380],aire:'255,215,160',rayos:0},esferaPajaros:{piso:1940,luz:[900,380],aire:'255,215,160',rayos:0},esferaLlena:{piso:1940,luz:[900,380],aire:'255,215,160',rayos:0},esferaLibre:{piso:1940,luz:[900,380],aire:'255,215,160',rayos:0},salaRadio:{piso:1150,luz:[190,830],aire:'255,225,190',dentro:1,ventana:[90,600,340,340]},maquinaria:{piso:1150,luz:[560,352],aire:'255,205,140',dentro:1,rayos:0},sunol:{piso:1120,luz:[880,430],aire:'226,240,250'},sunolTarde:{piso:1120,luz:[880,560],aire:'255,200,170'},barPueblo:{piso:1150,luz:[540,420],aire:'255,220,170',dentro:1,rayos:0},correo:{piso:1120,luz:[170,430],aire:'226,240,250'},cuartoBajo:{piso:1150,luz:[540,790],aire:'255,235,200',dentro:1,ventana:[400,610,280,360]},calleRusa:{piso:1120,luz:[900,440],aire:'226,238,250'},puertaRusa:{piso:1120,luz:[150,420],aire:'226,238,250'},sfCalle:{piso:1100,luz:[880,420],aire:'230,242,255'},sfCalleTarde:{piso:1100,luz:[840,640],aire:'255,190,120'},redaccion:{piso:1150,luz:[230,760],aire:'255,225,175',dentro:1,ventana:[90,600,280,320]},bahia:{piso:1110,luz:[890,430],aire:'225,242,255'},bahiaPuente:{piso:1110,luz:[890,430],aire:'225,242,255'},congreso:{piso:1100,luz:[900,420],aire:'230,242,255'},canal:{piso:1130,luz:[500,650],aire:'225,240,255'},canalTarde:{piso:1130,luz:[500,780],aire:'255,190,120'},tulipanes:{piso:1100,luz:[690,650],aire:'225,240,255'},
  taberna:{piso:1150,luz:[250,720],aire:'255,205,140',dentro:1,ventana:[110,640,280,300]},faisanes:{piso:1940,luz:[880,480],aire:'220,240,255'},faisanesTarde:{piso:1940,luz:[800,740],aire:'255,190,120'},islaFaisanes:{piso:1120,luz:[880,480],aire:'220,240,255'},islaFaisanesTarde:{piso:1120,luz:[800,700],aire:'255,190,120'},palacio:{piso:1150,luz:[540,700],aire:'255,225,170',dentro:1,rayos:0},palacioNoche:{piso:1150,luz:[540,700],aire:'190,140,110',dentro:1,rayos:0},salonShow:{piso:1150,luz:[540,600],aire:'255,220,170',dentro:1,rayos:0},museo:{piso:1150,luz:[860,560],aire:'225,212,190',dentro:1,rayos:0},museoFuego:{piso:1150,luz:[540,900],aire:'255,140,70',dentro:1,rayos:0},cuarto:{piso:1150,luz:[540,600],aire:'255,235,200',dentro:1,ventana:[400,420,280,360]},cuartoPobre:{piso:1150,luz:[540,600],aire:'255,235,200',dentro:1,ventana:[400,420,280,360]},
  mercado:{piso:1060,luz:[930,470],aire:'228,244,255'},batalla:{piso:1110,luz:[540,1080],aire:'246,178,92'},mar:{piso:1230,luz:[800,800],aire:'255,231,194'},puerto:{piso:1090,luz:[800,660],aire:'255,231,194'},puertoBarcos:{piso:1090,luz:[800,660],aire:'255,231,194'},
  aldea:{piso:1080,luz:[160,300],aire:'235,245,255'},castillo:{piso:1150,luz:[150,260],aire:'210,236,255'},bosque:{piso:1150,luz:[830,500],aire:'52,73,122',noche:1},
  selva:{piso:1120,luz:[560,-80],aire:'150,210,130'},capitolio:{piso:1150,luz:[860,520],aire:'58,77,128',noche:1},capitolioDia:{piso:1150,luz:[860,470],aire:'200,232,255'},
  tamesis:{piso:1160,luz:[820,430],aire:'220,210,150'},alcantarilla:{piso:1150,luz:[540,930],aire:'110,92,60',dentro:1,noche:1,rayos:0,brillo:0},alcantarillaNueva:{piso:1150,luz:[540,930],aire:'210,175,120',dentro:1,rayos:0,brillo:0},
  estacion:{piso:1160,luz:[950,540],aire:'255,241,214'},estacionTren:{piso:1160,luz:[950,540],aire:'255,241,214'},estacionTarde:{piso:1160,luz:[820,930],aire:'255,196,107'},
  estacionTardeTren:{piso:1160,luz:[820,930],aire:'255,196,107'},iran:{piso:1100,luz:[900,560],aire:'251,230,192'},campoSeco:{piso:1100,luz:[850,430],aire:'246,232,205'},pozo:{piso:1100,luz:[850,430],aire:'246,232,205'},pozoTarde:{piso:1100,luz:[830,760],aire:'255,190,120'},hueco:{piso:1130,luz:[720,170],aire:'190,120,90'},excavacion:{piso:1150,luz:[870,400],aire:'240,226,200'},cazadero:{piso:1100,luz:[870,430],aire:'225,240,255'},cazaderoTarde:{piso:1100,luz:[820,780],aire:'255,190,120'},
  estudio:{piso:1150,luz:[195,770],aire:'255,240,215',dentro:1,ventana:[110,700,300,230]},estudioNoche:{piso:1150,luz:[652,850],aire:'70,80,130',dentro:1,noche:1,rayos:0}};
let FXC=null;const FXon=k=>!(P.fx&&P.fx[k]===false); // siempre prendidos (solo se apagan con P.fx.<efecto>=false)
let PAPEL=null,LZC=null;
function papel(){if(PAPEL)return PAPEL;const c=document.createElement('canvas');c.width=540;c.height=960;const x=c.getContext('2d'),im=x.createImageData(540,960),d=im.data;
  let sd=7;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  for(let i=0;i<d.length;i+=4){const v=242+r()*13;d[i]=v;d[i+1]=v-2;d[i+2]=v-8;d[i+3]=255}x.putImageData(im,0,0);
  for(let i=0;i<260;i++){x.strokeStyle=`rgba(120,100,70,${0.05+r()*0.07})`;x.lineWidth=0.6+r()*0.8;const a=r()*7,l=6+r()*22,px=r()*540,py=r()*960;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(a+1)*l/2,py+Math.sin(a+1)*l/2,px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}
  for(let i=0;i<40;i++){const px=r()*540,py=r()*960,rr=30+r()*90,g=x.createRadialGradient(px,py,0,px,py,rr);g.addColorStop(0,`rgba(150,130,100,${0.04+r()*0.05})`);g.addColorStop(1,'rgba(150,130,100,0)');x.fillStyle=g;x.fillRect(px-rr,py-rr,rr*2,rr*2)}
  return PAPEL=c}
// lo que va sobre el escenario ya dibujado (antes del viñeteado)
function fxEscenario(ctx,c,T0,lf,NUB=[]){if(!c)return;const t=lf/30,[lx,ly]=c.luz,pi=c.piso;ctx.save();ctx.setTransform(T0);let g;
  if(FXon('degradados')){
    g=ctx.createLinearGradient(0,pi,0,H);g.addColorStop(0,`rgba(${c.aire},0.22)`);g.addColorStop(0.35,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${c.noche?0.35:0.26})`);ctx.fillStyle=g;ctx.fillRect(-200,pi,W+400,H-pi);
    g=ctx.createLinearGradient(0,0,0,pi);if(c.dentro){g.addColorStop(0,'rgba(0,0,0,0.3)');g.addColorStop(1,'rgba(0,0,0,0)')}else{g.addColorStop(0,c.noche?'rgba(0,0,0,0.25)':'rgba(30,90,200,0.16)');g.addColorStop(0.7,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(${c.aire},0.25)`)}ctx.fillStyle=g;ctx.fillRect(-200,0,W+400,pi);
    const iz=lx<W/2;g=ctx.createLinearGradient(iz?0:W,0,iz?W:0,0);g.addColorStop(0,`rgba(255,240,200,${c.noche?0.04:0.1})`);g.addColorStop(0.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,0.08)');ctx.fillStyle=g;ctx.fillRect(-200,0,W+400,H)}
  if(FXon('sombras')){g=ctx.createLinearGradient(0,pi,0,pi+70);g.addColorStop(0,'rgba(0,0,0,0.3)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-200,pi,W+400,70)}
  if(FXon('luz')){const cl=c.noche?'200,215,255':'255,236,180',a=c.noche?0.06:(c.dentro||c.ventana?0.11:0.07),dst=ctx;
    if(!LZC)LZC=document.createElement('canvas');if(LZC.width!==dst.canvas.width||LZC.height!==dst.canvas.height){LZC.width=dst.canvas.width;LZC.height=dst.canvas.height}
    ctx=LZC.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,LZC.width,LZC.height);ctx.setTransform(T0);
    const v=c.ventana;
    if(v){const y0=v[1]+v[3]+26,y1=pi+380;ctx.save();ctx.beginPath();ctx.rect(-200,y0,W+400,H);ctx.clip();
      for(let i=0;i<4;i++){const xa=v[0]+v[2]*i/4,xb=xa+v[2]/4,sh=Math.sin(t*0.8+i*1.7)*0.3+0.7,sp=(i-1.5)*95;
        g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,`rgba(${cl},${a*sh})`);g.addColorStop(1,`rgba(${cl},0)`);ctx.fillStyle=g;ctx.beginPath();
        ctx.moveTo(xa+4,y0);ctx.lineTo(xb-4,y0);ctx.lineTo(xb+sp+60,y1);ctx.lineTo(xa+sp-60,y1);ctx.fill()}
      for(let i=0;i<26;i++){const u=(t*0.05+i*0.37)%1,px=540+(i%5-2)*70*(0.4+u)+Math.sin(t*0.7+i*2.1)*40,py=y0+(y1-y0)*u,al=Math.sin(u*Math.PI)*0.55;ctx.fillStyle=`rgba(${cl},${al})`;ctx.beginPath();ctx.arc(px,py,2+((i*7)%3),0,7);ctx.fill()}
      ctx.restore()}
    else{const ox=lx,oy=ly,tx=lx<W/2?W*0.75:W*0.25,tyy=pi+300;
    if(c.rayos!==0)for(let i=0;i<5;i++){const sp=60*(i-2)/2,sh=Math.sin(t*0.8+i*1.7)*0.3+0.7,w0=18,w1=150;
      const ex=tx+sp*4,ang=Math.atan2(tyy-oy,ex-(ox+sp)),nx=-Math.sin(ang),ny=Math.cos(ang);
      g=ctx.createLinearGradient(ox,oy,ex,tyy);g.addColorStop(0,`rgba(${cl},${a*sh})`);g.addColorStop(1,`rgba(${cl},0)`);ctx.fillStyle=g;ctx.beginPath();
      ctx.moveTo(ox+sp-nx*w0,oy-ny*w0);ctx.lineTo(ox+sp+nx*w0,oy+ny*w0);ctx.lineTo(ex+nx*w1,tyy+ny*w1);ctx.lineTo(ex-nx*w1,tyy-ny*w1);ctx.fill()}
    if(c.dentro&&c.rayos!==0){for(let i=0;i<26;i++){const u=(t*0.05+i*0.37)%1,px=ox+(tx-ox)*u+Math.sin(t*0.7+i*2.1)*90,py=oy+(tyy-oy)*u+Math.cos(t*0.5+i)*30,al=Math.sin(u*Math.PI)*0.55;ctx.fillStyle=`rgba(${cl},${al})`;ctx.beginPath();ctx.arc(px,py,2+((i*7)%3),0,7);ctx.fill()}}
    ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';NUB.forEach(([x,y,r])=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()});ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(${c.noche?'220,230,255':'255,250,232'},0.32)`;NUB.forEach(([x,y,r])=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()});ctx.setTransform(T0);
    if(c.brillo!==0){const lu=ctx.createRadialGradient(lx,ly,0,lx,ly,520);lu.addColorStop(0,`rgba(${cl},${c.noche?0.16:0.22})`);lu.addColorStop(1,`rgba(${cl},0)`);ctx.fillStyle=lu;ctx.fillRect(lx-520,ly-520,1040,1040)}}
    ctx=dst;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='lighter';ctx.drawImage(LZC,0,0);ctx.restore()}
  ctx.restore()}
function fxPapel(ctx,T0){if(!FXon('papel'))return;ctx.save();ctx.setTransform(T0);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=0.75;ctx.drawImage(papel(),0,0,W,H);ctx.restore()}
// Balsa muisca: oro=true -> la figurita de oro del museo; oro=false -> balsa de juncos con el cacique dorado y ayudantes. ofr=true -> caen ofrendas
function dibBalsaMuisca(ctx,x,y,k,oro,t,ofr){ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.lineJoin='round';ctx.lineCap='round';
  const L=oro?'#7A5414':INK,P=(d,f,lw=5)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(lw){ctx.lineWidth=lw;ctx.strokeStyle=L;ctx.stroke(p)}};
  const Ci=(cx,cy,r,f,lw=4)=>{ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle=f;ctx.fill();if(lw){ctx.lineWidth=lw;ctx.strokeStyle=L;ctx.stroke()}};
  const O1='#F2C230',O2='#C8921E',ORc='#E8B52E';
  if(!oro){ctx.fillStyle='rgba(20,60,50,0.3)';ctx.beginPath();ctx.ellipse(0,46,250,22,0,0,7);ctx.fill()}
  // plataforma
  P('M-235 0 L235 0 L205 42 L-205 42 Z',oro?O1:'#CDAA5E',6);
  ctx.lineWidth=3;ctx.strokeStyle=oro?O2:'#8E7038';for(let i=-210;i<=210;i+=24){ctx.beginPath();ctx.moveTo(i,3);ctx.lineTo(i*0.87,40);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(-222,20);ctx.lineTo(222,20);ctx.stroke();
  if(oro){for(let i=-200;i<=200;i+=40){P(`M${i-6} 42 L${i+6} 42 L${i+3} 58 L${i-3} 58 Z`,O2,3)}}
  // figura: fx, escala, cuerpo, cabeza, adorno
  const fig=(fx,s,cu,ca,tipo,i)=>{ctx.save();ctx.translate(fx,2);ctx.scale(s,s);const m=oro?0:Math.sin(t*2+i)*3;
    P('M-20 0 L20 0 L15 -72 L-15 -72 Z',cu,4);
    if(tipo==='remo'){ctx.lineWidth=6;ctx.strokeStyle=oro?O2:'#6B4A2E';ctx.beginPath();ctx.moveTo(-14,-56);ctx.lineTo(-44+m,30);ctx.stroke();P(`M${-52+m} 22 L${-36+m} 22 L${-40+m} 46 L${-50+m} 46 Z`,oro?O1:'#6B4A2E',3)}
    else{ctx.lineWidth=7;ctx.strokeStyle=ca;ctx.beginPath();ctx.moveTo(-14,-62);ctx.lineTo(-30,-34+m);ctx.moveTo(14,-62);ctx.lineTo(30,-34-m);ctx.stroke()}
    Ci(0,-94,21,ca);
    if(tipo==='jefe'){[-3,-2,-1,0,1,2,3].forEach((j,q)=>{const a=j*0.34,bx=Math.sin(a)*16,by=-112;P(`M${bx-7} ${by} L${bx+Math.sin(a)*62-8} ${by-Math.cos(a)*60} L${bx+Math.sin(a)*66+6} ${by-Math.cos(a)*58} L${bx+7} ${by} Z`,oro?(q%2?O1:O2):['#D93A34','#2F8F5B','#3A6FD0','#F0C94F','#3A6FD0','#2F8F5B','#D93A34'][q],3)});P('M-24 -116 L24 -116 L22 -104 L-22 -104 Z',O1,3)}
    else if(!oro)P('M-21 -108 Q0 -124 21 -108 L21 -102 L-21 -102 Z','#1F1B24',2);
    else P('M-16 -112 L16 -112 L12 -104 L-12 -104 Z',O2,3);
    ctx.restore()};
  const piel='#B8794B';
  // incensarios atrás
  [[-170,-1],[170,1]].forEach(([ix])=>{P(`M${ix-16} 0 L${ix+16} 0 L${ix+12} -30 L${ix-12} -30 Z`,oro?O2:'#9A5A34',3);if(!oro)for(let j=0;j<3;j++){const u=(t*0.4+j/3)%1;ctx.fillStyle=`rgba(230,230,230,${0.5*(1-u)})`;ctx.beginPath();ctx.arc(ix+Math.sin(t*2+j)*8,-40-u*120,10+u*18,0,7);ctx.fill()}});
  fig(-140,0.78,oro?O1:'#D9573F',oro?O1:piel,'',1);fig(140,0.78,oro?O1:'#EFE3C8',oro?O1:piel,'',2);
  fig(-205,0.62,oro?O1:'#EFE3C8',oro?O1:piel,'remo',3);fig(205,0.62,oro?O1:'#D9573F',oro?O1:piel,'remo',4);
  fig(-70,0.85,oro?O1:'#EFE3C8',oro?O1:piel,'',5);fig(70,0.85,oro?O1:'#D9573F',oro?O1:piel,'',6);
  if(!oro){const g=ctx.createRadialGradient(0,-70,0,0,-70,150);g.addColorStop(0,'rgba(255,220,90,0.55)');g.addColorStop(1,'rgba(255,220,90,0)');ctx.fillStyle=g;ctx.fillRect(-150,-220,300,300)}
  fig(0,1.25,ORc,ORc,'jefe',0);
  // brillitos
  for(let i=0;i<6;i++){const a=Math.max(0,Math.sin(t*3+i*1.7));if(a<0.25)continue;const bx=[-26,24,-8,30,-36,10][i],by=[-150,-120,-60,-40,-100,-180][i],r=4+a*6;ctx.fillStyle=`rgba(255,250,210,${a})`;ctx.beginPath();ctx.moveTo(bx,by-r*2);ctx.lineTo(bx+r*0.4,by-r*0.4);ctx.lineTo(bx+r*2,by);ctx.lineTo(bx+r*0.4,by+r*0.4);ctx.lineTo(bx,by+r*2);ctx.lineTo(bx-r*0.4,by+r*0.4);ctx.lineTo(bx-r*2,by);ctx.lineTo(bx-r*0.4,by-r*0.4);ctx.closePath();ctx.fill()}
  // ofrendas que caen al agua
  if(ofr){for(let i=0;i<5;i++){const u=((t*0.55)+i/5)%1,sx=(i%2?1:-1)*(80+i*30),xx=sx*(0.6+u*1.2)+(i%2?1:-1)*120*u,yy=-120+u*(-220+u*340)*0.9+u*120;
      if(u<0.82){if(i%2)P(`M${xx-9} ${yy} L${xx} ${yy-12} L${xx+9} ${yy} L${xx} ${yy+12} Z`,'#2FBF6E',3);else Ci(xx,yy,9,O1,3)}
      else{const v=(u-0.82)/0.18;ctx.strokeStyle=`rgba(255,255,255,${0.8*(1-v)})`;ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(xx,64,20+v*50,5+v*12,0,0,7);ctx.stroke()}}}
  ctx.restore()}
/* ===== Hipopótamos (video Hipopótamos de Escobar, 11 dic. 2026) ===== */
const HIPO_C='#8F7E98',HIPO_O='#6E5E78',HIPO_P='#E3AFB8';
function dibHipo(ctx,x,y,k,o,t){/* hipopótamo de lado; pies en (x,y); mira a la derecha (o.dir=-1 izquierda); o.modo: parado|camina|come|bosteza */
  o=o||{};const m=o.modo||'parado',ph=(o.fase||0);ctx.save();ctx.translate(x,y);ctx.scale((o.dir||1)*k,k);ctx.lineJoin='round';ctx.lineCap='round';
  const P=(d,f,w=6)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}};
  const Ci=(cx,cy,r,f,w=5)=>{ctx.beginPath();ctx.arc(cx,cy,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  const camina=m==='camina',sw=camina?Math.sin(t*6+ph):0,bob=camina?Math.abs(Math.cos(t*6+ph))*-5:Math.sin(t*1.6+ph)*1.5;
  const pata=(px,a,osc)=>{ctx.save();ctx.translate(px,-46);ctx.rotate(a*0.32);P('M-17 0 L-15 40 Q-15 48 -6 48 L8 48 Q17 48 16 40 L17 0 Z',osc?HIPO_O:HIPO_C,6);P('M-9 44 L-9 48 M0 44 L0 48 M9 44 L9 48',null,3);ctx.restore()};
  pata(-78,-sw,1);pata(52,sw,1);
  ctx.translate(0,bob);
  P('M-150 -86 Q-160 -62 -170 -40',null,7);P('M-172 -44 L-182 -36 M-170 -38 L-178 -28',null,4);/* cola */
  P('M-150 -92 Q-152 -150 -60 -160 Q30 -168 100 -140 Q140 -122 140 -82 Q138 -40 90 -34 L-110 -34 Q-152 -40 -150 -92 Z',HIPO_C,6);
  P('M-120 -44 Q-20 -24 100 -44 Q60 -30 -10 -30 Q-80 -30 -120 -44 Z',HIPO_P,0);
  P('M-100 -140 Q-40 -156 30 -150',`rgba(255,255,255,0.28)`,0);ctx.lineWidth=10;ctx.strokeStyle='rgba(255,255,255,0.22)';ctx.beginPath();ctx.moveTo(-100,-138);ctx.quadraticCurveTo(-30,-158,40,-148);ctx.stroke();
  pata(-52,sw,0);pata(82,-sw,0);
  /* cabeza */
  const come=m==='come',bost=m==='bosteza',hb=come?Math.max(0,Math.sin(t*5))*6:0;
  ctx.save();ctx.translate(108,-96);if(come)ctx.rotate(0.38);
  const ab=bost?(0.5+0.5*Math.sin(Math.min(1,((t+ph)%3.2)/1.4)*Math.PI))*0.85:(come?Math.max(0,Math.sin(t*5))*0.12:0);
  /* mandíbula de abajo */
  P(`M-6 18 Q40 40 96 30 Q112 26 110 12 L30 6 Z`,HIPO_C,6);
  if(ab>0.05){ctx.save();ctx.rotate(-ab);P('M2 2 L92 0 Q106 0 104 12 L30 14 Z','#C75D74',5);ctx.restore();P('M14 10 L96 10 L92 18 L20 18 Z','#E98AA0',0);}
  ctx.save();ctx.rotate(-ab);
  P('M-26 -38 Q10 -64 60 -48 Q100 -40 112 -16 Q118 6 100 12 L0 12 Q-30 4 -26 -38 Z',HIPO_C,6);
  if(ab>0.05){P('M28 8 L34 30 L42 8 Z','#FFF8E8',4);P('M80 8 L86 28 L94 8 Z','#FFF8E8',4)}
  Ci(8,-58,17,HIPO_C,5);Ci(11,-58,8,'#FFF',3);Ci(14,-58,4.5,INK,0);Ci(15.5,-60,1.6,'#FFF',0);
  if(!bost){const pa=((t*0.7+ph)%3.4)<0.15;if(pa)P('M0 -58 L22 -58',null,5)}
  P('M-14 -66 Q-24 -88 -6 -84 Q4 -78 -2 -66 Z',HIPO_C,5);P('M-12 -70 Q-14 -80 -6 -78 Z',HIPO_P,0);
  Ci(96,-30,9,HIPO_O,4);P('M92 -33 L97 -30',null,3);
  Ci(58,-8,11,'rgba(240,140,160,0.45)',0);
  if(ab<=0.05)P('M110 6 Q70 14 40 4',null,4);
  ctx.restore();
  if(come){P('M96 34 Q100 18 104 34 M108 36 Q114 16 118 36 M84 36 Q86 22 92 36','#5AA545',4)}
  ctx.restore();
  ctx.restore()}
function dibHipoAgua(ctx,x,y,k,t,ph){/* cabeza de hipopótamo asomada: ojos, orejas y nariz sobre el agua (y = línea del agua) */
  ctx.save();ctx.translate(x,y+Math.sin(t*1.8+ph)*3);ctx.scale(k,k);ctx.lineJoin='round';ctx.lineCap='round';
  const P=(d,f,w=6)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}};
  const Ci=(cx,cy,r,f,w=5)=>{ctx.beginPath();ctx.arc(cx,cy,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  P('M-70 2 Q-60 -26 -10 -30 Q40 -32 80 -18 Q96 -10 94 2 Z',HIPO_C,6);
  const ow=Math.sin(t*5+ph)>0.92?0.5:0;
  [-36,-6].forEach((ex,i)=>{ctx.save();ctx.translate(ex-14,-40);ctx.rotate(-0.4+(i?0.3:0)+ow);P('M0 0 Q-6 -20 6 -18 Q12 -12 6 0 Z',HIPO_C,4);ctx.restore()});
  Ci(-30,-32,12,HIPO_C,5);Ci(-6,-33,12,HIPO_C,5);Ci(-28,-34,5,'#FFF',2);Ci(-4,-35,5,'#FFF',2);Ci(-27,-34,2.6,INK,0);Ci(-3,-35,2.6,INK,0);
  Ci(70,-16,7,HIPO_O,3);
  ctx.lineWidth=4;ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.beginPath();ctx.ellipse(10,4,96+Math.sin(t*2+ph)*6,12,0,0,7);ctx.stroke();
  ctx.restore()}
function dibLeonTachado(ctx,x,y,r,t){ctx.save();ctx.translate(x,y);const s=r/60;ctx.scale(s,s);ctx.lineJoin='round';
  ctx.fillStyle='#C9772E';ctx.beginPath();for(let i=0;i<24;i++){const a=i/24*Math.PI*2,rr=i%2?62:50;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.closePath();ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
  ctx.beginPath();ctx.arc(0,4,36,0,7);ctx.fillStyle='#F2C25B';ctx.fill();ctx.stroke();
  ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-13,-4,5,0,7);ctx.arc(13,-4,5,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-8,12);ctx.lineTo(8,12);ctx.lineTo(0,20);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(0,20);ctx.lineTo(0,26);ctx.moveTo(-10,28);ctx.quadraticCurveTo(0,34,10,28);ctx.stroke();
  const u=Math.min(1,Math.max(0,(t-0.5)/0.4));ctx.lineCap='round';ctx.lineWidth=18;ctx.strokeStyle='#E63946';ctx.beginPath();ctx.moveTo(-58,-58);ctx.lineTo(-58+116*u,-58+116*u);if(u>0.5){const v=(u-0.5)*2;ctx.moveTo(58,-58);ctx.lineTo(58-116*v,-58+116*v)}ctx.stroke();ctx.restore()}
function dibHipoIco(ctx,lf,o){/* icono ancho en la fila: o.modo, o.grupo (2-4, en dos filas como manada), o.crias, o.leonTachado, o.mirar */
  const t=lf/30,g=o||{},n=g.grupo||1,dir=g.mirar===-1?-1:1,M=m=>m,X=x=>dir===1?x:100-x;
  if(n>1){const st=n>=4?42:58,x0=n>=4?-14:-6;for(let i=n-1;i>=0;i--){const x=x0+i*st,k=i===0?0.42:0.36,y=i%2?95:100;dibHipo(ctx,X(x),y,k,{modo:g.modo||'camina',dir,fase:i*1.3},t)}}
  else dibHipo(ctx,X(40),100,0.5,{modo:g.modo||'parado',dir},t);
  if(g.crias){for(let i=0;i<g.crias;i++)dibHipo(ctx,X(40+70+i*42),104,0.2,{modo:g.modo==='come'?'come':'camina',dir,fase:i*2},t)}
  if(g.leonTachado)dibLeonTachado(ctx,152,2,30,t);
}

function dibEscenario(ctx,tipo,lf,pan=0){
  FXC=ESC_FX[tipo]||null;
  const t=lf/30;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  const T0=ctx.getTransform();let capMax=-1;const capa=f=>{ctx.setTransform(T0);if(FXon('neblina')&&FXC&&f>capMax&&capMax>=0&&f<=1){ctx.fillStyle=`rgba(${FXC.aire},${Math.min(0.17,0.22*(f-capMax))})`;ctx.fillRect(-300,-300,W+600,H+600)}if(f>capMax&&f>0)capMax=f;ctx.translate(pan*f,0)}; // capas: 0 fija, 0.12 cielo, 0.45 medio, 1 piso
  const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
  const gV=(y0,y1,cs)=>{const g=ctx.createLinearGradient(0,y0,0,y1);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g};
  const R=(x,y,w,h,f,lw=6)=>{ctx.fillStyle=f;ctx.fillRect(x,y,w,h);if(lw){ctx.lineWidth=lw;ctx.strokeStyle=INK;ctx.strokeRect(x,y,w,h)}};
  const F=(d,f,lw=6)=>{const p=new Path2D(d);ctx.fillStyle=f;ctx.fill(p);if(lw){ctx.lineWidth=lw;ctx.strokeStyle=INK;ctx.stroke(p)}};
  const S=(d,cl,w)=>{ctx.lineWidth=w;ctx.strokeStyle=cl;ctx.stroke(new Path2D(d))};
  const C=(x,y,r,f,lw=6)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=f;ctx.fill();if(lw){ctx.lineWidth=lw;ctx.strokeStyle=INK;ctx.stroke()}};
  const E=(x,y,rx,ry,f)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=f;ctx.fill()};
  const luz=(x,y,r,cl,a)=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${cl},${a})`);g.addColorStop(1,`rgba(${cl},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)};
  const vin=a=>{fxEscenario(ctx,FXC,T0,lf,NUB);const g=ctx.createRadialGradient(W/2,H*0.45,H*0.28,W/2,H*0.45,H*0.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)};
  const NUB=[],nube=(x,y,k)=>{const m=ctx.getTransform();ctx.fillStyle='rgba(255,255,255,0.9)';[[0,0,60],[55,-25,70],[115,0,55],[60,15,60]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(x+a*k,y+b*k,r*k,0,7);ctx.fill();const q=m.transformPoint(new DOMPoint(x+a*k,y+b*k));NUB.push([q.x,q.y,r*k*Math.hypot(m.a,m.b)])})};
  const bandera=(x,y,cl)=>{S(`M${x} ${y} L${x} ${y+260}`,INK,8);const o=Math.sin(t*4+x)*10;F(`M${x} ${y} Q${x+50} ${y-10+o} ${x+100} ${y+8} Q${x+60} ${y+30} ${x+100} ${y+60} Q${x+50} ${y+52-o} ${x} ${y+62} Z`,cl,5)};
  if(tipo==='palacioNoche'){
capa(0.12);    ctx.fillStyle=gV(0,1150,['#250C17','#4A1A24']);ctx.fillRect(0,0,W,1150);
    F('M370 1150 L370 600 Q540 400 710 600 L710 1150 Z',gV(450,1150,['#0B1230','#2A3866']));
    C(600,640,46,'#F4F1E2',0);C(585,628,10,'rgba(180,180,195,0.6)',0);luz(600,640,170,'220,230,255',0.25);
    for(let i=0;i<14;i++){const a=0.45+0.55*Math.abs(Math.sin(t*1.6+i*2.1));C(390+rnd(i)*300,560+rnd(i+9)*520,3.5,`rgba(255,255,235,${a})`,0)}
    capa(0.6);[70,880].forEach(x=>{R(x,300,130,850,'#A8874A');for(let i=1;i<4;i++)S(`M${x+i*32} 310 L${x+i*32} 1140`,'rgba(30,30,36,0.3)',4);R(x+90,303,37,844,'rgba(0,0,0,0.25)',0);R(x-20,262,170,42,'#C2A262');R(x-20,1110,170,40,'#C2A262');
      const cx=x+65;S(`M${cx} 700 L${cx} 760 M${cx-50} 700 Q${cx} 740 ${cx+50} 700`,'#E9C46A',8);
      [-50,0,50].forEach((d,i)=>{R(cx+d-8,(d?660:640),16,40,'#F6F0DD',3);const fl=Math.sin(t*9+i*2+x)*3;F(`M${cx+d} ${(d?660:640)-30+fl} Q${cx+d+9} ${(d?660:640)-10} ${cx+d} ${(d?660:640)-2} Q${cx+d-9} ${(d?660:640)-10} ${cx+d} ${(d?660:640)-30+fl} Z`,'#FFC845',2)});
      luz(cx,630,260,'255,190,110',0.42)});
    F('M0 0 L430 0 Q330 110 210 150 Q100 170 0 280 Z','#6E1A1A');F('M1080 0 L650 0 Q750 110 870 150 Q980 170 1080 280 Z','#6E1A1A');
    S('M0 250 Q100 160 210 140 Q330 110 420 10',ORO,8);S('M1080 250 Q980 160 870 140 Q750 110 660 10',ORO,8);
    capa(1);ctx.fillStyle=gV(1150,H,['#7A5C36','#3E2A16']);ctx.fillRect(0,1150,W,H-1150);
    for(let i=-9;i<=9;i++)S(`M${540+i*70} 1150 L${540+i*300} ${H}`,'rgba(20,16,20,0.25)',4);
    for(let j=1;j<9;j++){const y=1150+770*Math.pow(j/9,1.7);S(`M0 ${y} L${W} ${y}`,'rgba(20,16,20,0.25)',4)}
    F('M470 1150 L610 1150 L820 1920 L260 1920 Z','#741C1C',0);S('M470 1150 L260 1920 M610 1150 L820 1920',ORO,8);
    luz(135,1180,300,'255,180,100',0.18);luz(945,1180,300,'255,180,100',0.18);S(`M0 1150 L${W} 1150`,INK,6);capa(0);vin(0.55)}
  if(tipo==='salonShow'){
capa(0.12);    ctx.fillStyle=gV(0,1150,['#123230','#24504C']);ctx.fillRect(0,0,W,1150);
    for(let i=0;i<14;i++)S(`M${i*80+20} 0 L${i*80+20} 1150`,'rgba(255,230,170,0.08)',14);
    capa(0.35);
    [[0,1],[W,-1]].forEach(([x0,s])=>{for(let k=0;k<2;k++){const y=430+k*300,x=x0+s*20,w=s*230;
      F(`M${x} ${y} L${x+w} ${y} L${x+w} ${y+200} L${x} ${y+200} Z`,'#3A1A14',5);F(`M${x} ${y+130} L${x+w} ${y+130} L${x+w} ${y+200} L${x} ${y+200} Z`,'#8A2A22',5);S(`M${x} ${y+138} L${x+w} ${y+138}`,ORO,6);
      [0.25,0.55,0.82].forEach((f,i)=>{const hx=x+w*f,hy=y+108+Math.sin(t*2+i+k*3+s)*3,col=['#F2C9A0','#E0A878','#C98E62'][(i+k)%3];C(hx,hy,28,col,5);
        if((i+k)%2){F(`M${hx-34} ${hy-14} Q${hx} ${hy-62} ${hx+34} ${hy-14} Z`,'#2A2430',4)}else{C(hx,hy-20,22,'#5A3A26',0)}
        C(hx-9,hy+2,3.5,INK,0);C(hx+9,hy+2,3.5,INK,0)})}});
    luz(540,300,420,'255,236,180',0.35);
    S('M540 0 L540 150',INK,5);C(540,170,26,ORO,5);[[-120,40],[-60,60],[0,70],[60,60],[120,40]].forEach(([dx,dy],i)=>{S(`M540 175 Q${540+dx*0.6} ${200+dy} ${540+dx} ${190+dy}`,ORO,5);C(540+dx,180+dy,10,'#FFE08A',3);luz(540+dx,180+dy,60,'255,230,150',0.35)});
    F('M0 0 L1080 0 L1080 120 Q900 180 720 120 Q540 180 360 120 Q180 180 0 120 Z','#9B1E26');S('M0 120 Q180 180 360 120 Q540 180 720 120 Q900 180 1080 120',ORO,10);
    F('M0 0 L180 0 Q150 500 210 1150 L0 1150 Z','#9B1E26');F('M1080 0 L900 0 Q930 500 870 1150 L1080 1150 Z','#9B1E26');
    for(let i=0;i<3;i++){S(`M${50+i*45} 20 Q${40+i*40} 600 ${70+i*45} 1140`,'rgba(0,0,0,0.22)',6);S(`M${1030-i*45} 20 Q${1040-i*40} 600 ${1010-i*45} 1140`,'rgba(0,0,0,0.22)',6)}
    capa(1);ctx.fillStyle=gV(1150,H,['#B07A44','#6A4422']);ctx.fillRect(0,1150,W,H-1150);
    for(let j=1;j<10;j++){const y=1150+770*Math.pow(j/10,1.6);S(`M0 ${y} L${W} ${y}`,'rgba(40,24,12,0.3)',4)}
    for(let i=-8;i<=8;i++)S(`M${540+i*80} 1150 L${540+i*240} ${H}`,'rgba(40,24,12,0.12)',3);
    for(let i=0;i<7;i++){const x=90+i*150;luz(x,1150,120,'255,210,120',0.3+0.08*Math.sin(t*5+i))}
    S(`M0 1150 L${W} 1150`,INK,6);capa(0);vin(0.42)}
  if(tipo==='museo'||tipo==='museoFuego'){const fu=tipo==='museoFuego';
capa(0.12);    ctx.fillStyle=gV(0,1150,fu?['#1A0E0C','#3A1E14']:['#4E4236','#6E5E4A']);ctx.fillRect(0,0,W,1150);
    R(760,380,200,380,fu?gV(380,760,['#3A0E06','#FF7A2A']):gV(380,760,['#9AA8B0','#D8D2C0']),8);S('M860 380 L860 760 M760 570 L960 570','#3A2E24',12);
    if(!fu){luz(860,560,330,'255,240,210',0.25);for(let i=0;i<4;i++){S(`M${770+i*40} 760 L${640+i*60} 1150`,'rgba(255,245,220,0.05)',40)}}
    capa(0.4);
    const vitrina=(x,y,w,h,k)=>{R(x,y,w,h,fu?'#3A2A20':'#6B4A30',6);R(x+12,y+12,w-24,h-24,fu?'rgba(255,150,80,0.15)':'rgba(220,235,240,0.35)',4);S(`M${x+30} ${y+24} L${x+60} ${y+h-30}`,'rgba(255,255,255,0.35)',5);
      if(k===0){C(x+w/2,y+h-70,30,'#C8B89A',4);R(x+w/2-6,y+h-40,12,28,'#8A6A44',3);S(`M${x+w/2-18} ${y+h-80} L${x+w/2+18} ${y+h-60} M${x+w/2-18} ${y+h-60} L${x+w/2+18} ${y+h-80}`,INK,4)}
      if(k===1){F(`M${x+w/2-30} ${y+h-20} Q${x+w/2-44} ${y+h-90} ${x+w/2-14} ${y+h-120} L${x+w/2+14} ${y+h-120} Q${x+w/2+44} ${y+h-90} ${x+w/2+30} ${y+h-20} Z`,'#3E7C8A',4)}
      if(k===2){F(`M${x+w/2-40} ${y+h-20} Q${x+w/2-10} ${y+h-120} ${x+w/2+30} ${y+h-90} Q${x+w/2+50} ${y+h-60} ${x+w/2+20} ${y+h-20} Z`,'#9A6A3A',4);C(x+w/2+26,y+h-96,6,INK,0)}};
    vitrina(70,520,230,300,0);vitrina(70,840,230,280,1);vitrina(330,560,200,260,2);
    R(560,700,170,440,fu?'#2A1A14':'#5A3E28',6);for(let i=0;i<4;i++){R(575,720+i*100,140,10,'#3A2A1C',0);[0,1,2].forEach(j=>R(585+j*42,690+i*100,26,30+rnd(i*3+j)*20|0,['#7A3B2A','#3E5A6A','#8A7A3A'][(i+j)%3],3))}
    if(!fu){S('M0 0 Q60 70 0 160 M0 0 Q90 40 170 0 M0 60 Q50 40 90 0','rgba(240,240,240,0.45)',3);S('M1080 0 Q1010 80 1080 170 M1080 0 Q990 40 900 0','rgba(240,240,240,0.45)',3);
      for(let i=0;i<22;i++){const u=(t*0.05+rnd(i))%1;C(100+rnd(i+30)*880,300+((rnd(i+60)*800+u*200)%800),2.5+rnd(i)*2,'rgba(255,250,230,0.5)',0)}}
    capa(1);ctx.fillStyle=gV(1150,H,fu?['#4A2A18','#20120A']:['#8A6A4A','#4E3A26']);ctx.fillRect(0,1150,W,H-1150);
    for(let j=1;j<10;j++){const y=1150+770*Math.pow(j/10,1.6);S(`M0 ${y} L${W} ${y}`,'rgba(20,12,8,0.3)',4)}
    S(`M0 1150 L${W} 1150`,INK,6);
    if(fu){const fl=(x,y,w,h,i)=>{const n=4,ww=w/2.6,tg=(fx,fh,sw,k,c,lw)=>F(`M${fx-ww*k} ${y} C${fx-ww*k} ${y-fh*0.45} ${fx-ww*0.25*k+sw*0.4} ${y-fh*0.7} ${fx+sw} ${y-fh} C${fx+ww*0.3*k+sw*0.4} ${y-fh*0.66} ${fx+ww*k} ${y-fh*0.42} ${fx+ww*k} ${y} Z`,c,lw);const L=[];for(let j=0;j<n;j++){const fx=x-w/2+ww*0.8+j*(w-ww*1.6)/(n-1),mid=1-Math.abs(j-(n-1)/2)/(n/1.4),fh=h*(0.55+0.45*mid)*(0.85+0.15*Math.sin(t*7+j*1.9+i)),sw=Math.sin(t*5+j*1.3+i)*ww*0.35;L.push([fx,fh,sw])}L.forEach(([fx,fh,sw])=>tg(fx,fh,sw,1,'#FF5A2A',4));L.forEach(([fx,fh,sw])=>tg(fx,fh*0.72,sw*0.8,0.7,'#FF9A2E',0));L.forEach(([fx,fh,sw])=>tg(fx,fh*0.42,sw*0.6,0.42,'#FFD93D',0))};
      const hm=(x,y,i)=>{for(let j=0;j<7;j++){const u=(t*0.35+j/7+i*0.13)%1;ctx.fillStyle=`rgba(50,40,45,${0.5*(1-u)})`;ctx.beginPath();ctx.arc(x+Math.sin(u*4+i)*40+u*60,y-u*560,40+u*90,0,7);ctx.fill()}};
      hm(180,520,0);hm(650,700,1);hm(900,380,2);luz(540,900,800,'255,120,40',0.35);
      fl(185,520,190,170,0);fl(645,700,150,190,2);fl(420,1152,260,330,1);fl(900,1152,280,360,3);fl(80,1152,160,260,4);
      for(let i=0;i<26;i++){const u=(t*0.4+rnd(i))%1;C(80+rnd(i+20)*920,1100-u*900,3+rnd(i)*3,`rgba(255,${150+rnd(i+5)*90|0},60,${1-u})`,0)}}
    capa(0);vin(fu?0.6:0.5)}
  if(tipo==='palacio'){
capa(0.3);    ctx.fillStyle=gV(0,1150,['#6E1C1C','#B5473A']);ctx.fillRect(0,0,W,1150);
    F('M370 1150 L370 600 Q540 400 710 600 L710 1150 Z',gV(450,1150,['#FFF1C4','#FFC96B']));luz(540,760,560,'255,225,150',0.45);
    capa(0.6);[70,880].forEach(x=>{R(x,300,130,850,'#E9C46A');for(let i=1;i<4;i++)S(`M${x+i*32} 310 L${x+i*32} 1140`,'rgba(30,30,36,0.25)',4);R(x+90,303,37,844,'rgba(0,0,0,0.18)',0);R(x-20,262,170,42,'#F2D38A');R(x-20,1110,170,40,'#F2D38A')});
    F('M0 0 L430 0 Q330 110 210 150 Q100 170 0 280 Z','#A93226');F('M1080 0 L650 0 Q750 110 870 150 Q980 170 1080 280 Z','#A93226');
    S('M0 250 Q100 160 210 140 Q330 110 420 10',ORO,8);S('M1080 250 Q980 160 870 140 Q750 110 660 10',ORO,8);
    capa(1);ctx.fillStyle=gV(1150,H,['#D9B26F','#9C6B35']);ctx.fillRect(0,1150,W,H-1150);
    for(let i=-9;i<=9;i++)S(`M${540+i*70} 1150 L${540+i*300} ${H}`,'rgba(30,30,36,0.18)',4);
    for(let j=1;j<9;j++){const y=1150+770*Math.pow(j/9,1.7);S(`M0 ${y} L${W} ${y}`,'rgba(30,30,36,0.18)',4)}
    F('M470 1150 L610 1150 L820 1920 L260 1920 Z','#B02E2E',0);S('M470 1150 L260 1920 M610 1150 L820 1920',ORO,8);
    F('M380 1150 L700 1150 L920 1920 L160 1920 Z','rgba(255,225,150,0.16)',0);S(`M0 1150 L${W} 1150`,INK,6);capa(0);vin(0.4)}
  if(tipo==='estudio'||tipo==='estudioNoche'){const n=tipo==='estudioNoche';
capa(0.12);    R(110,700,300,230,n?gV(700,930,['#0E1630','#2A3B6B']):gV(700,930,['#6EC6FF','#FFF0CF']),0);
    if(n){C(330,770,34,'#F4F1EA',0);C(318,763,8,'rgba(190,190,200,0.6)',0);for(let i=0;i<9;i++){const a=0.5+0.5*Math.sin(t*2+i*1.7);C(130+rnd(i)*260,715+rnd(i+5)*190,3,`rgba(255,255,230,${a})`,0)}}
    else{luz(195,770,180,'255,235,150',0.6);C(195,770,40,'#FFD93D',5);nube(250+((t*8)%70),870,0.42)}
capa(0.3);    ctx.fillStyle=gV(0,1150,n?['#232A45','#38415F']:['#F7E9D6','#E8CDAA']);
    ctx.beginPath();ctx.rect(-80,0,W+160,1150);ctx.rect(410,700,-300,230);ctx.fill('evenodd');
    ctx.lineWidth=14;ctx.strokeStyle=n?'#5A4A3A':'#FFFFFF';ctx.strokeRect(110,700,300,230);S('M260 700 L260 930 M110 815 L410 815',n?'#5A4A3A':'#FFFFFF',10);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.strokeRect(103,693,314,244);
    R(90,930,340,26,n?'#5A4A3A':'#D9B38C');
    const cort=(x,k)=>{const o=Math.sin(t*1.2+x)*6;F(`M${x} 670 L${x+90*k} 670 Q${x+70*k+o} 860 ${x+100*k} 1010 L${x} 1010 Z`,n?'#7A3B4A':'#FF8C7A',5)};cort(40,1);cort(480,-1);S('M20 670 L500 670',INK,10);
    R(620,760,360,22,n?'#5A4A3A':'#B07A4F');const lib=['#4D96FF','#FF6B6B','#FFD93D','#6BCB77','#B37BFF'];let x=640;for(let i=0;i<7;i++){const w=24+rnd(i)*16,h=80+rnd(i+2)*40;R(x,760-h,w,h,lib[i%5],4);x+=w+4}
    R(880,670,70,90,n?'#3B6E4A':'#F4F1EA',4);F('M915 670 Q890 620 905 590 Q925 630 915 670 Z M915 670 Q950 625 965 635 Q945 660 915 670 Z','#6BCB77',4);
    
capa(0.6);    R(540,980,520,30,n?'#6B4A32':'#C08B5C');R(570,1010,24,140,n?'#4F3624':'#9A6B43');R(1010,1010,24,140,n?'#4F3624':'#9A6B43');
    F('M760 980 L980 980 L1000 1000 L740 1000 Z','#AEB6BF',4);F('M770 980 L790 820 L1000 820 L980 980 Z','#3A3F4B',5);R(796,836,196,130,n?gV(836,966,['#7FB2FF','#C9DCFF']):gV(836,966,['#CFE5FF','#F4F8FF']),0);if(n)luz(890,900,260,'150,190,255',0.35);
    S('M640 975 L620 880 L680 820',INK,10);F('M660 800 L720 790 L730 840 L680 860 Z',n?'#FFD93D':'#FF6B6B',5);if(n){luz(705,850,330,'255,215,130',0.55);F('M690 852 L640 980 L860 980 L728 842 Z','rgba(255,225,150,0.18)',0)}
    R(590,930,44,50,'#FFFFFF',4);S('M634 945 Q656 955 634 968',INK,5);
capa(0.75);   R(30,1010,110,140,'#C66A3D',5);[[-40,-140],[0,-170],[40,-130],[-20,-110],[30,-100]].forEach(([dx,dy],i)=>F(`M85 1010 Q${85+dx*1.6} ${1010+dy*0.6} ${85+dx*2+Math.sin(t+i)*4} ${1010+dy} Q${85+dx*0.6} ${1010+dy*0.5} 85 1010 Z`,'#4FA65B',4));
capa(1);    ctx.fillStyle=gV(1150,H,n?['#3E3346','#211B28']:['#C99A6B','#8E6440']);ctx.fillRect(-80,1150,W+160,H-1150);for(let i=-8;i<=8;i++)S(`M${540+i*90} 1150 L${540+i*260} ${H}`,'rgba(0,0,0,0.18)',4);
    E(540,1520,430,110,n?'rgba(120,90,160,0.55)':'rgba(255,170,120,0.55)');
    capa(0);vin(n?0.5:0.22)}
  if(tipo==='cuarto'||tipo==='cuartoPobre'||tipo==='cuartoBajo'||tipo==='cuartoBajoNoche'){const pobre=tipo==='cuartoPobre',noc=tipo==='cuartoBajoNoche',vb=tipo==='cuartoBajo'||noc?190:0;
capa(0.3);    ctx.fillStyle=gV(0,1150,['#4A2E1A','#7A5232']);ctx.fillRect(0,0,W,1150);for(let x=45;x<W;x+=90)S(`M${x} 0 L${x} 1150`,'rgba(0,0,0,0.25)',4);
    R(400,420+vb,280,360,gV(420+vb,780+vb,noc?['#0B1230','#26386A']:['#9ED8FF','#E8F6FF']));if(noc){for(let i=0;i<10;i++){const a=0.4+0.6*Math.abs(Math.sin(t*1.5+i*2.1));C(415+rnd(i)*250,435+vb+rnd(i+7)*330,3,`rgba(255,255,230,${a})`,0)}luz(610,500+vb,90,'200,215,255',0.5);C(610,500+vb,30,'#F4F1EA',4);C(600,494+vb,7,'rgba(190,190,200,0.6)',0)}S(`M540 ${420+vb} L540 ${780+vb} M400 ${600+vb} L680 ${600+vb}`,INK,10);R(380,780+vb,320,26,'#8B5E3C');if(noc){luz(540,600+vb,300,'150,170,230',0.18);F(`M400 ${806+vb} L680 ${806+vb} L860 1560 L250 1560 Z`,'rgba(170,190,255,0.06)',0)}else{luz(540,600+vb,420,'255,240,200',0.35);
    F(`M400 ${806+vb} L680 ${806+vb} L860 1560 L250 1560 Z`,'rgba(255,240,200,0.13)',0)}
    capa(0.6);const libros=['#C0392B','#2E86AB','#E3A869','#6BCB77','#7D3C98',ORO,'#F4F1EA'];
    [[30,330],[750,1050]].forEach(([x0,x1],lado)=>{R(x0,400,22,760,'#6E4528');R(x1-22,400,22,760,'#6E4528');
      [580,800,1020].forEach((y,fi)=>{R(x0,y,x1-x0,22,'#8B5E3C');let x=x0+28,i=lado*50+fi*10;
        while(x<x1-60){const w=26+rnd(i)*24,h=100+rnd(i+0.5)*70;if(pobre&&!(fi===1&&x<x0+110)&&!(fi===2&&lado&&x<x0+80))break;if(rnd(i+0.3)<0.15&&fi!==1){i++;x+=40;continue}R(x,y-h,w,h,libros[Math.floor(rnd(i+0.7)*libros.length)],4);x+=w+3;i++}})});
    R(220,740,26,60,'#F4F1EA',4);F('M233 740 Q224 722 233 706 Q242 722 233 740 Z',ORO,3);luz(233,725,140+Math.sin(t*9)*10,'255,200,100',0.55);
    capa(1);ctx.fillStyle=gV(1150,H,['#9C6B43','#5E3A20']);ctx.fillRect(0,1150,W,H-1150);for(let i=-8;i<=8;i++)S(`M${540+i*80} 1150 L${540+i*240} ${H}`,'rgba(0,0,0,0.22)',4);
    E(540,1420,420,120,'#8E2C2C');ctx.lineWidth=8;ctx.strokeStyle=ORO;ctx.beginPath();ctx.ellipse(540,1420,380,100,0,0,7);ctx.stroke();S(`M0 1150 L${W} 1150`,INK,6);
    if(noc){ctx.fillStyle='rgba(12,14,40,0.42)';ctx.fillRect(-300,-300,W+600,H+600);capa(0.6);luz(233,725,420+Math.sin(t*9)*18,'255,190,90',0.45);R(220,740,26,60,'#F4F1EA',4);F('M233 740 Q224 722 233 706 Q242 722 233 740 Z',ORO,3);luz(233,722,60,'255,240,180',0.8)}capa(0);vin(0.5)}
  if(tipo==='mercado'){capa(0.12);
    ctx.fillStyle=gV(0,1100,['#8FD3FF','#E4F6FF']);ctx.fillRect(0,0,W,1100);luz(930,470,330,'255,230,120',0.5);C(930,470,80,'#FFD93D');
    nube(140+((t*12)%200),380,1);
    capa(0.45);const casas=['#F2C79B','#E8A87C','#F4E1C1','#D9967A','#EBC68C','#F1D3B3'];
    for(let i=0;i<6;i++){const x=i*190-30,h=360+rnd(i)*220;R(x,1060-h,200,h,casas[i]);for(let wy=1060-h+50;wy<1000;wy+=110)[x+40,x+120].forEach(wx=>R(wx,wy,40,60,'#5B7FA3',4));R(x+150,1060-h,50,h,'rgba(0,0,0,0.12)',0)}
    capa(1);ctx.fillStyle=gV(1060,H,['#D8C3A0','#A88B62']);ctx.fillRect(0,1060,W,H-1060);
    for(let i=0;i<90;i++){const y=1100+Math.pow(rnd(i),0.8)*800,x=rnd(i+9)*W,r=14+(y-1060)/40;ctx.lineWidth=3;ctx.strokeStyle='rgba(30,30,36,0.18)';ctx.beginPath();ctx.ellipse(x,y,r*1.4,r*0.7,0,0,7);ctx.stroke()}
    capa(0.7);S('M0 560 Q540 680 1080 560',INK,5);const bc=['#FF6B6B','#FFD93D','#4D96FF','#6BCB77','#FF8C42'];
    for(let i=0;i<11;i++){const x=40+i*95,y=560+120*(1-Math.pow((x-540)/540,2))*0.96;F(`M${x-30} ${y-4} L${x+30} ${y-4} L${x} ${y+60} Z`,bc[i%5],4)}
    capa(1);const puesto=(x0,c1,frutas)=>{E(x0+190,1170,230,30,'rgba(0,0,0,0.18)');S(`M${x0+20} 780 L${x0+20} 1160 M${x0+360} 780 L${x0+360} 1160`,INK,10);
      for(let i=0;i<6;i++){const a=x0+i*66.7,b=a+66.7;F(`M${a} 760 L${b} 760 L${b-3} 870 L${a+3} 870 Z`,i%2?'#FFFFFF':c1,5)}
      for(let i=0;i<6;i++){const cx=x0+33+i*66.7;F(`M${cx-33} 868 Q${cx} 905 ${cx+33} 868 Z`,i%2?'#FFFFFF':c1,5)}
      R(x0,1010,380,150,'#A0522D');S(`M${x0} 1060 L${x0+380} 1060 M${x0} 1110 L${x0+380} 1110`,'rgba(0,0,0,0.3)',4);
      for(let i=0;i<12;i++)C(x0+40+(i%6)*60,995-Math.floor(i/6)*36,22,frutas[i%frutas.length],4)};
    puesto(30,'#E8453C',['#E8453C','#FF8C42','#6BCB77']);puesto(670,ORO,['#FFD93D','#B37BFF','#FF6B6B']);capa(0);vin(0.25)}
  if(tipo==='batalla'){
capa(0.12);    ctx.fillStyle=gV(0,1150,['#4A2433','#C9593A','#F6B25C']);ctx.fillRect(0,0,W,1150);luz(540,1060,520,'255,200,120',0.6);C(540,1080,150,'#FFD08A',0);
    for(let i=0;i<7;i++){const x=(rnd(i)*1300+t*14*(0.5+rnd(i+3)))%1400-160,y=420+rnd(i+1)*500;ctx.fillStyle='rgba(70,60,70,0.35)';[[0,0,90],[70,-30,80],[140,0,70]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(x+a,y+b,r,0,7);ctx.fill()})}
    capa(0.45);F('M0 1020 Q150 930 330 1000 Q520 900 720 990 Q900 920 1080 1000 L1080 1160 L0 1160 Z','#5C3B2E',5);
    capa(1);ctx.fillStyle=gV(1100,H,['#7A5A3A','#4A3522']);ctx.fillRect(0,1110,W,H-1110);S('M0 1110 L1080 1110',INK,6);
    bandera(150,780,'#C0392B');bandera(880,800,'#2E5AA8');
    [[300,1180,-0.4],[760,1210,0.35],[90,1300,0.2],[980,1330,-0.3],[640,1160,-0.15]].forEach(([x,y,a])=>{S(`M${x} ${y} L${x+Math.sin(a)*240} ${y-Math.cos(a)*240}`,'#5A3E2B',9);F(`M${x+Math.sin(a)*240} ${y-Math.cos(a)*240} l${-12+Math.sin(a)*10} ${-4} l${12+Math.sin(a)*30} ${-36} l${12-Math.sin(a)*10} ${40} Z`,'#AEB6BF',4)});
    [[420,1260],[860,1240],[180,1450]].forEach(([x,y],i)=>{ctx.beginPath();ctx.ellipse(x,y,70,26,0,0,7);ctx.fillStyle=['#8E2C2C','#9AA3AD','#C9923B'][i];ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke()});
    for(let i=0;i<22;i++){const y=1600-((t*60*(0.5+rnd(i))+rnd(i+2)*1400)%1400),x=rnd(i+5)*W+Math.sin(t*2+i)*20;luz(x,y,14,'255,150,60',0.9)}
    capa(0);vin(0.5)}
  if(tipo==='mar'||tipo==='puerto'||tipo==='puertoBarcos'){const mu=tipo!=='mar',dy=mu?-140:0,pi=mu?1090:1230;
capa(0.12);ctx.translate(0,dy);    ctx.fillStyle=gV(0,1000,['#6EC6FF','#FFE7C2']);ctx.fillRect(0,0,W,1000);luz(800,780,380,'255,220,140',0.55);C(800,800,100,'#FFD93D');nube(100+((t*10)%160),420,1.1);
    capa(0.45);ctx.translate(0,dy);ctx.fillStyle=gV(1000,1300,['#2E86AB','#174A6B']);ctx.fillRect(0,1000,W,320);
    for(let i=0;i<8;i++)R(760-i*6,1010+i*30,80+i*12,8,'rgba(255,230,140,0.5)',0);
    for(let y=1030;y<1300;y+=42){let d=`M0 ${y}`;for(let x=0;x<=W;x+=40)d+=` L${x} ${y+Math.sin(x/60+t*2+y)*6}`;S(d,'rgba(255,255,255,0.35)',4)}
    const barco=(x,y,k,i)=>{ctx.save();ctx.translate(x,y+Math.sin(t*2+i)*6);ctx.rotate(Math.sin(t*1.6+i)*0.03);ctx.scale(k,k);
      F('M-160 0 L160 0 L120 70 L-120 70 Z','#8B5A2B',7);S('M-120 30 L120 30',INK,4);S('M0 0 L0 -300',INK,9);
      F('M8 -290 Q110 -200 120 -40 L8 -40 Z','#FFFFFF',6);F('M-8 -260 Q-90 -170 -110 -40 L-8 -40 Z','#F4F1EA',6);F('M0 -300 L50 -285 L0 -270 Z','#E8453C',4);ctx.restore()};
    barco(260,1010,0.95,0);barco(700,990,0.55,1);barco(980,1005,0.38,2);if(tipo==='puertoBarcos'){barco(840,1110,0.8,3);barco(520,1040,0.42,4);barco(120,1150,0.55,5)}
    for(let i=0;i<4;i++){const x=(200+i*230+t*30)%1180-50,y=520+rnd(i)*220+Math.sin(t*3+i)*12,a=Math.sin(t*6+i)*8;S(`M${x} ${y} Q${x+18} ${y-18-a} ${x+36} ${y} Q${x+54} ${y-18-a} ${x+72} ${y}`,INK,6)}
    capa(1);ctx.fillStyle=gV(pi,H,['#A9774B','#6E4528']);ctx.fillRect(-300,pi,W+600,H-pi);for(let i=-7;i<=7;i++)S(`M${540+i*80} ${pi} L${540+i*150} ${H}`,'rgba(0,0,0,0.3)',4);
    S(`M-300 ${pi} L${W+300} ${pi}`,INK,7);[50,1000].forEach(x=>{R(x,pi-110,40,150,'#7A4A28');S(`M${x} ${pi-80} L${x+40} ${pi-80}`,'#D9B77E',8)});capa(0);vin(0.25)}
  if(tipo==='aldea'){
capa(0.12);    ctx.fillStyle=gV(0,1000,['#9AD8FF','#FFF3D6']);ctx.fillRect(0,0,W,1000);luz(160,300,420,'255,240,170',0.55);C(160,300,80,'#FFD93D');nube(560+((t*10)%180),360,1);nube(180,560,0.7);
    capa(0.3);F('M0 900 Q200 780 420 880 Q640 770 860 870 Q980 820 1080 860 L1080 1100 L0 1100 Z','#9AD48A',5);F('M0 1000 Q260 900 520 990 Q780 910 1080 980 L1080 1100 L0 1100 Z','#76BC66',5);
    capa(1);ctx.fillStyle=gV(1080,H,['#7CC46A','#4A9440']);ctx.fillRect(0,1080,W,H-1080);
    F('M470 1080 L610 1080 Q700 1500 940 1920 L140 1920 Q380 1500 470 1080 Z','#D9B77E',0);
    const choza=(x,y,w,h,i)=>{E(x+w/2,y+h+8,w*0.65,22,'rgba(0,0,0,0.18)');R(x,y,w,h,'#E2C08D');R(x+w*0.4,y+h*0.4,w*0.22,h*0.6,'#8B5A2B',5);R(x+w*0.72,y+h*0.25,w*0.16,w*0.16,'#5B7FA3',4);
      R(x+w-46,y-110,34,90,'#A0522D',5);F(`M${x-30} ${y+6} L${x+w/2} ${y-h*0.75} L${x+w+30} ${y+6} Z`,'#C9A35A');
      for(let j=1;j<6;j++)S(`M${x+w/2} ${y-h*0.7} L${x-30+(w+60)*j/6} ${y+2}`,'rgba(120,80,20,0.5)',3);
      for(let j=0;j<4;j++){const u=((t*0.6+j/4+i*0.3)%1);ctx.fillStyle=`rgba(230,230,230,${0.6*(1-u)})`;ctx.beginPath();ctx.arc(x+w-29+Math.sin(u*6+i)*20,y-120-u*260,20+u*30,0,7);ctx.fill()}};
    capa(0.6);choza(60,900,250,190,0);choza(660,920,190,150,1);choza(850,880,210,200,2);
    R(398,880,30,210,'#7A4A28');C(413,820,110,'#4E9A44');C(360,860,70,'#5DAE4F');C(470,860,70,'#5DAE4F');
    capa(1);for(let x=10;x<W;x+=70)if(x<430||x>650)R(x,1110,16,90,'#B07A45',4);S('M0 1135 L430 1135 M0 1170 L430 1170 M650 1135 L1080 1135 M650 1170 L1080 1170',INK,7);capa(0);vin(0.25)}
  if(tipo==='castillo'){capa(0.12);
    ctx.fillStyle=gV(0,1150,['#4D96FF','#CBEAFF']);ctx.fillRect(0,0,W,1150);luz(150,260,380,'255,245,190',0.5);C(150,260,72,'#FFD93D');nube(90+((t*10)%160),330,0.9);nube(760,420,0.8);
    capa(0.45);ctx.save();ctx.translate(0,100);F('M-40 1150 Q120 900 540 860 Q960 900 1120 1150 Z','#5FAE5A',6);
    const piedra='#B8BCC4',torre=(x,y,w,h)=>{R(x,y,w,h,piedra);R(x+w*0.62,y+3,w*0.38-3,h-6,'rgba(0,0,0,0.14)',0);for(let yy=y+40;yy<y+h;yy+=40)S(`M${x} ${yy} L${x+w} ${yy}`,'rgba(30,30,36,0.15)',3);
      F(`M${x+w/2-14} ${y+h*0.3} L${x+w/2+14} ${y+h*0.3} L${x+w/2+14} ${y+h*0.3+50} L${x+w/2-14} ${y+h*0.3+50} Z`,'#2B2B33',4);
      F(`M${x-18} ${y} L${x+w/2} ${y-170} L${x+w+18} ${y} Z`,'#C0392B');bandera(x+w/2,y-230,ORO)};
    R(300,620,480,300,piedra);R(560,623,217,294,'rgba(0,0,0,0.12)',0);for(let x=300;x<780;x+=60)R(x,580,36,42,piedra,5);
    F('M480 920 L480 800 Q540 740 600 800 L600 920 Z','#3A2A20');for(let x=490;x<600;x+=22)S(`M${x} 790 L${x} 920`,'#7D858F',4);
    torre(450,500,180,120);torre(230,560,130,360);torre(720,560,130,360);
    F('M500 920 L580 920 Q620 1300 760 1920 L320 1920 Q460 1300 500 920 Z','#D9C29A',0);ctx.restore();
    capa(1);ctx.fillStyle=gV(1150,H,['#6BCB77','#3E8E41']);ctx.fillRect(0,1150,W,H-1150);S(`M0 1150 L${W} 1150`,INK,6);F('M490 1150 L590 1150 Q640 1500 760 1920 L320 1920 Q440 1500 490 1150 Z','#D9C29A',0);
    for(let i=0;i<26;i++){const x=rnd(i)*W,y=1190+rnd(i+4)*640;if(Math.abs(x-540)<120+(y-1150)*0.25)continue;S(`M${x-10} ${y} L${x-14} ${y-24} M${x} ${y} L${x} ${y-30} M${x+10} ${y} L${x+14} ${y-24}`,'#2F7A35',5)}
    capa(0);vin(0.25)}
  if(/^(sierra(Pava|Rama)?|escalinata(Hojas)?|teyuna(Selva|Viva)?)$/.test(tipo)){const [sx,sy]=FXC.luz,es=tipo.startsWith('escalinata'),ty=tipo.startsWith('teyuna'),sel=tipo==='teyunaSelva',viva=tipo==='teyunaViva',hoj=tipo==='escalinataHojas';
    const pava=(x,y,k,d,ala,sent)=>{ctx.save();ctx.translate(x,y);ctx.scale(k*d,k);
      F('M-60 -2 L-150 14 L-146 32 L-55 16 Z','#2E2622',4);
      if(sent)S('M8 24 L4 60 M30 22 L34 60','#D98A5A',5);
      F('M-70 0 Q-40 -42 20 -30 Q60 -22 62 2 Q40 30 -20 26 Q-60 22 -70 0 Z','#4A3A32',5);
      F(`M-36 -18 Q0 ${-22-95*ala} 44 ${-28-62*ala} Q20 -8 -36 -18 Z`,'#2A221E',4);
      F('M44 -12 Q60 -52 82 -50 Q98 -46 96 -32 Q84 -24 68 -10 Z','#4A3A32',4);
      F('M72 -24 Q80 4 68 12 Q63 -6 66 -20 Z','#D93A34',3);
      F('M95 -42 L114 -35 L95 -29 Z','#D8D0BE',3);C(85,-40,4.5,INK,0);C(86,-41,1.6,'#fff',0);
      ctx.restore()};
    capa(0.12);ctx.fillStyle=gV(-300,900,['#4FA8E6','#A9DCF6','#E6F6FF']);ctx.fillRect(-300,-300,W+600,1300);
    luz(sx,sy,360,'255,232,150',0.55);C(sx,sy,58,'#FFD93D');nube(40+((t*6)%120),330,0.6);nube(520+((t*4)%80),480,0.42);
    capa(0.18);F('M-300 830 L-300 700 L-80 650 L60 570 L170 610 L300 530 L420 615 L560 650 L1380 710 L1380 830 Z','#A3BCCB',4);
    F('M18 598 L60 570 L104 596 L82 606 L60 597 L38 608 Z','#FFFFFF',0);F('M256 556 L300 530 L346 560 L320 568 L300 559 L278 570 Z','#FFFFFF',0);
    capa(0.28);F('M-300 920 Q-150 700 40 770 Q220 650 420 750 Q620 630 820 730 Q1000 650 1380 770 L1380 1010 L-300 1010 Z','#6E9C86',4);
    for(let i=0;i<40;i++){const x=-280+rnd(i+300)*1640,y=780+rnd(i+301)*170;C(x,y,14+rnd(i+302)*14,i%2?'#5E8E76':'#689880',0)}
    capa(0.42);F('M-300 1010 Q-100 830 160 890 Q380 800 600 880 Q820 790 1060 870 Q1240 830 1380 890 L1380 1150 L-300 1150 Z','#4E8A50',5);
    for(let i=0;i<55;i++){const x=-280+rnd(i+400)*1640,y=880+rnd(i+401)*220;C(x,y,20+rnd(i+402)*18,['#3F7D42','#4A9048','#3A7240'][i%3],0)}
    for(let i=0;i<4;i++){const x=((t*14+i*380)%1700)-400,y=810+i*70;ctx.fillStyle='rgba(245,250,250,0.32)';ctx.beginPath();ctx.ellipse(x,y,320,40,0,0,7);ctx.fill()}
    const arbol=(x,y,h,k,c1)=>{S(`M${x} ${y} Q${x+18*k} ${y-h*0.5} ${x+6*k} ${y-h}`,'#5A3E28',30);[[0,0,120],[-90,40,90],[90,30,95],[-30,-70,85],[60,-60,80]].forEach(([a,b,r],j)=>C(x+6*k+a,y-h+b,r,j%2?c1:'#2E6B35',5))};
    const helecho=(x,y,k)=>{for(let j=-3;j<=3;j++){const o=Math.sin(t*1.6+x)*6;F(`M${x} ${y} Q${x+j*34} ${y-110*k+o} ${x+j*62} ${y-70*k+o} Q${x+j*26} ${y-46*k} ${x} ${y} Z`,j%2?'#4FAE52':'#3E9A46',4)}};
    if(ty){
      capa(0.6);
      const ter=(x,y,rx,ry,k)=>{E(x,y+ry*1.5,rx*1.05,ry,'rgba(0,0,0,0.2)');
        ctx.beginPath();ctx.ellipse(x,y+ry*0.9,rx,ry,0,0,7);ctx.fillStyle='#8E8C80';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
        for(let j=1;j<13;j++){const a=Math.PI*(j/13);S(`M${x+Math.cos(a)*rx} ${y+ry*0.9+Math.sin(a)*ry} l0 ${-ry*0.9}`,'rgba(30,30,36,0.4)',3)}
        ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fillStyle=sel?'#4F8A3E':'#7BBF5A';ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
        if(sel)for(let j=0;j<6;j++){const bx=x+(rnd(j+k*7)-0.5)*rx*1.5,by=y+(rnd(j+k*7+3)-0.5)*ry*0.9;C(bx,by-ry*0.4,ry*0.6+rnd(j+k)*ry*0.4,j%2?'#2F6E33':'#3E8040',3)}
        if(viva)[-0.42,0.38].forEach((f,j)=>{const hx=x+f*rx,hy=y+ry*0.15,s=ry/38;R(hx-24*s,hy-30*s,48*s,30*s,'#C9A272',3);F(`M${hx-34*s} ${hy-28*s} L${hx} ${hy-84*s} L${hx+34*s} ${hy-28*s} Z`,'#D8B45A',3);S(`M${hx-22*s} ${hy-42*s} L${hx+22*s} ${hy-42*s} M${hx-12*s} ${hy-60*s} L${hx+12*s} ${hy-60*s}`,'rgba(120,80,30,0.55)',2);R(hx-6*s,hy-20*s,12*s,20*s,'#3A2A1C',0);
          if(j===0&&k%2)for(let q=0;q<3;q++){const u=(t*0.4+q/3)%1;ctx.fillStyle=`rgba(235,235,235,${0.5*(1-u)})`;ctx.beginPath();ctx.arc(hx+Math.sin(t+q)*6,hy-88*s-u*90*s,(6+u*14)*s,0,7);ctx.fill()}})};
      const esc=(x1,y1,x2,y2)=>{for(let j=0;j<=9;j++){const f=j/9,x=x1+(x2-x1)*f,y=y1+(y2-y1)*f;S(`M${x-16} ${y} L${x+16} ${y}`,'#6E6C62',5)}};
      esc(310,905,430,1015);esc(770,910,650,1015);esc(540,835,540,900);
      ter(240,885,150,34,1);ter(830,890,140,32,2);ter(540,820,120,26,3);ter(540,1015,240,46,4);
      if(viva)for(let i=0;i<5;i++){const bx=[240,830,540,400,690][i],by=[886,892,818,1012,1016][i],px=bx+Math.sin(t*0.8+i*1.7)*36;S(`M${px} ${by} L${px} ${by-24}`,'#EFE3C8',11);C(px,by-33,8,'#B8794B',2.5);C(px,by-38,7,'#1F1B24',0);S(`M${px-4} ${by} l-3 9 M${px+4} ${by} l3 9`,INK,3)}
      capa(0.75);if(!viva){arbol(-20,1150,560,1,'#357A3B');arbol(1100,1160,600,-1,'#357A3B')}else{arbol(-60,1150,480,1,'#357A3B');arbol(1140,1160,500,-1,'#357A3B')}
      if(sel){arbol(130,1140,380,1,'#2F6E33');arbol(960,1150,400,-1,'#2F6E33')}
      capa(1);ctx.fillStyle=gV(1110,H,sel?['#4A8A3C','#24502A']:['#6FB04E','#3A7A36']);ctx.fillRect(-300,1110,W+600,H-1110);S(`M-300 1110 L${W+300} 1110`,INK,6);
      for(let j=0;j<7;j++){const y=1130+j*j*15,w=90+j*30;for(let q=-1;q<=1;q++){const x=540+q*w*1.05+(j%2?w*0.5:0)-w/2;ctx.beginPath();ctx.ellipse(x,y,w*0.48,10+j*3,0,0,7);ctx.fillStyle=sel?'#7A7A6E':'#A8A496';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='rgba(30,30,36,0.5)';ctx.stroke()}}
      helecho(60,1300,1.2);helecho(1020,1320,1.2);if(sel){helecho(250,1200,1);helecho(840,1210,1);for(let i=0;i<5;i++){const x=[40,180,900,1040,620][i]+Math.sin(t*1.2+i)*10;S(`M${x} -300 Q${x+30} 0 ${x+10} ${220+rnd(i)*120}`,'#2F6E33',8)}}
    }else if(es){
      capa(0.6);arbol(-80,1180,760,1,'#357A3B');arbol(1160,1190,800,-1,'#357A3B');arbol(80,1200,520,1,'#2F6E33');arbol(1000,1210,540,-1,'#2F6E33');
      capa(1);ctx.fillStyle=gV(1000,H,['#3E7D3A','#1F4A24']);ctx.fillRect(-300,1000,W+600,H-1000);
      const top=hoj?600:640,bw=hoj?1040:840,tw=hoj?300:150,n=hoj?11:20,yb=H+40;
      for(let j=0;j<n;j++){const f0=Math.pow(j/n,1.7),f1=Math.pow((j+1)/n,1.7),y0=top+(yb-top)*f0,y1=top+(yb-top)*f1,w0=tw+(bw-tw)*f0,w1=tw+(bw-tw)*f1,yr=y0+(y1-y0)*0.42;
        F(`M${540-w0/2} ${y0} L${540+w0/2} ${y0} L${540+w1/2} ${yr} L${540-w1/2} ${yr} Z`,j%2?'#ABA798':'#9E9A8C',3);
        F(`M${540-w1/2} ${yr} L${540+w1/2} ${yr} L${540+w1/2} ${y1} L${540-w1/2} ${y1} Z`,'#6E6B60',3);
        for(let q=1;q<4;q++){const xx=540-w1/2+w1*(q/4)+(rnd(j*3+q)-0.5)*w1*0.08;S(`M${xx} ${yr} L${xx} ${y1}`,'rgba(30,30,36,0.35)',2)}
        for(let q=0;q<3;q++){const mx=540+(rnd(j*5+q)-0.5)*w1*0.9,sc=w1/600;E(mx,yr,(14+rnd(j+q)*26)*sc,(5+rnd(j*2+q)*4)*sc+1,'#5E9A46')}}
      const g=ctx.createLinearGradient(0,top-140,0,top+200);g.addColorStop(0,'rgba(240,248,246,0)');g.addColorStop(0.45,'rgba(240,248,246,0.85)');g.addColorStop(1,'rgba(240,248,246,0)');ctx.fillStyle=g;ctx.fillRect(-300,top-140,W+600,340);
      if(hoj){for(let i=0;i<46;i++){const y=1250+rnd(i+600)*640,x=540+(rnd(i+601)-0.5)*(300+(y-1100)*0.9),a=rnd(i+602)*6;ctx.save();ctx.translate(x,y);ctx.rotate(a);E(0,0,22,9,['#7A9A3A','#B07A2E','#5E8E3A','#C9A23E'][i%4]);ctx.restore()}
        [[-40,1500,1],[1120,1560,-1],[-40,1820,1],[1120,1840,-1]].forEach(([x,y,k],i)=>{const o=Math.sin(t*1.8+i)*8;F(`M${x} ${y} Q${x+300*k} ${y-200+o} ${x+430*k} ${y-50+o} Q${x+240*k} ${y+40} ${x} ${y+60} Z`,'#2F8A3A',6);S(`M${x} ${y+20} Q${x+250*k} ${y-110+o} ${x+420*k} ${y-48+o}`,'#1E5A27',5)})}
      helecho(20,1150,1.1);helecho(1060,1160,1.1);
    }else{
      capa(0.65);arbol(-30,1150,600,1,'#357A3B');arbol(1110,1160,640,-1,'#357A3B');
      if(tipo==='sierraRama'){F('M-40 900 Q220 885 500 915 Q512 932 490 934 Q220 905 -40 930 Z','#5A3E28',5);[[120,880],[360,890],[470,905]].forEach(([x,y],i)=>F(`M${x} ${y} q30 -40 70 -24 q-30 30 -70 24 Z`,'#3E9A46',3));
        pava(250,812+Math.sin(t*2)*2,1.3,1,0.05+0.05*Math.sin(t*3),true)}
      capa(1);ctx.fillStyle=gV(1110,H,['#4E8F3E','#24502A']);ctx.fillRect(-300,1110,W+600,H-1110);S(`M-300 1110 L${W+300} 1110`,INK,6);
      F('M470 1110 L610 1110 L780 1920 L300 1920 Z','#9A7448',0);for(let i=0;i<10;i++)E(380+rnd(i+700)*320,1200+rnd(i+701)*660,12,5,'rgba(70,45,25,0.45)');
      helecho(70,1260,1.3);helecho(1010,1280,1.3);helecho(200,1700,1.1);helecho(880,1720,1.1);
      for(let i=0;i<5;i++){const x=[30,150,930,1050,990][i]+Math.sin(t*1.2+i)*10;S(`M${x} -300 Q${x+30} 0 ${x+10} ${220+rnd(i)*140}`,'#2F6E33',8);for(let y=40;y<220;y+=60)F(`M${x+15} ${y} q22 -14 34 6 q-18 8 -34 -6 Z`,'#5FBF5A',3)}
      if(tipo==='sierraPava'&&t<1.5){const u=t/1.3;pava(-240+u*1600,900-Math.sin(Math.min(1,u)*Math.PI)*90,1.3,1,Math.sin(t*26),false);
        for(let i=0;i<4;i++){const v=Math.max(0,t-0.2-i*0.12);if(v>0){ctx.save();ctx.translate(200+i*170+Math.sin(v*4+i)*20,900+v*260);ctx.rotate(v*3+i);E(0,0,16,6,'#4A3A32');ctx.restore()}}}
    }
    capa(0);vin(0.32)}
  if(tipo==='selva'){
capa(0.12);    ctx.fillStyle=gV(0,1150,['#1F4D2B','#3F8A4A','#8CCB7A']);ctx.fillRect(0,0,W,1150);
    for(let i=0;i<5;i++){const x=120+i*220+Math.sin(t*0.6+i)*20;ctx.fillStyle='rgba(255,250,200,0.10)';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+90,0);ctx.lineTo(x+260,1150);ctx.lineTo(x+120,1150);ctx.fill()}
    capa(0.35);for(let i=0;i<9;i++){const x=rnd(i)*W,w=40+rnd(i+1)*30;R(x,250,w,900,'#3B2A1E',0);C(x+w/2,260+rnd(i+2)*120,150+rnd(i+3)*60,['#2E6B35','#245A2C','#357A3B'][i%3],0)}
    const palma=(x,y,h,k)=>{S(`M${x} ${y} Q${x+30*k} ${y-h*0.5} ${x+10*k} ${y-h}`,'#6B4A2E',26);
      for(let j=0;j<7;j++){const a=-Math.PI/2+(j-3)*0.5+Math.sin(t*1.5+j+x)*0.05,ex=x+10*k+Math.cos(a)*230,ey=y-h+Math.sin(a)*120+120;
        F(`M${x+10*k} ${y-h} Q${(x+10*k+ex)/2} ${ey-110} ${ex} ${ey} Q${(x+10*k+ex)/2} ${ey-40} ${x+10*k} ${y-h} Z`,'#3E9A46',5)}};
    capa(0.7);palma(200,1160,620,1);palma(880,1180,700,-1);
    capa(1);ctx.fillStyle=gV(1120,H,['#3E7D3A','#1F4A24']);ctx.fillRect(0,1120,W,H-1120);S(`M0 1120 L${W} 1120`,INK,6);
    for(let i=0;i<14;i++){const x=rnd(i+20)*W,y=1150+rnd(i+21)*600;if(Math.abs(x-540)<220)continue;
      for(let j=-2;j<=2;j++)F(`M${x} ${y} Q${x+j*40} ${y-90} ${x+j*70} ${y-60} Q${x+j*30} ${y-40} ${x} ${y} Z`,'#4FAE52',4)}
    for(let i=0;i<6;i++){const x=40+i*200+Math.sin(t*1.2+i)*12;S(`M${x} 0 Q${x+30} 200 ${x+10} ${280+rnd(i)*240}`,'#2F6E33',8);
      for(let y=60;y<260;y+=60)F(`M${x+15} ${y} q22 -14 34 6 q-18 8 -34 -6 Z`,'#5FBF5A',3)}
    [[-60,700,1],[1140,760,-1],[-40,1500,1],[1120,1560,-1]].forEach(([x,y,k],i)=>{const o=Math.sin(t*1.8+i)*8;
      F(`M${x} ${y} Q${x+260*k} ${y-200+o} ${x+380*k} ${y-60+o} Q${x+220*k} ${y+40} ${x} ${y+60} Z`,'#2F8A3A',6);S(`M${x} ${y+20} Q${x+220*k} ${y-110+o} ${x+370*k} ${y-58+o}`,'#1E5A27',5)});
    capa(0);vin(0.35)}
  if(tipo==='capitolio'||tipo==='capitolioDia'){const n=tipo==='capitolio';
capa(0.12);    ctx.fillStyle=gV(0,1150,n?['#0B1230','#1D2B5A','#3A4D80']:['#6EC1FF','#BFE6FF','#FFF1D0']);ctx.fillRect(0,0,W,1150);
    if(n){for(let i=0;i<60;i++){const a=0.35+0.65*Math.abs(Math.sin(t*1.5+i*1.7));ctx.fillStyle=`rgba(255,255,230,${a})`;ctx.beginPath();ctx.arc(rnd(i)*W,rnd(i+1)*800,1.5+rnd(i+2)*2.5,0,7);ctx.fill()}
      luz(860,520,380,'230,235,255',0.35);C(860,520,72,'#F4F1EA');[[838,505,12],[882,540,15]].forEach(([x,y,r])=>C(x,y,r,'rgba(190,190,200,0.6)',0))}
    else{luz(860,470,360,'255,240,170',0.5);C(860,470,72,'#FFD93D');nube(60+((t*10)%160),640,0.8)}
    capa(0.3);const cc=n?'#24335E':'#D9C4A0',ct=n?'#1B2748':'#C2A57E';
    for(let i=0;i<12;i++){const x=i*95-20,h=90+rnd(i+30)*110;R(x,1060-h,100,h,cc,4);F(`M${x-8} ${1060-h} L${x+50} ${1020-h} L${x+108} ${1060-h} Z`,ct,4);if(n&&rnd(i+40)>0.4)R(x+38,1090-h,22,30,'#FFD27A',3)}
    capa(0.6);const mar=n?'#9AA3C7':'#EFE8D8',som=n?'rgba(10,15,40,0.3)':'rgba(0,0,0,0.12)',tec=n?'#5B3B55':'#B5533C';
    R(205,640,670,260,n?'#2B2F4A':'#C9BFA8',0);if(n)luz(540,780,320,'255,200,110',0.3);R(180,900,720,80,mar);
    for(let i=0;i<8;i++){const x=215+i*90;R(x,640,46,260,mar,5);R(x+31,643,12,254,som,0);R(x-6,628,58,14,mar,4);R(x-6,888,58,14,mar,4)}
    R(190,594,700,40,mar);F('M170 596 L540 460 L910 596 Z',tec);F('M252 584 L540 484 L828 584 Z',mar,4);C(540,548,20,n?'#C9A24A':ORO,4);
    capa(1);const pi=n?'#6E7699':'#C9BFA8';for(let x=0;x<W;x+=90)R(x,972,54,44,pi,5);R(0,1012,W,140,pi,6);
    for(let y=1047;y<1150;y+=35){S(`M0 ${y} L${W} ${y}`,'rgba(30,30,36,0.2)',3);for(let x=((y/35)%2)*45;x<W;x+=90)S(`M${x} ${y-35} L${x} ${y}`,'rgba(30,30,36,0.2)',3)}
    [[120,0],[960,1]].forEach(([x,i])=>{S(`M${x} 1150 L${x} 900`,'#5A3E2B',12);F(`M${x-22} 900 L${x+22} 900 L${x+14} 930 L${x-14} 930 Z`,'#7A7F8A',4);const fl=Math.sin(t*12+i*2)*6;if(!n)return;
      F(`M${x-18} 900 Q${x-20} ${862+fl} ${x} ${830+fl} Q${x+20} ${862-fl} ${x+18} 900 Z`,'#FF8C42',4);F(`M${x-8} 898 Q${x-8} 875 ${x} ${858+fl} Q${x+8} 875 ${x+8} 898 Z`,'#FFD93D',0);if(n)luz(x,870,230+fl*3,'255,170,80',0.55)});
    ctx.fillStyle=gV(1150,H,n?['#4A4F6E','#262A40']:['#D8CDB4','#A8987A']);ctx.fillRect(0,1150,W,H-1150);
    for(let i=-8;i<=8;i++)S(`M${540+i*80} 1150 L${540+i*240} ${H}`,'rgba(0,0,0,0.18)',4);for(let j=1;j<8;j++){const y=1150+770*Math.pow(j/8,1.7);S(`M0 ${y} L${W} ${y}`,'rgba(0,0,0,0.18)',4)}
    S(`M0 1150 L${W} 1150`,INK,6);if(n){luz(120,1220,320,'255,170,80',0.22);luz(960,1220,320,'255,170,80',0.22)}capa(0);vin(n?0.5:0.25)}
  if(tipo==='basilica'){
capa(0.12);    ctx.fillStyle=gV(0,1150,['#2E1C14','#5A3826','#B98F64']);ctx.fillRect(-200,-300,W+400,1450);
    for(let r=0;r<4;r++)for(let i=-1;i<9;i++){const x=i*130+(r%2)*65-20,y=40+r*120;R(x,y,104,90,'rgba(0,0,0,0.22)',0);R(x+8,y+8,88,74,'rgba(120,80,50,0.35)',0);C(x+52,y+45,7,'rgba(242,193,78,0.6)',0)}
capa(0.3);    for(const s of [0,1]){const x0=s?750:0;ctx.fillStyle=gV(560,1150,['#4A3426','#2E2018']);ctx.fillRect(x0-(s?0:200),560,330+200,590);
      for(let i=0;i<3;i++){const ax=x0+(s?20:-10)+i*120;F(`M${ax} 1150 L${ax} 860 Q${ax+50} 790 ${ax+100} 860 L${ax+100} 1150 Z`,'#1E1610',4);R(ax+100,840,20,310,'#E8D9BC',4)}
      const wx=s?890:80;F(`M${wx} 810 L${wx} 690 Q${wx+55} 630 ${wx+110} 690 L${wx+110} 810 Z`,gV(640,810,['#FFF4D0','#F2C97A']),6);S(`M${wx+55} 650 L${wx+55} 810 M${wx} 740 L${wx+110} 740`,'#5A3E2B',6)}
    F('M330 1150 L330 780 Q330 600 540 600 Q750 600 750 780 L750 1150 Z',gV(600,1150,['#F7DC86','#C9962E']));
    for(let i=0;i<70;i++){const x=345+rnd(i)*390,y=630+rnd(i+9)*360;if(Math.hypot((x-540)/210,(y-780)/180)<1.1||y>780)C(x,y,3,'rgba(255,250,220,0.55)',0)}
    R(522,640,36,150,'#8E2C2C',5);R(486,680,108,32,'#8E2C2C',5);luz(540,720,260,'255,230,150',0.35);
    R(420,1010,240,140,'#F4F1EA',6);R(420,1010,240,34,'#B02E2E',5);
    [450,630].forEach((x,i)=>{R(x-8,955,16,55,'#FFF8E7',4);const fl=Math.sin(t*11+i*2)*4;F(`M${x-8} 955 Q${x-9} ${935+fl} ${x} ${918+fl} Q${x+9} ${935-fl} ${x+8} 955 Z`,'#FFD93D',3);luz(x,935,140,'255,200,110',0.5)});
capa(0.6);    [-10,950].forEach(x=>{R(x,300,140,850,'#EFE4CC');for(let i=1;i<4;i++)S(`M${x+i*35} 310 L${x+i*35} 1140`,'rgba(30,30,36,0.22)',4);R(x+100,303,37,844,'rgba(0,0,0,0.16)',0);R(x-20,262,180,42,'#E2CFA0');R(x-20,1110,180,40,'#E2CFA0')});
    [[300,0],[780,1]].forEach(([x,i])=>{S(`M${x} 1150 L${x} 930`,'#7A5A2E',12);F(`M${x-30} 930 L${x+30} 930 L${x+20} 950 L${x-20} 950 Z`,ORO,4);R(x-7,890,14,40,'#FFF8E7',4);const fl=Math.sin(t*12+i*3)*5;F(`M${x-9} 890 Q${x-10} ${866+fl} ${x} ${846+fl} Q${x+10} ${866-fl} ${x+9} 890 Z`,'#FF8C42',4);F(`M${x-4} 888 Q${x-4} ${874} ${x} ${862+fl} Q${x+4} 874 ${x+4} 888 Z`,'#FFD93D',0);luz(x,870,220,'255,180,90',0.5)});
capa(1);    ctx.fillStyle=gV(1150,H,['#E2D3B6','#A88E68']);ctx.fillRect(-200,1150,W+400,H-1150);
    for(let i=-10;i<=10;i++)S(`M${540+i*70} 1150 L${540+i*260} ${H}`,'rgba(30,30,36,0.16)',4);
    for(let j=1;j<9;j++){const y=1150+770*Math.pow(j/9,1.7);S(`M-200 ${y} L${W+200} ${y}`,'rgba(30,30,36,0.16)',4)}
    F('M465 1150 L615 1150 L830 1920 L250 1920 Z','#A8282E',0);S('M465 1150 L250 1920 M615 1150 L830 1920',ORO,8);
    S(`M-200 1150 L${W+200} 1150`,INK,6);capa(0);vin(0.4)}
  if(tipo==='playaDesembarco'||tipo==='playaGuerra'){const des=tipo==='playaDesembarco';
capa(0.12);    ctx.fillStyle=gV(-300,840,['#7FA6C4','#B9D0E0','#EEF1EC']);ctx.fillRect(-200,-300,W+400,1140);luz(860,430,360,'255,240,190',0.5);C(860,430,62,'#FFE58A');nube(60+((t*9)%160),560,0.8);nube(560+((t*6)%120),700,0.55);
capa(0.3);    ctx.fillStyle=gV(820,1070,['#6F93A8','#4E7389']);ctx.fillRect(-200,820,W+400,250);S(`M-200 820 L${W+200} 820`,'rgba(30,30,36,0.35)',3);
    if(des){[[-120,1.5],[260,1.2],[600,1.6],[960,1.3]].forEach(([x,k],i)=>{const y=822+Math.sin(t*1.1+i)*2;F(`M${x} ${y} L${x+20*k} ${y-26*k} L${x+190*k} ${y-26*k} L${x+215*k} ${y} Z`,'#7C858F',4);R(x+70*k,y-56*k,50*k,30*k,'#6A737D',4);R(x+128*k,y-44*k,26*k,18*k,'#6A737D',3);S(`M${x+96*k} ${y-56*k} L${x+96*k} ${y-92*k}`,INK,4);S(`M${x+140*k} ${y-40*k} L${x+182*k} ${y-48*k}`,INK,5);
      for(let j=0;j<3;j++){const u=((t*0.3+j/3+i*0.2)%1);ctx.fillStyle=`rgba(120,120,125,${0.45*(1-u)})`;ctx.beginPath();ctx.arc(x+110*k+u*40,y-70*k-u*140,14+u*30,0,7);ctx.fill()}})}
    else{F('M-200 600 L200 610 L290 660 L330 760 L370 840 L-200 840 Z','#E9E4D6',6);for(let i=0;i<6;i++)S(`M${-150+i*80} ${640+i*10} L${-120+i*90} 840`,'rgba(150,140,120,0.35)',4);F('M-200 600 L200 610 L250 640 L-200 650 Z','#7FA35A',5);F('M1280 640 L900 650 L820 700 L780 840 L1280 840 Z','#E2DCCB',6);F('M1280 640 L900 650 L860 676 L1280 690 Z','#7FA35A',5)}
capa(0.45);   for(let y=860;y<1070;y+=30){let d=`M-200 ${y}`;for(let x=-200;x<=W+200;x+=40)d+=` L${x} ${y+Math.sin(x/60+t*1.6+y)*4}`;S(d,'rgba(230,245,255,0.35)',3)}
    if(des){[[-40,975,1.5],[400,1010,1.75],[820,955,1.35]].forEach(([x,y0,k],i)=>{const y=y0+Math.sin(t*2+i*1.3)*6;F(`M${x} ${y} L${x+190*k} ${y} L${x+180*k} ${y+44*k} L${x+12*k} ${y+44*k} Z`,'#8A949C',5);F(`M${x+190*k} ${y} L${x+218*k} ${y-30*k} L${x+212*k} ${y+40*k} L${x+180*k} ${y+44*k} Z`,'#76808A',5);
        for(let j=0;j<5;j++)F(`M${x+28*k+j*32*k} ${y} A${13*k} ${12*k} 0 0 1 ${x+54*k+j*32*k} ${y} Z`,'#5E6B4E',3);
        for(let j=0;j<4;j++){const u=((t*0.9+j/4)%1);C(x-10*k-u*60*k,y+38*k+Math.sin(u*9)*3,(6+u*10)*k,`rgba(255,255,255,${0.7*(1-u)})`,0)}})}
    ctx.fillStyle=gV(1040,1110,['rgba(255,255,255,0.0)','rgba(255,255,255,0.75)']);ctx.fillRect(-200,1040,W+400,70);
capa(1);    ctx.fillStyle=gV(1090,H,['#B9A57A','#E2D2A6','#C9B184']);ctx.fillRect(-200,1090,W+400,H-1090);
    let d=`M-200 1092`;for(let x=-200;x<=W+200;x+=40)d+=` L${x} ${1092+Math.sin(x/50+t*1.4)*5}`;S(d,'rgba(255,255,255,0.9)',8);
    for(let i=0;i<26;i++){const x=-150+rnd(i)*1380,y=1150+rnd(i+9)*700;E(x,y,8+rnd(i+3)*10,4,'rgba(120,95,60,0.25)')}
    const erizo=(x,y,k)=>{E(x,y+6*k,60*k,12*k,'rgba(0,0,0,0.18)');S(`M${x-48*k} ${y} L${x+40*k} ${y-82*k} M${x+48*k} ${y} L${x-40*k} ${y-82*k} M${x-8*k} ${y+4*k} L${x+8*k} ${y-92*k}`,INK,16*k);S(`M${x-48*k} ${y} L${x+40*k} ${y-82*k} M${x+48*k} ${y} L${x-40*k} ${y-82*k} M${x-8*k} ${y+4*k} L${x+8*k} ${y-92*k}`,'#6E5E52',10*k)};
    const alambre=(x0,x1,y)=>{let d='';for(let x=x0;x<x1;x+=26)d+=`M${x+13} ${y} m-16 0 a16 18 0 1 0 32 0 a16 18 0 1 0 -32 0 `;S(d,'#4A4A52',3);for(let x=x0;x<=x1;x+=130){S(`M${x} ${y+20} L${x} ${y-34}`,'#5A3E2B',7)}};
    if(des){erizo(120,1240,1.5);erizo(970,1210,1.3);alambre(-200,200,1300)}
    else{erizo(90,1260,1.5);erizo(1000,1230,1.3);alambre(560,1280,1170);
      F('M720 1100 L720 1010 Q720 960 770 960 L1000 960 Q1050 960 1050 1010 L1050 1100 Z','#9A9A92',6);R(800,1020,160,24,'#2B2B33',4);E(885,1104,190,14,'rgba(0,0,0,0.22)')}
    S(`M-200 1090 L${W+200} 1090`,'rgba(30,30,36,0.25)',3);capa(0);vin(0.28)}
  if(tipo==='libreriaVzla'){
capa(0.12);    R(640,720,340,300,gV(600,980,['#5FB7F2','#CDEBFF']),0);luz(900,780,170,'255,240,160',0.6);C(900,780,40,'#FFD93D',5);
capa(0.3);    ctx.fillStyle=gV(820,980,['#E9D6A8','#D8BC86']);ctx.fillRect(640,900,340,120);R(660,930,120,90,'#F2A65A',4);R(820,915,150,105,'#7FC8A9',4);R(690,960,26,40,'#5A3E2B',3);R(850,950,24,36,'#5A3E2B',3);
    [[700,940],[930,930]].forEach(([x,y],i)=>{const o=Math.sin(t*1.3+i)*6;S(`M${x} ${y} Q${x+8} ${y-140} ${x+4} ${y-200}`,'#8A6A44',12);for(let j=0;j<6;j++){const a=-Math.PI/2+(j-2.5)*0.55;S(`M${x+4} ${y-200} Q${x+4+Math.cos(a)*60+o} ${y-200+Math.sin(a)*40-20} ${x+4+Math.cos(a)*110+o} ${y-200+Math.sin(a)*60+30}`,'#2E8B57',12)}});
capa(0.45);   ctx.fillStyle=gV(-300,1150,['#F6E2BC','#EBCB93']);ctx.beginPath();ctx.rect(-200,-300,W+400,1450);ctx.rect(980,720,-340,300);ctx.fill('evenodd');
    ctx.lineWidth=16;ctx.strokeStyle='#FFFFFF';ctx.strokeRect(640,720,340,300);S('M810 720 L810 1020 M640 870 L980 870','#FFFFFF',10);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.strokeRect(632,712,356,316);R(620,1020,380,26,'#B07A4F',4);
    F('M630 710 L990 710 L1010 680 L610 680 Z','#3F9F7A',4);for(let i=0;i<6;i++)F(`M${610+i*66.7} 680 L${676+i*66.7} 680 L${643+i*66.7} 720 Z`,i%2?'#F4F1EA':'#3F9F7A',3);
    R(40,700,440,450,'#8A5A34',6);const lib=['#4D96FF','#FF6B6B','#FFD93D','#6BCB77','#B37BFF','#FF8C42','#2BB3A3'];
    for(let f=0;f<3;f++){const y=716+f*144;R(52,y+118,416,16,'#6E4526',3);let x=62;for(let i=0;x<450;i++){const w=22+rnd(f*20+i)*20,h=78+rnd(f*20+i+7)*34;if(x+w>458)break;if(rnd(f*9+i)>0.86){F(`M${x} ${y+118} L${x+18} ${y+118-h} L${x+18+w} ${y+118-h+6} L${x+w} ${y+118} Z`,lib[(i+f)%7],3);x+=w+22}else{R(x,y+118-h,w,h,lib[(i+f*2)%7],3);S(`M${x+4} ${y+128-h} L${x+w-4} ${y+128-h}`,'rgba(255,255,255,0.6)',3);x+=w+3}}}
    R(130,630,260,56,'#2E8B57',5);ctx.fillStyle='#FFF8E7';ctx.font='700 34px Fredoka, sans-serif';ctx.textAlign='center';ctx.fillText('LIBROS',260,670);
capa(0.7);   R(680,1050,380,100,'#B07A4F',6);R(680,1050,380,22,'#C99367',5);R(720,1005,90,45,'#4D96FF',4);R(730,987,70,18,'#FF6B6B',4);R(880,1014,36,36,'#FFFFFF',4);S('M916 1024 Q934 1032 916 1042',INK,5);
capa(1);    for(let r=0;r<10;r++){const y0=1150+770*Math.pow(r/10,1.6),y1=1150+770*Math.pow((r+1)/10,1.6);for(let i=-12;i<12;i++){const xa=540+i*(80+r*30),xb=xa+80+r*30;ctx.fillStyle=(i+r)%2?'#D9774E':'#F0E2C6';ctx.beginPath();ctx.moveTo(540+i*80+(xa-540-i*80)*0,y0);ctx.lineTo(540+i*80,y0);ctx.lineTo(540+(i+1)*80,y0);ctx.lineTo(540+(i+1)*(80+(r+1)*30),y1);ctx.lineTo(540+i*(80+(r+1)*30),y1);ctx.closePath();ctx.fill()}}
    ctx.fillStyle='rgba(60,30,10,0.12)';ctx.fillRect(-200,1150,W+400,H-1150);F('M640 1150 L980 1150 L1160 1700 L520 1700 Z','rgba(255,235,170,0.18)',0);
    S(`M-200 1150 L${W+200} 1150`,INK,6);capa(0);vin(0.3)}
  if(tipo==='tiber'||tipo==='tiberOndas'){
capa(0.12);    ctx.fillStyle=gV(0,930,['#6EC1FF','#BFE6FF','#FFF1D0']);ctx.fillRect(-200,-300,W+400,1230);luz(880,430,360,'255,240,170',0.5);C(880,430,70,'#FFD93D');nube(40+((t*10)%180),620,0.75);
capa(0.3);    const cas=['#E3B778','#D9925E','#EBCB94','#C97B57'];for(let i=0;i<13;i++){const x=i*92-40,h=110+rnd(i+11)*140,cl=cas[i%4];R(x,920-h,96,h,cl,4);F(`M${x-8} ${920-h} L${x+48} ${886-h} L${x+104} ${920-h} Z`,'#A8432E',4);for(let j=0;j<2;j++)R(x+18+j*36,940-h+20,20,28,'#5A3E2B',3)}
    R(660,700,200,120,'#D9C4A0',4);F('M650 702 Q760 590 870 702 Z','#C9B48A',5);[160,980].forEach(x=>F(`M${x} 925 Q${x-26} 820 ${x} 700 Q${x+26} 820 ${x} 925 Z`,'#3E6B3A',4));
capa(0.45);   ctx.fillStyle=gV(900,1160,['#5E9BB0','#3D6F86']);ctx.fillRect(-200,900,W+400,260);
    const pz='#CDB892';R(-200,770,W+400,46,pz);for(let x=-180;x<W+200;x+=60)S(`M${x} 772 L${x} 812`,'rgba(30,30,36,0.25)',3);
    [-60,330,720].forEach(x=>{F(`M${x} 816 L${x+330} 816 L${x+330} 940 L${x+290} 940 Q${x+165} 830 ${x+40} 940 L${x} 940 Z`,pz,5)});
    for(let y=950;y<1160;y+=30){let d=`M-200 ${y}`;for(let x=-200;x<=W+200;x+=40)d+=` L${x} ${y+Math.sin(x/70+t*1.4+y)*4}`;S(d,'rgba(220,240,255,0.35)',3)}
    if(tipo==='tiberOndas'){ctx.save();for(let i=0;i<4;i++){const u=((t*0.45+i/4)%1);ctx.globalAlpha=(1-u)*0.9;ctx.beginPath();ctx.ellipse(540,1060,40+u*300,10+u*70,0,0,7);ctx.lineWidth=7;ctx.strokeStyle='#F4FBFF';ctx.stroke()}ctx.restore();
      for(let i=0;i<6;i++){const u=((t*0.8+i/6)%1),a=i*1.05;C(540+Math.cos(a)*u*120,1050-Math.sin(u*Math.PI)*60,6,'rgba(244,251,255,'+(1-u)+')',0)}}
capa(1);    ctx.fillStyle=gV(1150,H,['#CFC2A2','#9C8A66']);ctx.fillRect(-200,1150,W+400,H-1150);
    for(let x=-200;x<W+200;x+=110)R(x,1150,104,40,'#D9CCAA',4);
    for(let i=-8;i<=8;i++)S(`M${540+i*80} 1190 L${540+i*240} ${H}`,'rgba(0,0,0,0.12)',4);
    S(`M-200 1150 L${W+200} 1150`,INK,6);capa(0);vin(0.25)}
  if(tipo==='hacienda'||tipo==='haciendaCamion'||tipo==='haciendaCamionHipo'){
    const cam=tipo.startsWith('haciendaCamion');
capa(0.12);    ctx.fillStyle=gV(-300,920,['#4FA8F0','#8ED0FF','#CFEFFF','#FFF4D6']);ctx.fillRect(-200,-300,W+400,1220);
    luz(880,430,380,'255,240,170',0.5);C(880,430,72,'#FFD93D');
    nube(-30+((t*9)%120),720,0.55);nube(560+((t*6)%100),790,0.42);
    for(let i=0;i<3;i++){const x=((t*36+i*360)%1500)-200,y=660+i*40+Math.sin(t*3+i)*8;S(`M${x-16} ${y} Q${x-8} ${y-9} ${x} ${y} Q${x+8} ${y-9} ${x+16} ${y}`,'#2B2B33',4)}
capa(0.3);    F('M-200 900 L-60 780 L120 850 L300 740 L480 830 L640 760 L820 840 L1000 750 L1280 860 L1280 915 L-200 915 Z','#8FB3C8',0);
    F('M-200 915 Q60 830 280 880 Q480 820 700 875 Q920 820 1280 880 L1280 930 L-200 930 Z','#6FA36A',0);
capa(0.45);   ctx.fillStyle=gV(925,1160,['#8CC46A','#6FAE52']);ctx.fillRect(-200,925,W+400,240);
    for(let i=0;i<7;i++){const x=i*190-120+rnd(i+3)*60,y=930,h=60+rnd(i)*40;S(`M${x} ${y} L${x} ${y-h}`,'#6B4A2E',8);C(x,y-h-20,38+rnd(i+8)*14,['#3F8A3A','#4E9A44','#357A30'][i%3],4)}
    /* laguna */
    {ctx.save();ctx.beginPath();ctx.ellipse(560,1030,330,58,0,0,7);ctx.fillStyle=gV(975,1090,['#7FC4E0','#4A90B8']);ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.clip();for(let i=0;i<4;i++){const yy=995+i*22;S(`M${300+Math.sin(t+i)*20} ${yy} L${820+Math.sin(t+i)*20} ${yy}`,'rgba(255,255,255,0.45)',3)}ctx.restore()}
    for(let i=0;i<5;i++){const x=260+i*130,s=Math.sin(t*2+i)*3;S(`M${x} 1060 L${x-6+s} 1036 M${x} 1060 L${x+s} 1030 M${x} 1060 L${x+7+s} 1038`,'#3F7A3A',4)}
    /* cerca de madera */
    for(let x=-160;x<1260;x+=90){R(x,1080,14,70,'#B88A5A',4)}S('M-200 1100 L1280 1100 M-200 1128 L1280 1128','#9A7048',8);S('M-200 1100 L1280 1100 M-200 1128 L1280 1128',INK,2);
    if(cam){const u=(t*0.16)%1.4,cx=180+u*900;ctx.save();ctx.translate(cx,1066);
      R(-150,-96,180,86,'#C9A46A',5);for(let i=1;i<6;i++)S(`M${-150+i*30} -96 L${-150+i*30} -10`,INK,4);S('M-150 -54 L30 -54',INK,4);
      F('M-120 -96 L-112 -170 Q-108 -182 -98 -176 L-94 -96 Z','#F2C25B',4);C(-104,-178,9,'#F2C25B',4);for(let i=0;i<4;i++)C(-108+((i*7)%10),-150+i*16,4,'#B8742E',0);
      F('M-40 -96 Q-46 -128 -20 -134 Q6 -130 6 -100 L6 -96 Z','#9AA0A8',4);S('M-44 -110 Q-60 -90 -54 -70','#9AA0A8',8);
      R(30,-80,80,70,'#E63946',5);R(48,-70,46,30,'#BFE6FF',4);C(-110,-4,18,'#2B2B33',5);C(-110,-4,6,'#9AA0A8',0);C(70,-4,18,'#2B2B33',5);C(70,-4,6,'#9AA0A8',0);
      for(let i=0;i<4;i++){const v=(t*2+i/4)%1;C(-170-v*90,-20-v*30,8+v*14,`rgba(200,180,150,${0.6*(1-v)})`,0)}
      ctx.restore()}
capa(1);    ctx.fillStyle=gV(1150,H,['#86C25E','#5E9A3E']);ctx.fillRect(-200,1150,W+400,H-1150);
    F('M-200 1150 Q200 1140 540 1158 Q860 1170 1280 1150 L1280 1180 Q900 1172 540 1188 Q200 1176 -200 1186 Z','#6FAE4E',0);
    for(let i=0;i<34;i++){const x=rnd(i+40)*1400-160,y=1220+rnd(i+70)*620;const s=Math.sin(t*2+i)*3;S(`M${x} ${y} L${x-8+s} ${y-22} M${x} ${y} L${x+s} ${y-28} M${x} ${y} L${x+9+s} ${y-20}`,'#4E8A36',4)}
    /* portón */
    {[70,330].forEach(x=>{R(x-26,840,52,320,'#F4EFE4',5);R(x-34,826,68,24,'#E2D8C4',5)});F('M40 860 Q200 800 360 860 L360 900 Q200 846 40 900 Z','#F4EFE4',5);
      ctx.save();ctx.font=font(26);ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('HACIENDA',200,862);ctx.restore();
      for(let i=0;i<6;i++)S(`M${100+i*40} 905 L${100+i*40} 1150`,'#5A4030',6);S('M100 960 L300 960 M100 1080 L300 1080','#5A4030',6)}
    {const x=990,b=1180,sw=Math.sin(t*1.2)*8;S(`M${x} ${b} Q${x-30} ${b-250} ${x-14+sw} ${b-460}`,'#7A5A3A',24);S(`M${x} ${b} Q${x-30} ${b-250} ${x-14+sw} ${b-460}`,INK,4);
      const tx=x-14+sw,ty=b-460;for(let j=0;j<7;j++){const a=-Math.PI+j*(Math.PI/6)+Math.sin(t*1.4+j)*0.05,l=170;F(`M${tx} ${ty} Q${tx+Math.cos(a)*l*0.5} ${ty+Math.sin(a)*l*0.5-40} ${tx+Math.cos(a)*l} ${ty+Math.sin(a)*l+30} Q${tx+Math.cos(a)*l*0.5} ${ty+Math.sin(a)*l*0.5-10} ${tx} ${ty} Z`,'#3F8A3A',4)}}
    if(tipo==='haciendaCamionHipo'){E(900,1285,480,30,'rgba(0,0,0,0.25)');dibHipo(ctx,930,1280,2.6,{modo:'parado',dir:-1},t)}
capa(0);vin(0.2)}
  if(tipo==='rio'||tipo==='rioTarde'||tipo==='rioCaiman'||tipo==='rioTardeCaiman'||tipo==='rioHipo'||tipo==='rioHipos'||tipo==='rioTardeHipos'||tipo==='rioBosteza'){
    const tar=tipo.includes('Tarde'),cai=tipo.includes('Caiman');
capa(0.12);    ctx.fillStyle=gV(-300,900,tar?['#221D50','#4E2E70','#9A4A7E','#E8707A','#FFB070']:['#4FA8F0','#8ED0FF','#CFEFFF','#FFF4D6']);ctx.fillRect(-200,-300,W+400,1210);
    if(tar){luz(820,760,420,'255,180,110',0.55);C(820,760,92,'#FFB347',0);C(820,760,92,'rgba(255,230,160,0.5)',0)}else{luz(880,430,380,'255,240,170',0.5);C(880,430,72,'#FFD93D')}
    if(!tar){nube(-40+((t*9)%120),760,0.6);nube(620+((t*6)%100),800,0.45)}
    for(let i=0;i<3;i++){const x=((t*40+i*330)%1500)-200,y=690+i*40+Math.sin(t*3+i)*8;S(`M${x-16} ${y} Q${x-8} ${y-9} ${x} ${y} Q${x+8} ${y-9} ${x+16} ${y}`,tar?'#3A2A40':'#2B2B33',4)}
capa(0.3);    F('M-200 900 Q40 800 260 860 Q420 790 600 850 Q800 770 1000 840 Q1150 800 1280 860 L1280 905 L-200 905 Z',tar?'#7D4E78':'#7FAF7A',0);
    F('M-200 905 Q100 860 300 885 Q500 850 700 880 Q900 845 1280 882 L1280 912 L-200 912 Z',tar?'#5E3D62':'#5E944F',0);
    for(let i=0;i<9;i++){const x=i*150-120+rnd(i)*50,h=70+rnd(i+4)*50,c=tar?'#4A3050':'#3F7A3A';S(`M${x} 900 Q${x+6} ${900-h/2} ${x+2} ${900-h}`,c,5);for(let j=0;j<5;j++){const a=-2.6+j*0.55;S(`M${x+2} ${900-h} Q${x+2+Math.cos(a)*22} ${900-h+Math.sin(a)*22-8} ${x+2+Math.cos(a)*42} ${900-h+Math.sin(a)*42+8}`,c,5)}}
    for(let i=0;i<6;i++){const x=560+i*58,h=26+rnd(i+20)*14;R(x,896-h,48,h,tar?'#E8C8B8':'#F4EFE4',2);F(`M${x-5} ${896-h} L${x+24} ${880-h} L${x+53} ${896-h} Z`,tar?'#8A7A8A':'#9AA3AD',2)}
capa(0.45);   ctx.fillStyle=gV(905,1160,tar?['#C98A70','#8A5A66','#5E4258']:['#B3A47A','#958659','#7A6C47']);ctx.fillRect(-200,905,W+400,255);
    if(tar){for(let i=0;i<8;i++){const y=930+i*26,w=200-i*14+Math.sin(t*2+i)*16;R(820-w/2,y,w,7,'rgba(255,200,120,0.55)',0)}}
    for(let y=930;y<1160;y+=28){let d=`M-200 ${y}`;for(let x=-200;x<=W+200;x+=40)d+=` L${x} ${y+Math.sin(x/70+t*1.4+y)*4}`;S(d,tar?'rgba(255,220,200,0.3)':'rgba(240,235,210,0.35)',3)}
    {const x=((t*30+300)%1600)-260,y=950+Math.sin(t*1.5)*3;F(`M${x} ${y} Q${x+80} ${y+24} ${x+170} ${y} L${x+160} ${y+12} Q${x+80} ${y+30} ${x+10} ${y+12} Z`,'#6B4A2E',3);C(x+70,y-30,9,'#3A2A20',0);S(`M${x+70} ${y-22} L${x+70} ${y-2}`,'#3A2A20',6);S(`M${x+70} ${y-14} L${x+120} ${y+16}`,'#5A3E2B',4);F(`M${x+56} ${y-36} L${x+84} ${y-36} L${x+78} ${y-44} L${x+62} ${y-44} Z`,'#E8D49A',2)}
capa(0.6);
    if(cai){let cx,dir=1,vis=1;if(tipo==='rioTardeCaiman'){cx=-320+Math.min(t,1.15)*1420;if(t>1.15)vis=0}else{cx=260+((t*60)%1300)}
      if(vis){const y=1045,k=1.0;ctx.save();ctx.translate(cx,y);ctx.scale(dir*k,k);
        const fast=tipo==='rioTardeCaiman';
        ctx.globalAlpha=0.7;for(let i=1;i<5;i++){S(`M${-40-i*70} ${-6-i*12} Q${-10-i*40} 0 ${-40-i*70} ${6+i*12}`,'rgba(255,255,255,0.7)',4)}ctx.globalAlpha=1;
        F('M-260 4 Q-180 -14 -60 -16 Q40 -22 120 -18 L190 -14 Q214 -10 214 0 Q200 8 120 8 L-260 10 Z','#5E7A3A',5);
        for(let i=0;i<8;i++){const x=-200+i*36;F(`M${x} -14 L${x+10} -30 L${x+20} -15 Z`,'#46602A',3)}
        C(110,-26,12,'#5E7A3A',4);C(150,-24,11,'#5E7A3A',4);C(112,-28,4.5,'#F2D24A',0);C(152,-26,4.5,'#F2D24A',0);
        S('M-260 6 L-300 4',INK,4);
        if(fast){for(let i=0;i<10;i++){const u=(t*3+i/10)%1;C(-120+i*30,-20-u*80,5+rnd(i)*4,`rgba(255,255,255,${1-u})`,0)}for(let i=0;i<4;i++)S(`M${-380-i*60} ${-30+i*20} L${-300-i*60} ${-30+i*20}`,'rgba(255,255,255,0.6)',5)}
        ctx.restore()}
      if(tipo==='rioTardeCaiman'&&t>1.0){const u=Math.min(1,(t-1)/1.5);ctx.save();ctx.globalAlpha=1-u;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(1050,1050,60+u*240+i*30,14+u*40+i*8,0,0,7);ctx.lineWidth=5;ctx.strokeStyle='#FFF';ctx.stroke()}ctx.restore()}}
    if(tipo==='rioHipos'){const L=[[120,975,0.55],[330,990,0.6],[560,970,0.5],[790,985,0.58],[1000,975,0.52],[220,1040,0.8],[470,1050,0.85],[720,1035,0.8],[960,1050,0.85],[90,1110,1.0],[360,1120,1.05],[640,1105,1.0],[900,1125,1.05]];L.forEach(([x,y,k],i)=>dibHipoAgua(ctx,x,y,k*1.45,t,i*1.7))}
    if(tipo==='rioTardeHipos'){dibHipoAgua(ctx,560,1070,1.7,t,0);dibHipoAgua(ctx,800,1110,0.85,t,2);dibHipoAgua(ctx,330,1120,0.8,t,4)}
    if(tipo==='rioHipo'){const wl=1066,rise=t<0.35?(1-t/0.35)*340:0,sink=t>1.7?Math.min(1,(t-1.7)/0.6)*220:0;
      if(t<2.3){ctx.save();ctx.beginPath();ctx.rect(-300,-300,W+600,wl+300);ctx.clip();dibHipo(ctx,800,wl+120+rise+sink,2.3,{modo:'bosteza',dir:-1},t);ctx.restore();ctx.lineWidth=5;ctx.strokeStyle='rgba(255,255,255,0.85)';ctx.beginPath();ctx.ellipse(720,wl,190,16,0,0,7);ctx.stroke()}
      else dibHipoAgua(ctx,740,wl,2.2,t,0);
      if(t<1.5){for(let i=0;i<22;i++){const a=-Math.PI*(0.1+0.8*rnd(i+5)),v=380+rnd(i)*380,u=Math.max(0,t-0.08),xx=720+Math.cos(a)*v*u,yy=wl-30+Math.sin(a)*v*u+900*u*u;if(yy<wl+10)C(xx,yy,7+rnd(i+9)*9,`rgba(235,248,255,${Math.max(0,1-t/1.5)})`,3)}}
      if(t<1.2){const u=t/1.2;ctx.save();ctx.globalAlpha=1-u;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(720,wl,120+u*300+i*40,16+u*30+i*6,0,0,7);ctx.lineWidth=5;ctx.strokeStyle='#FFF';ctx.stroke()}ctx.restore()}}
capa(1);    ctx.fillStyle=gV(1150,H,tar?['#B98A6A','#8A6A50']:['#CDB580','#A88F5C']);ctx.fillRect(-200,1150,W+400,H-1150);
    F(`M-200 1150 Q100 1140 300 1156 Q540 1168 760 1150 Q960 1138 1280 1152 L1280 1185 Q900 1172 540 1192 Q200 1176 -200 1188 Z`,tar?'#8E6A55':'#9C8358',0);
    for(let i=0;i<34;i++){const x=rnd(i+40)*1400-160,y=1220+rnd(i+70)*620,c=tar?'#6E7A44':'#6E9A48';const s=Math.sin(t*2+i)*3;S(`M${x} ${y} L${x-8+s} ${y-22} M${x} ${y} L${x+s} ${y-28} M${x} ${y} L${x+9+s} ${y-20}`,c,4)}
    const mata=(x,y,k)=>{const c=tar?['#4E6A3A','#5E7E44','#3E5A30']:['#3F8A3A','#57A449','#2F6E2E'];[[0,0,70],[60,-30,60],[120,0,66],[50,22,58]].forEach(([a,b,r],j)=>C(x+a*k+Math.sin(t*1.5+j)*2,y+b*k,r*k,c[j%3],5));for(let j=0;j<6;j++)C(x+(10+j*22)*k,y-(10+rnd(j+5)*40)*k,5*k,tar?'#E0A0A0':'#FF8FA3',0)};
    mata(-80,1130,1.05);mata(60,1170,0.8);
    {const x=980,b=1170,sw=Math.sin(t*1.2)*8;S(`M${x} ${b} Q${x-40} ${b-260} ${x-20+sw} ${b-470}`,'#7A5A3A',26);S(`M${x} ${b} Q${x-40} ${b-260} ${x-20+sw} ${b-470}`,INK,4);for(let i=0;i<6;i++){const y=b-60-i*70;S(`M${x-34+i*1} ${y} L${x+(i%2?-4:-30)+i*2} ${y-14}`,'rgba(30,30,36,0.35)',3)}
      const tx=x-20+sw,ty=b-470,fc=tar?'#3E5A34':'#3F8A3A';for(let j=0;j<7;j++){const a=-Math.PI+j*(Math.PI/6)+Math.sin(t*1.4+j)*0.05,l=180;F(`M${tx} ${ty} Q${tx+Math.cos(a)*l*0.5} ${ty+Math.sin(a)*l*0.5-40} ${tx+Math.cos(a)*l} ${ty+Math.sin(a)*l+30} Q${tx+Math.cos(a)*l*0.5} ${ty+Math.sin(a)*l*0.5-10} ${tx} ${ty} Z`,fc,4)}C(tx-10,ty+14,14,'#7A5A2A',3);C(tx+12,ty+16,13,'#7A5A2A',3)}
    {const x=640,y=1600;F(`M${x} ${y} Q${x+170} ${y+50} ${x+360} ${y} L${x+340} ${y+34} Q${x+170} ${y+76} ${x+20} ${y+34} Z`,'#7A5236',5);S(`M${x+30} ${y+14} Q${x+170} ${y+50} ${x+330} ${y+14}`,'rgba(30,30,36,0.4)',3);S(`M${x+200} ${y-10} L${x+330} ${y-120}`,'#8A6A40',8);S(`M${x+200} ${y-10} L${x+330} ${y-120}`,INK,3)}
    {const x=150,y=1640;for(let i=0;i<6;i++)S(`M${x+i*18} ${y} Q${x+i*18+30} ${y-40} ${x+i*18+60} ${y}`,'rgba(240,230,200,0.85)',3);for(let i=0;i<3;i++)S(`M${x} ${y-i*12} L${x+150} ${y-i*12}`,'rgba(240,230,200,0.6)',2)}
    S(`M-200 1150 L${W+200} 1150`,'rgba(30,30,36,0.0)',1);if(tipo==='rioBosteza'){E(900,1285,480,30,'rgba(0,0,0,0.25)');dibHipo(ctx,930,1280,2.6,{modo:'bosteza',dir:-1},t)}
    capa(0);vin(0.22)}
  if(tipo==='celda'){
capa(0.3);    ctx.fillStyle=gV(0,1150,['#1E2236','#3A4260','#4A5270']);ctx.fillRect(-200,-300,W+400,1450);
    for(let r=0;r*70<1150;r++){const y=r*70;S(`M-200 ${y} L${W+200} ${y}`,'rgba(10,12,25,0.45)',4);for(let x=-200+(r%2)*80;x<W+200;x+=160)S(`M${x} ${y} L${x} ${y+70}`,'rgba(10,12,25,0.45)',4)}
    R(640,620,200,200,gV(620,820,['#0E1630','#2A3B6B']),0);C(780,670,30,'#F4F1EA',0);for(let i=0;i<6;i++){const a=0.4+0.6*Math.abs(Math.sin(t*1.5+i*2));C(655+rnd(i)*110,640+rnd(i+3)*160,3,`rgba(255,255,230,${a})`,0)}
    ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.strokeRect(640,620,200,200);[680,720,760,800].forEach(x=>S(`M${x} 620 L${x} 820`,'#2B2B33',14));S('M640 720 L840 720','#2B2B33',12);R(630,820,220,20,'#5A607A',5);
    luz(740,720,300,'200,215,255',0.25);
    S('M180 860 L180 760','#5A3E2B',12);R(160,850,40,16,'#7A7F8A',4);const fl=Math.sin(t*12)*6;F(`M164 760 Q162 ${722+fl} 180 ${700+fl} Q198 ${722-fl} 196 760 Z`,'#FF8C42',4);F(`M172 758 Q172 ${738} 180 ${724+fl} Q188 738 188 758 Z`,'#FFD93D',0);luz(180,740,260,'255,170,80',0.45);
capa(1);    ctx.fillStyle=gV(1150,H,['#4A5068','#262A3C']);ctx.fillRect(-200,1150,W+400,H-1150);
    for(let i=-8;i<=8;i++)S(`M${540+i*80} 1150 L${540+i*240} ${H}`,'rgba(0,0,0,0.22)',4);for(let j=1;j<8;j++){const y=1150+770*Math.pow(j/8,1.7);S(`M-200 ${y} L${W+200} ${y}`,'rgba(0,0,0,0.22)',4)}
    for(let i=0;i<40;i++){const x=860+rnd(i)*200,y=1135+rnd(i+4)*40,a=rnd(i+8)*1.2-0.6;S(`M${x} ${y} L${x+Math.cos(a)*40} ${y+Math.sin(a)*12}`,'#D9B45A',4)}
    S(`M-200 1150 L${W+200} 1150`,INK,6);luz(180,1200,300,'255,170,80',0.18);capa(0);vin(0.5)}
  if(tipo==='tamesis'){
    capa(0.12);ctx.fillStyle=gV(0,1000,['#B8B27A','#DCD39A','#EFE2B0']);ctx.fillRect(-200,0,W+400,1000);luz(820,430,380,'255,190,90',0.45);C(820,430,70,'#F6C766',0);
    for(let i=0;i<6;i++){const x=(rnd(i)*1300+t*10*(0.5+rnd(i+3)))%1500-250,y=300+rnd(i+1)*450;ctx.fillStyle='rgba(120,105,70,0.28)';[[0,0,90],[80,-30,80],[160,0,70]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(x+a,y+b,r,0,7);ctx.fill()})}
    capa(0.3);const pz='#C4B184',pzs='rgba(0,0,0,0.13)';
    [[-60,700],[1060,680]].forEach(([x,y],i)=>{R(x,y,46,300,'#8A6E58',5);for(let j=0;j<4;j++){const u=((t*0.4+j/4+i*0.5)%1);ctx.fillStyle=`rgba(90,80,70,${0.5*(1-u)})`;ctx.beginPath();ctx.arc(x+23+Math.sin(u*5+i)*30,y-30-u*300,26+u*40,0,7);ctx.fill()}});
    R(150,840,700,145,pz);for(let x=170;x<840;x+=36)R(x,870,14,48,'#6E6A58',3);R(150,925,700,10,pzs,0);
    for(let x=160;x<850;x+=58)F(`M${x} 842 L${x+10} 800 L${x+20} 842 Z`,pz,4);
    R(110,620,140,365,pz);for(let y=650;y<960;y+=60)[135,185].forEach(x=>R(x,y,22,40,'#6E6A58',3));R(205,623,42,359,pzs,0);
    [118,160,202,242].forEach(x=>F(`M${x-10} 622 L${x} 586 L${x+10} 622 Z`,pz,4));
    R(800,600,90,385,pz);R(860,603,28,379,pzs,0);C(845,660,30,'#F4F1EA',5);S('M845 660 L845 642 M845 660 L858 668',INK,4);R(790,700,110,14,pz,4);
    F('M796 600 L845 470 L894 600 Z','#5E6B6A',5);F('M838 470 L845 420 L852 470 Z','#5E6B6A',3);
    S(`M-200 985 L${W+200} 985`,INK,5);
    capa(0.45);ctx.fillStyle=gV(985,1160,['#7D7B3E','#5A5628']);ctx.fillRect(-200,985,W+400,175);
    for(let y=1000;y<1160;y+=34){let d=`M-200 ${y}`;for(let x=-200;x<=W+200;x+=40)d+=` L${x} ${y+Math.sin(x/70+t*1.2+y)*5}`;S(d,'rgba(160,170,70,0.45)',4)}
    for(let i=0;i<9;i++){const x=(rnd(i)*1400+t*18)%1500-200,y=1005+rnd(i+2)*140;E(x,y+Math.sin(t*2+i)*3,20+rnd(i+4)*24,8,['#4A3A22','#6B5A30','#3E4A22'][i%3])}
    for(let i=0;i<10;i++){const u=((t*0.5+rnd(i))%1),x=rnd(i+7)*W+Math.sin(t+i)*10;C(x,1150-u*150,4+u*6,'rgba(200,210,120,0.6)',0)}
    capa(0.7);for(let i=0;i<5;i++){const x=120+i*210,u=(t*0.35+i*0.23)%1;ctx.globalAlpha=Math.sin(u*Math.PI)*0.75;
      S(`M${x} ${1000-u*240} q-24 -40 0 -80 q24 -40 0 -80`,'#8FA03C',9);ctx.globalAlpha=1}
    capa(1);ctx.fillStyle=gV(1160,H,['#8F8170','#5E5244']);ctx.fillRect(-200,1160,W+400,H-1160);
    for(let x=-200;x<W+200;x+=120)S(`M${x} 1160 L${x} 1200`,'rgba(0,0,0,0.3)',4);S(`M-200 1200 L${W+200} 1200`,'rgba(0,0,0,0.3)',4);R(-200,1150,W+400,14,'#A89A86',5);
    [[200,1500,140],[860,1620,110],[540,1780,90]].forEach(([x,y,r])=>E(x,y,r,r*0.25,'rgba(70,60,30,0.45)'));
    [40,1000].forEach(x=>R(x,1060,36,130,'#5A3E2B',5));
    for(let i=0;i<8;i++){const x=200+rnd(i)*700+Math.sin(t*9+i*3)*40,y=1050+rnd(i+1)*200+Math.cos(t*11+i)*25;C(x,y,4,INK,0)}
    capa(0);vin(0.35)}
  if(tipo==='alcantarilla'||tipo==='alcantarillaNueva'){const nv=tipo==='alcantarillaNueva',VY=930;
    capa(0.25);ctx.fillStyle=nv?'#8A5A3E':'#5E3A28';ctx.fillRect(-200,0,W+400,H);
    for(let y=0;y<1160;y+=44){S(`M-200 ${y} L${W+200} ${y}`,'rgba(0,0,0,0.3)',3);for(let x=-200+((y/44)%2)*45;x<W+200;x+=90)S(`M${x} ${y} L${x} ${y+44}`,'rgba(0,0,0,0.3)',3)}
    const cols=nv?['#9A6A4A','#835A3E','#6E4A33','#5A3C2A','#46301F','#33231A']:['#6E4632','#5A3828','#472C20','#362118','#271811','#1A100B'];
    for(let i=0;i<6;i++){const s=1-i*0.15,r=520*s,top=VY-620*s,bot=VY+230*s;capa(0.3+i*0.06);
      F(`M${540-r} ${bot} L${540-r} ${top+r} A${r} ${r} 0 0 1 ${540+r} ${top+r} L${540+r} ${bot} Z`,cols[i],5);
      if(nv&&i<4)[540-r*0.86,540+r*0.86].forEach(x=>{const y=top+r+60*s,fl=Math.sin(t*10+i+x)*2;luz(x,y,170*s,'255,200,110',0.55);R(x-10*s,y-14*s,20*s,30*s,'#F2C14E',3);C(x,y+fl,5*s,'#FFF3C4',0)})}
    capa(0.66);const r6=520*0.1,t6=VY-62;F(`M${540-r6} ${VY+23} L${540-r6} ${t6+r6} A${r6} ${r6} 0 0 1 ${540+r6} ${t6+r6} L${540+r6} ${VY+23} Z`,nv?'#FFE9A8':'#D8CF8A',4);luz(540,VY-10,220,nv?'255,230,160':'220,210,140',0.5);
    capa(1);ctx.fillStyle=gV(1150,H,nv?['#8C8478','#5E574E']:['#5A4A36','#3A2E20']);ctx.fillRect(-200,1150,W+400,H-1150);
    for(let x=-200;x<W+200;x+=110)S(`M${x} 1150 L${x+(x-540)*0.6} ${H}`,'rgba(0,0,0,0.25)',4);for(let j=1;j<7;j++){const y=1150+770*Math.pow(j/7,1.6);S(`M-200 ${y} L${W+200} ${y}`,'rgba(0,0,0,0.25)',4)}
    capa(0.8);F(`M495 ${VY+20} L585 ${VY+20} L860 1150 L220 1150 Z`,gV(VY,1150,nv?['#9CC3C8','#4E7F8C']:['#7A6A34','#4E4220']),5);
    for(let i=0;i<14;i++){const u=((t*(nv?0.7:0.35)+rnd(i))%1),y=VY+30+u*215,hw=45+u*270,x=540+(rnd(i+3)-0.5)*hw*1.6;S(`M${x} ${y} L${x} ${y+16+u*20}`,nv?'rgba(255,255,255,0.55)':'rgba(150,140,70,0.6)',4+u*3)}
    if(!nv){for(let i=0;i<6;i++){const u=((t*0.3+rnd(i+9))%1),y=VY+40+u*200,x=540+(rnd(i+11)-0.5)*(60+u*480);E(x,y,8+u*16,4+u*6,'#3A2C16')}
      capa(0.4);for(let i=0;i<6;i++){const x=200+rnd(i+20)*680,u=((t*0.8+rnd(i+21))%1);C(x,380+rnd(i+22)*300+u*600,6,'rgba(160,170,90,0.7)',0)}
      capa(1);[[230,1480,150],[830,1620,120]].forEach(([x,y,r])=>E(x,y,r,r*0.28,'rgba(60,50,20,0.55)'))}
    capa(1);R(-200,1144,W+400,14,nv?'#B5AA98':'#6E5E48',5);capa(0);vin(nv?0.35:0.55)}
  if(tipo.startsWith('estacion')){const tard=tipo.includes('Tarde'),conTren=tipo.endsWith('Tren');
    capa(0.12);ctx.fillStyle=gV(0,1100,tard?['#3D2A5C','#C9593A','#FFC46B']:['#8FD3FF','#FFF1D6']);ctx.fillRect(0,0,W,1100);
    if(tard){luz(820,900,480,'255,190,110',0.6);C(820,930,110,'#FFD08A',0)}else{luz(950,540,320,'255,235,150',0.5);C(950,540,62,'#FFD93D');nube(80+((t*10)%160),470,0.9);nube(620,300,0.6)}
    capa(0.3);F('M0 960 Q180 860 380 930 Q560 850 760 920 Q920 870 1080 910 L1080 1110 L0 1110 Z',tard?'#7A4A4A':'#D9B98A',5);
    capa(0.45);
    R(-40,690,470,400,tard?'#B8735A':'#E8B98C');R(330,693,97,394,'rgba(0,0,0,0.13)',0);
    for(let y=730;y<1080;y+=40)S(`M-40 ${y} L430 ${y}`,'rgba(30,30,36,0.12)',3);
    [40,190].forEach(x=>{R(x,780,80,120,tard?'#FFD27A':'#5B7FA3',5);S(`M${x+40} 780 L${x+40} 900 M${x} 840 L${x+80} 840`,INK,4)});
    R(300,900,90,190,'#7A4A28',5);F('M-60 700 L450 700 L480 640 L-60 640 Z','#8E2C2C',6);
    R(60,600,280,60,'#F4F1EA',5);ctx.fillStyle=INK;ctx.font=font(40);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('UITENHAGE',200,632);
    F('M-60 960 L1140 960 L1140 990 L-60 990 Z','#8B5E3C',5);
    R(700,860,24,240,'#6E4528',4);R(900,860,24,240,'#6E4528',4);S('M712 1090 L912 880 M712 880 L912 1090','#6E4528',6);
    R(670,700,280,170,tard?'#C9A36B':'#F2D9A0');[700,800].forEach(x=>R(x,730,80,70,tard?'#FFD27A':'#9ED8FF',5));R(880,703,67,164,'rgba(0,0,0,0.12)',0);
    F('M650 705 L810 610 L970 705 Z','#5A3E2B',6);
    R(1000,560,18,540,'#3A3A48',4);const br=-0.6+0.6*Math.max(0,Math.sin(t*1.2));
    ctx.save();ctx.translate(1009,600);ctx.rotate(br);F('M0 -14 L-150 -14 L-150 14 L0 14 Z','#C0392B',5);R(-120,-14,22,28,'#FFFFFF',0);ctx.restore();C(1009,600,10,'#2B2B33',4);
    luz(1035,640,40,tard?'255,200,90':'255,240,170',tard?0.9:0.5);
    ctx.fillStyle=tard?'#6E5A4A':'#B79E7A';ctx.fillRect(-20,1090,W+40,70);
    for(let x=-20;x<W+40;x+=46)R(x,1095,26,60,'#6E4528',3);S(`M-20 1108 L${W+20} 1108 M-20 1140 L${W+20} 1140`,'#7D858F',9);S(`M-20 1104 L${W+20} 1104 M-20 1136 L${W+20} 1136`,'#C8CDD3',3);
    if(conTren){ctx.fillStyle='rgba(0,0,0,0.18)';ctx.fillRect(-160,1120,W+320,30);
      R(-160,720,620,340,'#7A2E2E',7);R(-160,720,620,40,'#5A1F1F',5);S('M-160 1000 L460 1000',ORO,6);S('M-160 775 L460 775',ORO,4);
      for(let x=-120;x<440;x+=110){R(x,800,80,120,tard?'#FFD27A':'#CFE9FF',5);const hc=['#FF8C42','#6BCB77','#FFD93D','#B37BFF','#FF6B6B'][((x+120)/110)%5];C(x+40,880,22,hc,4);R(x+22,900,36,20,'#2B2B33',0)}
      F('M-180 720 Q150 660 480 720 Z','#3A3A48',6);
      [[-40,1090],[120,1090],[300,1090],[420,1090]].forEach(([x,y])=>{C(x,y,34,'#2B2B33',6);C(x,y,10,'#AEB6BF',3)});
      R(450,980,40,30,'#3A3A48',4);
      dibIcono(ctx,'tren',430,545,620,'#FF8C42',lf)}
    capa(1);ctx.fillStyle=gV(1160,H,tard?['#9C7A5E','#5E4632']:['#D9C3A0','#A88B62']);ctx.fillRect(0,1160,W,H-1160);
    R(-20,1160,W+40,24,tard?'#BFA27E':'#EFE0C2');
    for(let i=-8;i<=8;i++)S(`M${540+i*80} 1184 L${540+i*240} ${H}`,'rgba(30,30,36,0.15)',4);for(let j=1;j<8;j++){const y=1184+736*Math.pow(j/8,1.7);S(`M0 ${y} L${W} ${y}`,'rgba(30,30,36,0.15)',4)}
    [60,1020].forEach(x=>{R(x-8,980,16,330,'#2B2B33',4);F(`M${x-26} 980 L${x+26} 980 L${x+18} 930 L${x-18} 930 Z`,tard?'#FFE08A':'#F4F1EA',5);F(`M${x-30} 930 L${x} 905 L${x+30} 930 Z`,'#2B2B33',4);if(tard)luz(x,955,200,'255,200,100',0.6)});
    capa(0);vin(tard?0.45:0.25)}
  if(tipo==='cazadero'||tipo==='cazaderoTarde'){const td=tipo==='cazaderoTarde',[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,1100,td?['#5B6FA8','#F49A6B','#FFD08A']:['#6FB8EC','#BFE3F7','#EAF6E8']);ctx.fillRect(-200,0,W+400,1100);
    luz(sx,sy,td?460:380,'255,225,150',td?0.6:0.5);C(sx,sy,td?78:64,td?'#FFB347':'#FFD93D');if(!td){nube(60+((t*8)%120),330,0.75);nube(520+((t*6)%90),220,0.55)}else nube(80+((t*6)%100),420,0.6);
    capa(0.3);ctx.fillStyle=td?'#7C8F6A':'#8FB98A';ctx.beginPath();ctx.moveTo(-200,1000);for(let x=-200;x<=W+200;x+=90)ctx.quadraticCurveTo(x+45,930+Math.sin(x)*20,x+90,960);ctx.lineTo(W+200,1040);ctx.lineTo(-200,1040);ctx.fill();
    const cx0=300,cy0=930;R(cx0-150,cy0-110,300,110,td?'#E0C29A':'#EFE2C6',5);R(cx0-210,cy0-150,90,150,td?'#E0C29A':'#EFE2C6',5);R(cx0+120,cy0-150,90,150,td?'#E0C29A':'#EFE2C6',5);
    F(`M${cx0-160} ${cy0-110} L${cx0-120} ${cy0-170} L${cx0+120} ${cy0-170} L${cx0+160} ${cy0-110} Z`,'#5C6B82',5);F(`M${cx0-218} ${cy0-150} L${cx0-165} ${cy0-215} L${cx0-112} ${cy0-150} Z`,'#5C6B82',5);F(`M${cx0+112} ${cy0-150} L${cx0+165} ${cy0-215} L${cx0+218} ${cy0-150} Z`,'#5C6B82',5);
    for(let i=0;i<5;i++)R(cx0-120+i*56,cy0-85,26,38,td?'#FFD27A':'#7FA3C8',4);[cx0-180,cx0+150].forEach(x=>{R(x,cy0-125,30,40,td?'#FFD27A':'#7FA3C8',4)});
    capa(0.45);const arbol=(x,y,r,c1,c2)=>{R(x-9,y,18,70,'#6B4A2E',4);C(x,y-r*0.2,r,c1,5);C(x-r*0.55,y+r*0.15,r*0.7,c1,5);C(x+r*0.55,y+r*0.15,r*0.7,c1,5);C(x-r*0.25,y-r*0.45,r*0.4,c2,0)};
    [[-60,960,90],[120,990,70],[560,980,80],[700,960,95],[880,985,75],[1060,960,90],[1180,990,70]].forEach(([x,y,r])=>arbol(x,y,r,td?'#5E7F45':'#4E9A4A',td?'#7A9B58':'#6CC06A'));
    capa(0.7);ctx.fillStyle=td?'#6E8C45':'#5DAA4C';ctx.beginPath();ctx.moveTo(-200,1100);for(let x=-200;x<=W+200;x+=60)ctx.quadraticCurveTo(x+30,1040,x+60,1060);ctx.lineTo(W+200,1100);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
    capa(1);ctx.fillStyle=gV(1100,H,td?['#A7B65A','#6E7F34']:['#9ED46A','#5E9E3A']);ctx.fillRect(-200,1100,W+400,H-1100);S(`M-200 1100 L${W+200} 1100`,INK,6);
    F('M470 1100 L610 1100 Q720 1500 900 1920 L180 1920 Q360 1500 470 1100 Z',td?'#D6B27A':'#E4CFA0',0);
    for(let i=0;i<70;i++){const x=rnd(i+80)*(W+300)-150,y=1120+Math.pow(rnd(i+81),0.8)*780,h=10+(y-1100)/40,o=Math.sin(t*2+i)*3;if(x>440&&x<640&&y<1300)continue;S(`M${x} ${y} L${x-6+o} ${y-h} M${x} ${y} L${x+o} ${y-h*1.2} M${x} ${y} L${x+6+o} ${y-h}`,td?'#5E6E2A':'#3F7F2C',4)}
    for(let i=0;i<9;i++){const x=rnd(i+200)*W,y=1160+rnd(i+201)*600;C(x,y,6,['#FFFFFF','#FFD93D','#FF8FB1'][i%3],2)}
    capa(0);vin(0.22)}
  if(/^(campoSeco|pozo|pozoTarde)$/.test(tipo)){const td=tipo==='pozoTarde',hoyo=tipo!=='campoSeco',[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,1100,td?['#5B4A8A','#E3806C','#FFC782']:['#7FC3EA','#CFE6EE','#F5E2BC']);ctx.fillRect(-300,0,W+600,1110);
    luz(sx,sy,400,'255,228,150',0.55);C(sx,sy,64,td?'#FFB347':'#FFD93D');nube(70+((t*7)%140),330,0.66);if(!td)nube(560+((t*5)%120),560,0.45);
    capa(0.25);F('M-300 900 Q-80 700 160 780 Q330 640 520 760 Q700 660 880 770 Q1080 690 1380 790 L1380 960 L-300 960 Z',td?'#7A5872':'#A8958A',5);
    F('M-300 950 Q100 860 420 920 Q760 850 1380 930 L1380 1000 L-300 1000 Z',td?'#9A6A6A':'#C2AC8E',4);
    capa(0.45);const casa=(x,w,h)=>{const y=1040-h;E(x+w/2,1042,w*0.6,10,'rgba(0,0,0,0.15)');R(x,y,w,h,td?'#E3C4A0':'#DCCDB0',5);R(x+w*0.7,y+3,w*0.3-3,h-6,'rgba(0,0,0,0.1)',0);
      F(`M${x-26} ${y+4} Q${x+w/2} ${y-26} ${x+w+26} ${y+4} L${x+w+12} ${y-34} Q${x+w/2} ${y-50} ${x-12} ${y-34} Z`,td?'#5E5A66':'#6E6E78',5);
      for(let j=1;j<6;j++)S(`M${x-10+j*(w+20)/6} ${y-38} L${x-14+j*(w+28)/6} ${y}`,'rgba(30,30,36,0.35)',3);
      R(x+w*0.4,y+h*0.42,w*0.2,h*0.58,'#5A3E2B',4);R(x+w*0.12,y+h*0.3,w*0.16,h*0.22,'#3A2A20',4)};
    casa(-60,190,110);casa(170,140,90);casa(880,170,100);casa(1070,170,120);
    capa(0.65);const arbol=(x,y,kk,i)=>{S(`M${x} ${y} L${x} ${y-110*kk}`,INK,22*kk);S(`M${x} ${y} L${x} ${y-110*kk}`,'#6B4A30',14*kk);
      [[-60,-170],[-20,-200],[30,-190],[70,-160]].forEach(([a,b])=>{S(`M${x} ${y-100*kk} Q${x+a*0.4*kk} ${y+(b*0.6)*kk} ${x+a*kk} ${y+b*kk}`,INK,10*kk);S(`M${x} ${y-100*kk} Q${x+a*0.4*kk} ${y+(b*0.6)*kk} ${x+a*kk} ${y+b*kk}`,'#6B4A30',5*kk)});
      const o=Math.sin(t*1.2+i)*2;[[-50,-160,26],[0,-195,30],[45,-170,26],[-10,-150,24]].forEach(([a,b,r])=>C(x+(a+o)*kk,y+b*kk,r*kk,td?'#8A7A48':'#9AA05A',4));
      [[-40,-150],[20,-180],[50,-150],[-15,-200],[5,-140]].forEach(([a,b])=>C(x+a*kk,y+b*kk,7*kk,'#F08A2C',3))};
    [[120,1080,1.1],[960,1085,1.2],[700,1050,0.8]].forEach(([x,y,kk],i)=>{E(x,y,70*kk,12*kk,'rgba(0,0,0,0.18)');arbol(x,y,kk,i)});
    capa(1);ctx.fillStyle=gV(1100,H,td?['#D9A27A','#A8734E']:['#E2C391','#B48C5A']);ctx.fillRect(-300,1100,W+600,H-1100);S(`M-300 1100 L${W+300} 1100`,INK,6);
    for(let i=0;i<34;i++){const x=rnd(i+7)*(W+400)-200,y=1130+Math.pow(rnd(i+8),0.9)*760,r=(y-1050)/9;S(`M${x} ${y} l${r*0.5} ${-r*0.1} l${r*0.3} ${r*0.22} l${r*0.6} ${-r*0.05} M${x+r*0.8} ${y+r*0.1} l${r*0.1} ${r*0.3}`,'rgba(110,70,35,0.45)',3+r/40)}
    if(hoyo){const mon=(x,y,w,h)=>{E(x,y+6,w*0.55,h*0.18,'rgba(0,0,0,0.18)');F(`M${x-w/2} ${y} Q${x-w*0.2} ${y-h} ${x} ${y-h*0.95} Q${x+w*0.25} ${y-h*1.02} ${x+w/2} ${y} Z`,gV(y-h,y,['#C8673F','#9A4A2C']),5)};
      const hx=170,hy=1250;E(hx,hy+8,150,52,'rgba(0,0,0,0.2)');ctx.beginPath();ctx.ellipse(hx,hy,140,46,0,0,7);ctx.fillStyle='#B85A3A';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();
      ctx.beginPath();ctx.ellipse(hx,hy+6,108,32,0,0,7);ctx.fillStyle=gV(hy-30,hy+40,['#1E1410','#4A2A1C']);ctx.fill();ctx.lineWidth=5;ctx.stroke();
      mon(340,1265,220,td?120:80);mon(950,1230,td?260:170,td?140:80);
      if(td){S('M930 1150 L1000 1010',INK,14);S('M930 1150 L1000 1010','#A0703F',8);F('M906 1130 L942 1146 L938 1182 L904 1170 Z','#8E979F',5)}
      else{S('M300 1190 L345 1060',INK,14);S('M300 1190 L345 1060','#A0703F',8);F('M280 1172 L316 1182 L310 1214 L276 1206 Z','#8E979F',5)}}
    capa(0);vin(0.25)}
  if(tipo==='hueco'){
    capa(0.12);ctx.fillStyle=gV(0,420,['#6FBDEB','#CDEAF5']);ctx.fillRect(-300,0,W+600,440);luz(720,170,300,'255,230,150',0.6);C(720,170,58,'#FFD93D');nube(120+((t*6)%120),250,0.55);
    capa(0.3);const capas=['#C8673F','#B65A36','#D07A4A','#A84E30','#BF6A40','#9C4A2E'];
    ctx.fillStyle=capas[0];ctx.beginPath();ctx.moveTo(-300,H);ctx.lineTo(-300,330);for(let x=-300;x<=W+300;x+=60)ctx.lineTo(x,350+Math.sin(x*0.03)*30+rnd(x)*30);ctx.lineTo(W+300,H);ctx.fill();
    for(let j=1;j<capas.length;j++){const y0=380+j*130;ctx.fillStyle=capas[j];ctx.beginPath();ctx.moveTo(-300,H);for(let x=-300;x<=W+300;x+=40)ctx.lineTo(x,y0+Math.sin(x*0.012+j)*22);ctx.lineTo(W+300,H);ctx.fill();S(`M-300 ${y0+Math.sin(-300*0.012+j)*22} `+Array.from({length:Math.ceil((W+600)/40)+1},(_,q)=>{const x=-300+q*40;return `L${x} ${y0+Math.sin(x*0.012+j)*22}`}).join(' '),'rgba(60,25,15,0.35)',4)}
    for(let i=0;i<60;i++){const x=rnd(i+30)*(W+400)-200,y=400+rnd(i+31)*720;E(x,y,6+rnd(i)*8,4+rnd(i+1)*4,'rgba(70,30,15,0.3)')}
    S(`M-300 ${340} `+Array.from({length:30},(_,q)=>{const x=-300+q*60;return `L${x} ${350+Math.sin(x*0.03)*30+rnd(x)*30}`}).join(' '),INK,6);
    for(let i=0;i<7;i++){const x=40+i*160+rnd(i)*60,l=80+rnd(i+3)*140,o=Math.sin(t*1.5+i)*6;S(`M${x} 360 Q${x+12+o} ${360+l*0.5} ${x+o} ${360+l}`,'#5A3E2B',6)}
    capa(0.6);ctx.fillStyle=gV(0,H,['rgba(60,25,15,0.55)','rgba(60,25,15,0)']);ctx.save();ctx.beginPath();ctx.moveTo(-300,330);ctx.lineTo(160,420);ctx.lineTo(160,1130);ctx.lineTo(-300,1300);ctx.closePath();ctx.fillStyle='rgba(70,28,14,0.35)';ctx.fill();
    ctx.beginPath();ctx.moveTo(W+300,330);ctx.lineTo(920,420);ctx.lineTo(920,1130);ctx.lineTo(W+300,1300);ctx.closePath();ctx.fill();ctx.restore();
    S('M70 340 L70 1120 M140 340 L140 1120','#8B5A2B',10);for(let y=420;y<1120;y+=90)S(`M70 ${y} L140 ${y}`,'#8B5A2B',9);
    capa(1);ctx.fillStyle=gV(1130,H,['#A84E30','#7A3520']);ctx.fillRect(-300,1130,W+600,H-1130);S(`M-300 1130 L${W+300} 1130`,INK,6);
    for(let i=0;i<26;i++){const x=rnd(i+70)*(W+400)-200,y=1160+Math.pow(rnd(i+71),0.8)*740,r=8+(y-1130)/40;C(x,y,r,'#8E3E24',3)}
    capa(0);vin(0.4)}
  if(tipo==='excavacion'){const[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,800,['#7FC3EA','#D7ECF2','#F4E4C4']);ctx.fillRect(-300,0,W+600,820);luz(sx,sy,380,'255,230,150',0.55);C(sx,sy,60,'#FFD93D');nube(60+((t*6)%140),300,0.6);
    capa(0.25);F('M-300 760 Q-60 600 200 680 Q420 560 640 670 Q860 590 1380 690 L1380 800 L-300 800 Z','#A8958A',5);
    capa(0.4);ctx.fillStyle=gV(740,1150,['#C99A68','#B07E50']);ctx.fillRect(-300,760,W+600,400);S('M-300 762 L1380 762',INK,5);
    const filas=[[830,80,0.42],[920,110,0.5],[1030,150,0.62],[1160,200,0.78]];
    filas.forEach(([yb,h,f],j)=>{capa(f);const sp=h*0.5;for(let x=-260+((j%2)*sp/2);x<W+260;x+=sp){tcGuerrero(ctx,x,yb,h,(Math.round(x)+j)%3)}
      const wy=yb-h*0.16;ctx.fillStyle=gV(wy,wy+h*0.5,['#D8A876','#A87648']);ctx.fillRect(-300,wy,W+600,h*0.5);S(`M-300 ${wy} L${W+300} ${wy}`,INK,4);
      for(let i=0;i<12;i++)E(rnd(i+j*20)*(W+400)-200,wy+8+rnd(i+j*20+1)*h*0.3,6+h*0.04,3+h*0.02,'rgba(90,55,25,0.3)')});
    capa(1);ctx.fillStyle=gV(1150,H,['#D6B07E','#A98250']);ctx.fillRect(-300,1150,W+600,H-1150);S(`M-300 1150 L${W+300} 1150`,INK,6);
    for(let i=0;i<24;i++){const x=rnd(i+90)*(W+400)-200,y=1180+Math.pow(rnd(i+91),0.8)*720,r=6+(y-1150)/60;E(x,y,r*1.6,r*0.7,'rgba(110,75,40,0.35)')}
    capa(0);vin(0.25)}
  if(tipo==='sunol'||tipo==='sunolTarde'||tipo==='correo'){const td=tipo==='sunolTarde',co=tipo==='correo',[sx,sy]=FXC.luz;
    const T=(s,x,y,px,cl='#3A2A1E')=>{ctx.fillStyle=cl;ctx.font=font(px);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y)};
    const roble=(x,y,k)=>{R(x-16*k,y,32*k,150*k,'#7A5232',4);[[0,-20,90],[-70,20,65],[70,15,68],[-30,-70,60],[40,-65,62]].forEach(([a,b,r])=>C(x+a*k,y+b*k,r*k,td?'#6F7A48':'#6FA35A',4));[[0,-30,70],[-55,10,45],[55,5,48]].forEach(([a,b,r])=>C(x+a*k,y+b*k,r*k,td?'#7E8A52':'#82B868',0))};
    capa(0.12);ctx.fillStyle=gV(0,1100,td?['#4F4A8C','#D96F7C','#FFC477']:['#69BDF0','#BFE6FA','#F6F4E0']);ctx.fillRect(-300,0,W+600,1130);luz(sx,sy,360,'255,230,150',0.6);C(sx,sy,64,td?'#FFA93F':'#FFD93D');nube(80+((t*7)%130),co?640:380,0.7);if(!co)nube(430+((t*4)%100),540,0.45);
    capa(0.25);F('M-300 880 Q-60 640 260 780 Q520 600 780 790 Q1030 650 1380 760 V1130 H-300 Z',td?'#9A6A5E':'#C9BE72',4);F('M-300 970 Q60 820 420 940 Q800 800 1380 920 V1130 H-300 Z',td?'#7C5A55':'#A9B866',4);
    for(let i=0;i<9;i++){const x=-180+i*165,y=850+rnd(i+5)*90;C(x,y,34,td?'#5E6244':'#6E9A58',3)}
    capa(0.55);if(!co){roble(-30,930,1);roble(1110,920,1.05);
      [[110,330,330,'#C9785A','MERCADO'],[640,330,300,'#E8C77A','CAFÉ']].forEach(([x,w,h,c,n],i)=>{const y=1110-h;R(x,y,w,h,c);F(`M${x-14} ${y} L${x+40} ${y-70} H${x+w-40} L${x+w+14} ${y} Z`,'#8A5A44',5);R(x+46,y+22,w-92,58,'#F4E8CC',4);T(n,x+w/2,y+52,40);
        F(`M${x-18} ${y+104} H${x+w+18} L${x+w+34} ${y+144} H${x-34} Z`,i?'#4E7A5A':'#B5473A',4);R(x+28,y+170,100,86,td?'#FFD27A':'#8FC0DC',4);S(`M${x+78} ${y+170} v86 M${x+28} ${y+213} h100`,INK,3);R(x+w-130,y+160,92,h-160,'#6E4528',4);C(x+w-56,y+250,6,ORO,3)});
      R(500,760,16,350,'#6E4528',4);R(556,760,16,350,'#6E4528',4);R(430,700,212,110,'#F4E8CC',6);T('SUNOL',536,757,52)}
    else{roble(-20,940,0.95);roble(1120,930,1);const x=230,y=700;R(x,y,620,410,'#E9DDC2');F(`M${x-30} ${y} L${x+310} ${y-130} L${x+650} ${y} Z`,'#8A5A44',6);R(x+110,y+24,400,70,'#2C4A8C',5);T('CORREO',x+310,y+60,48,'#FFFFFF');
      [x+50,x+450].forEach(a=>{R(a,y+140,120,130,'#8FC0DC',5);S(`M${a+60} ${y+140} v130 M${a} ${y+205} h120`,INK,4)});R(x+240,y+150,140,260,'#6E4528',5);C(x+355,y+285,8,ORO,3);
      S('M920 760 V1110','#6E6E78',12);const o=Math.sin(t*4)*9;F(`M926 760 Q970 ${750+o} 1030 768 V838 Q970 ${820+o} 926 830 Z`,'#C0392B',4);for(let i=0;i<3;i++)S(`M930 ${776+i*20} Q974 ${766+i*20+o} 1026 ${782+i*20}`,'#FFFFFF',7);R(928,764,46,36,'#2C4A8C',0);for(let i=0;i<6;i++)C(938+(i%3)*13,773+Math.floor(i/3)*16,3,'#FFFFFF',0)}
    capa(1);ctx.fillStyle=gV(1110,H,td?['#B98A6C','#76564A']:['#D8C29A','#A88C66']);ctx.fillRect(-300,1110,W+600,H-1110);R(-300,1110,W+600,30,'#BFA987',5);
    S('M-300 1330 Q540 1300 1380 1340 M-300 1520 Q540 1480 1380 1525','rgba(100,72,48,0.35)',16);for(let i=0;i<45;i++)E(rnd(i+17)*1300-100,1160+rnd(i+9)*720,7+rnd(i)*8,5,'rgba(100,75,48,0.35)');
    capa(0);vin(0.25)}
  if(tipo==='barPueblo'){const T=(s,x,y,px,cl)=>{ctx.fillStyle=cl;ctx.font=font(px);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y)};
    capa(0.3);ctx.fillStyle=gV(0,1150,['#5E3524','#96603C']);ctx.fillRect(-300,0,W+600,1150);for(let x=-290;x<W+300;x+=105)S(`M${x} 0 V1150`,'rgba(30,20,10,0.3)',5);
    R(330,560,420,120,'#F4E8CC');T('EL BAR',540,622,70,'#6E2A1C');
    capa(0.45);[740,880].forEach(y=>{for(let i=0;i<12;i++){const x=70+i*82;if(y===740&&i>2&&i<9&&0)continue;const c=['#4E8A5A','#C0602B','#7A5AA0','#D9A233'][(i+(y>800?2:0))%4];R(x,y+30,34,74,c,4);R(x+10,y,14,32,c,4)}R(40,y+104,1000,20,'#4A2C1C',4)});
    [250,830].forEach(x=>{S(`M${x} -20 V330`,INK,5);F(`M${x-60} 390 Q${x-55} 320 ${x} 320 Q${x+55} 320 ${x+60} 390 Z`,'#2F6B4F',5);C(x,398,20,'#FFE9A8',3);luz(x,430,260,'255,220,140',0.45)});
    capa(0.65);R(-300,1030,W+600,130,'#7A4A2C');R(-300,1005,W+600,34,'#A8704A');for(let x=-250;x<W+300;x+=190)R(x,1060,130,70,'#6A3E24',4);
    [190,520,890].forEach(x=>{R(x,950,56,58,'#E9A93A',4);R(x,938,56,20,'#FFF7E6',4);S(`M${x+56} 965 q30 5 0 30`,INK,6)});
    capa(1);ctx.fillStyle=gV(1150,H,['#A5714A','#5C3A26']);ctx.fillRect(-300,1150,W+600,H-1150);for(let i=-9;i<=9;i++)S(`M${540+i*80} 1150 L${540+i*240} ${H}`,'rgba(0,0,0,0.22)',4);S('M-300 1150 H1380',INK,6);
    capa(0);vin(0.4)}
  if(tipo==='bogota'||tipo==='bogotaTarde'||tipo==='bogotaRisa'){const td=tipo==='bogotaTarde',ri=tipo==='bogotaRisa',[sx,sy]=FXC.luz;
    const lad='#B4583A',ladO='#8E4129',lad2='#C46B48',pisoY=1100;
    capa(0.12);ctx.fillStyle=gV(-300,1000,td?['#5B4A8A','#E8747A','#FFC27A']:['#5FB2EC','#BDE2F7','#EEF6F2']);ctx.fillRect(-300,-300,W+600,1420);
    luz(sx,sy,380,'255,225,150',0.6);C(sx,sy,60,td?'#FFB347':'#FFD34D');nube(40+((t*6)%120),470,0.6);nube(560+((t*4)%90),640,0.4);
    capa(0.25);// cerros orientales con Monserrate
    F('M-300 1060 L-300 860 Q-160 820 0 810 Q140 740 250 705 Q300 690 350 707 Q470 750 600 770 Q760 740 900 780 Q1100 770 1380 820 L1380 1060 Z',gV(540,1060,td?['#4E6B5A','#33503F']:['#5E9668','#3C6E48']),5);
    S('M250 705 Q230 800 260 900 M600 770 Q630 850 610 950 M900 780 Q880 860 910 960','rgba(25,55,30,0.35)',10);
    ctx.save();ctx.translate(0,145);R(270,522,62,40,'#F4F1EA',4);F('M264 524 L301 498 L338 524 Z','#C8C2B4',4);R(286,470,30,54,'#F4F1EA',4);F('M282 472 L301 446 L320 472 Z','#C8C2B4',4);S('M301 446 V428 M293 436 H309',INK,4);
    S('M301 560 Q330 620 380 640 Q420 660 460 700','rgba(255,255,255,0.5)',4);ctx.restore();
    capa(0.55);
    const edif=(x,w,h,col,i)=>{const y=pisoY-40-h;R(x,y,w,h,col);
      for(let r=0;r<Math.floor(h/24);r++)S(`M${x} ${y+12+r*24} H${x+w}`,'rgba(90,40,25,0.28)',2.5);
      R(x-10,y-22,w+20,24,'#9E9A92',4);
      const cols=Math.max(2,Math.floor(w/110)),rows=Math.floor((h-60)/140);
      for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const wx=x+(w/cols)*(k+0.5)-38,wy=y+40+r*140;R(wx,wy,76,96,td?'#F2C27A':'#A9C9DE',5);S(`M${wx+38} ${wy} V${wy+96}`,INK,3);R(wx-6,wy+92,88,10,'#D9D2C4',3);
        const vi=(i*7+r*3+k)%4===1;if(vi){const b=ri?-Math.abs(Math.sin(t*7+i+k))*10:Math.sin(t*1.6+i+k)*2,hx=wx+38,hy=wy+58+b,col2=['#F2C9A0','#D9A274','#B8794B'][(i+r+k)%3];
          ctx.save();ctx.beginPath();ctx.rect(wx,wy,76,96);ctx.clip();R(hx-26,hy+20,52,40,['#3E7CB8','#D9573F','#2F8F5B','#E8C45A'][(i+k+r)%4],3);C(hx,hy,24,col2,4);
          if((i+k)%2)F(`M${hx-26} ${hy-6} Q${hx} ${hy-40} ${hx+26} ${hy-6} Q${hx+20} ${hy-20} ${hx} ${hy-22} Q${hx-20} ${hy-20} ${hx-26} ${hy-6} Z`,'#2B2420',3);else C(hx,hy-16,18,'#3A2A20',0);
          C(hx-8,hy+1,3,INK,0);C(hx+8,hy+1,3,INK,0);
          if(ri){F(`M${hx-10} ${hy+9} Q${hx} ${hy+24} ${hx+10} ${hy+9} Z`,'#7A2A2A',2.5)}else S(`M${hx-7} ${hy+10} Q${hx} ${hy+15} ${hx+7} ${hy+10}`,INK,3);ctx.restore();
          if(ri){const k2=((t*0.9+i*0.3+k*0.5)%1);ctx.save();ctx.globalAlpha=1-k2;ctx.font=font(34);ctx.textAlign='center';ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.fillStyle='#FFE066';ctx.strokeText('JA',hx+44,wy-6-k2*50);ctx.fillText('JA',hx+44,wy-6-k2*50);ctx.restore()}}}
      R(x,pisoY-120,w,80,mul3(col),4);if(w>250){R(x+w/2-50,pisoY-150,100,110,'#5A3A24',5);S(`M${x+w/2} ${pisoY-150} V${pisoY-40}`,'rgba(0,0,0,0.35)',4)}else{R(x+30,pisoY-110,w-60,62,td?'#F2C27A':'#C9DCE8',4)}};
    const mul3=c=>c===lad?ladO:c===lad2?'#9A4E32':'#B9A68A';
    edif(-280,300,390,lad2,0);edif(30,280,330,lad,1);edif(320,250,370,'#E7DCC4',2);edif(580,300,400,lad,3);edif(890,320,340,lad2,4);
    R(-300,pisoY-40,W+600,44,'#CFC8BA',4);for(let i=0;i<16;i++)S(`M${-280+i*100} ${pisoY-40} V${pisoY+4}`,'rgba(0,0,0,0.18)',3);
    capa(1);ctx.fillStyle=gV(pisoY,H,['#6E6E76','#4A4A52']);ctx.fillRect(-300,pisoY,W+600,H-pisoY);R(-300,pisoY,W+600,18,'#9A968C',4);
    for(let i=0;i<40;i++){const x=-280+rnd(i)*1640,y=pisoY+40+rnd(i+50)*800;E(x,y,10+rnd(i+3)*16,3+rnd(i+7)*4,'rgba(0,0,0,0.12)')}
    // línea amarilla del centro (se interrumpe en el paso peatonal)
    for(let i=0;i<12;i++){const x=-280+i*140;if(x>290&&x<790)continue;R(x,1330,80,14,'#E8C45A',0)}
    // paso peatonal (cebra) en perspectiva
    for(let j=0;j<8;j++){const a=j/8,b=(j+0.55)/8,ya=pisoY+30+790*Math.pow(a,1.25),yb=pisoY+30+790*Math.pow(b,1.25),xa=420-250*Math.pow(a,1.25),xb=420-250*Math.pow(b,1.25);
      F(`M${xa} ${ya} L${W-xa} ${ya} L${W-xb} ${yb} L${xb} ${yb} Z`,'#F4F4EE',0)}
    // semáforo
    const sxp=960;R(sxp-10,640,20,pisoY-640,'#3A3A42',4);R(sxp-46,560,92,230,'#26262C',6);R(sxp-60,548,120,18,'#26262C',4);
    [['#E63946',0],['#F4B400',1],['#2FBF5A',2]].forEach(([cl,i])=>{const on=i===0;C(sxp,600+i*70,26,on?cl:'#3E3E46',5);if(on){luz(sxp,600,120,'255,80,70',0.55);C(sxp-8,592,7,'rgba(255,255,255,0.6)',0)}});
    capa(0);vin(td?0.3:0.2)}
  if(tipo==='caracas'||tipo==='caracasTiembla'||tipo==='caracasRuinas'){const ru=tipo==='caracasRuinas',tb=tipo==='caracasTiembla',[sx,sy]=FXC.luz;
    const teja='#B5532E',tejaO='#8E3B20',cal='#F3EBDA',ocre='#E7C07A';
    capa(0.12);ctx.fillStyle=gV(-300,1100,ru?['#8FB6D6','#D9D2C0','#EBD9B4']:['#6CB8EC','#BDE2F7','#FBEACB']);ctx.fillRect(-300,-300,W+600,1430);luz(sx,sy,380,'255,225,150',0.6);C(sx,sy,62,'#FFD34D');nube(60+((t*6)%120),420,0.7);nube(470+((t*4)%90),600,0.42);
    capa(0.25);// cerro El Ávila
    F('M-300 1000 L-300 760 Q-120 660 60 700 Q240 560 420 640 Q560 590 640 610 Q820 540 1000 640 Q1180 600 1380 700 L1380 1000 Z',gV(560,1000,['#5E8F62','#3F7048']),5);
    S('M60 700 Q140 780 120 900 M420 640 Q470 760 440 920 M820 580 Q860 720 830 900 M1060 640 Q1100 760 1080 900','rgba(30,60,35,0.35)',10);
    F('M-300 1000 Q-60 880 200 930 Q520 860 820 920 Q1080 870 1380 930 L1380 1000 Z','#7BAA6A',4);
    for(let i=0;i<14;i++){const x=-240+i*120,y=905+rnd(i+2)*40;C(x,y,30+rnd(i)*14,'#5F9455',3)}
    if(ru){for(let i=0;i<5;i++){const k=(t*0.05+i/5)%1;ctx.save();ctx.globalAlpha=0.28*(1-Math.abs(k*2-1));C(-200+i*330+k*120,880-k*60,150+k*60,'#E9DCC4',0);ctx.restore()}}
    capa(0.55);
    const casa=(x,w,h,col,i)=>{const y=1100-h;
      if(ru&&i===1){F(`M${x} 1100 L${x} ${y+40} L${x+w*0.3} ${y+90} L${x+w*0.55} ${y+30} L${x+w*0.8} ${y+120} L${x+w} ${y+70} L${x+w} 1100 Z`,col);S(`M${x+w*0.55} ${y+30} L${x+w*0.5} ${y+140} L${x+w*0.6} ${y+220}`,INK,4)}
      else{R(x,y,w,h,col);F(`M${x-30} ${y+4} L${x+w*0.12} ${y-70} L${x+w*0.88} ${y-70} L${x+w+30} ${y+4} Z`,teja,5);for(let k=1;k<9;k++){const a=x-30+k*(w+60)/9;S(`M${a} ${y} L${a+(a<x+w/2?14:-14)} ${y-64}`,tejaO,4)}
        if(ru){S(`M${x+w*0.7} ${y+10} L${x+w*0.62} ${y+90} L${x+w*0.72} ${y+170} L${x+w*0.66} ${y+250}`,INK,4);F(`M${x+w*0.4} ${y-70} L${x+w*0.55} ${y-30} L${x+w*0.7} ${y-70} Z`,cal,0)}}
      R(x-8,y+h-34,w+16,34,mul2(col),4);
      const ws=w>240?[x+40,x+w-120]:[x+w/2-40];ws.forEach(a=>{R(a,y+60,80,120,'#6E4528',4);for(let k=1;k<5;k++)S(`M${a+k*16} ${y+62} V${y+178}`,'#3E2A1C',4);R(a-12,y+176,104,14,'#8A5A3A',4)});
      if(w>200)R(x+w/2-50,y+h-190,100,156,'#5A3A24',5)};
    const mul2=c=>c===cal?'#C9B898':'#B88F4E';
    casa(-260,330,330,ocre,0);casa(90,330,360,cal,1);
    // iglesia
    const ix=500,iw=360,iy=660;
    if(!ru){F(`M${ix} 1100 L${ix} ${iy} Q${ix+iw/2} ${iy-70} ${ix+iw} ${iy} L${ix+iw} 1100 Z`,cal);R(ix-10,iy-6,iw+20,16,'#D9CCB0',4);
      R(ix+iw,560,140,540,cal);F(`M${ix+iw-10} 560 L${ix+iw+70} 495 L${ix+iw+150} 560 Z`,teja,5);F(`M${ix+iw+35} 660 L${ix+iw+35} 600 Q${ix+iw+70} 560 ${ix+iw+105} 600 L${ix+iw+105} 660 Z`,'#3A2C26',4);const bb=Math.sin(t*(tb?9:1.5))*(tb?12:2);ctx.save();ctx.translate(ix+iw+70,606);ctx.rotate(bb*0.03);F('M-18 0 Q-20 -30 0 -32 Q20 -30 18 0 Z',ORO,3);ctx.restore();S(`M${ix+iw+70} 495 V450 M${ix+iw+55} 465 H${ix+iw+85}`,INK,8)}
    else{F(`M${ix} 1100 L${ix} ${iy+40} L${ix+70} ${iy+10} L${ix+120} ${iy+80} L${ix+200} ${iy-10} L${ix+250} ${iy+60} L${ix+300} ${iy+30} L${ix+iw} ${iy+90} L${ix+iw} 1100 Z`,cal);
      F(`M${ix+iw} 1100 L${ix+iw} 830 L${ix+iw+40} 800 L${ix+iw+70} 850 L${ix+iw+100} 790 L${ix+iw+140} 860 L${ix+iw+140} 1100 Z`,cal);S(`M${ix+130} ${iy+90} L${ix+150} ${iy+200} L${ix+120} ${iy+300} M${ix+290} ${iy+60} L${ix+270} ${iy+180}`,INK,5);
      ctx.save();ctx.translate(ix+iw+140,1060);ctx.rotate(-0.25);F('M0 0 L-60 30 L-50 -60 L10 -80 Z',teja,4);ctx.restore()}
    F(`M${ix+iw/2-70} 1100 L${ix+iw/2-70} 900 Q${ix+iw/2} 820 ${ix+iw/2+70} 900 L${ix+iw/2+70} 1100 Z`,'#4A3222',5);S(`M${ix+iw/2} 860 V1100`,'rgba(0,0,0,0.35)',4);
    [ix+50,ix+iw-110].forEach(a=>{R(a,760,60,90,'#B8D4E8',4);S(`M${a+30} 760 V850`,INK,3)});
    if(ru)for(let i=0;i<4;i++){const k=(t*0.08+i/4)%1;ctx.save();ctx.globalAlpha=0.35*(1-k);C(ix+60+i*110,1050-k*240,60+k*70,'#E8DCC6',0);ctx.restore()}
    capa(1);ctx.fillStyle=gV(1100,H,['#C9B597','#8E7B62']);ctx.fillRect(-300,1100,W+600,H-1100);R(-300,1100,W+600,26,'#A8957A',5);
    for(let r=0;r<12;r++)for(let k=0;k<14;k++){const y=1150+r*r*6+r*22,x=-280+k*112+(r%2)*56;E(x,y,40-r*0.8,12+r*1.3,'rgba(90,72,52,0.22)')}
    if(ru){const pied=(x,y,k)=>{[[0,0,60,34],[50,-20,46,30],[-50,-10,40,26],[10,-40,34,24]].forEach(([a,b,w,h],j)=>{ctx.save();ctx.translate(x+a*k,y+b*k);ctx.rotate((rnd(j+x)-0.5)*0.6);R(-w*k/2,-h*k/2,w*k,h*k,j%2?cal:'#D8C9AC',4);ctx.restore()});for(let j=0;j<4;j++){ctx.save();ctx.translate(x-60*k+j*40*k,y+18*k);ctx.rotate(rnd(j+y)*2);R(-14*k,-6*k,28*k,12*k,teja,3);ctx.restore()}};
      pied(60,1150,1.3);pied(1010,1150,1.3);pied(560,1118,0.9);pied(330,1130,0.8)}
    if(tb){for(let i=0;i<16;i++){const per=1.1+rnd(i)*0.7,k=((t+rnd(i+30)*per)%per)/per,x=-150+rnd(i+11)*1350,y0=620+rnd(i+4)*120;ctx.save();ctx.translate(x+k*30,y0+k*k*700);ctx.rotate(k*6+i);R(-16,-7,32,14,teja,3);ctx.restore();if(k>0.9){ctx.save();ctx.globalAlpha=0.5;C(x+30,y0+700,26,'#E8DCC6',0);ctx.restore()}}
      for(let i=0;i<6;i++){const k=(t*0.3+i/6)%1;ctx.save();ctx.globalAlpha=0.3*(1-k);C(-100+i*240,1110-k*120,70+k*90,'#EADFC8',0);ctx.restore()}}
    capa(0);vin(ru?0.3:0.22)}

  if(tipo==='plazaSanPedro'||tipo==='plazaSanPedroTarde'){const td=tipo==='plazaSanPedroTarde',[sx,sy]=FXC.luz,piedra='#E9DFC8',bx=540;
    const banderaVE=(x,y,s,i)=>{const o=Math.sin(t*4+i)*6*s;S(`M${x} ${y} L${x} ${y+90*s}`,INK,4*s);
      const fr=(a,b,cl)=>F(`M${x} ${y+a*s} Q${x+30*s} ${y+a*s-6*s+o} ${x+64*s} ${y+a*s+4*s} L${x+64*s} ${y+b*s+4*s} Q${x+30*s} ${y+b*s-6*s+o} ${x} ${y+b*s} Z`,cl,0);
      fr(0,14,'#FFCC00');fr(14,28,'#00247D');fr(28,42,'#CF142B');for(let j=0;j<8;j++){const a=Math.PI*(0.15+0.7*j/7);C(x+32*s-Math.cos(a)*14*s,y+24*s-Math.sin(a)*7*s+o*0.4,1.6*s,'#FFFFFF',0)}
      ctx.lineWidth=2.5*s;ctx.strokeStyle=INK;ctx.stroke(new Path2D(`M${x} ${y} Q${x+30*s} ${y-6*s+o} ${x+64*s} ${y+4*s} L${x+64*s} ${y+46*s} Q${x+30*s} ${y+36*s+o} ${x} ${y+42*s} Z`))};
    capa(0.12);ctx.fillStyle=gV(-300,1000,td?['#5B4A8A','#E8747A','#FFC27A']:['#5FB2EC','#BFE3F8','#F6EFD9']);ctx.fillRect(-300,-300,W+600,1400);luz(sx,sy,380,'255,228,150',0.6);C(sx,sy,60,td?'#FFB347':'#FFD34D');nube(30+((t*6)%120),640,0.55);nube(700+((t*4)%90),760,0.36);
    capa(0.25);for(let i=0;i<17;i++){const x=-290+i*102,hh=50+rnd(i)*60;R(x,955-hh,92,hh+60,['#E3B98A','#D99A6C','#EBD3A8'][i%3],3);F(`M${x-6} ${955-hh} L${x+46} ${935-hh} L${x+98} ${955-hh} Z`,'#B5532E',3)}
    for(let i=0;i<5;i++){const x=-200+i*330;R(x,860,14,140,'#4E6B3A',0);C(x+7,850,22,'#3F6B45',3)}
    capa(0.4);R(bx-112,736,224,80,piedra,5);for(let k=0;k<8;k++)R(bx-100+k*27,748,13,58,'#C9BB98',2);
    F(`M${bx-124} 738 Q${bx-124} 612 ${bx} 600 Q${bx+124} 612 ${bx+124} 738 Z`,'#94B4BE',5);for(let k=-3;k<=3;k++)S(`M${bx+k*34} 736 Q${bx+k*20} 650 ${bx} 604`,'rgba(40,60,70,0.4)',3);
    R(bx-16,574,32,30,piedra,4);F(`M${bx-22} 576 Q${bx} 552 ${bx+22} 576 Z`,'#94B4BE',4);S(`M${bx} 552 V528 M${bx-10} 538 H${bx+10}`,INK,5);
    R(bx-270,816,540,200,piedra,5);R(bx-280,796,560,24,'#DCCFAF',4);F(`M${bx-90} 798 L${bx} 760 L${bx+90} 798 Z`,'#DCCFAF',4);
    for(let k=0;k<8;k++)R(bx-246+k*68,826,22,180,'#F3EBD8',3);for(let k=0;k<5;k++)R(bx-205+k*96,930,40,70,'#4A3A30',3);
    for(let k=0;k<14;k++){const x=bx-260+k*40;C(x,786,6,'#EDE5D0',2);R(x-4,791,8,7,'#EDE5D0',0)}
    [bx-158,bx+118].forEach(x=>{R(x,838,40,74,'#C9A24A',3);C(x+20,862,10,'#F2C9A0',2);R(x+10,874,20,26,'#2B2B33',0)});
    capa(0.55);const arco=(sg)=>{const P=u=>({x:sg<0?-300+u*560:W+300-u*560,b:1105-u*90,h:280-u*130,w:30-u*16});
      const a=P(0),z=P(1);F(`M${a.x} ${a.b-a.h} L${z.x} ${z.b-z.h} L${z.x} ${z.b-z.h-22} L${a.x} ${a.b-a.h-40} Z`,'#DCCFAF',4);
      for(let u=1;u>=0;u-=1/12){const q=P(u);R(q.x-q.w/2,q.b-q.h,q.w,q.h,'#F1E8D3',2.5);C(q.x,q.b-q.h-(q.w*1.6),q.w*0.32,'#EDE5D0',2)}
      R(Math.min(a.x,z.x)-20,1000,Math.abs(a.x-z.x)+40,0,null,0)};
    arco(-1);arco(1);
    F(`M${bx-14} 1090 L${bx-8} 800 L${bx} 780 L${bx+8} 800 L${bx+14} 1090 Z`,'#E4D8BC',4);R(bx-26,1060,52,34,'#D2C4A4',4);S(`M${bx} 780 V766 M${bx-7} 772 H${bx+7}`,INK,4);
    capa(0.7);for(let r=0;r<3;r++)for(let i=0;i<30;i++){const x=-280+i*56+(r%2)*28+rnd(i+r*40)*14,y=1040+r*22,bb=Math.sin(t*3+i+r)*2;C(x,y+bb,11,['#F2C9A0','#D9A57A','#B97F55','#8C5A3C'][(i+r)%4],2);F(`M${x-12} ${y+12+bb} Q${x} ${y+4+bb} ${x+12} ${y+12+bb} L${x+12} ${y+30} L${x-12} ${y+30} Z`,['#FFCC00','#4D96FF','#FF6B6B','#F4F1EA','#6BCB77'][(i*3+r)%5],2)}
    [[-150,950,1],[140,965,0.8],[420,975,0.7],[690,968,0.75],[960,950,1],[1200,960,0.9]].forEach(([x,y,s2],i)=>banderaVE(x,y,s2,i));
    capa(1);ctx.fillStyle=gV(1100,H,td?['#E6C9A2','#B9946E']:['#EDE3CC','#C8B996']);ctx.fillRect(-300,1100,W+600,H-1100);R(-300,1100,W+600,14,'#CDBE9C',4);
    for(let i=-9;i<=9;i++)S(`M${540+i*70} 1112 L${540+i*260} ${H}`,'rgba(120,100,70,0.18)',4);for(let r=1;r<6;r++)S(`M-300 ${1100+r*r*24} H${W+300}`,'rgba(120,100,70,0.15)',4);
    capa(0);vin(0.2)}
  if(tipo==='hospital'){const [sx,sy]=FXC.luz;
    capa(0.3);ctx.fillStyle=gV(-300,1150,['#E4F0EC','#BFD8D0']);ctx.fillRect(-300,-300,W+600,1450);R(-300,1100,W+600,50,'#9FC2B7',4);
    R(110,560,300,330,gV(560,890,['#7FC4F0','#DDF1FB']),0);C(330,640,34,'#FFD34D',3);nube(150+((t*5)%60),720,0.4);S('M260 560 V890 M110 725 H410',INK,10);ctx.lineWidth=12;ctx.strokeStyle='#F4F7F9';ctx.strokeRect(110,560,300,330);ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.strokeRect(104,554,312,342);R(92,890,336,22,'#E9EEF1',4);
    F('M418 540 Q468 700 444 920 L404 920 Q428 720 400 540 Z','#9CC9B8',4);F('M84 540 Q60 700 96 920 L70 920 Q40 720 66 540 Z','#9CC9B8',4);R(56,532,384,12,'#B9C2C8',3);
    S('M640 560 V650 M612 588 H668','#6E4528',9);
    capa(0.6);R(898,690,10,460,'#B9C2C8',3);R(860,1140,86,12,'#8E99A1',3);R(812,600,196,130,'#1E2A2E',5);R(824,612,172,106,'#10241E',0);
    ctx.lineWidth=4;ctx.strokeStyle='#5DF2A0';ctx.beginPath();for(let x=0;x<=172;x+=4){const ph=((x/172)-(t*0.5%1)+1)%1,y=ph>0.45&&ph<0.5?-30:ph>=0.5&&ph<0.55?18:0;x?ctx.lineTo(824+x,665+y):ctx.moveTo(824,665+y)}ctx.stroke();
    R(720,600,8,550,'#B9C2C8',3);S('M700 606 H748',INK,5);F('M708 612 Q708 600 724 600 Q740 600 740 612 L740 680 Q724 690 708 680 Z','rgba(220,240,255,0.85)',3);S('M724 690 Q730 820 690 900','#9AA6AE',3);
    capa(1);ctx.fillStyle=gV(1150,H,['#E6E2D6','#C2BBA9']);ctx.fillRect(-300,1150,W+600,H-1150);S(`M-300 1150 H${W+300}`,INK,6);for(let i=-8;i<=8;i++)S(`M${540+i*90} 1150 L${540+i*250} ${H}`,'rgba(0,0,0,0.12)',3);for(let r=1;r<6;r++)S(`M-300 ${1150+r*r*22} H${W+300}`,'rgba(0,0,0,0.1)',3);
    capa(0);vin(0.25)}
  if(tipo==='sfCalle'||tipo==='sfCalleTarde'){const td=tipo==='sfCalleTarde',[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,1100,td?['#5B4A8A','#E8747A','#FFC27A']:['#6FC0F0','#C4E8FA','#F4F1E0']);ctx.fillRect(-300,0,W+600,1110);luz(sx,sy,360,'255,230,150',0.6);C(sx,sy,66,td?'#FFB347':'#FFD93D');nube(60+((t*8)%140),360,0.75);
    capa(0.25);F('M-300 900 Q-40 620 250 790 Q480 640 700 800 Q940 600 1380 780 L1380 1000 L-300 1000 Z',td?'#8A5F7C':'#9CBF8C',4);
    for(let i=0;i<14;i++){const x=-200+i*110,y=780+rnd(i+3)*90;R(x,y,62,54,td?'#D9A88F':'#EBDCC3',3);F(`M${x-6} ${y} L${x+31} ${y-30} L${x+68} ${y} Z`,'#A8584A',3)}
    capa(0.55);const fach=['#D98F5C','#8FB3B0','#E8C77A','#B5675A','#C9B79A','#9C8FB0'];
    [[-140,250,420],[130,220,340],[730,230,380],[980,260,460]].forEach(([x,w,h],i)=>{const y=1100-h;R(x,y,w,h,fach[(i*2+1)%6]);R(x-10,y-46,w+20,50,fach[i%6]);R(x+16,y-36,w-32,28,'#F4E8CC',4);
      for(let j=0;j<2;j++){const wx=x+34+j*(w-124);R(wx,y+50,56,80,td?'#FFD27A':'#5F83A8',4);const id=i*2+j;if(id%3===1){const v=[['#F2C9A0','#5A3A28',1],['#E8B48A','#2B2B33',0],['#F5D2B0','#B98A3A',1]][id%3],bb=Math.sin(t*1.3+id)*2,cx=wx+28,cy=y+92+bb;ctx.save();ctx.beginPath();ctx.rect(wx,y+50,56,80);ctx.clip();R(cx-18,cy+14,36,30,['#C0392B','#4D96FF','#6BCB77'][id%3],3);C(cx,cy,15,v[0],3);if(v[2])F(`M${cx-15} ${cy} Q${cx} ${cy-24} ${cx+15} ${cy} Q${cx+10} ${cy-11} ${cx} ${cy-11} Q${cx-10} ${cy-11} ${cx-15} ${cy} Z`,v[1],2.5);else F(`M${cx-14} ${cy-4} Q${cx} ${cy-20} ${cx+14} ${cy-4} Z`,v[1],2.5);C(cx-5,cy,2,INK,0);C(cx+5,cy,2,INK,0);ctx.restore()}S(`M${wx+28} ${y+50} v80 M${wx} ${y+90} h56`,INK,3)}
      F(`M${x-14} ${1100-168} L${x+w+14} ${1100-168} L${x+w+34} ${1100-125} L${x-34} ${1100-125} Z`,i%2?'#B5473A':'#4E7A5A',4);
      S(`M${x} ${975} V1100 M${x+w} ${975} V1100`,'#6E4528',10);R(x+w*0.36,1000,w*0.28,100,'#5A3E2B',4);R(x+20,1000,w*0.22,60,td?'#FFD27A':'#8FB0C8',4)});
    capa(0.65);R(372,840,12,260,'#6E4528',3);R(700,840,12,260,'#6E4528',3);S('M378 852 Q542 905 706 852',INK,3);
    capa(1);ctx.fillStyle=gV(1100,H,td?['#C99872','#7E5A48']:['#D9BF95','#A58662']);ctx.fillRect(-300,1100,W+600,H-1100);R(-300,1100,W+600,34,'#9A6B43',5);for(let x=-280;x<W+300;x+=70)S(`M${x} 1102 v30`,'rgba(0,0,0,0.3)',4);
    S(`M-300 1300 Q540 1270 1380 1310 M-300 1480 Q540 1440 1380 1490`,'rgba(110,75,45,0.35)',16);for(let i=0;i<40;i++)E(rnd(i+7)*1300-100,1160+rnd(i+8)*720,8+rnd(i)*8,5,'rgba(110,80,50,0.35)');
    capa(0);vin(0.25)}
  if(tipo==='patioBerlin'||tipo==='patioBerlinTarde'){const td=tipo==='patioBerlinTarde',[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,1000,td?['#4B3A78','#E77A6A','#FFC98A']:['#5DA9E9','#A9D6F5','#EAF6FD']);ctx.fillRect(-300,0,W+600,1000);luz(sx,sy,td?480:400,td?'255,190,120':'255,238,170',0.6);C(sx,sy,td?72:60,td?'#FFB347':'#FFD93D');if(!td){nube(80+((t*7)%120),330,0.7);nube(420+((t*5)%100),520,0.45)}
    capa(0.3);F('M-300 1000 L-300 690 L-120 690 L-60 640 L140 640 L200 690 L380 690 L380 660 L560 660 L620 700 L820 700 L880 650 L1060 650 L1120 690 L1380 690 L1380 1000 Z',td?'#7A6386':'#9AA7B8',4);
    [[-40,600],[260,620],[700,640],[980,600],[1250,630]].forEach(([x,y],i)=>{R(x,y,34,70,td?'#8A5A52':'#A0675A',4);if(i%2==0)for(let j=0;j<3;j++){const k=(t*0.1+j/3)%1;ctx.save();ctx.globalAlpha=(1-k)*0.55;C(x+17+k*40,y-10-k*150,12+k*26,'#E8E6EA',0);ctx.restore()}});
    capa(0.6);
    // edificio de atrás (casa de vecinos)
    ctx.fillStyle=gV(700,1110,td?['#D9A982','#B07A5C']:['#EADCC0','#D2BE98']);ctx.fillRect(-300,700,W+600,410);S(`M-300 700 H${W+300}`,INK,6);
    R(-300,686,W+600,22,td?'#B98A6A':'#C9B58E',5);
    ctx.fillStyle=td?'#9A5A44':'#B5674E';ctx.fillRect(-300,1010,W+600,100);for(let y=1022;y<1110;y+=22)S(`M-300 ${y} H${W+300}`,'rgba(60,25,15,0.35)',3);
    const veci=[['#F2C9A0','#5A3A28',1],['#E8B48A','#2B2B33',0],['#F5D2B0','#B98A3A',1],['#D9A070','#7A4A2C',0]];
    [-220,-60,100,700,860,1020,1180].forEach((x,i)=>{[740,880].forEach((y,j)=>{const lit=td&&(i+j)%2==0;R(x,y,90,100,lit?gV(y,y+100,['#FFE39A','#FFB860']):gV(y,y+100,['#6F95BF','#A9C8E6']),5);
      const id=i*2+j;if(id%3===1){const v=veci[id%4],bb=Math.sin(t*1.3+id)*3;ctx.save();ctx.beginPath();ctx.rect(x,y,90,100);ctx.clip();R(x+18,y+70+bb,54,40,['#C0392B','#4D96FF','#6BCB77','#B37BFF'][id%4],4);C(x+45,y+52+bb,22,v[0],4);if(v[2]){F(`M${x+23} ${y+52+bb} Q${x+45} ${y+18+bb} ${x+67} ${y+52+bb} Q${x+60} ${y+36+bb} ${x+45} ${y+36+bb} Q${x+30} ${y+36+bb} ${x+23} ${y+52+bb} Z`,v[1],3)}else{F(`M${x+24} ${y+46+bb} Q${x+45} ${y+22+bb} ${x+66} ${y+46+bb} Z`,v[1],3)}C(x+38,y+52+bb,2.6,INK,0);C(x+52,y+52+bb,2.6,INK,0);ctx.restore()}
      S(`M${x+45} ${y} V${y+100} M${x} ${y+44} H${x+90}`,INK,4);R(x-8,y+100,106,12,td?'#C9946E':'#F1E6CC',4);
      if(id%3!==1&&id%2==0){F(`M${x-30} ${y} L${x} ${y} L${x} ${y+100} L${x-30} ${y+92} Z`,'#5E8A5A',4)}})});
    // portón de la entrada (arco)
    F('M420 1110 L420 900 Q540 800 660 900 L660 1110 Z',gV(820,1110,['#3A2C26','#1E1714']),6);S('M420 900 Q540 800 660 900','#8A6A4A',10);R(436,960,108,150,'#6B4A32',4);R(546,960,98,150,'#6B4A32',4);for(let k=0;k<4;k++){S(`M${452+k*24} 970 V1100`,'rgba(0,0,0,0.3)',3);S(`M${562+k*22} 970 V1100`,'rgba(0,0,0,0.3)',3)}C(532,1040,6,ORO,3);C(558,1040,6,ORO,3);
    // pared lateral de ladrillo (sin ventanas) a la izquierda
    capa(0.75);ctx.fillStyle=gV(300,1110,td?['#8A4A3A','#6A3428']:['#A9573F','#86422F']);ctx.fillRect(-300,300,330,810);ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.strokeRect(-300,300,330,810);
    for(let y=330;y<1110;y+=30){S(`M-300 ${y} H30`,'rgba(40,15,10,0.35)',3);for(let x=-290+((y/30)%2)*30;x<30;x+=60)S(`M${x} ${y-30} v30`,'rgba(40,15,10,0.3)',3)}
    // castaño a la derecha
    R(1000,780,34,330,'#6B4A32',5);S('M1017 880 L960 800 M1017 860 L1080 790',INK,10);[[940,700,110],[1080,690,120],[1010,600,120],[900,800,80],[1110,810,90]].forEach(([x,y,r])=>C(x,y,r,td?'#6E7A4A':'#5E9A4E',5));[[960,660],[1060,620],[1040,760],[930,760]].forEach(([x,y])=>C(x,y,14,td?'#E8C27A':'#F4F1EA',3));
    capa(1);ctx.fillStyle=gV(1110,H,td?['#9A8A7A','#6A5A50']:['#B8B0A4','#8A8278']);ctx.fillRect(-300,1110,W+600,H-1110);S(`M-300 1110 H${W+300}`,INK,6);
    for(let r=0;r<14;r++){const y=1130+r*58+r*r*1.4,h=40+r*2.4;for(let x=-300+(r%2)*40;x<W+300;x+=80+r*3)ctx.beginPath(),ctx.ellipse(x,y,32+r*1.2,h*0.42,0,0,7),ctx.fillStyle=`rgba(${td?'110,95,85':'150,142,132'},0.55)`,ctx.fill(),ctx.lineWidth=2.5,ctx.strokeStyle='rgba(40,35,30,0.35)',ctx.stroke()}
    // bomba de agua
    R(-30,980,40,150,'#2F5A4A',5);S('M10 1000 Q60 980 70 1010',INK,8);F('M-40 1130 L20 1130 L24 1150 L-44 1150 Z','#5A5A60',4);
    capa(0);vin(0.25)}
  if(tipo==='redaccion'){
    capa(0.12);R(90,600,280,320,gV(600,920,['#8FD3FF','#FFF0CF']),0);C(230,700,40,'#FFD93D',4);
    capa(0.3);ctx.fillStyle=gV(0,1150,['#6F8A72','#9BB095']);ctx.beginPath();ctx.rect(-300,0,W+600,1150);ctx.rect(370,600,-280,320);ctx.fill('evenodd');
    ctx.lineWidth=14;ctx.strokeStyle='#6E4528';ctx.strokeRect(90,600,280,320);S('M230 600 V920 M90 760 H370','#6E4528',10);R(70,920,320,24,'#8B5E3C');
    [[470,620],[690,660],[900,610]].forEach(([x,y],i)=>{R(x,y,160,210,'#F1E6CC',5);R(x+14,y+16,132,26,'#3A3A42',0);for(let j=0;j<7;j++)S(`M${x+16} ${y+62+j*20} h${j%3?128:96}`,'rgba(30,30,36,0.5)',5);C(x+80,y+4,8,'#C0392B',3)});
    capa(0.65);R(690,960,400,190,'#8B5E3C');R(720,880,170,82,'#3E414C');R(745,850,120,34,'#585C6B',5);C(805,920,30,'#8A8F9E',5);S('M890 900 L950 870',INK,9);
    for(let i=0;i<5;i++)R(920,938-i*20,130,18,'#F1E6CC',4);R(-40,1010,190,140,'#9C6B43');for(let i=0;i<4;i++)R(-20,990-i*20,150,18,'#EFE3C8',4);
    capa(1);ctx.fillStyle=gV(1150,H,['#B58257','#6E482C']);ctx.fillRect(-300,1150,W+600,H-1150);for(let i=-9;i<=9;i++)S(`M${540+i*80} 1150 L${540+i*240} ${H}`,'rgba(0,0,0,0.22)',4);S(`M-300 1150 H1380`,INK,6);
    capa(0);vin(0.4)}
  if(tipo==='bahia'||tipo==='bahiaPuente'){const hz=860;
    capa(0.12);ctx.fillStyle=gV(0,hz,['#69BDF0','#BFE6FA','#F1F8F0']);ctx.fillRect(-300,0,W+600,hz+40);luz(890,430,340,'255,230,150',0.55);C(890,430,62,'#FFD93D');nube(70+((t*8)%140),390,0.75);nube(470+((t*5)%110),560,0.5);
    capa(0.25);F(`M-300 ${hz} V770 Q-80 690 120 780 Q300 720 420 ${hz} Z M660 ${hz} Q820 700 1000 770 Q1180 680 1380 750 V${hz} Z`,'#8FB59A',4);F(`M430 ${hz} Q540 770 660 ${hz} Z`,'#6E9A72',4);
    capa(0.35);ctx.fillStyle=gV(hz,H,['#9FD8E8','#4FA8C9','#2C6E96']);ctx.fillRect(-300,hz,W+600,H-hz);
    for(let i=0;i<40;i++){const x=((rnd(i)*1500+t*(10+rnd(i+2)*14))%1500)-200,y=880+rnd(i+1)*280;S(`M${x} ${y} q20 -7 40 0`,'rgba(255,255,255,0.5)',4)}
    if(tipo==='bahiaPuente'){capa(0.5);const G='#B9C2CC',tor=[40,430,820,1210];
      tor.forEach(x=>{R(x-26,640,14,420,G,4);R(x+12,640,14,420,G,4);for(let y=660;y<940;y+=70)S(`M${x-14} ${y} L${x+12} ${y+60} M${x+12} ${y} L${x-14} ${y+60}`,INK,3);R(x-34,628,68,18,G,4);R(x-42,1040,84,30,'#8A8F98',4)});
      [[-350,40],[40,430],[430,820],[820,1210],[1210,1600]].forEach(([a,b])=>{S(`M${a} 645 Q${(a+b)/2} 1230 ${b} 645`,INK,9);S(`M${a} 645 Q${(a+b)/2} 1230 ${b} 645`,G,4);for(let k=1;k<8;k++){const u=k/8,x=a+(b-a)*u,y=645+2*u*(1-u)*585;S(`M${x} ${y} V975`,'#5A6170',3)}});
      R(-340,968,1760,26,'#8A929E',4)}
    else{capa(0.55);[[250,990,1],[800,930,0.7]].forEach(([x,y,k])=>{const o=Math.sin(t*2+x)*5;F(`M${x-90*k} ${y+o} L${x+90*k} ${y+o} L${x+60*k} ${y+40*k+o} L${x-60*k} ${y+40*k+o} Z`,'#8B5E3C',4);S(`M${x} ${y+o} v${-140*k}`,INK,6);F(`M${x+6} ${y-134*k+o} Q${x+90*k} ${y-80*k+o} ${x+8} ${y-18+o} Z`,'#F4F1EA',4)})}
    capa(1);ctx.fillStyle=gV(1110,H,['#B98A5A','#77512F']);ctx.fillRect(-300,1110,W+600,H-1110);R(-300,1100,W+600,30,'#8B5E3C',5);for(let x=-270;x<W+300;x+=110)S(`M${x} 1132 L${(x-540)*1.7+540} ${H}`,'rgba(0,0,0,0.25)',4);
    [60,1020].forEach(x=>{R(x-20,1030,40,90,'#6E4528');E(x,1030,20,8,'#9C6B43')});capa(0);vin(0.22)}
  if(tipo==='calleRusa'||tipo==='puertaRusa'){const puerta=tipo==='puertaRusa',[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,1120,['#8FC3EC','#CFE6F6','#F3F1EA']);ctx.fillRect(-300,0,W+600,1130);luz(sx,sy,330,'255,235,170',0.55);C(sx,sy,60,'#FFE17A');nube(60+((t*8)%140),puerta?330:360,0.7);nube(480+((t*5)%120),520,0.45);
    const nieve='#F7FAFD';
    const cupula=(x,y,k,cl)=>{R(x-34*k,y,68*k,1120-y,'#EDE3D0',4);F(`M${x-40*k} ${y} C${x-80*k} ${y-50*k} ${x-30*k} ${y-80*k} ${x} ${y-125*k} C${x+30*k} ${y-80*k} ${x+80*k} ${y-50*k} ${x+40*k} ${y} Z`,cl,5);S(`M${x} ${y-125*k} v${-32*k} M${x-11*k} ${y-146*k} h${22*k}`,'#C9962F',6);R(x-8*k,y+30*k,16*k,34*k,'#5A6C8A',3)};
    const izba=(x,w,h,y=1120)=>{R(x,y-h,w,h,'#9A6A42',5);for(let j=y-h+24;j<y;j+=26)S(`M${x+3} ${j} H${x+w-3}`,'rgba(40,20,10,0.35)',4);F(`M${x-24} ${y-h+6} L${x+w/2} ${y-h-w*0.45} L${x+w+24} ${y-h+6} Z`,'#6E4528',5);F(`M${x-30} ${y-h+4} L${x+w/2} ${y-h-w*0.47} L${x+w+30} ${y-h+4} L${x+w+10} ${y-h+12} L${x+w/2} ${y-h-w*0.31} L${x-10} ${y-h+12} Z`,nieve,4);R(x+w*0.34,y-h+34,w*0.32,w*0.28,'#FFD98A',4);S(`M${x+w*0.5} ${y-h+34} v${w*0.28} M${x+w*0.34} ${y-h+34+w*0.14} h${w*0.32}`,INK,3)};
    capa(0.25);F('M-300 960 Q-60 860 200 940 Q420 850 640 930 Q860 860 1080 930 Q1230 880 1380 920 L1380 1130 L-300 1130 Z','#DCE8F3',4);
    capa(0.4);cupula(190,800,1,'#3E8E6B');cupula(300,880,0.65,'#C0473A');cupula(870,830,0.85,'#3B6FB5');cupula(975,900,0.6,'#D9A62F');
    if(!puerta){capa(0.65);izba(250,130,105,1122);izba(715,140,115,1122);[[-230,430],[880,430]].forEach(([x,w],i)=>{izba(x,w,500,1185);const dx=x+(i?60:w-190);R(dx,855,130,330,'#5A3A22',6);S(`M${dx+43} 862 V1180 M${dx+87} 862 V1180`,'rgba(0,0,0,0.3)',4);C(dx+(i?105:25),1030,8,'#C9962F',3);R(dx-14,1180,158,18,'#F7FAFD',4)})}
    else{capa(0.65);const PI='#B9B4AC',muro=(x,w,y)=>{R(x,y,w,1120-y,PI,5);for(let a=x;a<x+w-30;a+=80)R(a+8,y-34,46,34,PI,4);for(let j=y+55;j<1100;j+=70)for(let a=x+((j/70|0)%2)*55+10;a<x+w-80;a+=140)S(`M${a} ${j} h70`,'rgba(30,30,36,0.25)',4)};
      muro(-300,560,600);muro(820,560,600);
      [[-30,250],[860,250]].forEach(([x,w])=>{R(x,430,w,690,'#C7C2BA',5);F(`M${x-30} 436 L${x+w/2} 180 L${x+w+30} 436 Z`,'#3E8E6B',5);F(`M${x+w/2-66} 296 L${x+w/2} 180 L${x+w/2+66} 296 Q${x+w/2} 330 ${x+w/2-66} 296 Z`,nieve,4);[540,780].forEach(y=>R(x+w/2-28,y,56,90,'#3A3A48',4));S(`M${x-24} 432 H${x+w+24}`,nieve,14)});
      R(200,540,680,580,'#C7C2BA',5);F('M165 548 L540 370 L915 548 Z','#6E4528',5);S('M190 540 L540 374 L890 540',nieve,14);
      F('M290 1120 L290 780 Q540 480 790 780 L790 1120 Z','#3A2A22',7);F('M290 1120 L290 780 Q335 722 385 692 L385 1085 Z','#8A5A36',5);F('M790 1120 L790 780 Q745 722 695 692 L695 1085 Z','#8A5A36',5)}
    capa(1);ctx.fillStyle=gV(1120,H,['#F4F8FC','#C9D8E8']);ctx.fillRect(-300,1120,W+600,H-1120);S('M-300 1120 H1380',INK,5);F('M460 1120 L620 1120 Q760 1500 960 1920 L120 1920 Q340 1500 460 1120 Z','#DDE6EF',0);
    for(let i=0;i<30;i++){E(rnd(i+9)*1400-160,1150+rnd(i+10)*700,26,7,'rgba(120,150,190,0.3)')}
    for(let i=0;i<70;i++){const x=((rnd(i)*1400+Math.sin(t+i)*20)%1400)-160,y=(rnd(i+3)*1900+t*(40+rnd(i+4)*50))%1900;C(x,y,3+rnd(i+5)*4,'rgba(255,255,255,0.9)',0)}
    capa(0);vin(0.2)}
  if(tipo==='congreso'){
    capa(0.12);ctx.fillStyle=gV(0,1100,['#79C4F2','#CBEBFB','#F6F4E4']);ctx.fillRect(-300,0,W+600,1110);luz(900,420,340,'255,230,150',0.55);C(900,420,62,'#FFD93D');nube(80+((t*8)%140),380,0.75);
    capa(0.4);ctx.save();ctx.translate(540,1020);ctx.scale(0.8,0.74);ctx.translate(-540,-1020);const M='#EDEAE0';R(110,830,860,190,M);R(380,760,320,260,M);R(440,690,200,80,M);F('M450 692 Q450 540 540 540 Q630 540 630 692 Z',M,6);R(522,500,36,44,M,4);C(540,488,12,'#E8C45A',4);
    F('M370 766 L540 690 L710 766 Z','#F6F3EA',5);for(let x=400;x<=670;x+=45)R(x,790,16,200,'#FFFFFF',3);[140,200,260,320,740,800,860,920].forEach(x=>R(x,870,26,90,'#6B8FB5',3));R(90,1010,900,26,'#D8D3C5',4);ctx.restore();
    capa(0.65);[[20,1090],[170,1110],[930,1100],[1080,1080]].forEach(([x,y],i)=>{R(x-8,y-70,16,70,'#7A4E2E',3);C(x,y-110+Math.sin(t+i)*2,60,i%2?'#5FAE55':'#4E9A4F',4)});
    capa(1);ctx.fillStyle=gV(1100,H,['#8CC46A','#5C9448']);ctx.fillRect(-300,1100,W+600,H-1100);F('M470 1100 L610 1100 L900 1920 L180 1920 Z','#E3D3AE',4);S('M-300 1100 H1380',INK,5);
    capa(0);vin(0.22)}
  if(tipo==='alaska'||tipo==='alaskaTarde'){
    const tar=tipo==='alaskaTarde',P=1110,[sx,sy]=FXC.luz,nv=tar?'#FFE9DE':'#F7FAFD';
    const monte=(x,w,h,col,som)=>{const y=P-40;F(`M${x-w} ${y} L${x-w*0.35} ${y-h*0.7} L${x-w*0.12} ${y-h*0.82} L${x} ${y-h} L${x+w*0.18} ${y-h*0.84} L${x+w*0.4} ${y-h*0.62} L${x+w} ${y} Z`,col,5);
      F(`M${x} ${y-h} L${x+w*0.18} ${y-h*0.84} L${x+w*0.4} ${y-h*0.62} L${x+w} ${y} L${x} ${y} Z`,som,0);
      F(`M${x-w*0.35} ${y-h*0.7} L${x-w*0.12} ${y-h*0.82} L${x} ${y-h} L${x+w*0.18} ${y-h*0.84} L${x+w*0.32} ${y-h*0.71} L${x+w*0.18} ${y-h*0.64} L${x+w*0.05} ${y-h*0.73} L${x-w*0.1} ${y-h*0.62} L${x-w*0.24} ${y-h*0.67} Z`,nv,4)};
    const pino=(x,y,k)=>{R(x-8*k,y-40*k,16*k,40*k,'#6B4A32',3);[0,1,2].forEach(j=>{const yy=y-40*k-j*55*k,ww=(80-j*20)*k;F(`M${x-ww} ${yy} L${x} ${yy-90*k} L${x+ww} ${yy} Z`,tar?'#2E4F4A':'#2F6B4F',4);F(`M${x-ww*0.5} ${yy-45*k} L${x} ${yy-90*k} L${x+ww*0.5} ${yy-45*k} Q${x} ${yy-58*k} ${x-ww*0.5} ${yy-45*k} Z`,nv,3)})};
    capa(0.12);ctx.fillStyle=gV(0,P,tar?['#3B2A5C','#C8577A','#FFB36B']:['#5DA9E6','#BFE0F7','#EEF7FF']);ctx.fillRect(-300,0,W+600,P+20);
    luz(sx,sy,400,tar?'255,170,110':'255,235,170',0.65);C(sx,sy,62,tar?'#FFB347':'#FFD93D');
    if(tar)nube(620+((t*5)%120),420,0.45);else{nube(20+((t*8)%140),360,0.65);nube(600+((t*5)%120),230,0.45)}
    capa(0.25);monte(230,560,520,tar?'#8A6A9A':'#8FA6C2',tar?'rgba(40,20,60,0.28)':'rgba(30,40,70,0.2)');monte(860,500,470,tar?'#7A5E8E':'#7F97B6',tar?'rgba(40,20,60,0.28)':'rgba(30,40,70,0.2)');
    capa(0.35);F(`M440 ${P-330} Q545 ${P-360} 650 ${P-330} L790 ${P-40} L300 ${P-40} Z`,gV(P-360,P-40,tar?['#F6E2EC','#C9B0D2']:['#F4FBFF','#B9DAF0']),5);
    [[470,P-300,'40 90 10 170 60 250'],[560,P-320,'-10 110 30 190 10 270'],[620,P-300,'30 80 70 160 110 250']].forEach(([x,y,d])=>{const p=d.split(' ').map(Number);let s=`M${x} ${y}`;for(let i=0;i<p.length;i+=2)s+=` L${x+p[i]} ${y+p[i+1]}`;S(s,tar?'rgba(110,70,120,0.45)':'rgba(70,120,170,0.5)',5)});
    capa(0.6);for(let i=0;i<16;i++){const x=-260+i*104+rnd(i)*40;if(x>330&&x<760)continue;pino(x,P-6+rnd(i+4)*20,0.62+rnd(i+9)*0.22)}
    capa(1);ctx.fillStyle=gV(P-24,H,tar?['#F8E6E6','#CDB4C6']:['#F7FAFD','#C9DCEB']);ctx.fillRect(-300,P-24,W+600,H-P+24);
    S(`M-300 ${P-22} Q0 ${P-40} 300 ${P-24} Q620 ${P-6} 900 ${P-26} Q1150 ${P-40} 1380 ${P-22}`,INK,6);
    [[-120,1300,260],[620,1420,320],[200,1650,280]].forEach(([x,y,w])=>S(`M${x} ${y} Q${x+w/2} ${y-26} ${x+w} ${y}`,tar?'rgba(150,100,140,0.35)':'rgba(120,160,200,0.4)',6));
    [[150,1160,46],[930,1200,40]].forEach(([x,y,r])=>{F(`M${x-r} ${y} Q${x-r*0.8} ${y-r} ${x} ${y-r*1.05} Q${x+r} ${y-r*0.9} ${x+r*1.1} ${y} Z`,'#7A7F8C',5);F(`M${x-r*0.7} ${y-r*0.62} Q${x} ${y-r*1.2} ${x+r*0.8} ${y-r*0.7} Q${x} ${y-r*0.8} ${x-r*0.7} ${y-r*0.62} Z`,nv,3)});
    pino(-10,P+120,1.45);pino(1090,P+140,1.55);
    capa(0);vin(0.3)}
  if(tipo==='establo'||tipo==='establoNoche'){const noc=tipo==='establoNoche';
    capa(0.3);ctx.fillStyle=gV(0,1120,['#3A2414','#5E3B22','#704A2B']);ctx.fillRect(-300,0,W+600,1120);
    for(let x=-300;x<W+300;x+=72){S(`M${x} 0 L${x} 1120`,'rgba(0,0,0,0.3)',4);for(let k=0;k<3;k++){const y=150+rnd(x+k*7)*900;C(x+36,y,4,'rgba(0,0,0,0.22)',0)}}
    R(-300,230,W+600,40,'#4A2C18',5);R(-300,500,W+600,34,'#4A2C18',5);
    S('M-300 0 L240 230 M240 230 L700 0 M700 0 L1380 230','#3A2212',26);S('M-300 0 L240 230 M240 230 L700 0 M700 0 L1380 230',INK,4);
    // ventana
    const vx=100,vy=650,vw=220,vh=220;
    R(vx,vy,vw,vh,noc?gV(vy,vy+vh,['#0B1230','#26386A']):gV(vy,vy+vh,['#8ECFF5','#EAF7FF']),0);
    if(noc){for(let i=0;i<8;i++){const a=0.4+0.6*Math.abs(Math.sin(t*1.5+i*2.1));C(vx+15+rnd(i)*200,vy+15+rnd(i+7)*200,3,`rgba(255,255,230,${a})`,0)}luz(vx+160,vy+70,80,'200,215,255',0.5);C(vx+160,vy+70,26,'#F4F1EA',4)}
    else{F(`M${vx} ${vy+vh} L${vx} ${vy+170} Q${vx+60} ${vy+140} ${vx+120} ${vy+175} Q${vx+180} ${vy+150} ${vx+vw} ${vy+180} L${vx+vw} ${vy+vh} Z`,'#7FBF62',0);C(vx+170,vy+60,26,'#FFD93D',4)}
    S(`M${vx+vw/2} ${vy} L${vx+vw/2} ${vy+vh} M${vx} ${vy+vh/2} L${vx+vw} ${vy+vh/2}`,'#5A3820',12);ctx.lineWidth=14;ctx.strokeStyle='#5A3820';ctx.strokeRect(vx,vy,vw,vh);ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.strokeRect(vx-7,vy-7,vw+14,vh+14);R(vx-20,vy+vh+4,vw+40,22,'#7A5232',5);
    // herradura y riendas colgadas
    ctx.lineWidth=16;ctx.strokeStyle=INK;ctx.beginPath();ctx.arc(560,660,40,0.15*Math.PI,0.85*Math.PI,true);ctx.stroke();ctx.lineWidth=10;ctx.strokeStyle='#A9A9B3';ctx.stroke();C(560,608,6,'#3A2212',3);
    S('M690 610 Q730 730 770 610','#8E2C2C',9);S('M690 610 Q730 730 770 610',INK,2);C(730,610,8,'#3A2212',3);
    // farol
    S('M890 534 L890 600',INK,4);R(866,600,48,66,noc?'#FFE9A8':'#F2E2B0',5);R(860,592,60,12,'#2B2B33',3);R(860,664,60,10,'#2B2B33',3);F('M890 612 Q882 630 890 646 Q898 630 890 612 Z',noc?'#FF9E3D':'rgba(255,170,80,0.5)',2);
    capa(0.6);
    // pesebre / puerta de establo
    const px=430,pw=360;R(px,720,pw,400,'#2A180C',5);
    R(px,880,pw,240,'#8A5A34',5);for(let x=px+45;x<px+pw;x+=45)S(`M${x} 884 L${x} 1116`,'rgba(0,0,0,0.3)',4);S(`M${px+8} 890 L${px+pw-8} 1110 M${px+pw-8} 890 L${px+8} 1110`,'#6B4024',14);R(px-14,870,pw+28,22,'#5A3820',5);R(px-24,700,24,420,'#5A3820',5);R(px+pw,700,24,420,'#5A3820',5);R(px-30,690,pw+60,26,'#5A3820',5);
    F(`M${px+20} 720 Q${px+60} 780 ${px+110} 740 Q${px+140} 800 ${px+200} 760 Q${px+240} 800 ${px+300} 750 L${px+pw-10} 720 Z`,'rgba(230,190,90,0.35)',0);
    // pacas de heno
    const paca=(x,y,w,h)=>{R(x,y,w,h,'#E2B65A',5);for(let i=0;i<8;i++)S(`M${x+10} ${y+10+i*(h-20)/7} L${x+w-10} ${y+12+i*(h-20)/7}`,'rgba(150,100,30,0.4)',3);S(`M${x+w*0.3} ${y} L${x+w*0.3} ${y+h} M${x+w*0.7} ${y} L${x+w*0.7} ${y+h}`,'#8E2C2C',5)};
    paca(860,980,260,140);paca(900,860,220,122);paca(-120,1000,230,120);
    // horqueta
    S('M372 760 L392 1120','#8A5A34',10);S('M372 760 L392 1120',INK,2);S('M352 700 L360 760 M372 694 L372 760 M392 700 L384 760',INK,5);S('M350 760 L396 760',INK,6);
    capa(1);ctx.fillStyle=gV(1120,H,['#C9A25A','#9C7638']);ctx.fillRect(-300,1120,W+600,H-1120);
    for(let i=0;i<220;i++){const x=-300+rnd(i)*(W+600),y=1130+Math.pow(rnd(i+3),0.9)*780,a=(rnd(i+5)-0.5)*1.4,l=14+rnd(i+8)*22;S(`M${x} ${y} L${x+Math.cos(a)*l} ${y+Math.sin(a)*l}`,rnd(i+2)>0.5?'rgba(255,225,140,0.7)':'rgba(120,80,30,0.35)',3)}
    S(`M-300 1120 L${W+300} 1120`,INK,6);
    R(40,1060,90,80,'#7A7F8C',5);S('M40 1080 L130 1080 M40 1120 L130 1120','#4A4F5C',4);S('M44 1060 Q85 1010 126 1060','#4A4F5C',4);
    if(noc){ctx.fillStyle='rgba(12,14,40,0.48)';ctx.fillRect(-300,-300,W+600,H+600);capa(0.3);luz(890,640,460+Math.sin(t*9)*18,'255,190,90',0.42);R(866,600,48,66,'#FFE9A8',5);R(860,592,60,12,'#2B2B33',3);R(860,664,60,10,'#2B2B33',3);F('M890 612 Q882 630 890 646 Q898 630 890 612 Z','#FF9E3D',2);luz(890,630,60,'255,240,180',0.8)}
    capa(0);vin(noc?0.5:0.42)}
  if(tipo==='hipodromo'||tipo==='hipodromoTarde'){const tar=tipo==='hipodromoTarde',[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,900,tar?['#3C2F6B','#B4507A','#F39A5B','#FFD9A0']:['#6FB2E8','#BFE0F5','#F2F8FC']);ctx.fillRect(-300,0,W+600,900);
    luz(sx,sy,tar?460:380,tar?'255,170,90':'255,238,170',0.6);C(sx,sy,tar?78:58,tar?'#FFE08A':'#FFD93D');
    if(!tar){nube(80+((t*7)%120),300,0.55);nube(640+((t*5)%110),230,0.42)}else{ctx.fillStyle='rgba(255,170,150,0.55)';for(const [x,y,w] of [[-100,420,380],[560,360,300],[700,520,420]]){ctx.beginPath();ctx.ellipse(x+w/2,y,w/2,16,0,0,7);ctx.fill()}}
    capa(0.25);for(let i=0;i<24;i++){const x=-300+i*72,r=60+rnd(i)*30;C(x,840-r*0.3,r,tar?'#3E4A3A':'#4F7D45',0)}
    capa(0.35);
    // tribuna grande
    const tb=(x0,x1)=>{F(`M${x0} 880 L${x0} 700 L${x1} 700 L${x1} 880 Z`,'#E8E2D2',5);
      for(let r=0;r<4;r++){const y=716+r*40;ctx.fillStyle=r%2?'#CFC6B0':'#DDD5C0';ctx.fillRect(x0+4,y,x1-x0-8,42);
        for(let i=0;x0+20+i*40<x1-10;i++){const x=x0+22+i*40+(r%2)*20,b=Math.sin(t*5+i*1.3+r)*2*(rnd(i*3+r+x0)>0.6?1:0),cl=['#2B2B33','#F4F1EA','#4D5A7A','#7A3B3B','#C9A96E','#3B4A3A','#B85C8A'][(i+r)%7];
          if(x>x1-16)break;C(x,y+16+b,11,'#E6B98F',2.2);F(`M${x-15} ${y+9+b} L${x+15} ${y+9+b} L${x+10} ${y-2+b} L${x-10} ${y-2+b} Z`,cl,2.2)}}
      F(`M${x0-30} 706 L${x1+30} 706 L${x1+10} 640 L${x0-10} 640 Z`,'#2F6B4F',5);for(let x=x0;x<=x1;x+=110)R(x,706,10,174,'#F4F1EA',3);
      for(let i=0;x0+i*110<x1;i++){const x=x0+30+i*110,o=Math.sin(t*4+i)*6;F(`M${x} 706 L${x+110} 706 Q${x+55} ${730+o} ${x} 706 Z`,['#C0392B','#F4F1EA','#2C4A8C'][i%3],3)}};
    tb(-300,620);
    // torre de jueces
    R(700,690,110,190,'#F4F1EA',5);R(716,716,78,54,'#5B7FA3',4);F('M684 694 L826 694 L755 640 Z','#2F6B4F',5);
    capa(0.5);ctx.fillStyle=gV(880,960,tar?['#5F7E46','#6E8B4A']:['#7DBA5E','#6AA850']);ctx.fillRect(-300,880,W+600,80);
    // valla de saltos a lo lejos
    F('M-160 960 L-160 930 Q-150 914 -130 920 Q-110 908 -90 920 Q-70 910 -50 922 L-40 960 Z','#3F7A35',3);R(-170,936,140,8,'#F6F3EA',3);
    capa(0.7);for(let x=-300;x<W+300;x+=60)R(x,930,10,60,'#F4F1EA',3);R(-300,926,W+600,12,'#F4F1EA',3);
    capa(1);ctx.fillStyle=gV(990,H,tar?['#6B8A44','#3E5A2E']:['#6FB257','#3F7A35']);ctx.fillRect(-300,990,W+600,H-990);S(`M-300 990 H${W+300}`,INK,5);
    for(let j=0;j<7;j++){const y=1010+j*40+j*j*14;S(`M-300 ${y} Q540 ${y-10} 1380 ${y}`,'rgba(255,255,255,0.09)',18)}
    for(let i=0;i<70;i++){const x=-280+rnd(i)*1460,y=1010+rnd(i+9)*880;F(`M${x} ${y} q6 -6 12 0 q-6 4 -12 0 Z`,'rgba(110,70,40,0.35)',0)}
    // poste de la meta
    R(898,680,18,440,'#F4F1EA',4);for(let y=700;y<1100;y+=60)R(898,y,18,30,'#C0392B',0);ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.strokeRect(898,680,18,440);
    F('M836 700 L978 700 L978 760 L836 760 Z','#C0392B',4);ctx.fillStyle='#FFFFFF';ctx.font=font(40);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('META',907,731);
    if(tar){ctx.fillStyle='rgba(255,140,70,0.10)';ctx.fillRect(-300,0,W+600,H)}
    capa(0);vin(tar?0.36:0.26)}
  if(tipo==='estadio1904'){
    const P=1110,[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,900,['#6FB2E8','#BFE0F5','#F2F8FC']);ctx.fillRect(-300,0,W+600,900);
    luz(sx,sy,380,'255,238,170',0.6);C(sx,sy,58,'#FFD93D');nube(60+((t*7)%120),300,0.55);nube(600+((t*5)%110),220,0.4);
    capa(0.3);
    // tribuna de madera con techo y público
    F('M-300 900 L-300 610 L1380 610 L1380 900 Z','#B07A4F',5);
    F('M-320 612 L1400 612 L1380 560 L-300 560 Z','#7A4A2E',5);for(let x=-280;x<1380;x+=110)R(x,612,12,60,'#6B4024',3);
    for(let r=0;r<5;r++){const y=690+r*44;ctx.fillStyle=r%2?'#9C6A42':'#A9774D';ctx.fillRect(-300,y,W+600,44);S(`M-300 ${y} H${W+300}`,'rgba(30,30,36,0.35)',3);
      for(let i=0;i<34;i++){const x=-280+i*48+(r%2)*24+rnd(i+r*40)*10,b=Math.sin(t*5+i*1.3+r)*2*(rnd(i*3+r)>0.6?1:0),cl=['#2B2B33','#F4F1EA','#4D5A7A','#7A3B3B','#E8D8C0','#3B4A3A'][(i+r)%6];
        C(x,y+14+b,13,'#E6B98F',2.5);F(`M${x-15} ${y+6+b} L${x+15} ${y+6+b} L${x+11} ${y-4+b} L${x-11} ${y-4+b} Z`,cl,2.5)}}
    for(let i=0;i<14;i++){const x=-260+i*110,o=Math.sin(t*3+i)*4;F(`M${x} 612 L${x+110} 612 Q${x+55} ${640+o} ${x} 612 Z`,['#C0392B','#F4F1EA','#2C4A8C'][i%3],3)}
    capa(0.6);
    // cerca blanca
    ctx.fillStyle=gV(900,1000,['#5FA25A','#4E8E4A']);ctx.fillRect(-300,900,W+600,100);
    for(let x=-300;x<1400;x+=40)R(x,920,12,70,'#F4F1EA',3);R(-300,930,W+600,12,'#F4F1EA',3);R(-300,965,W+600,12,'#F4F1EA',3);
    // poste y cinta de la meta
    R(770,760,16,260,'#F4F1EA',4);R(1000,760,16,260,'#F4F1EA',4);F('M786 770 L1000 770 L1000 830 L786 830 Z','#C0392B',4);
    ctx.fillStyle='#FFFFFF';ctx.font=font(46);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('META',893,802);
    capa(1);
    // pista de tierra
    ctx.fillStyle=gV(1000,H,['#C98B5B','#A86E44']);ctx.fillRect(-300,1000,W+600,H-1000);S(`M-300 1000 H${W+300}`,INK,5);
    for(let j=0;j<4;j++){const y=1040+j*50+j*j*18;S(`M-300 ${y} Q540 ${y-14} 1380 ${y}`,'rgba(255,255,255,0.75)',6)}
    for(let i=0;i<60;i++)C(-280+rnd(i)*1460,1020+rnd(i+9)*860,3+rnd(i+3)*4,'rgba(120,70,40,0.35)',0);
    capa(0);vin(0.28)}
  if(tipo==='caminoTierra'){
    const P=1110,[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,900,['#8EC3E6','#E8E4C8','#FBEFC8']);ctx.fillRect(-300,0,W+600,920);
    luz(sx,sy,460,'255,226,150',0.7);C(sx,sy,64,'#FFD93D');nube(80+((t*6)%100),320,0.5);
    capa(0.22);F('M-300 900 Q-60 760 220 820 Q440 740 700 810 Q920 760 1380 830 L1380 920 L-300 920 Z','#A7B07A',5);
    capa(0.35);
    // campos de trigo con surcos
    ctx.fillStyle=gV(880,1010,['#D8BE68','#C9A84E']);ctx.fillRect(-300,880,W+600,130);S(`M-300 880 H${W+300}`,INK,4);
    for(let i=0;i<40;i++){const x=-300+i*45;S(`M${x} 1010 L${540+(x-540)*0.35} 880`,'rgba(140,110,40,0.35)',3)}
    [[60,860],[980,850]].forEach(([x,y],i)=>{R(x-8,y-10,16,40,'#6B4A32',3);C(x,y-50,58,'#6E9A4A');C(x-30,y-28,36,'#7BAA52',4);C(x+32,y-30,34,'#6E9A4A',4)});
    // postes del telégrafo
    capa(0.55);[[-60,620,1],[260,760,0.62],[440,830,0.4]].forEach(([x,y,k])=>{R(x,y,14*k,1040-y,'#7A5236',4*k);R(x-40*k,y+20*k,94*k,10*k,'#7A5236',3*k)});S('M-60 640 Q120 700 260 772 Q360 815 440 838','rgba(30,30,36,0.6)',3);
    // cerca de madera a los lados
    capa(0.7);for(let i=0;i<7;i++){const x=700+i*80,y=1020-i*22,h=90-i*8;R(x,y-h,12,h,'#8B5A2B',3)}S('M700 960 L1180 828 M700 990 L1180 860','#8B5A2B',8);
    capa(1);
    // camino de tierra en perspectiva
    ctx.fillStyle=gV(1000,H,['#D9B98A','#C49A66']);ctx.fillRect(-300,1000,W+600,H-1000);
    F(`M470 1000 L610 1000 L1300 ${H} L-200 ${H} Z`,gV(1000,H,['#E6C99A','#D4AE78']),0);S(`M470 1000 L-200 ${H} M610 1000 L1300 ${H}`,'rgba(120,80,40,0.45)',5);S(`M-300 1000 H${W+300}`,INK,5);
    for(let i=0;i<40;i++){const x=-260+rnd(i)*1420,y=1030+rnd(i+11)*860;E(x,y,8+rnd(i+2)*8,4,'rgba(130,90,50,0.35)')}
    for(let i=0;i<10;i++){const x=-160+rnd(i+20)*1400,y=1080+rnd(i+30)*700;F(`M${x} ${y} l12 -26 l12 26`,null,0);S(`M${x} ${y} l8 -22 M${x+8} ${y} l4 -26 M${x+16} ${y} l-2 -20`,'#9AAA5A',4)}
    // polvo que flota
    for(let i=0;i<7;i++){const k=((t*0.08+i/7)%1),x=-200+k*1500,y=1000+rnd(i+50)*220-k*60,r=80+rnd(i+60)*90;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(222,196,150,0.55)');g.addColorStop(1,'rgba(222,196,150,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
    capa(0);vin(0.28)}
  if(/^(granja|granjaTarde|granjaCarne|granjaZopilotes)$/.test(tipo)){
    const tar=tipo==='granjaTarde',P=1110,[sx,sy]=FXC.luz;
    const zopi=(x,y,s,fl,ang=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);const a=Math.sin(fl)*8;
      F(`M0 0 Q-60 ${-28+a} -130 ${-18+a} L-118 ${-8+a} L-126 ${-2+a} L-110 ${2+a} L-116 ${10+a} Q-60 ${8+a*0.5} 0 10 Z`,'#2A2226',4);F(`M-60 ${-6+a*0.6} Q-95 ${-14+a} -122 ${-6+a} Q-90 ${4+a} -60 ${6+a*0.4} Z`,'#8E8A90',0);
      F(`M0 0 Q60 ${-28+a} 130 ${-18+a} L118 ${-8+a} L126 ${-2+a} L110 ${2+a} L116 ${10+a} Q60 ${8+a*0.5} 0 10 Z`,'#2A2226',4);F(`M60 ${-6+a*0.6} Q95 ${-14+a} 122 ${-6+a} Q90 ${4+a} 60 ${6+a*0.4} Z`,'#8E8A90',0);
      F('M-14 -4 Q0 -14 14 -4 L10 30 L0 40 L-10 30 Z','#3A2E30',4);C(0,-14,11,'#D2473F',4);ctx.restore()};
    capa(0.12);ctx.fillStyle=gV(0,960,tar?['#4B3A78','#E77A6A','#FFC98A']:['#5DA9E9','#A9D6F5','#EAF6FD']);ctx.fillRect(-300,0,W+600,980);
    luz(sx,sy,tar?520:420,tar?'255,190,120':'255,238,170',0.65);C(sx,sy,tar?74:60,tar?'#FFB347':'#FFD93D');
    if(tipo==='granjaZopilotes')for(let i=0;i<7;i++){const a=t*0.5+i*0.9,x=520+Math.cos(a)*(120+i*14)+rnd(i)*80,y=430+Math.sin(a)*40+rnd(i+3)*90;zopi(x,y,0.13,t*3+i,Math.sin(a)*0.15)}
    capa(0.22);F('M-300 900 Q-80 760 160 820 Q380 720 620 800 Q860 730 1380 810 L1380 980 L-300 980 Z',tar?'#7A6A86':'#7FA0A8',5);
    F('M-300 950 Q100 840 420 900 Q760 830 1380 900 L1380 980 L-300 980 Z',tar?'#6E7A5A':'#86A86A',5);
    capa(0.35);[[520,930,0.6],[640,925,0.5],[1000,935,0.65]].forEach(([x,y,k])=>{R(x-8*k,y-120*k,16*k,120*k,'#6B4A32',4*k);S(`M${x} ${y-80*k} l-40 ${-50*k} M${x} ${y-90*k} l44 ${-56*k} M${x} ${y-110*k} l-6 ${-60*k}`,'#6B4A32',8*k);C(x,y-150*k,70*k,tar?'rgba(110,120,80,0.75)':'rgba(120,160,90,0.8)',0)});
    capa(0.6);
    // casa de madera
    ctx.fillStyle=gV(560,1030,tar?['#B9845A','#8A5A3A']:['#D9A46C','#B57E4C']);ctx.fillRect(-140,560,520,470);ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.strokeRect(-140,560,520,470);
    for(let y=590;y<1030;y+=34)S(`M-140 ${y} H380`,'rgba(60,35,20,0.35)',3);
    F('M-190 580 L120 380 L430 580 Z',tar?'#7A3A2E':'#9E4A36',6);S('M-160 560 L120 400 L400 560','rgba(0,0,0,0.25)',4);
    R(250,400,56,120,'#8A5A3A',5);for(let i=0;i<4;i++){const k=(t*0.12+i/4)%1;ctx.save();ctx.globalAlpha=(1-k)*0.7;C(278+Math.sin(t+i)*14+k*60,380-k*260,18+k*36,'#E8E6EA',0);ctx.restore()}
    R(40,660,110,100,tar?gV(660,760,['#FFD98A','#FFB860']):gV(660,760,['#BFE4FF','#EAF6FF']),5);S('M95 660 V760 M40 710 H150',INK,6);
    R(210,800,110,230,'#7A4A2C',5);C(300,920,7,ORO,3);
    F('M-150 790 L400 790 L380 760 L-130 760 Z',tar?'#6E4A30':'#8A5E3C',5);[ -100,30,160,370].forEach(x=>R(x,790,14,240,'#8A5E3C',4));
    R(-150,1020,560,22,'#6B4A32',4);
    capa(0.75);for(let i=0;i<6;i++){const x=470+i*120;R(x,960,16,120,'#9A6B43',4)}S('M460 990 L1180 990 M460 1040 L1180 1040','#9A6B43',10);
    capa(1);ctx.fillStyle=gV(1080,H,tar?['#7E8A4E','#55602F']:['#9CC46A','#6E9A46']);ctx.fillRect(-300,1080,W+600,H-1080);S(`M-300 1080 H${W+300}`,INK,5);
    F(`M200 1080 L330 1080 L620 ${H} L-60 ${H} Z`,tar?'rgba(150,110,70,0.55)':'rgba(205,170,120,0.65)',0);
    for(let i=0;i<50;i++){const x=-260+rnd(i)*1460,y=1100+rnd(i+70)*820;S(`M${x} ${y} l-6 -18 M${x} ${y} l2 -22 M${x} ${y} l9 -16`,tar?'#4A5628':'#5A8A3A',4)}
    // olla de jabón al fuego
    {const x=850,y=1150;E(x,y+40,140,24,'rgba(0,0,0,0.22)');S(`M${x-130} ${y+40} L${x} ${y-230} L${x+130} ${y+40}`,'#6B4A32',12);S(`M${x} ${y-230} L${x} ${y-120}`,INK,5);
      [[-50,30],[0,40],[50,30]].forEach(([a,b])=>S(`M${x+a-40} ${y+b} L${x+a+40} ${y+b-16}`,'#7A5236',14));
      const fl=Math.sin(t*12)*8;F(`M${x-60} ${y+30} Q${x-40} ${y-40+fl} ${x-14} ${y+6} Q${x} ${y-60-fl} ${x+16} ${y+4} Q${x+40} ${y-36+fl} ${x+60} ${y+30} Z`,'#FF9A3C',4);F(`M${x-30} ${y+30} Q${x} ${y-24+fl} ${x+30} ${y+30} Z`,'#FFE066',0);
      F(`M${x-90} ${y-110} L${x+90} ${y-110} Q${x+100} ${y-10} ${x} ${y} Q${x-100} ${y-10} ${x-90} ${y-110} Z`,'#2E2B30',6);E(x,y-110,90,18,'#C9B79A');S(`M${x-50} ${y-108} q20 -8 40 0 q20 8 40 0`,'rgba(255,255,255,0.6)',4);
      for(let i=0;i<3;i++){const k=(t*0.3+i/3)%1;ctx.save();ctx.globalAlpha=(1-k)*0.55;C(x-30+i*30+Math.sin(t*2+i)*10,y-130-k*170,14+k*24,'#FFFFFF',0);ctx.restore()}}
    const trozo=(x,y,s,r)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s*1.6,s*1.6);F('M-34 -8 Q-30 -24 -12 -22 Q-2 -30 12 -24 Q32 -24 34 -6 Q40 6 30 16 Q20 26 2 22 Q-10 28 -24 20 Q-40 10 -34 -8 Z','#B8283A',3.5);F('M-30 -6 Q-26 -20 -10 -18 Q0 -26 12 -20 Q28 -20 30 -6 Q22 -12 12 -12 Q0 -16 -10 -10 Q-22 -14 -30 -6 Z','#F3D2C4',0);S('M-22 4 Q-10 -2 2 6 Q12 12 24 4 M-14 14 Q0 10 14 16','rgba(255,205,195,0.85)',3);C(-8,2,3,'rgba(255,255,255,0.5)',0);ctx.restore()};
    if(tipo==='granjaCarne'){for(let i=0;i<16;i++){const x=-60+rnd(i+200)*1200,y=1120+rnd(i+230)*760;E(x,y+18,46,9,'rgba(0,0,0,0.2)');trozo(x,y,0.9+rnd(i+260)*0.5,rnd(i+290)*6)}
      for(let i=0;i<15;i++){const v=0.55+rnd(i+300)*0.5,k=(t*0.32*v+rnd(i+330))%1,yf=1120+rnd(i+360)*700,y=-120+(yf+120)*k,x=-60+rnd(i+390)*1200+Math.sin(t*2+i)*20;trozo(x,y,0.8+rnd(i+420)*0.7,t*(2+rnd(i)*3)+i)}}
    capa(0);vin(0.28)}
  if(tipo==='cieloZopilotes'||tipo==='cieloVomito'){
    const vo=tipo==='cieloVomito',[sx,sy]=FXC.luz;
    const zopi=(x,y,s,fl,ang=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);const a=Math.sin(fl)*10;
      F(`M0 0 Q-60 ${-28+a} -130 ${-18+a} L-118 ${-8+a} L-128 ${-2+a} L-112 ${3+a} L-120 ${11+a} L-104 ${12+a} Q-60 ${10+a*0.5} 0 12 Z`,'#2A2226',5);F(`M-58 ${-4+a*0.6} Q-95 ${-12+a} -124 ${-4+a} Q-92 ${8+a} -58 ${8+a*0.4} Z`,'#9A969C',0);
      F(`M0 0 Q60 ${-28+a} 130 ${-18+a} L118 ${-8+a} L128 ${-2+a} L112 ${3+a} L120 ${11+a} L104 ${12+a} Q60 ${10+a*0.5} 0 12 Z`,'#2A2226',5);F(`M58 ${-4+a*0.6} Q95 ${-12+a} 124 ${-4+a} Q92 ${8+a} 58 ${8+a*0.4} Z`,'#9A969C',0);
      F('M-16 -6 Q0 -16 16 -6 L12 34 L0 46 L-12 34 Z','#3A2E30',5);C(0,-16,13,'#D2473F',5);F('M-4 -6 L0 4 L4 -6 Z','#F4E7C6',3);C(-5,-19,2.5,INK,0);C(5,-19,2.5,INK,0);ctx.restore()};
    const trozo=(x,y,s,r)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s*1.6,s*1.6);F('M-34 -8 Q-30 -24 -12 -22 Q-2 -30 12 -24 Q32 -24 34 -6 Q40 6 30 16 Q20 26 2 22 Q-10 28 -24 20 Q-40 10 -34 -8 Z','#B8283A',3.5);F('M-30 -6 Q-26 -20 -10 -18 Q0 -26 12 -20 Q28 -20 30 -6 Q22 -12 12 -12 Q0 -16 -10 -10 Q-22 -14 -30 -6 Z','#F3D2C4',0);S('M-22 4 Q-10 -2 2 6 Q12 12 24 4 M-14 14 Q0 10 14 16','rgba(255,205,195,0.85)',3);C(-8,2,3,'rgba(255,255,255,0.5)',0);ctx.restore()};
    capa(0.12);ctx.fillStyle=gV(0,H,['#3F8FDA','#7DBDF0','#CFE9FA']);ctx.fillRect(-300,0,W+600,H);luz(sx,sy,460,'255,238,170',0.6);C(sx,sy,62,'#FFD93D');
    capa(0.25);for(let i=0;i<6;i++){const a=t*0.35+i*1.05;zopi(540+Math.cos(a)*330+(rnd(i)-0.5)*120,560+i*55+Math.sin(a)*50,0.35+rnd(i+5)*0.15,t*2.2+i,Math.sin(a)*0.2)}
    capa(0.5);const Z=[[300,860,1.5,0],[790,1060,1.3,1],[460,1280,1.2,2]];
    Z.forEach(([x,y,s,i])=>{const xx=x+Math.sin(t*0.6+i*2)*50,yy=y+Math.cos(t*0.8+i)*20;
      if(vo){for(let j=0;j<5;j++){const k=(t*0.55+j/5+i*0.13)%1;trozo(xx+Math.sin(j*1.7+i)*30*k,yy+40*s+k*900,0.55*s,t*3+j)}}
      zopi(xx,yy,s,t*2.4+i,Math.sin(t*0.6+i*2)*0.12)});
    capa(1);F(`M-300 1780 Q100 1720 500 1760 Q860 1720 1380 1770 L1380 ${H} L-300 ${H} Z`,'#7FA86A',5);
    capa(0);vin(0.22)}
  if(tipo==='huerto'){
    const P=1110,[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,900,['#77B8E8','#CDE7F6','#F4FAFD']);ctx.fillRect(-300,0,W+600,920);
    luz(sx,sy,380,'255,238,170',0.6);C(sx,sy,56,'#FFD93D');nube(100+((t*6)%110),330,0.5);nube(640+((t*4)%90),250,0.38);
    capa(0.22);F('M-300 900 Q0 790 300 840 Q600 770 860 830 Q1100 790 1380 840 L1380 920 L-300 920 Z','#8DB872',5);
    const arbol=(x,y,k,sem)=>{R(x-12*k,y-130*k,24*k,130*k,'#7A5236',5*k);S(`M${x} ${y-100*k} L${x-40*k} ${y-150*k} M${x} ${y-110*k} L${x+44*k} ${y-160*k}`,'#7A5236',10*k);
      const cp=[[0,-200,95],[-70,-170,70],[70,-170,72],[-35,-240,62],[45,-235,64]];cp.forEach(([a,b,r])=>C(x+a*k,y+b*k,r*k,'#5E9A46',5*k));cp.forEach(([a,b,r])=>C(x+a*k-r*k*0.25,y+b*k-r*k*0.3,r*k*0.55,'#73B256',0));
      for(let i=0;i<9;i++){const a=rnd(sem+i)*6.28,d=rnd(sem+i+9)*85;const ax=x+Math.cos(a)*d*k*1.2,ay=y-200*k+Math.sin(a)*d*k*0.8;C(ax,ay,10*k,'#D63A2F',3*k);C(ax-3*k,ay-3*k,3*k,'rgba(255,255,255,0.6)',0)}};
    capa(0.35);[[-60,900,0.55,1],[180,880,0.5,7],[420,890,0.52,13],[660,880,0.5,19],[900,890,0.55,25],[1130,900,0.55,31]].forEach(([x,y,k,s])=>arbol(x,y,k,s));
    capa(0.6);for(let x=-300;x<1400;x+=70)R(x,950,12,60,'#A87A4F',3);R(-300,965,W+600,10,'#A87A4F',3);
    [[110,1060,0.95,41],[1000,1070,1,47]].forEach(([x,y,k,s])=>arbol(x,y,k,s));
    capa(1);ctx.fillStyle=gV(1000,H,['#7DB85A','#5E9A46']);ctx.fillRect(-300,1000,W+600,H-1000);S(`M-300 1000 H${W+300}`,INK,5);
    for(let i=0;i<50;i++){const x=-260+rnd(i)*1460,y=1030+rnd(i+70)*860;S(`M${x} ${y} l-6 -18 M${x} ${y} l2 -22 M${x} ${y} l9 -16`,'#4E8A3A',4)}
    [[250,1090],[300,1112],[760,1100],[820,1080],[600,1130]].forEach(([x,y],i)=>{E(x,y+10,16,5,'rgba(0,0,0,0.2)');C(x,y,13,i%2?'#B5523A':'#D63A2F',4);if(i%2){C(x-4,y+2,4,'#6B3A20',0);C(x+5,y-3,3,'#6B3A20',0)}});
    R(880,1050,90,60,'#B07A45',4);S('M880 1070 H970 M880 1090 H970','rgba(30,30,36,0.4)',3);[[900,1046],[925,1040],[950,1046]].forEach(([x,y])=>C(x,y,13,'#D63A2F',3));
    capa(0);vin(0.28)}
  if(tipo==='playaNome'){
    const P=1110,[sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(0,960,['#7FB4DE','#CFE4F2','#F3F8FC']);ctx.fillRect(-300,0,W+600,980);
    luz(sx,sy,360,'255,235,170',0.6);C(sx,sy,58,'#FFD93D');nube(40+((t*8)%140),330,0.6);nube(560+((t*5)%120),250,0.42);
    capa(0.22);F('M-300 960 Q-100 800 120 850 Q300 760 520 860 Q700 820 820 870 Q1000 790 1380 880 L1380 980 L-300 980 Z','#8C9A7A',5);
    [[60,850],[330,800],[960,830]].forEach(([x,y])=>F(`M${x-50} ${y+20} Q${x} ${y-14} ${x+60} ${y+16} Q${x} ${y+6} ${x-50} ${y+20} Z`,'#F4F7FA',3));
    capa(0.32);ctx.fillStyle=gV(940,1050,['#4F7FA0','#86AFC6']);ctx.fillRect(-300,940,W+600,110);S(`M-300 940 H${W+300}`,INK,5);
    for(let j=0;j<3;j++)for(let i=-4;i<16;i++){const x=i*110+((t*18+j*40)%110),y=965+j*28;S(`M${x} ${y} q22 -9 44 0`,'rgba(255,255,255,0.65)',4)}
    capa(0.45);ctx.fillStyle=gV(1030,H,['#E2C98F','#C9A866']);ctx.fillRect(-300,1030,W+600,H-1030);
    const o=Math.sin(t*1.3)*14;F(`M-300 1036 Q0 ${1050+o} 300 1040 Q620 ${1028-o} 900 1044 Q1150 ${1052+o} 1380 1038 L1380 1024 L-300 1024 Z`,'rgba(255,255,255,0.85)',0);S(`M-300 1024 H${W+300}`,'rgba(90,120,140,0.6)',4);
    capa(0.6);const carpa=(x,w,h)=>{const y=1090;E(x,y+4,w*0.62,10,'rgba(0,0,0,0.15)');F(`M${x-w/2} ${y} L${x} ${y-h} L${x+w/2} ${y} Z`,'#F4F1EA',5);F(`M${x} ${y-h} L${x+w/2} ${y} L${x+w*0.12} ${y} Z`,'rgba(150,130,100,0.25)',0);F(`M${x-w*0.12} ${y} L${x} ${y-h*0.55} L${x+w*0.12} ${y} Z`,'#6B5238',4);S(`M${x} ${y-h} v-26`,INK,5)};
    carpa(60,170,130);carpa(240,140,110);carpa(800,150,115);carpa(990,180,135);
    R(380,1050,120,34,'#9A6B43',4);R(392,1084,10,16,'#6B4A32',0);R(478,1084,10,16,'#6B4A32',0);S('M380 1050 L360 1030',INK,6);
    capa(1);ctx.fillStyle=gV(P-20,H,['#E0C68A','#C4A262']);ctx.fillRect(-300,P-20,W+600,H-P+20);S(`M-300 ${P-20} Q300 ${P-34} 600 ${P-18} Q900 ${P-6} 1380 ${P-22}`,'rgba(120,90,40,0.5)',5);
    for(let i=0;i<70;i++){const x=-200+rnd(i)*1480,y=P+rnd(i+30)*(H-P-20),a=Math.max(0,Math.sin(t*3+i*1.9)),r=5+rnd(i+60)*8;C(x,y,3,'#B08A3E',0);if(a>0.2){ctx.fillStyle=`rgba(255,226,110,${a})`;ctx.beginPath();ctx.moveTo(x,y-r*2);ctx.lineTo(x+r*0.4,y-r*0.4);ctx.lineTo(x+r*2,y);ctx.lineTo(x+r*0.4,y+r*0.4);ctx.lineTo(x,y+r*2);ctx.lineTo(x-r*0.4,y+r*0.4);ctx.lineTo(x-r*2,y);ctx.lineTo(x-r*0.4,y-r*0.4);ctx.fill()}}
    capa(0);vin(0.3)}
  if(/^(kiruna|kirunaLejos|kirunaGrietas|kirunaDerribo|iglesiaRuedas|kirunaNueva)$/.test(tipo)){
    const ver=tipo==='iglesiaRuedas'||tipo==='kirunaNueva',P=1110,[sx,sy]=FXC.luz,nieve='#F7FAFD';
    const monte=(x0,k)=>{ctx.save();ctx.translate(x0,P);ctx.scale(k,k);const l=6/k,cm=ver?'#6E7E8E':'#73839A';
      const sil='M-600 0 L-480 -160 L-410 -200 L-340 -290 L-270 -320 L-210 -360 L-130 -348 L-40 -372 L60 -380 L150 -358 L230 -300 L310 -240 L370 -170 L470 0 Z';
      F(sil,cm,l);F('M60 -380 L150 -358 L230 -300 L310 -240 L370 -170 L470 0 L40 0 Z','rgba(30,30,50,0.22)',0);
      for(let i=1;i<6;i++){const y=-372+i*64,x1=-250-i*50,x2=90+i*58;F(`M${x1} ${y} L${x2} ${y} L${x2+14} ${y+14} L${x1-10} ${y+14} Z`,'#8A5A4A',3/k)}
      if(!ver)F('M-410 -200 L-340 -290 L-270 -320 L-210 -360 L-130 -348 L-40 -372 L60 -380 L150 -358 L230 -300 L200 -296 L140 -330 L60 -350 L-40 -344 L-130 -322 L-210 -332 L-270 -296 L-330 -268 L-390 -186 Z',nieve,4/k);
      R(-270,-430,130,64,'#5A5F6E',l);R(90,-440,120,70,'#5A5F6E',l);R(-70,-580,100,210,'#4A4E5A',l);F('M-80 -580 L-20 -640 L40 -580 Z','#3A3E48',l);
      for(let j=0;j<4;j++)R(-52+(j%2)*44,-550+(j>>1)*62,22,28,'#FFD98A',3/k);[-240,-200,120,160].forEach(x=>R(x,-412,18,20,'#FFD98A',3/k));
      ctx.restore()};
    const casa=(x,w,h,col,rota=0,rota2=false)=>{const y=P-h;ctx.save();if(rota){ctx.translate(x+w/2,P);ctx.rotate(rota);ctx.translate(-x-w/2,-P)}
      E(x+w/2,P+4,w*0.6,12,'rgba(0,0,0,0.15)');R(x,y,w,h,col);for(let j=y+22;j<P;j+=22)S(`M${x+4} ${j} H${x+w-4}`,'rgba(0,0,0,0.12)',3);
      R(x,y,12,h,'#FFFFFF',3);R(x+w-12,y,12,h,'#FFFFFF',3);
      if(!rota2){F(`M${x-22} ${y+4} L${x+w/2} ${y-w*0.42} L${x+w+22} ${y+4} Z`,'#3A3440',5);
        if(!ver)F(`M${x-26} ${y+2} L${x+w/2} ${y-w*0.44} L${x+w+26} ${y+2} L${x+w+8} ${y+12} L${x+w/2} ${y-w*0.3} L${x-8} ${y+12} Z`,nieve,4)}
      const nv=Math.max(1,Math.floor((w-40)/80)),pw=(w-40)/nv;for(let a=0;a<nv;a++){const wx=x+20+a*pw+(pw-40)/2;[y+34,y+h*0.55].forEach(wy=>{if(wy+60<P){R(wx,wy,40,48,ver?'#A8D8F5':'#FFD98A',4);S(`M${wx+20} ${wy} v48 M${wx} ${wy+24} h40`,'#FFFFFF',4)}})}
      ctx.restore()};
    const iglesia=(x,yb,k)=>{ctx.save();ctx.translate(x,yb);ctx.scale(k,k);const l=6/k,M='#9A3226',Mo='#6E2219',B='#F2E6D0';
      R(-250,-110,500,110,M,l);for(let i=-226;i<250;i+=24)S(`M${i} -106 V-4`,'rgba(0,0,0,0.18)',3/k);
      F('M-290 -100 L-140 -330 L140 -330 L290 -100 Z',Mo,l);
      F('M-200 -300 L0 -640 L200 -300 Z',M,l);for(let i=-170;i<=170;i+=34)S(`M${i} -306 L${i} ${-640+Math.abs(i)*1.7+10}`,'rgba(0,0,0,0.16)',3/k);
      S('M-290 -100 L-140 -330 M290 -100 L140 -330 M-200 -300 L0 -640 L200 -300 M-290 -100 L290 -100',B,5/k);
      [-62,0,62].forEach(i=>R(i-14,-420,28,48,'#FFD98A',4/k));R(-20,-540,40,50,'#FFD98A',4/k);
      R(-28,-705,56,72,M,l);R(-12,-690,24,34,'#FFD98A',3/k);F('M-36 -704 L0 -790 L36 -704 Z',Mo,l);S('M0 -790 v-50 M-16 -822 h32','#E8C45A',6/k);
      F('M-45 0 L-45 -66 Q0 -108 45 -66 L45 0 Z','#4A1A14',l);[-180,-120,120,180].forEach(i=>R(i-14,-84,28,40,'#FFD98A',3/k));
      ctx.restore()};
    const campanario=(x,yb,k)=>{ctx.save();ctx.translate(x,yb);ctx.scale(k,k);R(-42,-260,84,260,'#9A3226',6/k);R(-26,-232,52,54,'#3A1A14',4/k);F('M-58 -256 L0 -390 L58 -256 Z','#6E2219',6/k);S('M0 -390 v-40 M-12 -414 h24','#E8C45A',5/k);ctx.restore()};
    const pino=(x,y,k)=>{R(x-8*k,y-40*k,16*k,40*k,'#6B4A32',3);[0,1,2].forEach(j=>{const yy=y-40*k-j*55*k,ww=(80-j*20)*k;F(`M${x-ww} ${yy} L${x} ${yy-90*k} L${x+ww} ${yy} Z`,'#2F6B4F',4);F(`M${x-ww*0.5} ${yy-45*k} L${x} ${yy-90*k} L${x+ww*0.5} ${yy-45*k} Q${x} ${yy-58*k} ${x-ww*0.5} ${yy-45*k} Z`,nieve,3)})};
    const abedul=(x,y,k,i)=>{R(x-9*k,y-170*k,18*k,170*k,'#F4F1EA',4);for(let j=0;j<5;j++)R(x-9*k+(j%2)*7*k,y-150*k+j*30*k,10*k,4*k,'#2B2B33',0);const o=Math.sin(t*1.5+i)*4;[[0,-215,68],[-42,-180,50],[42,-176,52]].forEach(([a,b,r])=>C(x+a*k+o,y+b*k,r*k,i%2?'#7CC46A':'#5FAE55',4))};
    const humo=(x,y,i)=>{for(let j=0;j<4;j++){const u=(t*0.25+j*0.25+i*0.1)%1;C(x+u*40,y-u*180,12+u*26,`rgba(255,255,255,${0.7*(1-u)})`,0)}};
    // cielo
    capa(0.12);ctx.fillStyle=gV(0,P,ver?['#5DB3EE','#BFE3F8','#EEF8FF']:['#8EBBE3','#D6E7F4','#FCE2C4']);ctx.fillRect(-300,0,W+600,P+20);
    luz(sx,sy,360,'255,230,160',0.6);C(sx,sy,60,ver?'#FFD93D':'#FFC85A');nube(30+((t*8)%140),360,0.7);nube(520+((t*5)%120),ver?520:260,0.45);
    if(tipo==='kirunaLejos'){
      capa(0.25);monte(470,0.85);
      capa(0.45);F('M-300 1010 Q100 960 540 1000 Q900 960 1380 1000 L1380 1120 L-300 1120 Z','#E6EEF6',4);
      const cs=['#C0392B','#E8B04A','#3E7CB1','#C0392B','#6BAA75','#E8B04A','#C0392B','#3E7CB1'];
      for(let i=0;i<8;i++){const x=-60+i*125,w=90+rnd(i)*30,h=70+rnd(i+3)*50;if(i===6)continue;casa(x,w,h,cs[i]);humo(x+w*0.7,P-h-w*0.3,i)}
      iglesia(800,P,0.3);campanario(700,P,0.3);
      capa(0.7);[60,1000].forEach((x,i)=>pino(x,P+30,1.3))}
    if(tipo==='kiruna'){
      capa(0.25);monte(230,0.75);
      capa(0.45);iglesia(700,P-20,0.5);campanario(470,P-20,0.45);pino(330,P-10,0.9);
      capa(0.65);casa(-140,320,340,'#C0392B');casa(890,320,300,'#E8B04A');humo(80,P-480,1);humo(1080,P-420,2)}
    if(tipo==='kirunaGrietas'||tipo==='kirunaDerribo'){const der=tipo==='kirunaDerribo';
      capa(0.25);monte(780,0.75);
      capa(0.45);[[-40,'#3E7CB1'],[150,'#C0392B'],[320,'#6BAA75']].forEach(([x,c],i)=>casa(x,130,100+i*12,c));
      capa(0.65);
      if(!der){casa(-120,320,330,'#E8B04A',-0.035);S('M120 1110 L140 1000 L110 920 L150 850 L130 790','#2B2B33',6)}
      else{casa(-120,320,240,'#E8B04A',0,true);F('M-120 870 L60 840 L100 900 L200 870 L200 1110 L-120 1110 Z','#E8B04A',0)}
      // casa a medio tumbar con escombros
      R(760,840,280,270,'#C0392B');F('M760 840 L860 760 L900 840 Z','#3A3440',5);F('M900 840 L1040 840 L1040 960 L960 900 Z','#5A4E58',5);
      for(let i=0;i<14;i++){const x=720+rnd(i)*340,y=1050+rnd(i+1)*60;ctx.save();ctx.translate(x,y);ctx.rotate(rnd(i+2)*3);R(-40,-8,80,16,i%3?'#A0522D':'#C0392B',3);ctx.restore()}
      F('M700 1110 Q800 1000 900 1040 Q980 990 1080 1060 L1080 1110 Z','#8A7A70',5);
      if(der){ctx.save();ctx.translate(800,1100);ctx.scale(0.8,0.8);R(-150,-40,300,40,'#2B2B33',5);for(let i=-120;i<=120;i+=48)C(i,-20,14,'#5A5A66',3);
        R(-110,-170,170,130,'#F2C230',5);R(-80,-150,70,60,'#A8D8F5',4);
        const a=Math.sin(t*1.5)*0.1;ctx.translate(60,-140);ctx.rotate(-1.15+a);R(0,-18,240,36,'#F2C230',5);ctx.translate(240,0);ctx.rotate(1.9-a);R(0,-14,160,28,'#F2C230',5);
        ctx.translate(160,0);F('M0 -30 L50 -40 L60 30 L0 20 Z','#5A5A66',5);ctx.restore()}}
    if(tipo==='iglesiaRuedas'){const dx=t*7-20;
      capa(0.25);monte(130,0.62);
      capa(0.45);F('M-300 1020 Q200 960 600 1010 Q900 970 1380 1010 L1380 1120 L-300 1120 Z','#8CB86A',4);
      [[-40,0.9],[90,0.8],[960,0.85],[1100,0.95]].forEach(([x,k],i)=>abedul(x,P-10,k,i));
      capa(0.6);const gente=['#4D96FF','#FF6B6B','#6BCB77','#FFD93D','#B37BFF','#FF8C42'];
      [30,70,110,150,190,880,920,960,1000,1040].forEach((x,i)=>{R(x-14,P-60,28,46,gente[i%6],3);C(x,P-76,14,'#F2C9A0',3)});
      S('M-300 1092 H260 M820 1092 H1380','#E74C3C',6);
      capa(1);ctx.fillStyle=gV(P,H,['#9CC46A','#6A9A4A']);ctx.fillRect(-300,P,W+600,H-P);S('M-300 1110 H1380',INK,5);
      F('M300 1110 L780 1110 L1180 1920 L-100 1920 Z','#868D96',5);
      ctx.save();ctx.translate(dx+90,0);E(540,1112,400,24,'rgba(0,0,0,0.25)');
      iglesia(540,1050,0.68);
      R(160,1050,760,46,'#F2C230',5);for(let x=180;x<910;x+=44)S(`M${x} 1054 l22 38`,'rgba(30,30,36,0.35)',6);
      for(let x=182;x<910;x+=26){C(x,1104,13,'#2B2B33',3);const a=-t*2+x;S(`M${x} 1104 l${Math.cos(a)*9} ${Math.sin(a)*9}`,'#9AA0A8',3)}
      ctx.restore();
      capa(0);vin(0.2)}
    else if(tipo==='kirunaNueva'){
      capa(0.25);monte(150,0.6);
      capa(0.45);R(-80,700,360,410,'#E9E4DA');for(let r=0;r<6;r++)for(let c=0;c<5;c++)R(-60+c*68,730+r*62,44,40,['#E8B04A','#A8D8F5','#C0392B','#A8D8F5'][(r+c)%4],3);
      F('M380 1110 L380 870 Q540 800 700 870 L700 1110 Z','#BFD9E8',5);for(let x=400;x<700;x+=30)S(`M${x} ${870-Math.sin((x-380)/320*Math.PI)*50} V1105`,'rgba(255,255,255,0.7)',4);
      R(700,760,420,350,'#4B6A8A');for(let r=0;r<5;r++)for(let c=0;c<5;c++)R(720+c*78,790+r*62,50,40,(r+c)%3?'#A8D8F5':'#FFD98A',3);
      capa(0.65);iglesia(860,P,0.42);campanario(1030,P,0.38);abedul(330,P,0.8,1)
      ;capa(1);ctx.fillStyle=gV(P,H,['#E4DCCD','#BFB29C']);ctx.fillRect(-300,P,W+600,H-P);S('M-300 1110 H1380',INK,5);
      for(let i=-12;i<=12;i++)S(`M${540+i*80} 1110 L${540+i*260} ${H}`,'rgba(60,40,30,0.18)',4);for(let r=1;r<9;r++){const y=1110+810*Math.pow(r/8,1.7);S(`M-300 ${y} H1380`,'rgba(60,40,30,0.18)',3)}
      capa(0);vin(0.2)}
    else{
      capa(1);ctx.fillStyle=gV(P,H,['#F4F8FC','#C9D8E8']);ctx.fillRect(-300,P,W+600,H-P);S('M-300 1110 H1380',INK,5);F('M460 1110 L620 1110 Q760 1500 960 1920 L120 1920 Q340 1500 460 1110 Z','#DDE6EF',0);
      if(tipo==='kirunaGrietas'){[[300,1150,'0 50 -40 90 30 130 -20 170 40 220 0 260'],[640,1180,'30 40 -10 100 50 150 20 210'],[120,1500,'60 -10 100 30 170 10 230 60']].forEach(([x,y,d])=>{const p=d.split(' ').map(Number);let s=`M${x} ${y}`;for(let i=0;i<p.length;i+=2)s+=` L${x+p[i]} ${y+p[i+1]}`;S(s,'#3A3440',9);S(s,'#7A6A70',3)});
        for(let x=40;x<420;x+=90){R(x,1090,14,70,'#5A5A66',3)}R(30,1100,410,26,'#FF8C42',4);for(let x=40;x<430;x+=50)R(x,1101,24,24,'#FFFFFF',0);
        F('M470 1010 L520 920 L570 1010 Z','#FFD93D',5);S('M520 950 v30 M520 994 v2','#1E1E24',8);S('M520 1010 v90','#5A5A66',8)}
      for(let i=0;i<70;i++){const x=((rnd(i)*1400+Math.sin(t+i)*20)%1400)-160,y=(rnd(i+3)*1900+t*(40+rnd(i+4)*50))%1900;C(x,y,3+rnd(i+5)*4,'rgba(255,255,255,0.9)',0)}
      capa(0);vin(0.2)}}
  if(tipo==='mina'){const vx=540,vy=720;
    capa(0.12);ctx.fillStyle=gV(0,H,['#2E2830','#40363C','#2A2228']);ctx.fillRect(-300,0,W+600,H);
    F(`M${vx-90} ${vy+150} L${vx-90} ${vy-30} Q${vx} ${vy-110} ${vx+90} ${vy-30} L${vx+90} ${vy+150} Z`,'#120E14',0);luz(vx,vy+40,220,'255,190,120',0.4);
    capa(0.4);
    for(let i=0;i<40;i++){const x=rnd(i)*1500-210,y=rnd(i+1)*1100,r=30+rnd(i+2)*60;if(Math.abs(x-vx)<120&&y>vy-120&&y<vy+160)continue;F(`M${x-r} ${y} L${x-r*0.3} ${y-r*0.8} L${x+r*0.7} ${y-r*0.5} L${x+r} ${y+r*0.3} L${x} ${y+r*0.7} Z`,i%3?'rgba(90,75,80,0.55)':'rgba(130,60,50,0.45)',0)}
    for(let i=0;i<26;i++){const x=rnd(i+40)*1300-110,y=rnd(i+41)*1050,a=0.3+0.7*Math.abs(Math.sin(t*2+i));if(Math.abs(x-vx)<110&&y>vy-120&&y<vy+160)continue;C(x,y,4,`rgba(230,230,240,${a})`,0)}
    [0.2,0.45,0.75,1.1].forEach(u=>{const hw=90+760*u,fy=vy+150+1100*u,ty=vy-30-640*u;S(`M${vx-hw} ${fy} L${vx-hw} ${ty} Q${vx} ${ty-hw*0.55} ${vx+hw} ${ty} L${vx+hw} ${fy}`,'rgba(150,110,80,0.7)',8+22*u)});
    S(`M${vx} ${vy-80} L${vx} -100`,'#1A1418',5);
    [0.1,0.3,0.55,0.85].forEach((u,i)=>{const y=vy-80-(vy+20)*u,k=0.5+u*1.4,f=0.75+0.25*Math.sin(t*9+i*3);luz(vx,y+14*k,180*k,'255,210,140',0.45*f);R(vx-18*k,y,36*k,16*k,'#FFE7A8',3)});
    capa(1);F(`M${vx-90} ${vy+150} L${vx+90} ${vy+150} L${W+300} ${H} L-300 ${H} Z`,gV(vy+150,H,['#2A2226','#5A4C50']),0);
    S(`M${vx-30} ${vy+150} L300 ${H} M${vx+30} ${vy+150} L780 ${H}`,'#B8B0A8',8);
    for(let r=1;r<12;r++){const u=Math.pow(r/11,1.8),y=vy+150+(H-vy-150)*u,hw=30+210*u;S(`M${vx-hw-20*u} ${y} H${vx+hw+20*u}`,'rgba(140,100,70,0.8)',4+10*u)}
    ctx.save();ctx.translate(880,1110);F('M-130 -120 L130 -120 L105 0 L-105 0 Z','#5A5F6E',6);for(let i=0;i<7;i++)C(-100+i*33,-125-rnd(i)*18,22,i%2?'#3A3238':'#6A3A30',4);C(-70,8,20,'#2B2B33',5);C(70,8,20,'#2B2B33',5);ctx.restore();
    capa(0);vin(0.35)}
  if(/^cartagena(Tarde|Flota|FlotaTarde)?$/.test(tipo)){const td=/Tarde/.test(tipo),fl=/Flota/.test(tipo),[sx,sy]=FXC.luz,hz=860,pi=1110;
capa(0.12);ctx.fillStyle=gV(-300,hz,td?['#3B2F6B','#C9578A','#FFB067']:['#4FA8F0','#9ED4FF','#E8F6FF']);ctx.fillRect(-300,-300,W+600,hz+300);
    luz(sx,sy,td?430:360,td?'255,180,110':'255,235,160',0.55);C(sx,sy,td?95:80,td?'#FF9E4A':'#FFE066');
    nube(60+((t*8)%140),360,1.0);if(!td)nube(470-((t*6)%120),560,0.6);else nube(640-((t*6)%120),430,0.75);
    capa(0.3);F(`M600 ${hz} Q760 ${hz-130} 900 ${hz-175} Q1030 ${hz-150} ${W+300} ${hz-70} L${W+300} ${hz} Z`,td?'#6B5A6E':'#7DAE72',5);
    R(845,hz-232,80,44,td?'#F0D9C8':'#F4F1EA',4);F(`M838 ${hz-232} L885 ${hz-262} L932 ${hz-232} Z`,'#C0583A',4);R(872,hz-226,12,16,INK,0);R(900,hz-226,12,16,INK,0);
    for(let i=0;i<5;i++){const x=640+i*38,y=hz-40-Math.sin(i)*20;S(`M${x} ${y+40} Q${x+4} ${y+14} ${x+2} ${y}`,'#5A3A22',5);[[-1,0.2],[1,0.2],[-0.7,-0.5],[0.8,-0.5]].forEach(([a,b])=>S(`M${x+2} ${y} Q${x+2+a*14} ${y-12+b*10} ${x+2+a*26} ${y+6+b*14}`,td?'#3F5A44':'#2F7A3A',5))}
    capa(0.45);ctx.fillStyle=gV(hz,pi,td?['#7A5C8C','#3E4A7A']:['#3FA3C9','#1D6E9A']);ctx.fillRect(-300,hz,W+600,pi-hz);
    for(let i=0;i<7;i++)R(sx-40-i*5,hz+12+i*24,80+i*10,7,td?'rgba(255,190,120,0.5)':'rgba(255,240,170,0.45)',0);
    for(let y=hz+30;y<pi;y+=38){let d=`M-300 ${y}`;for(let x=-300;x<=W+300;x+=40)d+=` L${x} ${y+Math.sin(x/55+t*2+y)*5}`;S(d,'rgba(255,255,255,0.3)',4)}
    const bg=(x,y,k,i)=>{ctx.save();ctx.translate(x,y+Math.sin(t*1.8+i)*5);ctx.rotate(Math.sin(t*1.3+i)*0.025);ctx.scale(k,k);
      S('M200 -10 L280 -70',INK,7);F('M-200 -14 L205 -14 L172 60 L-178 60 Z','#5A3A22',7);R(-188,4,368,12,'#E0B04A',0);for(let j=-6;j<=6;j++)R(j*26-6,26,12,12,'#1E1E24',0);
      [-110,10,120].forEach((mx,n)=>{const h=n===1?330:280,w=n===1?72:60;S(`M${mx} -14 L${mx} ${-h-20}`,INK,8);[0,1,2].forEach(q=>{const yy=-h+q*86;F(`M${mx-w} ${yy} Q${mx} ${yy-12} ${mx+w} ${yy} L${mx+w-6} ${yy+68} Q${mx} ${yy+82} ${mx-w+6} ${yy+68} Z`,td?'#F6DCC0':'#FBF7EC',5)})});
      F('M10 -350 L80 -340 L10 -328 Z','#D93A34',4);S('M-178 -14 L-178 -120',INK,6);F('M-178 -120 L-112 -114 L-112 -76 L-178 -80 Z','#D93A34',4);R(-178,-120,28,20,'#2C4A8C',0);
      if(fl){const ph=(t*0.55+rnd(i+7))%1;if(ph<0.4){const g=ph/0.4;if(g<0.25){ctx.fillStyle=`rgba(255,200,80,${1-g*3})`;ctx.beginPath();ctx.arc(-230,30,40*(1-g),0,7);ctx.fill()}ctx.fillStyle=`rgba(235,235,235,${0.85*(1-g)})`;[[0,0,40],[-35,-20,34],[-60,10,30]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(-240+a-g*80,30+b-g*40,r*(0.6+g*1.4),0,7);ctx.fill()})}}
      ctx.restore()};
    capa(0.6);if(fl){[[150,hz+20,0.2],[470,hz+14,0.16],[700,hz+24,0.22],[960,hz+18,0.17],[300,hz+60,0.3],[820,hz+70,0.32],[90,hz+120,0.4],[560,hz+120,0.42],[1000,hz+140,0.44]].forEach(([x,y,k],i)=>bg(x,y,k,i))}
    else{bg(500,hz+18,0.2,1);bg(360,hz+60,0.3,0)}
    capa(1);ctx.fillStyle=gV(985,pi,td?['#C9926A','#A8744F']:['#E6C690','#C9A36B']);ctx.fillRect(-300,985,W+600,pi-985);
    S(`M-300 985 L${W+300} 985`,INK,7);for(let y=1012;y<pi;y+=32)S(`M-300 ${y} L${W+300} ${y}`,'rgba(90,60,30,0.28)',3);
    for(let r=0;r<4;r++)for(let x=-300+(r%2)*45;x<W+300;x+=90)S(`M${x} ${988+r*32} L${x} ${1012+r*32}`,'rgba(90,60,30,0.28)',3);
    F('M770 985 L790 1040 L930 1040 L950 985 Z','#4A3520',5);
    ctx.fillStyle='#2A2A30';ctx.beginPath();ctx.ellipse(860,1012,42,26,0,0,7);ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();C(860,1012,15,'#0E0E12',0);
    F('M800 1040 L920 1040 L935 1095 L785 1095 Z','#8B5A2B',6);C(805,1095,22,'#5A3A22');C(915,1095,22,'#5A3A22');
    const st=td?'#D9A577':'#E8CC98',sd=td?'#B07A52':'#C9A36B';
    F(`M30 ${pi} L30 770 Q125 640 220 770 L220 ${pi} Z`,st,7);F('M30 770 Q125 640 220 770 Z',sd,6);S('M125 668 L125 640',INK,7);C(125,636,10,sd,5);
    ctx.fillStyle='rgba(60,30,10,0.18)';ctx.fillRect(160,775,57,pi-775);R(110,830,30,70,'#1E1E24',0);R(60,950,130,10,sd,4);
    ctx.fillStyle=gV(pi,H,td?['#B9875F','#8E6142']:['#D9B98A','#B8935E']);ctx.fillRect(-300,pi,W+600,H-pi);
    for(let i=-7;i<=7;i++)S(`M${540+i*80} ${pi} L${540+i*170} ${H}`,'rgba(80,50,20,0.25)',4);[1190,1300,1440,1620].forEach(y=>S(`M-300 ${y} L${W+300} ${y}`,'rgba(80,50,20,0.25)',4));
    S(`M-300 ${pi} L${W+300} ${pi}`,INK,7);
    [[950,1150],[994,1150],[1038,1150],[972,1112],[1016,1112],[994,1076]].forEach(([x,y])=>{C(x,y,22,'#26262C',5);C(x-7,y-8,5,'rgba(255,255,255,0.35)',0)});
    capa(0);vin(0.25)}
  const relT=[0.2,1.55,1.8,3.3,4.9,5.15,6.6,8.2,8.45,9.9,11.5,13,13.25,14.7];
  const relI=t=>{let v=0,k=-1;relT.forEach((ti,i)=>{const d=t-ti;if(d>=0&&d<0.6){const a=Math.exp(-d*6)*(d<0.12?(0.7+0.3*Math.abs(Math.sin(d*160))):1);if(a>v){v=a;k=i}}});return [Math.max(0,Math.min(1,v)),k]};
  const relDib=(k,v,xmin,xmax,y0,y1)=>{if(v<0.05||k<0)return;const x=xmin+rnd(k*7+1)*(xmax-xmin),n=9,pts=[[x,y0]];let cx=x;for(let i=1;i<=n;i++){cx+=(rnd(k*13+i)-0.5)*90;pts.push([cx,y0+(y1-y0)*i/n])}
    const p=pts.map((q,i)=>(i?'L':'M')+q[0]+' '+q[1]).join(' ');let br='';for(let b=0;b<2;b++){let [bx,by]=pts[2+b*3],d=`M${bx} ${by}`;for(let j=1;j<4;j++){bx+=(rnd(k*5+b*9+j)*0.6+0.4)*60*(b?1:-1);by+=(y1-y0)/n*0.8;d+=` L${bx} ${by}`}br+=d+' '}
    luz(x,y0+80,700,'210,200,255',0.95*v);S(p+' '+br,`rgba(190,170,255,${0.45*v})`,44);S(p+' '+br,`rgba(230,220,255,${0.7*v})`,18);S(p,`rgba(255,255,255,${v})`,11);S(br,`rgba(255,255,255,${0.9*v})`,6)};
  const nubT=(v,lx,yb)=>{const cs=[[-170,yb-50,270,120],[120,yb-120,290,150],[430,yb-70,310,130],[740,yb-130,310,160],[1020,yb-60,270,120],[260,yb-5,320,90],[650,yb+5,330,90]];
    cs.forEach(([x,y,rx,ry],i)=>{const xx=x+Math.sin(t*0.25+i)*14;E(xx,y,rx,ry,'#29254A');E(xx-rx*0.12,y-ry*0.38,rx*0.68,ry*0.5,'#3A3462');E(xx+rx*0.2,y+ry*0.45,rx*0.75,ry*0.35,'#201C3C')});
    if(v>0){ctx.save();ctx.globalCompositeOperation='lighter';cs.forEach(([x,y,rx,ry])=>{const a=v*Math.max(0,1-Math.abs(x-lx)/760)*0.6;if(a>0.01)E(x,y,rx,ry,`rgba(160,140,255,${a})`)});ctx.restore()}};
  const cieloT=(hz,yb)=>{ctx.fillStyle=gV(-300,hz,['#0A0C24','#1C1942','#3E3062']);ctx.fillRect(-300,-300,W+600,hz+310);
    for(let i=0;i<40;i++){const x=rnd(i+300)*(W+400)-200,y=-250+rnd(i+301)*700,a=0.4+0.5*Math.abs(Math.sin(t*1.5+i));C(x,y,2+rnd(i+302)*2.5,`rgba(255,255,255,${a})`,0)}
    const [v,k]=relI(t),bx=120+rnd(k*7+1)*840;ctx.fillStyle=`rgba(150,140,230,${0.45*v})`;ctx.fillRect(-300,-300,W+600,hz+310);nubT(v,bx,yb);relDib(k,v,120,960,yb-160,hz-6);
    luz(bx,hz,500,'170,150,255',0.25+0.4*v);return v};
  const galeon=(x,y,k,i,lit)=>{ctx.save();ctx.translate(x,y+Math.sin(t*1.5+i)*5);ctx.rotate(Math.sin(t*1.2+i)*0.025);ctx.scale(k,k);
    const H1=lit?'#7A4A28':'#1C1520',H2=lit?'#B8874A':'#2E2436',SA=lit?'#F4F1EA':'#34304C';
    [[-110,300],[20,370],[140,290]].forEach(([mx,h])=>{S(`M${mx} -20 L${mx} ${-h}`,INK,9);[[0.92,0.62],[0.55,0.22]].forEach(([a,b])=>{F(`M${mx-78} ${-h*a} Q${mx} ${-h*a+20} ${mx+78} ${-h*a} L${mx+88} ${-h*b} Q${mx} ${-h*b+26} ${mx-88} ${-h*b} Z`,SA,5);if(lit)S(`M${mx} ${-h*a+8} L${mx} ${-h*b+14} M${mx-60} ${-h*(a+b)/2+12} L${mx+60} ${-h*(a+b)/2+12}`,'#D93A34',9)})});
    F('M20 -370 L80 -356 L20 -342 Z',lit?'#F4F1EA':'#34304C',4);S('M-110 -300 L-240 -40 M140 -290 L250 -50',INK,3);
    F('M-240 -70 L-195 -70 L-185 -20 L190 -20 L255 -55 L225 30 Q185 62 120 64 L-160 64 Q-220 40 -240 -70 Z',H1,6);S('M-205 12 L220 12',H2,8);for(let j=0;j<6;j++)R(-150+j*62,22,18,14,'#0E0A10',0);
    ctx.restore()};
  if(/^palafitos(Tarde|Noche|Piratas)?$/.test(tipo)){const td=tipo==='palafitosTarde',pir=tipo==='palafitosPiratas',nt=pir||tipo==='palafitosNoche',[sx,sy]=FXC.luz,hz=880;let rv=0;const puertas=[];
    capa(0.12);if(nt)rv=cieloT(hz,600);else{ctx.fillStyle=gV(-300,hz,td?['#4E3F7E','#E8747A','#FFC27A']:['#5FB4EC','#B9E2F8','#EAF7FF']);ctx.fillRect(-300,-300,W+600,hz+360);luz(sx,sy,380,'255,230,150',0.6);C(sx,sy,64,td?'#FFB347':'#FFD93D');nube(40+((t*7)%140),300,0.75);if(!td)nube(620+((t*5)%120),470,0.6)}
    capa(0.25);F(`M-300 ${hz+10} L-300 ${hz-40} Q-40 ${hz-90} 200 ${hz-40} Q420 ${hz-75} 640 ${hz-35} Q900 ${hz-85} 1380 ${hz-45} L1380 ${hz+10} Z`,nt?'#2A2844':td?'#7C5A78':'#7FB38A',4);
    for(let i=0;i<16;i++){const x=-260+i*100+rnd(i+3)*50,r=26+rnd(i+5)*22;C(x,hz-28-r*0.4,r,nt?(i%2?'#232238':'#1C1C30'):td?(i%2?'#6B5A70':'#5E4E66'):(i%2?'#5E9A5E':'#4E8A52'),3)}
    ctx.fillStyle=gV(hz,H,nt?['#4A4680','#22264E','#0E1230']:td?['#F0A27A','#9A6488','#4A3E6E']:['#A8DCEB','#5AAFCB','#2F7398']);ctx.fillRect(-300,hz,W+600,H-hz+300);S(`M-300 ${hz} L${W+300} ${hz}`,'rgba(30,30,36,0.35)',3);
    if(nt){const bx=120+rnd(relI(t)[1]*7+1)*840;ctx.fillStyle=`rgba(220,210,255,${0.12+0.5*rv})`;ctx.fillRect(bx-50,hz+4,100,6);ctx.fillRect(bx-90,hz+22,180,5);ctx.fillRect(bx-60,hz+44,120,4)}
    else{ctx.fillStyle=td?'rgba(255,200,120,0.35)':'rgba(255,250,210,0.35)';ctx.fillRect(sx-40,hz+4,80,6);ctx.fillRect(sx-70,hz+22,140,5)}
    for(let i=0;i<50;i++){const x=((rnd(i)*1600+t*(8+rnd(i+2)*10))%1600)-260,y=hz+20+rnd(i+1)*320;S(`M${x} ${y} q20 -7 40 0`,nt?'rgba(200,200,255,0.22)':'rgba(255,255,255,0.45)',4)}
    const pal=(x,y,w,h,k,i,hamaca)=>{const pie=y+70*k,m=Math.sin(t*1.2+i)*2;
      for(let j=0;j<5;j++){const px=x+8*k+j*(w-16*k)/4;R(px-4*k,y,8*k,70*k,'#6B4A2E',2);S(`M${px} ${pie+6} l0 ${26*k}`,'rgba(60,40,30,0.25)',5*k)}
      E(x+w/2,pie+4,w*0.62,8*k,'rgba(20,50,70,0.25)');
      R(x-14*k,y-8*k,w+28*k,14*k,'#8A6440',3);
      R(x,y-h,w,h-8*k,td?'#C99A6A':'#D9B07A',4);for(let j=1;j<7;j++)S(`M${x+j*w/7} ${y-h+4} L${x+j*w/7} ${y-10*k}`,'rgba(90,60,30,0.35)',3);
      R(x+w*0.38,y-h*0.62,w*0.24,h*0.54,'#3A2A20',3);if(nt)puertas.push([x+w*0.38,y-h*0.62,w*0.24,h*0.54]);
      F(`M${x-22*k} ${y-h+4} L${x+w/2} ${y-h-62*k} L${x+w+22*k} ${y-h+4} Z`,td?'#B98A4A':'#D8B45A',4);
      for(let j=0;j<6;j++)S(`M${x-14*k+j*(w+28*k)/5} ${y-h+2} l${(j-2.5)*3} -14`,'rgba(120,85,30,0.5)',3);
      if(hamaca){ctx.save();ctx.translate(m,0);F(`M${x+w+4*k} ${y-h*0.7} Q${x+w+40*k} ${y-h*0.2} ${x+w+76*k} ${y-h*0.7} L${x+w+76*k} ${y-h*0.6} Q${x+w+40*k} ${y-h*0.05} ${x+w+4*k} ${y-h*0.6} Z`,'#D9573F',3);S(`M${x+w+12*k} ${y-h*0.52} Q${x+w+40*k} ${y-h*0.1} ${x+w+68*k} ${y-h*0.52}`,'#F0C94F',4);ctx.restore();R(x+w+72*k,y-h*0.8,6*k,h*0.8,'#6B4A2E',2)}};
    const canoa=(x,y,k,dir,gente,i)=>{const b=Math.sin(t*2+i)*3;ctx.save();ctx.translate(x,y+b);ctx.scale(dir*k,k);
      E(0,26,130,12,'rgba(20,50,70,0.25)');
      for(let g=0;g<gente;g++){const gx=-50+g*80;R(gx-10,-52,20,48,g%2?'#D9573F':'#EFE3C8',3);C(gx,-70,17,'#B8794B',3);F(`M${gx-17} -74 Q${gx} -96 ${gx+17} -74 Z`,'#1F1B24',2);S(`M${gx+6} -36 L${gx+46} 22`,'#6B4A2E',5);E(gx+48,24,8,4,'#6B4A2E')}
      F('M-130 -6 L130 -6 Q118 24 70 26 L-70 26 Q-118 24 -130 -6 Z','#7A4E2E',4);S('M-120 2 L120 2','#A8774A',4);ctx.restore()};
    const barcosP=lit=>{capa(0.5);galeon(330+Math.sin(t*0.3)*10+t*6,1000,0.42,1,lit);capa(0.6);galeon(620+t*9,1060,0.6,2,lit)};
    capa(0.45);[[-160,950,110,56,0.5],[20,945,100,52,0.48],[200,952,110,56,0.5],[560,948,100,52,0.48],[700,950,120,58,0.52],[930,955,110,58,0.52],[1110,960,120,60,0.55]].forEach(([x,y,w,h,k],i)=>pal(x,y,w,h,k,i+10,false));
    if(pir)barcosP(false);else{capa(0.6);canoa(((t*22+700)%1700)-300,1075,0.5,1,2,1)}
    capa(0.7);pal(-60,1010,210,130,0.95,1,true);pal(780,1000,230,140,1,2,false);
    if(!pir){S('M150 1004 L780 994','#8A6440',10);S('M150 1004 L780 994','rgba(255,255,255,0.15)',3);for(let j=0;j<10;j++){const px=170+j*62;R(px-3,1000,6,60,'#6B4A2E',0)}
      capa(0.8);canoa(1350-((t*18+500)%1800),1125,0.62,-1,2,2)}
    capa(1);const py=1150,pb=1440;for(let j=0;j<12;j++){const px=-180+j*130;R(px-9,pb-10,18,120,'#5A3E26',3);E(px,pb+112,22,6,'rgba(20,50,70,0.3)');S(`M${px} ${pb+124} l0 50`,'rgba(60,40,30,0.2)',12)}
    for(let i=0;i<14;i++){const x=((rnd(i+80)*1600+t*12)%1600)-260,y=pb+40+rnd(i+81)*400;S(`M${x} ${y} q30 -10 60 0`,nt?'rgba(200,200,255,0.25)':'rgba(255,255,255,0.4)',5)}
    ctx.fillStyle=gV(py,pb,td?['#A8774A','#7E5634']:['#C29560','#946A40']);ctx.fillRect(-300,py,W+600,pb-py);S(`M-300 ${py} L${W+300} ${py}`,INK,6);R(-300,pb,W+600,26,td?'#6E4A2E':'#7E5634',5);
    for(let y=py+40,g=40;y<pb;g*=1.16,y+=g)S(`M-300 ${y} L${W+300} ${y}`,'rgba(60,35,20,0.45)',3);
    for(let i=0;i<18;i++){const x=-200+i*90+rnd(i+40)*30;S(`M${x} ${py+10} L${(x-540)*1.25+540} ${pb}`,'rgba(60,35,20,0.18)',2)}
    for(let i=0;i<10;i++){const x=rnd(i+60)*(W+200)-100,y=py+30+rnd(i+61)*(pb-py-50);E(x,y,14+rnd(i)*10,4,'rgba(60,35,20,0.3)')}
    if(nt){ctx.setTransform(T0);ctx.fillStyle='rgba(14,16,48,0.5)';ctx.fillRect(-300,hz-130,W+600,H+300);ctx.fillStyle=`rgba(190,185,255,${0.3*rv})`;ctx.fillRect(-300,hz-130,W+600,H+300);
      capa(0.45);puertas.slice(0,7).forEach(([x,y,w,h])=>{R(x,y,w,h,'#FFB347',2);luz(x+w/2,y+h/2,60,'255,180,80',0.5)});capa(0.7);puertas.slice(7).forEach(([x,y,w,h])=>{R(x,y,w,h,'#FFB347',3);luz(x+w/2,y+h/2,140,'255,180,80',0.55)});
      if(pir&&rv>0.05){ctx.save();ctx.globalAlpha=rv;barcosP(true);ctx.restore()}}
    capa(0);vin(nt?0.4:0.25)}
  if(tipo==='cubierta'){const hz=900;let rv=0;
    capa(0.12);rv=cieloT(hz,560);
    capa(0.3);ctx.fillStyle=gV(hz,1100,['#3E3A70','#141A3C']);ctx.fillRect(-300,hz,W+600,400);S(`M-300 ${hz} L${W+300} ${hz}`,'rgba(0,0,0,0.4)',3);
    F(`M-300 ${hz+4} L-300 ${hz-22} Q100 ${hz-40} 400 ${hz-20} Q700 ${hz-36} 1380 ${hz-18} L1380 ${hz+4} Z`,'#1C1A30',3);
    for(let i=0;i<22;i++){const x=-200+rnd(i+400)*1400,a=0.6+0.4*Math.sin(t*3+i);C(x,hz-10-rnd(i+401)*10,3,`rgba(255,200,110,${a})`,0);luz(x,hz-10,18,'255,190,90',0.3)}
    for(let i=0;i<30;i++){const x=((rnd(i)*1600+t*(10+rnd(i+2)*8))%1600)-260,y=hz+20+rnd(i+1)*170;S(`M${x} ${y} q20 -7 40 0`,`rgba(200,200,255,${0.18+0.3*rv})`,4)}
    capa(1);const ry=1040,py=1150;
    ctx.fillStyle=gV(py,H+300,['#6E4A2E','#3E2818']);ctx.fillRect(-300,py,W+600,H+300);for(let y=py+30,g=30;y<H+200;g*=1.18,y+=g)S(`M-300 ${y} L${W+300} ${y}`,'rgba(20,10,5,0.4)',3);
    for(let i=0;i<22;i++){const x=-300+i*80;S(`M${x} ${py} L${(x-540)*1.6+540} ${H+300}`,'rgba(20,10,5,0.22)',3)}
    R(-300,ry,W+600,22,'#7A5232',5);R(-300,py-14,W+600,20,'#5A3A22',5);for(let i=0;i<20;i++){const x=-280+i*80;F(`M${x-9} ${ry+22} Q${x-14} ${ry+60} ${x-8} ${py-14} L${x+8} ${py-14} Q${x+14} ${ry+60} ${x+9} ${ry+22} Z`,'#8A6440',3)}
    R(930,-300,46,py+300,'#5A3A22',6);S('M953 -300 L953 1150','rgba(255,255,255,0.12)',6);S('M953 200 L540 1040 M953 260 L640 1040 M953 320 L740 1040','rgba(30,20,15,0.8)',4);
    F('M820 -300 L1380 -300 L1380 150 Q1120 190 820 150 Z','#3A3650',6);S('M820 150 Q1120 190 1380 150','rgba(255,255,255,0.15)',4);
    const sw=Math.sin(t*1.6)*6;S(`M880 640 L${880+sw} 700`,INK,4);R(856+sw,700,48,64,'#3A2A20',4);R(864+sw,710,32,44,'#FFC24A',0);luz(880+sw,732,260,'255,180,80',0.55);
    E(130,1170,70,20,'rgba(0,0,0,0.35)');R(70,1050,120,120,'#8A5A32',5);S('M70 1080 L190 1080 M70 1140 L190 1140','#3A2A20',6);
    E(760,1250,90,26,'#B8955A');E(760,1244,62,17,'#8A6A3A');E(760,1240,30,8,'#B8955A');
    ctx.setTransform(T0);ctx.fillStyle=`rgba(190,185,255,${0.22*rv})`;ctx.fillRect(-300,-300,W+600,H+600);
    capa(0);vin(0.4)}
  if(tipo==='sanJuan'){const hz=980;
    capa(0.12);ctx.fillStyle=gV(-300,hz,['#0E0C26','#3A2244','#B4503A']);ctx.fillRect(-300,-300,W+600,hz+310);
    for(let i=0;i<30;i++){const x=rnd(i+500)*(W+400)-200,y=-250+rnd(i+501)*600;C(x,y,2+rnd(i+502)*2,`rgba(255,255,255,${0.3+0.5*Math.abs(Math.sin(t*1.4+i))})`,0)}
    C(170,180,46,'#F4F1EA',5);luz(170,180,200,'220,220,255',0.35);
    luz(820,900,620,'255,140,60',0.45+0.08*Math.sin(t*9));
    capa(0.3);ctx.fillStyle=gV(hz,H,['#6A3A40','#2A1C34','#0E1028']);ctx.fillRect(-300,hz,W+600,H-hz+300);S(`M-300 ${hz} L${W+300} ${hz}`,'rgba(0,0,0,0.4)',3);
    for(let i=0;i<14;i++){const x=600+rnd(i+520)*460,y=hz+20+rnd(i+521)*260,w=40+rnd(i+522)*80;ctx.fillStyle=`rgba(255,170,70,${0.25+0.2*Math.sin(t*7+i)})`;ctx.fillRect(x-w/2,y,w,5)}
    for(let i=0;i<30;i++){const x=((rnd(i)*1600+t*(8+rnd(i+2)*8))%1600)-260,y=hz+20+rnd(i+1)*300;S(`M${x} ${y} q20 -7 40 0`,'rgba(255,200,170,0.18)',4)}
    const fuego=(x,y,w,h,i)=>{for(let j=0;j<5;j++){const fx=x-w/2+j*w/4,fh=h*(0.6+0.4*Math.abs(Math.sin(t*7+j*1.7+i))),sw=Math.sin(t*9+j)*10;F(`M${fx-26} ${y} Q${fx-20+sw} ${y-fh*0.6} ${fx+sw*1.5} ${y-fh} Q${fx+22+sw} ${y-fh*0.5} ${fx+26} ${y} Z`,j%2?'#FF8C2E':'#FF5A2A',3);F(`M${fx-12} ${y} Q${fx+sw} ${y-fh*0.55} ${fx+12} ${y} Z`,'#FFD93D',0)}};
    const humo=(x,y,i)=>{for(let j=0;j<7;j++){const u=(t*0.35+j/7+i*0.13)%1;ctx.fillStyle=`rgba(70,60,70,${0.55*(1-u)})`;ctx.beginPath();ctx.arc(x+Math.sin(u*4+i)*40+u*90,y-u*620,40+u*90,0,7);ctx.fill()}};
    capa(0.45);humo(1040,820,2);galeon(1040,1010,0.42,3,true);fuego(1040,990,90,70,3);
    capa(0.55);humo(640,800,1);galeon(640,1040,0.55,1,true);fuego(600,1015,110,90,1);fuego(660,840,60,70,5);
    capa(0.65);humo(880,860,0);galeon(880,1095,0.7,2,true);fuego(830,1070,130,110,2);fuego(900,880,70,80,4);
    capa(0.7);const wy=900;F(`M-300 ${wy} L330 ${wy} L370 ${hz+40} L430 1200 L-300 1200 Z`,'#B89A6A',6);for(let y=wy+40;y<1200;y+=46)S(`M-300 ${y} L${330+(y-wy)*0.2} ${y}`,'rgba(90,60,30,0.35)',3);
    for(let x=-280;x<330;x+=70)R(x,wy-40,44,42,'#C8AA78',5);
    F(`M270 ${wy-10} L370 ${wy-10} L370 ${wy-130} Q320 ${wy-200} 270 ${wy-130} Z`,'#D8BA88',6);R(298,wy-110,44,56,'#3A2A20',4);C(320,wy-200,10,'#B89A6A',4);
    
    R(60,wy-58,110,22,'#2A2A30',4);C(70,wy-36,16,'#3A2A20',4);
    capa(1);const py=1150;ctx.fillStyle=gV(py,H+300,['#8A7458','#4A3A2C']);ctx.fillRect(-300,py,W+600,H+300);S(`M-300 ${py} L${W+300} ${py}`,INK,6);
    for(let i=0;i<20;i++){const x=-300+i*90;S(`M${x} ${py} L${(x-540)*1.5+540} ${H+300}`,'rgba(30,20,10,0.25)',3)}for(let y=py+40,g=40;y<H+200;g*=1.2,y+=g)S(`M-300 ${y} L${W+300} ${y}`,'rgba(30,20,10,0.3)',3);
    ctx.setTransform(T0);ctx.fillStyle='rgba(255,120,50,0.08)';ctx.fillRect(-300,-300,W+600,H+600);
    capa(0);vin(0.35)}
  if(/^guatavita(Ceremonia|Corte|Derrumbe|Tarde)?$/.test(tipo)){const td=tipo==='guatavitaTarde',cer=tipo==='guatavitaCeremonia',cor=tipo==='guatavitaCorte',der=tipo==='guatavitaDerrumbe',[sx,sy]=FXC.luz,hz=700;
    capa(0.12);ctx.fillStyle=gV(-300,hz+120,td?['#4E3F7E','#E8747A','#FFC27A']:cer?['#62AEE6','#C9E4F2','#FBE3B8']:['#5FB4EC','#B9E2F8','#EAF7FF']);ctx.fillRect(-300,-300,W+600,hz+500);
    luz(sx,sy,380,'255,230,150',0.6);C(sx,sy,62,td?'#FFB347':'#FFD93D');nube(sx<W/2?560+((t*6)%140):40+((t*7)%140),340,0.7);if(!td)nube(sx<W/2?820:620+((t*5)%100),520,0.5);
    capa(0.25);F(`M-300 ${hz+60} L-300 ${hz-70} Q-120 ${hz-190} 80 ${hz-110} Q260 ${hz-210} 470 ${hz-100} Q700 ${hz-220} 900 ${hz-120} Q1100 ${hz-200} 1380 ${hz-90} L1380 ${hz+60} Z`,td?'#7C5A78':'#93AFC0',4);
    capa(0.4);const rim=`M-300 ${hz+50} Q-100 ${hz-40} 120 ${hz-10} Q320 ${hz-60} 540 ${hz-30} Q760 ${hz-70} 960 ${hz-15} Q1160 ${hz-50} 1380 ${hz+40}`;
    F(`${rim} L1380 1080 L-300 1080 Z`,td?'#6E7A4E':'#6FA05A',5);
    ctx.fillStyle=gV(hz,1000,['rgba(20,50,30,0)','rgba(20,50,30,0.4)']);ctx.fill(new Path2D(`${rim} L1380 1080 L-300 1080 Z`));
    for(let i=0;i<70;i++){const x=-260+rnd(i+200)*1600,y=hz+15+rnd(i+201)*200;C(x,y,7+rnd(i+202)*10,td?(i%2?'#5A6440':'#4E5838'):(i%2?'#4F8A48':'#5E9A50'),2)}
    const lx=540,ly=905,lrx=490,lry=128;
    if(cor||der||td){const sc=td?'#7E8A4E':'#9A6B40';F('M772 668 L842 815 L872 815 L946 676 Z',sc,5);
      if(!td){S('M800 700 L850 800 M920 700 L866 800','rgba(70,40,20,0.45)',5);for(let i=0;i<6;i++)S(`M${790+i*28} ${690+rnd(i+30)*40} l14 6`,'rgba(70,40,20,0.35)',4)}
      else for(let i=0;i<8;i++)S(`M${790+i*20} ${700+rnd(i+31)*90} l-4 -16`,'#5E7A3E',4);
      if(cor)for(let i=0;i<3;i++){const wx=[812,858,906][i],wy=[738,782,742][i],sw=Math.sin(t*5+i*2);C(wx,wy-34,8,'#B8794B',2.5);S(`M${wx} ${wy-26} L${wx} ${wy}`,'#EFE3C8',8);S(`M${wx} ${wy} l-6 14 M${wx} ${wy} l6 14`,INK,4);S(`M${wx} ${wy-20} L${wx+14*sw} ${wy-36}`,INK,4);S(`M${wx+14*sw-8} ${wy-42} l16 8`,'#7A7A80',5)}
      if(der){F('M800 700 Q840 760 820 815 L890 815 Q900 740 925 700 Q870 730 800 700 Z','#7A5230',5);
        for(let i=0;i<9;i++){const u=(t*0.8+i/9)%1,px=800+rnd(i+40)*130+u*10,py=660+u*170;F(`M${px-10} ${py} L${px} ${py-12} L${px+12} ${py-2} L${px+4} ${py+10} Z`,i%2?'#8A5E36':'#6E4A2A',3)}
        for(let i=0;i<5;i++){const u=(t*0.5+i/5)%1;ctx.fillStyle=`rgba(200,175,140,${0.45*(1-u)})`;ctx.beginPath();ctx.arc(830+i*22+Math.sin(t+i)*10,780-u*140,20+u*50,0,7);ctx.fill()}}}
    capa(0.55);const nv=cor?0.7:der?Math.min(0.96,0.7+0.07*t):1;
    if(nv<1){E(lx,ly,lrx,lry,'#7A5A36');ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.beginPath();ctx.ellipse(lx,ly,lrx,lry,0,0,7);ctx.stroke();
      for(let i=0;i<14;i++){const a=rnd(i+50)*6.28,rr=0.78+rnd(i+51)*0.18;S(`M${lx+Math.cos(a)*lrx*rr} ${ly+Math.sin(a)*lry*rr} l${12+rnd(i)*14} ${4}`,'rgba(50,30,15,0.5)',4)}
      if(cor){[[220,880],[860,930],[330,975]].forEach(([px,py],i)=>{const a=Math.max(0,Math.sin(t*3+i*2));C(px,py,6,'#F2C230',2.5);if(a>0.3){ctx.fillStyle=`rgba(255,250,200,${a})`;ctx.beginPath();ctx.arc(px+4,py-4,3+a*4,0,7);ctx.fill()}})}}
    const wy=ly+(1-nv)*lry*0.35;ctx.fillStyle=gV(wy-lry*nv,wy+lry*nv,td?['#4A7A70','#2A4E58']:['#45B892','#1F7A64']);ctx.beginPath();ctx.ellipse(lx,wy,lrx*nv,lry*nv,0,0,7);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();
    ctx.save();ctx.beginPath();ctx.ellipse(lx,wy,lrx*nv,lry*nv,0,0,7);ctx.clip();
    for(let i=0;i<26;i++){const x=((rnd(i+60)*1100+t*(6+rnd(i+61)*8))%1100)-10,y=wy-lry*0.8+rnd(i+62)*lry*1.6;S(`M${x} ${y} q18 -6 36 0`,'rgba(255,255,255,0.35)',4)}
    ctx.fillStyle=td?'rgba(255,190,120,0.35)':'rgba(255,255,230,0.3)';ctx.fillRect(sx-60,wy-40,120,7);ctx.fillRect(sx-90,wy-10,180,6);ctx.restore();
    if(cer){for(let i=0;i<9;i++){const a=Math.PI*(1.06+i*0.11),fx=lx+Math.cos(a)*(lrx+30),fy=ly+Math.sin(a)*(lry+34),fl=Math.sin(t*9+i*3)*4;
        S(`M${fx-10} ${fy+6} L${fx+10} ${fy+6}`,'#5A3A22',6);F(`M${fx-11} ${fy+4} Q${fx-12} ${fy-14} ${fx+fl} ${fy-30} Q${fx+12} ${fy-14} ${fx+11} ${fy+4} Z`,'#FF8C2A',3);F(`M${fx-5} ${fy+3} Q${fx} ${fy-10} ${fx+fl*0.5} ${fy-18} Q${fx+6} ${fy-8} ${fx+5} ${fy+3} Z`,'#FFE066',0);
        for(let j=0;j<2;j++){const u=(t*0.35+j/2+i*0.13)%1;ctx.fillStyle=`rgba(235,235,235,${0.35*(1-u)})`;ctx.beginPath();ctx.arc(fx+Math.sin(t+i+j)*10,fy-40-u*150,10+u*22,0,7);ctx.fill()}}
      for(let i=0;i<34;i++){const a=Math.PI*(1.02+i*0.028),px=lx+Math.cos(a)*(lrx+14+(i%3)*12),py=ly+Math.sin(a)*(lry+16+(i%3)*12);if(i%4===1)continue;R(px-4,py-2,8,12,['#D9573F','#EFE3C8','#F0C94F'][i%3],1.5);C(px,py-7,5,'#B8794B',1.5)}
      dibBalsaMuisca(ctx,lx+Math.sin(t*0.4)*10,ly+6,0.5,false,t,true)}
    capa(0.8);ctx.fillStyle=gV(1030,1200,td?['#8A8A52','#6E7440']:['#9CC56E','#7FAE58']);ctx.beginPath();ctx.moveTo(-300,1045);ctx.quadraticCurveTo(540,1000,1380,1045);ctx.lineTo(1380,1200);ctx.lineTo(-300,1200);ctx.fill();S('M-300 1045 Q540 1000 1380 1045',INK,5);
    const frai=(x,y,k,i)=>{const b=Math.sin(t*1.5+i)*2;E(x,y+2,26*k,6*k,'rgba(0,0,0,0.2)');F(`M${x-15*k} ${y} L${x-17*k} ${y-104*k} Q${x} ${y-114*k} ${x+17*k} ${y-104*k} L${x+15*k} ${y} Z`,'#8A7458',3);
      for(let j=0;j<5;j++)S(`M${x-15*k} ${y-(14+j*20)*k} q${15*k} ${8*k} ${30*k} 0`,'rgba(70,50,30,0.5)',3);
      for(const j of [-4,4,-3,3,-2,2,-1,1,0])F(`M${x-6*k} ${y-106*k} Q${x+j*9*k-8*k+b} ${y-(150-Math.abs(j)*4)*k} ${x+j*13*k+b} ${y-(178-Math.abs(j)*9)*k} Q${x+j*9*k+8*k+b} ${y-(150-Math.abs(j)*4)*k} ${x+6*k} ${y-106*k} Z`,Math.abs(j)%2?'#A9B79A':'#C4CFB4',2.5);
      [[-22,-196],[20,-200]].forEach(([a,c2])=>{S(`M${x+a*0.4*k+b} ${y-170*k} L${x+a*k+b} ${y+c2*k}`,'#6E8A50',3);C(x+a*k+b,y+c2*k,8*k,'#F0C94F',2)})};
    capa(0.9);[[90,1100,0.6,1],[1000,1095,0.55,2],[300,1070,0.4,3],[780,1068,0.4,4]].forEach(([x,y,k,i])=>frai(x,y,k,i));
    capa(1);ctx.fillStyle=gV(1150,H,td?['#7E8448','#5C6236']:['#8DBA62','#5E8E40']);ctx.fillRect(-300,1150,W+600,H-1150+300);S(`M-300 1150 L${W+300} 1150`,INK,6);
    ctx.fillStyle=gV(1120,1160,td?['#7E8448','#7E8448']:['#8DBA62','#8DBA62']);ctx.fillRect(-300,1150,W+600,0);
    for(let i=0;i<40;i++){const x=rnd(i+90)*(W+300)-150,y=1170+Math.pow(rnd(i+91),0.8)*700,r=4+(y-1150)/90;S(`M${x} ${y} l-${r} -${r*2.2} M${x} ${y} l0 -${r*2.6} M${x} ${y} l${r} -${r*2.2}`,td?'rgba(60,60,30,0.45)':'rgba(40,80,30,0.45)',3)}
    [[60,1370,1.2,5],[1010,1420,1.25,6],[150,1800,1.4,7],[960,1840,1.5,8]].forEach(([x,y,k,i])=>frai(x,y,k,i));
    capa(0);vin(0.25)}
  if(tipo==='cueva'){const [sx,sy]=FXC.luz;
    capa(0.12);ctx.fillStyle=gV(-300,H,['#241E1A','#3A302A','#1C1816']);ctx.fillRect(-300,-300,W+600,H+600);
    ctx.fillStyle=gV(sy-150,sy+60,['#8CC8EC','#D8F0F8']);ctx.fill(new Path2D(`M${sx-150} ${sy+40} Q${sx-140} ${sy-130} ${sx} ${sy-150} Q${sx+150} ${sy-130} ${sx+150} ${sy+30} Q${sx} ${sy+90} ${sx-150} ${sy+40} Z`));
    F(`M${sx-150} ${sy+40} Q${sx-60} ${sy-20} ${sx+10} ${sy+20} Q${sx+90} ${sy-10} ${sx+150} ${sy+30} Q${sx} ${sy+90} ${sx-150} ${sy+40} Z`,'#5E8E4A',0);
    for(let i=0;i<6;i++)C(sx-120+i*48,sy+20-rnd(i+5)*30,18+rnd(i+6)*10,i%2?'#4F8A48':'#6FA05A',0);
    ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.stroke(new Path2D(`M${sx-150} ${sy+40} Q${sx-140} ${sy-130} ${sx} ${sy-150} Q${sx+150} ${sy-130} ${sx+150} ${sy+30}`));
    luz(sx,sy,460,'255,240,200',0.45);
    capa(0.4);for(let i=0;i<9;i++){const x=-200+i*170+rnd(i+7)*60;F(`M${x} -300 L${x+90} -300 L${x+50} ${-40+rnd(i+8)*260} Z`,i%2?'#4A3E34':'#3E342C',4)}
    F('M-300 300 Q-40 500 40 900 Q60 1100 -300 1200 Z','#4A3E34',6);
    capa(0.7);F('M-300 1180 Q120 1000 170 640 Q190 360 -300 260 Z','#3A3029',6);F('M1380 1240 Q1080 1100 1060 860 Q1080 760 1380 700 Z','#3A3029',6);
    for(let i=0;i<12;i++){const x=rnd(i+20)*1100,y=200+rnd(i+21)*900;S(`M${x} ${y} l${20+rnd(i)*30} ${10}`,'rgba(0,0,0,0.3)',4)}
    capa(1);ctx.fillStyle=gV(1150,H,['#5A4C40','#3A3029']);ctx.fillRect(-300,1150,W+600,H-1150+300);S(`M-300 1150 L${W+300} 1150`,INK,6);
    for(let i=0;i<24;i++){const x=rnd(i+30)*(W+200)-100,y=1180+Math.pow(rnd(i+31),0.8)*700,r=8+(y-1150)/40;F(`M${x-r} ${y} Q${x-r*0.8} ${y-r} ${x} ${y-r*1.1} Q${x+r*0.9} ${y-r} ${x+r} ${y} Z`,i%2?'#6A5A4C':'#5A4C40',3)}
    // vasija de barro rota
    const vx=690,vy=1236;E(vx,vy+6,90,14,'rgba(0,0,0,0.35)');F(`M${vx-70} ${vy} Q${vx-90} ${vy-80} ${vx-40} ${vy-120} L${vx-30} ${vy-150} L${vx+20} ${vy-150} L${vx+10} ${vy-110} L${vx+30} ${vy-90} L${vx+50} ${vy-60} Q${vx+75} ${vy-20} ${vx+60} ${vy} Z`,'#B5653A',5);
    S(`M${vx-74} ${vy-60} Q${vx-10} ${vy-40} ${vx+48} ${vy-58}`,'#E2B07A',5);S(`M${vx-30} ${vy-150} L${vx+20} ${vy-150}`,INK,8);F(`M${vx+80} ${vy} L${vx+130} ${vy-8} L${vx+120} ${vy-40} L${vx+90} ${vy-30} Z`,'#A85A30',4);
    const g=ctx.createRadialGradient(540,1000,0,540,1000,420);g.addColorStop(0,'rgba(255,210,90,0.22)');g.addColorStop(1,'rgba(255,210,90,0)');ctx.fillStyle=g;ctx.fillRect(120,580,840,840);
    capa(0);vin(0.4)}
  if(tipo==='iran'){
    capa(0.12);ctx.fillStyle=gV(0,1100,['#78C2EE','#CFE9F5','#FBE6C0']);ctx.fillRect(-200,0,W+400,1100);luz(900,560,380,'255,230,150',0.55);C(900,560,66,'#FFD93D');nube(40+((t*8)%150),300,0.7);
    capa(0.25);F('M-200 960 L-60 620 L80 760 L260 520 L430 760 L560 640 L720 830 L880 560 L1060 780 L1280 600 L1280 1000 L-200 1000 Z','#B78466',5);
    [[260,520],[880,560]].forEach(([x,y])=>F(`M${x} ${y} L${x-48} ${y+62} Q${x} ${y+48} ${x+46} ${y+60} Z`,'#F4F1EA',4));
    for(let i=0;i<7;i++){const x=-120+i*200;S(`M${x} 980 L${x+70} 820`,'rgba(30,30,36,0.12)',5)}
    capa(0.45);F('M-200 1050 Q60 930 340 1010 Q620 930 900 1000 Q1100 950 1280 1010 L1280 1130 L-200 1130 Z','#D2A26C',5);
    capa(0.65);const casa=(x,w,h,i)=>{const y=1110-h;E(x+w/2,1112,w*0.6,14,'rgba(0,0,0,0.15)');R(x,y,w,h,'#D9A86C');R(x+w*0.72,y+3,w*0.28-3,h-6,'rgba(0,0,0,0.12)',0);
      R(x-8,y-14,w+16,18,'#C08A55',5);for(let j=0;j<5;j++)C(x+8+j*(w-16)/4,y+4,5,'#7A4A28',3);
      F(`M${x+w*0.38} ${1110} L${x+w*0.38} ${y+h*0.45} Q${x+w*0.5} ${y+h*0.3} ${x+w*0.62} ${y+h*0.45} L${x+w*0.62} 1110 Z`,'#5A3E2B',4);
      R(x+w*0.1,y+h*0.25,w*0.16,w*0.14,'#3A2A20',4)};
    casa(-40,230,190,0);casa(210,150,140,1);casa(800,200,170,2);casa(1010,180,210,3);
    [[160,1110],[990,1112]].forEach(([x,y])=>{for(let j=-3;j<=3;j++)S(`M${x} ${y} L${x+j*14} ${y-40-Math.abs(3-Math.abs(j))*8}`,'#7C8A3A',5)});
    capa(1);ctx.fillStyle=gV(1100,H,['#E6C590','#B98F58']);ctx.fillRect(-200,1100,W+400,H-1100);S(`M-200 1100 L${W+200} 1100`,INK,6);
    F('M440 1100 L640 1100 Q760 1500 980 1920 L100 1920 Q320 1500 440 1100 Z','#EBD3A6',0);
    for(let i=0;i<40;i++){const x=rnd(i+50)*(W+300)-150,y=1140+Math.pow(rnd(i+51),0.8)*760,r=5+(y-1100)/70;E(x,y,r*1.6,r*0.8,'rgba(120,85,45,0.35)')}
    capa(0);vin(0.25)}
  if(/^(faisanes|islaFaisanes)(Tarde)?$/.test(tipo)){const td=tipo.endsWith('Tarde'),isla=tipo.startsWith('isla'),[sx,sy]=FXC.luz,hz=860;
    capa(0.12);ctx.fillStyle=gV(0,hz,td?['#5B4A8A','#E8747A','#FFC27A']:['#69BDF0','#BFE6FA','#EAF7FF']);ctx.fillRect(-300,0,W+600,hz+60);luz(sx,sy,360,'255,230,150',0.6);C(sx,sy,66,td?'#FFB347':'#FFD93D');nube(60+((t*8)%140),460,0.7);if(!td)nube(520+((t*5)%120),620,0.5);
    capa(0.25);F(`M-300 ${hz} L-300 740 Q-60 640 180 750 Q380 690 560 790 Q760 680 980 740 Q1160 660 1380 730 L1380 ${hz} Z`,td?'#7C5A78':'#8DBF9A',4);
    const casa=(x,y,w,h,techo)=>{R(x,y-h,w,h,td?'#E8C9A8':'#FBF3E4',4);F(`M${x-10} ${y-h} L${x+w/2} ${y-h-46} L${x+w+10} ${y-h} Z`,techo,4);R(x+w*0.18,y-h+18,18,22,td?'#FFD27A':'#6B8FB5',3);R(x+w*0.62,y-h+18,18,22,td?'#FFD27A':'#6B8FB5',3)};
    capa(0.4);[[-130,90],[-20,70],[80,100]].forEach(([x,h],i)=>casa(x,880,80,h,i%2?'#B5473A':'#C8643C'));[[920,100],[1030,70],[1130,90]].forEach(([x,h],i)=>casa(x,880,80,h,i%2?'#5A6C8A':'#6E7F9E'));
    R(-300,874,500,24,td?'#8A6A58':'#B9A184',4);R(890,874,500,24,td?'#8A6A58':'#B9A184',4);
    ctx.fillStyle=gV(890,H,td?['#E58C74','#8A5C86','#3E3A66']:['#9FD8E8','#4FA8C9','#2C6E96']);ctx.fillRect(-300,895,W+600,H-895);
    for(let i=0;i<46;i++){const x=((rnd(i)*1500+t*(10+rnd(i+2)*14))%1500)-200,y=915+rnd(i+1)*(isla?200:270);S(`M${x} ${y} q20 -7 40 0`,'rgba(255,255,255,0.45)',4)}
    const arbol=(x,y,k,i)=>{R(x-7*k,y-60*k,14*k,60*k,'#7A4E2E',3);const o=Math.sin(t*1.4+i)*3,v=td?['#4E6B45','#62804E']:['#4E9A4F','#6BBF5E'];C(x+o,y-95*k,52*k,v[i%2],4);C(x-34*k+o,y-65*k,34*k,v[(i+1)%2],4);C(x+36*k+o,y-68*k,36*k,v[0],4)};
    const monol=(x,y,k)=>{E(x,y,70*k,12*k,'rgba(0,0,0,0.2)');R(x-52*k,y-26*k,104*k,26*k,'#B8B2A6',4);F(`M${x-34*k} ${y-26*k} L${x-24*k} ${y-190*k} L${x} ${y-216*k} L${x+24*k} ${y-190*k} L${x+34*k} ${y-26*k} Z`,'#D6D0C4',5);R(x-18*k,y-130*k,36*k,52*k,'#A8A296',3);S(`M${x-10*k} ${y-116*k} L${x+10*k} ${y-116*k} M${x-10*k} ${y-104*k} L${x+10*k} ${y-104*k} M${x-10*k} ${y-92*k} L${x+10*k} ${y-92*k}`,INK,2)};
    if(!isla){
      const bandera2=(x,y,franjas,vert)=>{S(`M${x} ${y} L${x} ${y+430}`,INK,8);let a=0;franjas.forEach(([cl,f])=>{if(vert)R(x+4+a*120,y,f*120,78,cl,0);else R(x+4,y+a*78,120,f*78,cl,0);a+=f});ctx.lineWidth=4;ctx.strokeStyle=INK;ctx.strokeRect(x+4,y,120,78)};
      capa(1);const orilla='M45 1215 Q130 1095 540 1085 Q950 1095 1035 1215 Q1050 1370 800 1425 Q540 1465 280 1425 Q30 1370 45 1215 Z';ctx.save();ctx.translate(540,0);ctx.scale(0.9,1);ctx.translate(-540,0);
      E(540,1385,540,95,'rgba(20,50,70,0.28)');ctx.save();ctx.translate(0,34);F(orilla,td?'#6A4C3A':'#9C7A50',5);ctx.restore();F(orilla,td?'#7E8C52':'#93C463',6);
      F('M470 1170 Q540 1155 610 1170 Q700 1300 640 1445 Q540 1455 440 1445 Q380 1300 470 1170 Z',td?'#B8946A':'#DEC594',0);
      [[250,1115,3.2],[110,1180,3.8],[860,1112,3.1],[985,1185,3.8]].forEach(([x,y,k],i)=>arbol(x,y,k,i));monol(540,1130,1.15);
      bandera2(215,690,[['#C60B1E',0.25],['#FFC400',0.5],['#C60B1E',0.25]],0);bandera2(745,690,[['#1F4E9B',1/3],['#FFFFFF',1/3],['#D8343F',1/3]],1);

      for(let i=0;i<34;i++){const x=110+rnd(i+30)*860,y=1200+rnd(i+31)*180;S(`M${x} ${y} l-6 -16 M${x} ${y} l7 -18`,td?'#55633A':'#5E8F3E',4)}
      ctx.restore();
      for(let i=0;i<22;i++){const x=((rnd(i+90)*1400+t*14)%1400)-150,y=1510+rnd(i+91)*390;S(`M${x} ${y} q30 -10 60 0`,'rgba(255,255,255,0.35)',5)}}
    else{
      capa(0.65);[[270,1105,3.1],[-20,1140,4.3],[130,1125,3.7],[1010,1120,3.7],[1160,1145,4.3]].forEach(([x,y,k],i)=>arbol(x,y,k,i));monol(820,1135,1.35);
      capa(1);ctx.fillStyle=gV(1120,H,td?['#7E8C52','#3F4A30']:['#93C463','#56803C']);ctx.fillRect(-300,1120,W+600,H-1120);S(`M-300 1120 L${W+300} 1120`,INK,6);
      F('M470 1120 L610 1120 Q700 1500 900 1920 L180 1920 Q380 1500 470 1120 Z',td?'#B8946A':'#DEC594',0);
      for(let i=0;i<60;i++){const x=rnd(i+70)*(W+300)-150,y=1150+rnd(i+71)*740;S(`M${x} ${y} l-6 -16 M${x} ${y} l7 -18`,td?'#55633A':'#5E8F3E',4)}}
    capa(0);vin(0.25)}
  if(/^canal(Tarde)?$/.test(tipo)||tipo==='tulipanes'){const td=tipo==='canalTarde',campo=tipo==='tulipanes',[sx,sy]=FXC.luz,hz=campo?900:1010;
    capa(0.12);ctx.fillStyle=gV(0,hz,td?['#5B4A8A','#E8747A','#FFC27A']:['#69BDF0','#BFE6FA','#EAF7FF']);ctx.fillRect(-300,0,W+600,hz+60);luz(sx,sy,360,'255,230,150',0.6);C(sx,sy,64,td?'#FFB347':'#FFD93D');nube(30+((t*8)%130),330,0.75);nube(660+((t*5)%110),560,0.5);
    capa(0.25);F(`M-300 ${hz+20} L-300 ${hz-60} Q0 ${hz-110} 250 ${hz-55} Q500 ${hz-100} 760 ${hz-50} Q1050 ${hz-110} 1380 ${hz-70} L1380 ${hz+20} Z`,td?'#7C5A78':'#8DBF9A',4);
    const molino=(x,y,k)=>{F(`M${x-95*k} ${y} L${x-55*k} ${y-330*k} L${x+55*k} ${y-330*k} L${x+95*k} ${y} Z`,td?'#8A5A50':'#A8684A',5);F(`M${x-68*k} ${y-326*k} Q${x} ${y-430*k} ${x+68*k} ${y-326*k} Z`,'#5A3E2B',5);
      F(`M${x-20*k} ${y} V${y-60*k} Q${x} ${y-85*k} ${x+20*k} ${y-60*k} V${y} Z`,'#4A2E1A',4);[150,235].forEach(h=>R(x-13*k,y-h*k,26*k,34*k,td?'#FFD27A':'#6B8FB5',3));
      const hy=y-345*k;ctx.save();ctx.translate(x,hy);ctx.rotate(t*0.6+0.5);for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);R(10*k,-7*k,235*k,14*k,'#6A4A30',3);R(60*k,7*k,170*k,50*k,'#F4EBD4',4);for(let j=1;j<5;j++)S(`M${(60+j*34)*k} ${7*k} v${50*k}`,'#6A4A30',3);S(`M${60*k} ${32*k} h${170*k}`,'#6A4A30',3)}ctx.restore();C(x,hy,17*k,'#3A2A20',4)};
    const casa=(x,y,w,h,cl)=>{const e=w/6;F(`M${x} ${y} V${y-h} h${e} v${-e} h${e} v${-e} h${e*2} v${e} h${e} v${e} h${e} V${y} Z`,cl,5);
      for(let fy=y-h+14;fy<y-120;fy+=92)[0.16,0.6].forEach(a=>{R(x+w*a,fy,w*0.24,56,td?'#FFD27A':'#8FB3D6',4);S(`M${x+w*(a+0.12)} ${fy} v56 M${x+w*a} ${fy+28} h${w*0.24}`,'#F4F1EA',4)});C(x+w/2,y-h-e*0.9,13,'#F4F1EA',4);R(x+w*0.36,y-98,w*0.28,98,'#4A2E1A',4)};
    if(!campo){
      capa(0.4);molino(220,1045,0.82);
      capa(0.6);[[-190,350,150,'#B5523C'],[-40,290,130,'#D99B52'],[580,320,140,'#7E5A4A'],[725,390,160,'#B5523C'],[890,300,140,'#C9A36B'],[1035,370,170,'#8E4438']].forEach(([x,h,w,cl])=>casa(x,1050,w,h,cl));
      R(-300,1045,W+600,20,'#B9A184',5);
      ctx.fillStyle=gV(1062,1130,td?['#C9747E','#4E4678']:['#8FD0E6','#2F7EA6']);ctx.fillRect(-300,1064,W+600,60);
      for(let i=0;i<26;i++){const x=((rnd(i)*1500+t*(10+rnd(i+2)*14))%1500)-200,y=1074+rnd(i+1)*38;S(`M${x} ${y} q20 -7 40 0`,'rgba(255,255,255,0.5)',4)}
      const bx=700+Math.sin(t*0.5)*40,by=1085+Math.sin(t*2)*3;S(`M${bx} ${by} v-130`,INK,7);F(`M${bx+6} ${by-125} L${bx+80} ${by-30} L${bx+6} ${by-30} Z`,'#F4EBD4',4);F(`M${bx-110} ${by-10} L${bx+110} ${by-10} L${bx+75} ${by+35} L${bx-75} ${by+35} Z`,'#8B5A2B',5);
      capa(1);ctx.fillStyle=gV(1130,H,td?['#9A7A70','#4E3A40']:['#C9B59A','#8F7A62']);ctx.fillRect(-300,1130,W+600,H-1130);R(-300,1118,W+600,24,'#A8927A',5);
      for(let r=0;r<14;r++){const y=1175+r*r*3.2+r*26;S(`M-300 ${y} H${W+300}`,'rgba(60,40,30,0.25)',3);for(let x=-300+(r%2)*60;x<W+300;x+=120)S(`M${x} ${y} v${26+r*6}`,'rgba(60,40,30,0.2)',3)}}
    else{
      capa(0.4);molino(250,945,0.75);casa(790,935,120,230,'#B5523C');casa(915,935,110,190,'#D99B52');
      capa(1);ctx.fillStyle=gV(900,H,['#8CC463','#4F7E38']);ctx.fillRect(-300,915,W+600,H-915);S(`M-300 915 H${W+300}`,INK,5);
      const cols=['#E8453C','#FFD93D','#FF7EB6','#B37BFF','#FF8C42','#F4F1EA'];
      for(let f=0;f<11;f++){const y=945+f*f*7+f*22,k=0.35+f*0.11;R(-300,y-4,W+600,8+f*2,'rgba(100,65,35,0.55)',0);
        for(let x=-300+(f%2)*30*k;x<W+300;x+=70*k){const o=Math.sin(t*2+x*0.02+f)*3*k,cl=cols[f%6];if(f>3&&x>330-f*20&&x<750+f*20)continue;S(`M${x} ${y} L${x+o} ${y-40*k}`,'#3F7A35',5*k);F(`M${x+o-17*k} ${y-72*k} L${x+o-6*k} ${y-60*k} L${x+o} ${y-76*k} L${x+o+6*k} ${y-60*k} L${x+o+17*k} ${y-72*k} Q${x+o+20*k} ${y-38*k} ${x+o} ${y-36*k} Q${x+o-20*k} ${y-38*k} ${x+o-17*k} ${y-72*k} Z`,cl,3*k)}}
      F('M480 915 L600 915 Q690 1400 880 1920 L200 1920 Q390 1400 480 915 Z','#D8BD8C',0)}
    capa(0);vin(0.25)}
  if(tipo==='taberna'){
    capa(0.45);ctx.fillStyle=gV(0,1150,['#8A6444','#C49A6C']);ctx.fillRect(-300,0,W+600,1150);
    [-40,260,790,1080].forEach(x=>R(x,0,34,1150,'#5A3A26',5));R(-300,200,W+600,52,'#5A3A26',5);
    R(110,640,280,300,'#BFE6FA',0);F('M110 940 V870 L180 830 V870 H230 V800 L270 780 L310 800 V870 L390 850 V940 Z','#6E8AA8',0);for(let x=110;x<=390;x+=70)S(`M${x} 640 V940`,'#3A2418',x===110||x===390?16:8);for(let y=640;y<=940;y+=100)S(`M110 ${y} H390`,'#3A2418',y===640||y===940?16:8);R(90,940,320,26,'#7A4E2E',5);
    R(690,700,330,450,'#9A5A46',6);for(let r=0;r<8;r++){S(`M690 ${750+r*50} H1020`,'rgba(30,20,15,0.35)',3);for(let x=720+(r%2)*35;x<1020;x+=70)S(`M${x} ${700+r*50} v50`,'rgba(30,20,15,0.35)',3)}
    R(660,670,390,46,'#5A3A26',6);F('M760 1150 V940 Q855 840 950 940 V1150 Z','#221512',6);luz(855,1080,230,'255,150,50',0.75);for(let i=0;i<5;i++){const x=790+i*33,h=70+Math.sin(t*9+i*2)*22+(i===2?40:0);F(`M${x-22} 1135 Q${x-16} ${1135-h*0.6} ${x} ${1135-h} Q${x+20} ${1135-h*0.5} ${x+22} 1135 Z`,i%2?'#FF8C42':'#FFC93D',0)}
    [[720,'#4D7A9E',60],[800,'#B5523C',45],[880,'#C9A36B',70],[960,'#4E7E58',50]].forEach(([x,cl,h])=>{R(x,670-h,48,h,cl,4);S(`M${x+48} ${670-h+10} q22 12 0 26`,INK,5)});
    R(440,560,200,18,'#5A3A26',4);[455,520,585].forEach(x=>C(x+18,520,38,'#E9EEF2',5));
    S('M540 252 V330',INK,6);R(440,330,200,18,'#3A2418',3);[455,540,625].forEach((x,i)=>{R(x-7,290,14,40,'#F4F1EA',3);luz(x,272,70,'255,200,90',0.65);F(`M${x-8} 285 Q${x} ${248+Math.sin(t*8+i)*5} ${x+8} 285 Q${x} 296 ${x-8} 285 Z`,'#FFC93D',0)});
    capa(1);ctx.fillStyle=gV(1150,H,['#9C6B42','#5A3A24']);ctx.fillRect(-300,1150,W+600,H-1150);S(`M-300 1150 H${W+300}`,INK,6);for(let x=-900;x<2000;x+=170)S(`M${540+(x-540)*0.55} 1150 L${540+(x-540)*1.5} 1920`,'rgba(30,18,10,0.35)',4);
    const barril=(x,y,k)=>{F(`M${x-55*k} ${y-150*k} Q${x-80*k} ${y-75*k} ${x-55*k} ${y} H${x+55*k} Q${x+80*k} ${y-75*k} ${x+55*k} ${y-150*k} Z`,'#8B5A2B',5);[-122,-30].forEach(h=>S(`M${x-68*k} ${y+h*k} H${x+68*k} `,'#3A3A48',10))};
    barril(30,1165,1.3);barril(1075,1170,1.15);
    R(360,1020,260,28,'#7A4E2E',5);R(385,1048,24,105,'#5A3A26',4);R(572,1048,24,105,'#5A3A26',4);R(420,955,40,65,'#C9A36B',4);S('M460 968 q28 16 0 34',INK,6);R(500,992,75,26,'#FBF0D0',3);
    capa(0);vin(0.45)}
  if(tipo==='bosque'){
capa(0.12);    ctx.fillStyle=gV(0,1300,['#0B1230','#1D2B5A','#34497A']);ctx.fillRect(0,0,W,1300);
    for(let i=0;i<70;i++){const a=0.35+0.65*Math.abs(Math.sin(t*1.5+i*1.7));ctx.fillStyle=`rgba(255,255,230,${a})`;ctx.beginPath();ctx.arc(rnd(i)*W,rnd(i+1)*900,1.5+rnd(i+2)*2.5,0,7);ctx.fill()}
    luz(830,500,420,'230,235,255',0.35);C(830,500,85,'#F4F1EA');[[805,480,14],[855,525,18],[845,465,8]].forEach(([x,y,r])=>C(x,y,r,'rgba(190,190,200,0.6)',0));
    F('M740 540 L920 540 L1000 1500 L380 1500 Z','rgba(200,215,255,0.07)',0);
    const pino=(x,y,h,cl,lw)=>{for(let j=0;j<3;j++){const yy=y-h*0.32*j,w=h*0.42*(1-j*0.22);F(`M${x-w} ${yy} L${x} ${yy-h*0.5} L${x+w} ${yy} Z`,cl,lw)}R(x-h*0.05,y,h*0.1,h*0.15,cl,lw)};
    capa(0.4);for(let i=0;i<10;i++)pino(i*120+30,1170-rnd(i)*60,420+rnd(i+1)*160,'#1B2B48',0);
    capa(1);ctx.fillStyle=gV(1150,H,['#2F5A47','#173226']);ctx.fillRect(0,1150,W,H-1150);
    luz(540,1330,520,'170,195,255',0.22);
    pino(40,1500,900,'#0E1828',5);pino(1060,1540,950,'#0E1828',5);
    for(let i=0;i<16;i++){const x=rnd(i)*W+Math.sin(t*1.3+i*2)*40,y=700+rnd(i+3)*800+Math.cos(t*1.1+i)*30,a=0.5+0.5*Math.sin(t*3+i*1.3);luz(x,y,26,'255,240,120',0.8*a);ctx.fillStyle=`rgba(255,250,190,${a})`;ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()}
    capa(0);vin(0.55)}
  if(/^(bigBen(Bandada|Noche|Guerra)?|esfera(Pajaros|Llena|Libre)?)$/.test(tipo)){
    const noche=tipo==='bigBenNoche',guerra=tipo==='bigBenGuerra',cerca=tipo.startsWith('esfera'),osc=noche||guerra;
    const estor=(x,y,k,d,vuela,i)=>{ctx.save();ctx.translate(x,y);ctx.scale(k*d,k);const al=Math.sin(t*14+i*1.9);
      if(vuela){F(`M-4 -4 Q-14 ${-34*al-8} -34 ${-40*al-6} Q-16 ${-8*al} 10 2 Z`,'#23202E',3)}else S('M-6 14 L-8 26 M8 14 L8 26','#C9803A',4);
      if(!vuela){ctx.save();ctx.lineWidth=11;ctx.strokeStyle='#FFF3D6';ctx.stroke(new Path2D('M-42 14 L-22 -2 Q-8 -20 14 -18 Q22 -34 36 -28 Q46 -22 40 -12 Q36 12 6 18 Q-16 20 -26 12 Z'));ctx.restore()}F('M-42 14 L-22 -2 Q-8 -20 14 -18 Q22 -34 36 -28 Q46 -22 40 -12 Q36 12 6 18 Q-16 20 -26 12 Z',vuela?'#2E2A3E':'#453A68',3);
      F('M40 -24 L60 -20 L40 -14 Z','#FFC83D',2.5);C(31,-22,3.5,'#FFFFFF',0);
      [[-12,2],[2,-6],[8,8],[-4,10],[18,-2],[-24,10]].forEach(([a,b],j)=>C(a,b,2,j%2?'#8FE0C8':'#E8D9FF',0));
      if(vuela)F(`M2 -6 Q10 ${34*al-6} -14 ${44*al} Q-8 ${8*al} -14 -2 Z`,'#4A3F66',3);else S('M-18 6 Q-4 -8 14 -4','#6A5C92',4);ctx.restore()};
    const bandada=(cx,cy,rx,ry,n,k)=>{for(let i=0;i<n;i++){const a=t*(0.5+rnd(i)*0.5)+i*2.4,r=0.35+rnd(i+3)*0.65,x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a*1.3)*ry*r;estor(x,y,k*(0.7+rnd(i+7)*0.5),Math.sin(a)>0?-1:1,1,i)}};
    const esferaR=(cx,cy,r,hAng,mAng,luzR,apag,perch)=>{C(cx,cy,r*1.13,osc?'#6E5A34':'#C9962E',6);C(cx,cy,r*1.05,'#2F3A56',4);
      C(cx,cy,r,apag?'#3C4152':'#F6F0DC',6);if(luzR)luz(cx,cy,r*1.9,'255,235,170',0.5);
      ctx.beginPath();ctx.arc(cx,cy,r*0.74,0,7);ctx.lineWidth=r*0.014;ctx.strokeStyle='#2F3A56';ctx.stroke();
      for(let i=0;i<24;i++){const a=i*Math.PI/12;S(`M${cx+Math.cos(a)*r*0.2} ${cy+Math.sin(a)*r*0.2} L${cx+Math.cos(a)*r*0.74} ${cy+Math.sin(a)*r*0.74}`,'rgba(47,58,86,0.28)',r*0.008)}
      const rom=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];ctx.fillStyle=apag?'#171A24':'#1E2438';ctx.textAlign='center';ctx.textBaseline='middle';
      rom.forEach((n,i)=>{const a=i*Math.PI/6;ctx.save();ctx.translate(cx+Math.sin(a)*r*0.86,cy-Math.cos(a)*r*0.86);ctx.rotate(a);ctx.font=font(r*0.13);ctx.fillText(n,0,0);ctx.restore()});
      const mano=(ang,l,w,cola)=>{ctx.save();ctx.translate(cx,cy);ctx.rotate(ang);F(`M${-w} ${cola} L${-w*0.8} ${-l*0.86} L0 ${-l} L${w*0.8} ${-l*0.86} L${w} ${cola} Z`,apag?'#12141C':'#25304E',r*0.012);ctx.restore()};
      mano(hAng,r*0.52,r*0.045,r*0.14);mano(mAng,r*0.94,r*0.03,r*0.24);if(perch)perch(mAng);C(cx,cy,r*0.065,'#C9962E',4)};
    if(!cerca){
      capa(0.12);ctx.fillStyle=gV(0,1150,guerra?['#0A0C1C','#2B1E38','#9A4630']:noche?['#0B1230','#1D2B5A','#3F4F80']:['#5D6FB4','#E59A8A','#FFD39A']);ctx.fillRect(-300,0,W+600,1180);
      if(osc){for(let i=0;i<50;i++)C(rnd(i)*1300-100,rnd(i+1)*700,1.5+rnd(i+2)*2,`rgba(255,255,230,${0.35+0.5*Math.abs(Math.sin(t+i))})`,0);luz(180,640,260,'220,230,255',0.3);C(180,640,58,'#F4F1EA',4)}
      else{luz(180,640,380,'255,220,130',0.65);C(180,640,66,'#FFC24D');nube(40+((t*8)%130),420,0.7);nube(800+((t*5)%90),340,0.55)}
      if(guerra){[[-60,0.42],[1140,-0.5],[330,0.12]].forEach(([x,a],i)=>{ctx.save();ctx.translate(x,1100);ctx.rotate(a+Math.sin(t*0.9+i*2)*0.16);ctx.fillStyle='rgba(230,240,255,0.16)';ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(-90,-1200);ctx.lineTo(90,-1200);ctx.lineTo(12,0);ctx.fill();ctx.restore()});
        [[200,430],[420,310],[930,400]].forEach(([x,y],i)=>{const px=x+((t*60+i*90)%260)-130;F(`M${px-44} ${y} Q${px} ${y-12} ${px+44} ${y} Q${px} ${y+12} ${px-44} ${y} Z M${px-8} ${y-4} L${px-20} ${y-40} L${px+12} ${y-4} Z M${px-8} ${y+4} L${px-20} ${y+40} L${px+12} ${y+4} Z`,'#15151F',3)});
        luz(120,1060,360,'255,120,40',0.55+Math.sin(t*7)*0.1);luz(960,1040,300,'255,120,40',0.5+Math.sin(t*8+2)*0.1)}
      const pied=guerra?'#6A5440':noche?'#7C6B4C':'#D5AE68',pied2=guerra?'#4E3E32':noche?'#5C5040':'#B58F52',tej=osc?'#262C40':'#4C5A74';
      capa(0.4);for(let i=0;i<9;i++){const x=-300+i*190,h=130+rnd(i+11)*130;if(x>430&&x<700)continue;R(x,1100-h,170,h,osc?'#2A2740':'#9C7C8C',4);F(`M${x} ${1100-h} L${x+85} ${1100-h-60} L${x+170} ${1100-h} Z`,osc?'#201E32':'#7E6478',4)}
      capa(0.65);[[-240,640],[760,600]].forEach(([x0,w])=>{R(x0,860,w,260,pied2,5);for(let x=x0+20;x<x0+w-20;x+=70){R(x,890,34,80,noche?'#FFD27A':'#4A4258',3);R(x,1000,34,80,noche&&x%140<70?'#FFD27A':'#4A4258',3)}for(let x=x0;x<=x0+w;x+=105){R(x-9,810,18,310,pied,4);F(`M${x-14} 810 L${x} 750 L${x+14} 810 Z`,tej,4)}});
      ctx.save();ctx.translate(540,1100);ctx.scale(0.58,0.58);ctx.translate(-540,-1100);
      R(400,600,280,520,pied,6);R(620,603,57,514,'rgba(0,0,0,0.14)',0);for(let x=432;x<660;x+=44)S(`M${x} 700 L${x} 1100`,pied2,9);[760,900,1040].forEach(y=>S(`M404 ${y} H676`,tej,8));
      R(375,330,330,300,pied,6);R(358,305,364,34,pied2,5);R(358,620,364,34,pied2,5);
      R(405,215,270,92,pied2,5);for(let x=428;x<650;x+=46)F(`M${x} 300 V250 Q${x+13} 228 ${x+26} 250 V300 Z`,tej,3);
      F('M395 215 L470 80 L610 80 L685 215 Z',tej,6);R(488,34,104,48,'#C9962E',4);F('M480 34 L540 -110 L600 34 Z',tej,5);C(540,-122,13,'#C9962E',4);[362,718].forEach(x=>{R(x-12,240,24,90,pied,4);F(`M${x-18} 240 L${x} 168 L${x+18} 240 Z`,tej,4)});
      esferaR(540,480,122,tipo==='bigBenNoche'?-0.03:-1.75,tipo==='bigBenNoche'?0:-1.9,noche,guerra,null);ctx.restore();
      if(tipo==='bigBenBandada'){bandada(540,720,460,180,30,0.55)}else if(!osc){bandada(860,640,140,70,8,0.36)}
      capa(1);ctx.fillStyle=gV(1040,1100,guerra?['#7A3C30','#1A1626']:noche?['#27406A','#101A34']:['#E8A482','#4E6E8E']);ctx.fillRect(-300,1040,W+600,70);
      for(let i=0;i<28;i++){const x=((rnd(i)*1500+t*(12+rnd(i+2)*14))%1500)-200,y=1050+rnd(i+1)*30;S(`M${x} ${y} q22 -7 44 0`,'rgba(255,255,255,0.4)',4)}
      ctx.fillStyle=gV(1100,H,osc?['#4A4658','#201E2A']:['#BFA892','#7E6A5A']);ctx.fillRect(-300,1100,W+600,H-1100);R(-300,1082,W+600,26,osc?'#5A5668':'#D6C3A8',5);
      for(let i=-14;i<=14;i++)S(`M${540+i*80} 1110 L${540+i*300} ${H}`,'rgba(60,40,30,0.3)',4);for(let r=1;r<10;r++){const y=1110+810*Math.pow(r/9,1.7);S(`M-300 ${y} H${W+300}`,'rgba(60,40,30,0.3)',3+r*0.3)}
      if(guerra)for(let i=0;i<8;i++){const u=(t*0.12+i*0.13)%1;C(60+i%3*60+u*90+(i>4?800:0),1050-u*420,26+u*60,`rgba(60,55,70,${0.4*(1-u)})`,0)}
      capa(0);vin(guerra?0.5:noche?0.45:0.25)}
    else{
      capa(0.65);ctx.fillStyle=gV(0,H,['#E7C27C','#C79B58','#8E6A3C']);ctx.fillRect(-300,-100,W+600,H+200);
      for(let y=60;y<H;y+=120){S(`M-300 ${y} H${W+300}`,'rgba(70,45,20,0.28)',4);for(let x=-300+((y/120)%2)*90;x<W+300;x+=180)S(`M${x} ${y} v120`,'rgba(70,45,20,0.22)',4)}
      ctx.save();ctx.translate(540,905);ctx.scale(0.88,0.88);ctx.translate(-540,-830);
      [-10,1010].forEach(x=>{R(x,260,80,1140,'#D9B26C',5);[x+27,x+53].forEach(a=>S(`M${a} 280 V1380`,'rgba(70,45,20,0.4)',6))});
      R(95,385,890,890,'#B98C4A',7);R(120,410,840,840,'#2F3A56',5);[[165,455],[915,455],[165,1205],[915,1205]].forEach(([x,y])=>{C(x,y,34,'#C9962E',4);C(x,y,12,'#2F3A56',3)});
      R(-300,1310,W+600,56,'#A87E42',6);for(let x=-270;x<W+300;x+=92)F(`M${x} 1366 h56 v74 q-28 34 -56 0 Z`,'#BD9455',4);
      capa(1);ctx.translate(540,905);ctx.scale(0.88,0.88);ctx.translate(-540,-830);
      const llena=tipo==='esferaLlena',llega=tipo==='esferaPajaros',libre=tipo==='esferaLibre';
      const ang=-Math.PI/2+(llena?-0.14+Math.sin(t*5)*0.008:llega?0.02:0.03);
      esferaR(540,830,365,-1.65,ang,false,false,m=>{const ux=Math.sin(m),uy=-Math.cos(m);
        const n=llena?7:llega?Math.min(5,1+Math.floor(t*1.6)):0;const orden=[4,1,6,2,0,5,3];
        for(let j=0;j<n;j++){const i=llena?j:orden[j],d=72+i*43,x=540+ux*d,y=830+uy*d-30+Math.sin(t*3+i*2)*1.5;estor(x,y,i%2?0.82:0.9,i%3?1:-1,0,i)}
        if(llena){const a0=-Math.PI/2,a1=a0+0.47;ctx.save();ctx.setLineDash([20,16]);S(`M540 830 L${540+Math.sin(a1)*335} ${830-Math.cos(a1)*335}`,'#D93A34',11);ctx.setLineDash([]);ctx.beginPath();ctx.arc(540,830,290,m-Math.PI/2+0.03,a1-Math.PI/2-0.03);ctx.lineWidth=9;ctx.strokeStyle='#D93A34';ctx.stroke();ctx.restore()}
        if(llena){[[235,945],[345,975],[470,950]].forEach(([x,y],i)=>estor(x,y+Math.sin(t*9+i)*7,0.75,1,1,i))}});
      if(llega){for(let i=0;i<9;i++){const u=(t*0.22+i/9)%1;estor(-120+u*620+rnd(i)*90,330+u*360+Math.sin(t*4+i)*24+rnd(i+4)*130,0.85,1,1,i)}}
      if(llena){bandada(540,480,470,100,9,0.7)}
      if(libre){for(let i=0;i<24;i++){const u=(t*0.16+rnd(i))%1,d=i%2?1:-1;estor(540+d*(80+u*620)+rnd(i+2)*120-60,880-u*620-rnd(i+5)*160,0.55+rnd(i+6)*0.5,d,1,i)}}
      ctx.restore();capa(0);vin(0.3)}}
  if(tipo==='salaRadio'){
    capa(0.12);ctx.fillStyle=gV(600,940,['#5D6FB4','#E59A8A','#FFD39A']);ctx.fillRect(90,600,340,340);luz(190,830,170,'255,220,130',0.7);C(190,830,38,'#FFC24D',4);
    capa(0.3);ctx.fillStyle=gV(0,1150,['#4E6B63','#7C9A8A']);ctx.beginPath();ctx.rect(-300,0,W+600,1150);ctx.rect(430,600,-340,340);ctx.fill('evenodd');
    for(let x=-280;x<W+300;x+=90){if(x>60&&x<450){S(`M${x} 0 V580 M${x} 970 V1150`,'rgba(255,255,255,0.13)',10)}else S(`M${x} 0 V1150`,'rgba(255,255,255,0.13)',10)}
    ctx.lineWidth=16;ctx.strokeStyle='#E8D8B8';ctx.strokeRect(90,600,340,340);S('M260 600 V940 M90 770 H430','#E8D8B8',10);R(70,942,380,26,'#E8D8B8',5);
    [[40,1],[480,-1]].forEach(([x,k])=>F(`M${x} 570 L${x+90*k} 570 Q${x+60*k} 780 ${x+95*k} 1010 L${x} 1010 Z`,'#A8453C',5));S('M20 570 H500',INK,10);
    capa(0.6);R(600,560,170,140,'#8B5E3C',6);C(685,630,48,'#F6F0DC',4);S(`M685 630 L685 596 M685 630 L652 630`,INK,6);R(860,600,150,120,'#6A4A30',6);R(878,618,114,84,'#C9DCEB',3);
    capa(1);ctx.fillStyle=gV(1150,H,['#9C6B43','#5E3A20']);ctx.fillRect(-300,1150,W+600,H-1150);S(`M-300 1150 H${W+300}`,INK,6);for(let i=-9;i<=9;i++)S(`M${540+i*85} 1150 L${540+i*250} ${H}`,'rgba(0,0,0,0.22)',4);
    E(540,1420,430,110,'#8E3C3C');
    R(640,960,330,34,'#6A4028',5);R(665,994,24,160,'#5A3520',4);R(920,994,24,160,'#5A3520',4);
    F('M680 960 V790 Q805 660 930 790 V960 Z','#A0663C',7);F('M715 880 V800 Q805 716 895 800 V880 Z','#D9B77E',5);for(let x=735;x<890;x+=22)S(`M${x} ${790} V878`,'rgba(90,55,30,0.6)',6);
    R(715,896,180,40,'#F6E7B8',4);S(`M${760+Math.sin(t*0.7)*30} 900 v32`,'#C0392B',5);[740,870].forEach(x=>C(x,946,11,'#3A2418',3));luz(805,915,150,'255,200,100',0.45);
    for(let i=0;i<3;i++){const u=(t*0.7+i/3)%1;ctx.beginPath();ctx.arc(805,770,170+u*110,-2.4,-0.75);ctx.lineWidth=8;ctx.strokeStyle=`rgba(255,235,170,${0.75*(1-u)})`;ctx.stroke()}
    capa(0);vin(0.38)}
  if(tipo==='maquinaria'){
    capa(0.3);ctx.fillStyle=gV(0,1150,['#2A2230','#55453E']);ctx.fillRect(-300,0,W+600,1150);for(let y=80;y<1150;y+=90){S(`M-300 ${y} H${W+300}`,'rgba(0,0,0,0.3)',4);for(let x=-300+((y/90|0)%2)*80;x<W+300;x+=160)S(`M${x} ${y} v90`,'rgba(0,0,0,0.25)',4)}
    capa(0.6);const rueda=(x,y,r,v,cl)=>{ctx.save();ctx.translate(x,y);ctx.rotate(t*v);const n=Math.round(r/9);for(let i=0;i<n;i++){ctx.rotate(Math.PI*2/n);R(-9,-r-18,18,26,cl,4)}C(0,0,r,cl,6);C(0,0,r*0.72,'#4A3A34',5);for(let i=0;i<5;i++){ctx.rotate(Math.PI*0.4);R(-11,-r*0.74,22,r*0.74,cl,4)}C(0,0,r*0.2,'#E9C46A',5);ctx.restore()};
    rueda(230,640,170,0.35,'#C9962E');rueda(480,830,110,-0.55,'#B87333');rueda(150,950,95,-0.5,'#8C8F9A');rueda(930,520,130,-0.3,'#B87333');
    R(-300,430,W+600,34,'#6A6E7A',5);R(-300,1060,W+600,30,'#6A6E7A',5);
    const os=Math.sin(t*Math.PI/2)*0.2;ctx.save();ctx.translate(800,460);ctx.rotate(os);R(-9,0,18,500,'#8C8F9A',4);R(-52,500,104,130,'#C9962E',6);R(-70,478,140,24,'#8C8F9A',4);[[-44,470],[-16,470],[-16,462],[16,470]].forEach(([a,b])=>R(a,b,28,8,'#C77B4A',3));ctx.restore();
    capa(1);ctx.fillStyle=gV(1150,H,['#6E5240','#33241C']);ctx.fillRect(-300,1150,W+600,H-1150);S(`M-300 1150 H${W+300}`,INK,6);for(let x=-900;x<2000;x+=150)S(`M${540+(x-540)*0.55} 1150 L${540+(x-540)*1.5} ${H}`,'rgba(0,0,0,0.3)',4);
    luz(560,420,520,'255,205,130',0.3);S('M560 0 V300',INK,6);F('M520 340 Q560 270 600 340 Z','#3A3F4B',5);C(560,352,18,'#FFE9A8',4);
    capa(0);vin(0.45)}
  fxPapel(ctx,T0);
  ctx.restore();
}
function dibPizarra(ctx,txt,lw){lw=lw||6;const P=(d,f,w)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}};
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';P('M22 40 L8 100 M78 40 L92 100 M50 40 L58 100',null,lw*1.3);ctx.lineWidth=lw*0.8;ctx.strokeStyle='#8B5E3C';ctx.stroke(new Path2D('M22 40 L8 100 M78 40 L92 100 M50 40 L58 100'));
  P('M0 0 L100 0 L100 66 L0 66 Z','#8B5E3C',lw);P('M6 6 L94 6 L94 60 L6 60 Z','#2F4A3A',lw*0.6);
  const g=ctx.createLinearGradient(0,6,0,60);g.addColorStop(0,'rgba(255,255,255,0.10)');g.addColorStop(1,'rgba(0,0,0,0.12)');ctx.fillStyle=g;ctx.fillRect(6,6,88,54);
  ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=lw*0.5;ctx.stroke(new Path2D('M14 50 Q30 44 46 52 M60 16 Q74 12 86 20'));
  P('M30 60 L70 60 L70 66 L30 66 Z','#6E4528',lw*0.5);ctx.fillStyle='#FFFFFF';ctx.fillRect(56,61,10,3);
  const t=String(txt||'3 + 2');let fs=30;ctx.font=`600 ${fs}px Fredoka, sans-serif`;while(ctx.measureText(t).width>80&&fs>10){fs-=1;ctx.font=`600 ${fs}px Fredoka, sans-serif`}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(255,255,255,0.93)';ctx.fillText(t,50,34);ctx.restore()}
// trono (o banco) detrás de un personaje sentado; también icono 'trono'

// cama de hospital (vista de lado) para la pose sentado con "asiento": "cama"; la cama se extiende detrás del personaje
function dibCama(ctx,cx,by,h,mirar=1,parte='atras'){const k=h/100;ctx.save();ctx.translate(cx,by);ctx.scale(k*(mirar<0?-1:1),k);ctx.lineJoin='round';ctx.lineCap='round';
  const F=(d,f,w=3)=>{const p=new Path2D(d);ctx.fillStyle=f;ctx.fill(p);ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)};
  if(parte==='atras'){
    F('M-56 -100 L-48 -100 L-48 -4 L-56 -4 Z','#B9C2C8');F('M-62 -106 Q-52 -114 -42 -106 L-42 -96 L-62 -96 Z','#D5DCE0');F('M-52 -92 L-30 -92 L-30 -54 L-52 -54 Z','#E9EEF1',2);
    F('M146 -70 L152 -70 L152 -4 L146 -4 Z','#B9C2C8');
    F('M-50 -52 L150 -52 Q156 -52 156 -46 L156 -40 L-50 -40 Z','#F4F7F9');
    F('M-46 -96 Q-38 -100 -22 -96 L-10 -52 L-40 -50 Q-50 -70 -46 -96 Z','#FFFFFF',2.4);
  }else{
    F('M-12 -58 Q30 -68 80 -62 Q130 -60 156 -52 L158 -16 L-14 -16 Z','#9CC8E8',2.6);
    ctx.lineWidth=1.6;ctx.strokeStyle='rgba(30,60,90,0.35)';[[30,-62,28,-20],[80,-62,80,-20],[124,-58,124,-20]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()});
    F('M-52 -16 L158 -16 L158 -10 L-52 -10 Z','#9AA6AE');
    [-44,140].forEach(x=>{F(`M${x} -10 L${x+6} -10 L${x+6} -5 L${x} -5 Z`,'#8E99A1');F(`M${x+3} -4 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0`,'#3A3A42',2)});
  }
  ctx.restore()}
function dibTrono(ctx,cx,by,h,tipo='trono',tachado=false){const k=h/100;ctx.save();ctx.translate(cx,by);ctx.scale(k,k);ctx.lineJoin='round';ctx.lineCap='round';
  const F=(d,f,w=3)=>{const p=new Path2D(d);ctx.fillStyle=f;ctx.fill(p);ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)};
  if(tipo==='banco'){F('M-30 -35 L30 -35 L35 -27 L-35 -27 Z','#A0693A',2.4);F('M-35 -27 L35 -27 L35 -22 L-35 -22 Z','#7A4A22');F('M-30 -22 L-25 -22 L-25 0 L-30 0 Z','#6B4423');F('M25 -22 L30 -22 L30 0 L25 0 Z','#6B4423');ctx.restore();return}
  F('M-30 -100 Q0 -118 30 -100 L30 -36 L-30 -36 Z','#B8862E');F('M-22 -94 Q0 -107 22 -94 L22 -40 L-22 -40 Z','#A8282E',2.4);
  ctx.fillStyle='rgba(255,255,255,0.18)';ctx.fillRect(-20,-90,6,46);
  [[-26,-96],[26,-96]].forEach(([x,y])=>F(`M${x-4} ${y} a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0`,'#F2C14E',2));F('M-5 -112 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0','#F2C14E',2);
  F('M-37 -42 L37 -42 L38 -28 L-38 -28 Z','#B8862E');F('M-29 -58 L29 -58 L37 -44 L-37 -44 Z','#C0393F',2.4);F('M-37 -44 L37 -44 L37 -40 L-37 -40 Z','#8E1F26',2.4);
  F('M-42 -62 L-31 -62 L-31 -30 L-42 -30 Z','#B8862E');F('M31 -62 L42 -62 L42 -30 L31 -30 Z','#B8862E');F('M-44 -66 Q-36.5 -71 -29 -66 L-29 -60 L-44 -60 Z','#C99A3A');F('M29 -66 Q36.5 -71 44 -66 L44 -60 L29 -60 Z','#C99A3A');
  F('M-35 -28 L-28 -28 L-30 0 L-37 0 Z','#9A6E22');F('M28 -28 L35 -28 L37 0 L30 0 Z','#9A6E22');
  if(tipo==='trono'&&!tachado){F('M-24 -16 L24 -16 L26 0 L-26 0 Z','#B8862E');F('M-22 -21.5 Q0 -24 22 -21.5 L24 -16 L-24 -16 Z','#A8282E',2.4);F('M-19 -8 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0','#F2C14E',1.6);F('M14.6 -8 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0','#F2C14E',1.6)}
  if(tachado){ctx.lineWidth=9;ctx.strokeStyle='#E23B3B';ctx.beginPath();ctx.moveTo(-44,-108);ctx.lineTo(44,2);ctx.moveTo(44,-108);ctx.lineTo(-44,2);ctx.stroke()}
  ctx.restore()}
// el Turco: muñeco jugador de ajedrez con su mueble. Base en (cx,by), alto h. Opciones en el gráfico de la escena:
// puertas:'abiertas' (o abre:true, se abren poco a poco), brazo:'mueve'|'come'|'barre'|'quieto', corte:true (por dentro, con el maestro escondido),
// desliza:true (el maestro se corre en su asiento), llave:true (llave de cuerda girando), polvo:true (viejo y empolvado), ojos:false (sin mover los ojos)
// el Turco de perfil (G.lado: -1 mira a la izquierda, 1 a la derecha), jugando contra alguien sentado al otro lado del tablero
function dibTurcoLado(ctx,cx,by,h,lf,G){const t=lf/30,s=h/250,WD='#8A5A2E',WO='#5E3A1A',GOLD='#E9C46A',SK='#F2C9A0';
  ctx.save();ctx.translate(cx,by);ctx.scale(s,s);if(G.lado===1)ctx.scale(-1,1);ctx.lineJoin='round';ctx.lineCap='round';
  const P=(d,f,w=3)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}};
  const L=(d,c,w)=>{ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke(new Path2D(d))};
  const O=(x,y,r,f,w=3)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  const E=(x,y,rx,ry,f,w=3,r=0)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  const pieza=(x,y,neg,k=1,rot=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(k,k);P('M-5 0 L5 0 L3 -7 L-3 -7 Z',neg?'#2A2430':'#F4EFE2',1.6);O(0,-10,3.6,neg?'#2A2430':'#F4EFE2',1.6);ctx.restore()};
  const BX0=-82,BX1=34,BY=-112,col=i=>BX0+(i+0.5)*(BX1-BX0)/8;
  let piezas=[[0,0],[1,0],[3,1],[4,0],[6,1],[7,1],[2,1],[5,0]];
  const tb=G.brazo||'mueve',T0=0.35,vuelan=tb==='barre'&&t>T0+0.25;
  // brazo de atrás con la pipa
  L('M66 -160 Q92 -140 84 -118','#7A1F1B',13);L('M66 -160 Q92 -140 84 -118',INK,3);L('M84 -120 L122 -152','#5A3E2B',5);P('M116 -160 L128 -160 L130 -148 L116 -148 Z','#7A4A2C',2.4);const humo=(x,y)=>{if(P.efectos===false||G.polvo)return;for(let i=0;i<4;i++){const u=((t*0.45+i/4)%1);ctx.fillStyle=`rgba(235,235,235,${0.55*(1-u)})`;ctx.beginPath();ctx.arc(x+Math.sin(t*1.7+i*2)*8+u*14,y-u*70,5+u*12,0,7);ctx.fill()}};humo(122,-164);O(84,-118,6,SK,2.4);
  // cuerpo de lado: capa de piel y túnica
  P('M40 -108 Q30 -150 46 -176 L84 -176 Q100 -150 96 -108 Z','#D9CBB0',3);
  P('M44 -108 Q36 -150 52 -170 L78 -170 Q92 -150 88 -108 Z','#B3302A',3);L('M50 -150 L48 -112','#E9C46A',4);[-146,-132,-118].forEach(y=>O(49,y,2.4,GOLD,1.3));
  P('M46 -170 Q64 -160 86 -172 Q84 -180 64 -179 Q46 -180 46 -170 Z','#EFE6D2',2.6);
  // cabeza de perfil mirando a la izquierda
  const gi=G.ojos===false?0:Math.sin(t*1.4)*1.6;
  ctx.save();ctx.translate(64,-200);
  O(0,0,24,SK,3);P('M-23 -2 Q-31 2 -24 8',SK,2.6);// nariz
  P('M-22 8 Q-26 34 -6 42 Q12 36 10 14 Q0 18 -10 14 Q-16 12 -22 8 Z','#1E1A1E',2.6);
  P('M-24 9 Q-14 5 -6 10 Q-14 13 -24 9 Z','#1E1A1E',0);
  if(G.habla){const ab=2+Math.abs(Math.sin(t*7))*4;E(-14,16,5,ab,'#C0393F',2)}
  E(-11,-4,5,6.2,'#FFF',2);O(-13+gi*0.5,-3,2.7,INK,0);L('M-19 -13 L-5 -11',INK,4);
  E(-2,-24,29,16,'#F5F1E6',3);L('M-26 -30 Q-2 -17 24 -29 M-29 -20 Q-2 -9 26 -21','rgba(0,0,0,0.25)',2.5);
  P('M4 -36 Q4 -70 20 -80 Q14 -58 10 -36 Z','#2E7D6B',2.4);O(-22,-28,5,'#D7263D',2);
  ctx.restore();
  // mueble de lado (debajo del tablero)
  P('M-90 -105 L100 -105 L100 -8 L-90 -8 Z',WD,3.5);L('M-90 -100 L100 -100 M-90 -12 L100 -12',GOLD,3);
  P('M-80 -96 L0 -96 L0 -34 L-80 -34 Z','#7A4C24',2.6);L('M-75 -91 L-5 -91 L-5 -39 L-75 -39 Z',GOLD,2);
  P('M10 -96 L90 -96 L90 -34 L10 -34 Z','#7A4C24',2.6);L('M15 -91 L85 -91 L85 -39 L15 -39 Z',GOLD,2);
  P('M-80 -30 L90 -30 L90 -15 L-80 -15 Z','#7A4C24',2.6);O(5,-22,2.6,GOLD,1.4);
  [-80,90].forEach(x=>{P(`M${x-8} -8 L${x+8} -8 L${x+6} 0 L${x-6} 0 Z`,WO,2.4);O(x,2,4,'#3A3A42',2)});
  // tablero de canto con sus casillas
  P(`M${BX0-6} -105 L${BX1+6} -105 L${BX1+6} ${BY} L${BX0-6} ${BY} Z`,'#A06A36',2.6);
  for(let i=0;i<8;i++)if(i%2===0){const x0=BX0+i*(BX1-BX0)/8;P(`M${x0} ${BY+1.5} L${x0+(BX1-BX0)/8} ${BY+1.5} L${x0+(BX1-BX0)/8} ${BY+4.5} L${x0} ${BY+4.5} Z`,'#3A2A22',0)}
  // brazo de adelante hacia el tablero
  let hand=[20,-130],carry=null;
  if(tb==='mueve'){const ph=(t*0.5)%1,u=Math.min(1,Math.max(0,(ph-0.15)/0.7)),A=col(5),B=col(3),up=Math.sin(u*Math.PI)*18;hand=[A+(B-A)*u,BY-14-up];if(ph>0.15&&ph<0.85)carry=[hand[0],hand[1]+12];piezas=piezas.filter(p=>p[0]!==5);if(ph>=0.85)piezas.push([3,1]);else if(ph<=0.15)piezas.push([5,0])}
  else if(tb==='come'){const A=col(2),d=Math.min(1,t/0.18),up=t<0.3?0:Math.min(1,(t-0.3)/0.4);hand=[20+(A-20)*d,-140+(BY-14+140)*d-up*40];piezas=piezas.filter(p=>p[0]!==2);if(t>=0.3)carry=[hand[0],hand[1]+12]}
  else if(tb==='barre'){const u=Math.min(1,Math.max(0,(t-T0)/0.25));hand=[24-86*u,BY-12-Math.sin(u*Math.PI)*8];if(vuelan)piezas=[]}
  else hand=[24,BY-10];
  const sh=[56,-162],el=[sh[0]+(hand[0]-sh[0])*0.5+4,sh[1]+(hand[1]-sh[1])*0.5+16];
  for(const [i,n] of piezas)pieza(col(i),BY,n);
  if(carry)pieza(carry[0],carry[1],1);
  const chispa=(x,y,k)=>{if(k<=0||P.efectos===false)return;ctx.save();ctx.translate(x,y);ctx.globalAlpha=k;ctx.fillStyle='#FFE27A';ctx.beginPath();for(let j=0;j<8;j++){const rr=(j%2?3:11)*(1.4-k*0.4);ctx.lineTo(Math.cos(j*Math.PI/4)*rr,Math.sin(j*Math.PI/4)*rr)}ctx.closePath();ctx.fill();ctx.restore()};
  if(tb==='mueve'){const ph=(t*0.5)%1;if(ph>=0.85)chispa(col(3),BY-6,1-(ph-0.85)/0.15)}
  if(tb==='come'&&t>0.18&&t<0.5)chispa(col(2),BY-6,1-(t-0.18)/0.32);
  if(tb==='barre'&&P.efectos!==false){const u=t-T0;if(u>0&&u<0.5){ctx.save();ctx.strokeStyle=`rgba(255,255,255,${0.7*(1-u/0.5)})`;ctx.lineWidth=3;ctx.lineCap='round';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(56,-150,95+i*12,Math.PI*0.75,Math.PI*1.05);ctx.stroke()}ctx.restore()}
    if(vuelan){const tt=t-T0-0.25;if(tt<0.6){ctx.save();ctx.globalAlpha=0.5*(1-tt/0.6);for(let i=0;i<6;i++){ctx.fillStyle='#E8DCC4';ctx.beginPath();ctx.arc(-70+i*20-tt*90,BY-4-tt*30,8+tt*30,0,7);ctx.fill()}ctx.restore()}}}
  if(vuelan){const tt=t-T0-0.25;[[-1.2,-2.2,0],[-1.6,-1.6,1],[-0.8,-2.6,0],[-2,-1.2,1],[-1.4,-2.9,1],[-2.3,-2,0],[-0.6,-1.8,1]].forEach(([vx,vy,n],i)=>{const x=-20+vx*60*tt*3,y=BY+vy*60*tt*3+0.5*900*tt*tt*0.9;if(y<40)pieza(x,y,n,1.15,tt*6*(i%2?1:-1))})}
  L(`M${sh[0]} ${sh[1]} Q${el[0]} ${el[1]} ${hand[0]} ${hand[1]}`,'#8E2420',13);L(`M${sh[0]} ${sh[1]} Q${el[0]} ${el[1]} ${hand[0]} ${hand[1]}`,INK,3);
  O(hand[0],hand[1],6.5,SK,2.6);
  ctx.restore()}
function dibTurco(ctx,cx,by,h,lf,G){G=G||{};const t=lf/30,s=h/250,WD='#8A5A2E',WO='#5E3A1A',GOLD='#E9C46A',SK='#F2C9A0';
  if(G.lado){dibTurcoLado(ctx,cx,by,h,lf,G);return}
  ctx.save();ctx.translate(cx,by);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';
  const P=(d,f,w=3)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}};
  const L=(d,c,w)=>{ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke(new Path2D(d))};
  const O=(x,y,r,f,w=3)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  const E=(x,y,rx,ry,f,w=3,r=0)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  const gear=(x,y,r,a,n=10)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();for(let i=0;i<n*2;i++){const rr=i%2?r:r*1.22,an=i*Math.PI/n;ctx.lineTo(Math.cos(an-0.12)*rr,Math.sin(an-0.12)*rr);ctx.lineTo(Math.cos(an+0.12)*rr,Math.sin(an+0.12)*rr)}ctx.closePath();ctx.fillStyle=GOLD;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=INK;ctx.stroke();O(0,0,r*0.35,'#B8923E',2.5);ctx.restore()};
  // tablero en el techo del mueble (perspectiva): columna c 0..7, fila f 0..7 (0 = la del frente)
  const sq=(c,f)=>{const yf=-106-f*1.9,hw=60-f*1;return [-hw+(c+0.5)*hw/4,yf-0.95]};
  const pieza=(x,y,neg,k=1,rot=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(k,k);P('M-5 0 L5 0 L3 -7 L-3 -7 Z',neg?'#2A2430':'#F4EFE2',1.6);O(0,-10,3.6,neg?'#2A2430':'#F4EFE2',1.6);ctx.restore()};
  let piezas=[[0,0,0],[2,0,0],[5,1,0],[7,0,0],[3,2,0],[1,5,1],[4,6,1],[6,7,1],[2,7,1],[5,4,1]];
  const tb=G.brazo||'mueve';
  // ---- barrido: fichas que salen volando
  const T0=0.35,barre=tb==='barre',vuelan=barre&&t>T0+0.25;
  // ---- muñeco (detrás del mueble)
  const hx=-14,hy=-200,ojo=G.ojos===false?0:Math.sin(t*1.4)*3.2,gira=G.gira?Math.sin(Math.min(1,t/0.8)*Math.PI/2)*6:0;
  // capa de piel atrás
  P('M-64 -108 Q-70 -160 -40 -176 L14 -176 Q44 -160 38 -108 Z','#D9CBB0',3);
  // túnica roja
  P('M-50 -108 Q-56 -152 -34 -170 L8 -170 Q30 -152 24 -108 Z','#B3302A',3);L('M-13 -168 L-13 -110','#E9C46A',4);[-150,-136,-122].forEach(y=>O(-13,y,2.6,GOLD,1.4));
  P('M-46 -170 Q-13 -150 20 -170 Q22 -180 -13 -178 Q-48 -180 -46 -170 Z','#EFE6D2',2.6);[[-36,-172],[-22,-166],[-2,-167],[12,-172]].forEach(([x,y])=>O(x,y,1.8,'#3A2E28',0));
  // brazo izquierdo con la pipa
  L('M-44 -160 Q-70 -138 -56 -114','#8E2420',13);L('M-44 -160 Q-70 -138 -56 -114',INK,3);ctx.globalCompositeOperation='source-over';
  P('M-50 -117 L-106 -150',null,0);L('M-52 -116 L-104 -150','#5A3E2B',5);P('M-110 -158 L-100 -158 L-98 -146 L-112 -146 Z','#7A4A2C',2.4);const humo=(x,y)=>{if(P.efectos===false||G.polvo)return;for(let i=0;i<4;i++){const u=((t*0.45+i/4)%1);ctx.fillStyle=`rgba(235,235,235,${0.55*(1-u)})`;ctx.beginPath();ctx.arc(x+Math.sin(t*1.7+i*2)*8+u*14,y-u*70,5+u*12,0,7);ctx.fill()}};humo(-105,-162);
  O(-53,-114,6.5,SK,2.6);
  // cabeza
  ctx.save();ctx.translate(hx+gira,hy);
  O(0,0,25,SK,3);
  P('M-20 8 Q-22 34 0 44 Q22 34 20 8 Q10 16 0 15 Q-10 16 -20 8 Z','#1E1A1E',2.6);
  P('M-14 8 Q-7 3 0 7 Q7 3 14 8 Q7 12 0 9 Q-7 12 -14 8 Z','#1E1A1E',0);
  if(G.habla){const ab=2+Math.abs(Math.sin(t*7))*5;E(0,16,7,ab,'#C0393F',2)}// boca que habla (cajita de voz)
  E(-8,-3,5.5,6.5,'#FFF',2);E(8,-3,5.5,6.5,'#FFF',2);O(-8+ojo,-2,2.8,INK,0);O(8+ojo,-2,2.8,INK,0);
  L('M-15 -12 L-3 -10 M3 -10 L15 -12',INK,4);
  // turbante con joya y pluma
  E(0,-25,31,17,'#F5F1E6',3);L('M-24 -32 Q0 -18 26 -30 M-28 -22 Q0 -10 28 -22','rgba(0,0,0,0.25)',2.5);
  P('M2 -36 Q-2 -70 12 -82 Q10 -60 8 -36 Z','#2E7D6B',2.4);O(4,-30,5,'#D7263D',2);
  ctx.restore();
  // brazo derecho: hacia el tablero
  let hand=[30,-118],carry=null;
  if(tb==='mueve'){const ph=(t*0.5)%1,A=sq(5,4),B=sq(3,3);const up=Math.sin(Math.min(1,Math.max(0,(ph-0.15)/0.7))*Math.PI)*16,u=Math.min(1,Math.max(0,(ph-0.15)/0.7));hand=[A[0]+(B[0]-A[0])*u,A[1]-10-up+(B[1]-A[1])*u];if(ph>0.15&&ph<0.85)carry=[hand[0],hand[1]+12];piezas=piezas.filter(p=>!(p[0]===5&&p[1]===4));if(ph>=0.85)piezas.push([3,3,1]);else if(ph<=0.15)piezas.push([5,4,1])}
  else if(tb==='come'){const A=sq(4,2),d=Math.min(1,t/0.18),up=t<0.18?0:Math.min(1,(t-0.3)/0.4);hand=[40+(A[0]-40)*d,-150+(A[1]-6+150)*d-up*40];if(t<0.3)piezas=piezas.filter(p=>!(p[0]===3&&p[1]===2));else{piezas=piezas.filter(p=>!(p[0]===3&&p[1]===2));carry=[hand[0],hand[1]+12]}}
  else if(tb==='barre'){const u=Math.min(1,Math.max(0,(t-T0)/0.25));hand=[60-130*u,-116-Math.sin(u*Math.PI)*6];if(vuelan)piezas=[]}
  const sh=[14,-162],el=[sh[0]+(hand[0]-sh[0])*0.5+14,sh[1]+(hand[1]-sh[1])*0.5+8];
  L(`M${sh[0]} ${sh[1]} Q${el[0]} ${el[1]} ${hand[0]} ${hand[1]}`,'#8E2420',13);L(`M${sh[0]} ${sh[1]} Q${el[0]} ${el[1]} ${hand[0]} ${hand[1]}`,INK,3);
  // ---- mueble
  const ab=G.puertas==='abiertas'?1:G.abre?Math.min(1,Math.max(0,(t-0.2)/1.2)):0,corte=!!G.corte;
  P('M-100 -105 L100 -105 L100 -8 L-100 -8 Z',WD,3.5);
  L('M-100 -100 L100 -100 M-100 -12 L100 -12',GOLD,3);
  // techo con tablero
  P('M-100 -105 L-88 -124 L88 -124 L100 -105 Z','#A06A36',3);
  for(let f=0;f<8;f++)for(let c=0;c<8;c++){if((c+f)%2)continue;const yf=-106-f*1.9,hw=60-f*1,yb=yf-1.9,hb=hw-1,x0=-hw+c*hw/4,x1=-hw+(c+1)*hw/4,x2=-hb+(c+1)*hb/4,x3=-hb+c*hb/4;P(`M${x0} ${yf} L${x1} ${yf} L${x2} ${yb} L${x3} ${yb} Z`,'#3A2A22',0)}
  P('M-60 -106 L60 -106 L53 -121 L-53 -121 Z',null,2);
  // frente: puertas, cajón o corte
  const IN='#2A1810';
  if(corte){P('M-92 -97 L92 -97 L92 -16 L-92 -16 Z',IN,3);const gl=ctx.createRadialGradient(0,-50,0,0,-50,110);gl.addColorStop(0,'rgba(255,200,120,0.45)');gl.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=gl;ctx.fillRect(-92,-97,184,81);
    // imanes colgando debajo del tablero
    for(let i=0;i<7;i++){const x=-60+i*20,dy=Math.sin(t*3+i)*1.5;L(`M${x} -97 L${x} ${-88+dy}`,'#9A9AA4',1.6);O(x,-86+dy,3,'#B8B8C4',1.4)}
    gear(62,-50,14,t*1.5);gear(80,-30,9,-t*2.3,8);
    const m=G.desliza?-6+Math.sin(t*1.3)*22:-6,S=1.55;
    // el maestro escondido: un hombre de tamaño normal, encogido en un asiento bajo con ruedas
    ctx.save();ctx.translate(m,-18);ctx.scale(S,S);ctx.translate(-m,18);
    P(`M${m-22} -24 L${m+22} -24 L${m+18} -18 L${m-18} -18 Z`,'#6A421F',2);O(m-14,-16,3,'#555',1.4);O(m+14,-16,3,'#555',1.4);
    P(`M${m-14} -24 Q${m-17} -50 ${m-2} -55 Q${m+14} -54 ${m+15} -24 Z`,'#3F6A4E',2.2);
    [[-1,0],[1,0]].forEach(([sd])=>{P(`M${m+sd*4} -25 Q${m+sd*9} -38 ${m+sd*13} -36 Q${m+sd*16} -30 ${m+sd*13} -19 L${m+sd*8} -19 Q${m+sd*9} -28 ${m+sd*5} -24 Z`,'#4A3A2A',1.8);P(`M${m+sd*7} -19 L${m+sd*16} -19 L${m+sd*16} -16 L${m+sd*6} -16 Z`,'#2A2018',1.4)});
    O(m-1,-63,9.5,SK,2.2);L(`M${m-5} -59 Q${m-1} -56.5 ${m+3} -59`,INK,1.5);O(m-4.5,-64.5,1.3,INK,0);O(m+2.5,-64.5,1.3,INK,0);P(`M${m-10} -66 Q${m-1} -78 ${m+9} -66 Q${m-1} -71 ${m-10} -66 Z`,'#5A3A26',1.4);
    L(`M${m+9} -50 Q${m+16} -56 ${m+22} -61`,'#3F6A4E',4.2);O(m+22,-61.5,2.6,SK,1.2);
    L(`M${m-10} -48 Q${m-18} -44 ${m-20} -40`,'#3F6A4E',4.2);
    P(`M${m-34} -40 L${m-14} -40 L${m-16} -35 L${m-32} -35 Z`,'#E6D8B8',1.4);for(let i=0;i<4;i++)O(m-31+i*5,-37.5,1.1,i%2?'#2A2430':'#F4EFE2',0);O(m-20,-40,2.4,SK,1.1);
    ctx.restore();
    // palancas desde su mano hasta el brazo del muñeco
    L(`M${m+34} -85 L${m+44} -97`,'#B8923E',3);L(`M${m+30} -80 L${m+56} -97`,'#B8923E',3);
    // vela
    const vx=Math.max(-84,m-62);P(`M${vx-3} -22 L${vx+3} -22 L${vx+3} -36 L${vx-3} -36 Z`,'#F6F0DD',1.4);const fl=Math.sin(t*10)*1.5;P(`M${vx} ${-46+fl} Q${vx+4} -40 ${vx} -37 Q${vx-4} -40 ${vx} ${-46+fl} Z`,'#FFC845',1.2);
    L('M-92 -97 L-92 -16 M92 -97 L92 -16',INK,3)}
  else{
    const door=(x0,x1,hinge)=>{const w=x1-x0;if(ab<=0){P(`M${x0} -97 L${x1} -97 L${x1} -34 L${x0} -34 Z`,'#7A4C24',2.6);L(`M${x0+5} -92 L${x1-5} -92 L${x1-5} -39 L${x0+5} -39 Z`,GOLD,2);O(hinge<0?x1-8:x0+8,-66,2.6,GOLD,1.4);return}
      ctx.lineWidth=2.6;ctx.strokeStyle=INK;ctx.strokeRect(x0,-97,x1-x0,63);
      const hx2=hinge<0?x0:x1,ow=w*Math.cos(ab*1.35),dir=hinge<0?1:-1,ox=hx2+dir*ow,sk=ab*10;
      P(`M${hx2} -97 L${ox} ${-97-sk} L${ox} ${-34+sk} L${hx2} -34 Z`,'#9A6232',2.6)};
    if(ab>0){P('M-92 -97 L92 -97 L92 -34 L-92 -34 Z',IN,0);const gl=ctx.createRadialGradient(0,-65,0,0,-65,100);gl.addColorStop(0,'rgba(255,210,140,0.35)');gl.addColorStop(1,'rgba(255,210,140,0)');ctx.fillStyle=gl;ctx.fillRect(-92,-97,184,63);
      gear(-62,-70,15,t*1.6);gear(-38,-52,10,-t*2.4,8);gear(-70,-44,8,-t*2.8,7);gear(10,-72,13,-t*1.4);gear(34,-56,10,t*2.2,8);gear(62,-70,15,t*1.5);gear(70,-46,9,-t*2.6,7);L('M-20 -95 L-20 -36 M48 -95 L48 -36','#B8923E',3);
      if(G.vela!==false){const vx=110,vy=-70;O(vx,vy+14,4,'#B8923E',1.6);P(`M${vx-3} ${vy+12} L${vx+3} ${vy+12} L${vx+3} ${vy-4} L${vx-3} ${vy-4} Z`,'#F6F0DD',1.4);P(`M${vx} ${vy-14+Math.sin(t*10)} Q${vx+4} ${vy-8} ${vx} ${vy-5} Q${vx-4} ${vy-8} ${vx} ${vy-14+Math.sin(t*10)} Z`,'#FFC845',1.2)}}
    door(-92,-32,-1);door(-28,28,-1);door(32,92,1);
    P('M-92 -30 L92 -30 L92 -15 L-92 -15 Z','#7A4C24',2.6);O(-40,-22,2.6,GOLD,1.4);O(40,-22,2.6,GOLD,1.4)}
  // patas con ruedas
  [-88,88].forEach(x=>{P(`M${x-8} -8 L${x+8} -8 L${x+6} 0 L${x-6} 0 Z`,WO,2.4);O(x,2,4,'#3A3A42',2)});
  // llave de cuerda
  if(G.llave){ctx.save();ctx.translate(104,-60);ctx.rotate(t*2.2);L('M0 0 L10 0',INK,3);P('M10 -9 Q20 -12 20 0 Q20 12 10 9 Z',GOLD,2);ctx.restore()}
  // fichas
  for(const [c,f,n] of piezas){const [x,y]=sq(c,f);pieza(x,y,n)}
  if(carry)pieza(carry[0],carry[1],1,1);
  const chispa=(x,y,k)=>{if(k<=0||P.efectos===false)return;ctx.save();ctx.translate(x,y);ctx.globalAlpha=k;ctx.fillStyle='#FFE27A';ctx.beginPath();for(let j=0;j<8;j++){const rr=(j%2?3:11)*(1.4-k*0.4);ctx.lineTo(Math.cos(j*Math.PI/4)*rr,Math.sin(j*Math.PI/4)*rr)}ctx.closePath();ctx.fill();ctx.restore()};
  if(tb==='mueve'){const ph=(t*0.5)%1;if(ph>=0.85){const B=sq(3,3);chispa(B[0],B[1]-6,1-(ph-0.85)/0.15)}}
  if(tb==='come'&&t>0.18&&t<0.5){const A=sq(4,2);chispa(A[0],A[1]-6,1-(t-0.18)/0.32)}
  if(tb==='barre'&&vuelan&&P.efectos!==false){const tt=t-T0-0.25;if(tt<0.6){ctx.save();ctx.globalAlpha=0.5*(1-tt/0.6);for(let i=0;i<6;i++){ctx.fillStyle='#E8DCC4';ctx.beginPath();ctx.arc(-60+i*24-tt*80,-112-Math.abs(Math.sin(i))*8-tt*30,8+tt*30,0,7);ctx.fill()}ctx.restore()}}
  if(vuelan){const tt=t-T0-0.25;[[-1.2,-2.2,0],[-1.6,-1.6,1],[-0.8,-2.6,0],[-2,-1.2,1],[-1.4,-2.9,1],[-2.3,-2,0],[-0.6,-1.8,1]].forEach(([vx,vy,n],i)=>{const x=-10+vx*60*tt*3,y=-118+vy*60*tt*3+0.5*900*tt*tt*0.9;if(y<40)pieza(x,y,n,1.15,tt*6*(i%2?1:-1))})}
  O(hand[0],hand[1],6.5,SK,2.6);
  // polvo y telarañas
  if(G.polvo){[[-60,-104],[0,-104],[60,-104],[-86,-60],[86,-60]].forEach(([x,y],i)=>E(x,y,26-i*2,4,'rgba(215,205,185,0.55)',0));L('M-100 -105 Q-80 -150 -46 -168 M-100 -105 Q-74 -124 -60 -150 M-100 -125 Q-80 -132 -70 -160','rgba(245,245,245,0.7)',1.6);for(let i=0;i<10;i++){const u=(t*0.06+i/10)%1;O(-90+((i*37)%180),-30-u*200,1.6,'rgba(255,250,235,0.6)',0)}}
  ctx.restore()}
// ===== caimán y Hombre Caimán (leyenda de Plato, Magdalena). Mira a la izquierda; piso en y=100; ocupa de x=-79 a 179 =====
function dibCaimanIco(ctx,lf,o){
  const t=lf/30,g=o||{};ctx.save();ctx.translate(g._desp||0,0);const VS=1.35;ctx.translate(50,101);ctx.scale(1,VS);ctx.translate(-50,-101);
  const sh=(d,f,w=5)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}};
  const ci=(x,y,r,f,w=4)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);if(f){ctx.fillStyle=f;ctx.fill()}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke()}};
  const VER='#5E7A3A',OSC='#46602A',PAN='#C9C27A';
  const humano=g.humano,tg=g.gotas!=null?+g.gotas:null,cabH=humano||(tg!=null&&t>=tg+0.12);
  const ct=Math.sin(t*2.6)*5,boca=g.boca?Math.max(0,Math.sin(t*3))*0.22:0;
  // sombra
  ctx.save();ctx.globalAlpha=0.25;ctx.beginPath();ctx.ellipse(50,101,135,7,0,0,7);ctx.fillStyle='#000';ctx.fill();ctx.restore();
  // patas de atrás (lejos)
  const paso=Math.sin(t*4)*(g.camina?4:0.8);
  sh(`M${92+paso} 86 L${98+paso} 99 L${110+paso} 99 L${106+paso} 86 Z`,OSC,4);sh(`M${8-paso} 86 L${2-paso} 99 L${14-paso} 99 L${18-paso} 86 Z`,OSC,4);
  // cola + cuerpo
  sh(`M-14 66 Q20 58 60 62 Q110 64 140 ${76+ct*0.3} Q165 ${84+ct*0.6} 182 ${88+ct} Q160 ${92+ct*0.6} 130 92 Q80 96 40 95 Q0 95 -14 90 Z`,VER,5);
  sh(`M-10 88 Q30 94 80 93 Q120 92 150 ${90+ct*0.5}`,null,0);ctx.save();ctx.globalAlpha=0.55;sh(`M-10 89 Q30 95 80 94 Q120 93 150 ${91+ct*0.5} L150 ${88+ct*0.5} Q100 88 60 89 Q20 88 -10 84 Z`,PAN,0);ctx.restore();
  for(let i=0;i<10;i++){const x=0+i*15,y=61+ (i>5?(i-5)*2.8+ct*0.1*(i-5):0);sh(`M${x} ${y+2} L${x+5} ${y-6} L${x+10} ${y+2} Z`,OSC,3)}
  for(let i=0;i<5;i++){const x=10+i*22;ctx.save();ctx.globalAlpha=0.35;sh(`M${x} 70 Q${x+8} 74 ${x+16} 70`,null,2.5);ctx.restore()}
  // patas de adelante (cerca)
  sh(`M${80-paso} 84 L${74-paso} 99 L${90-paso} 99 L${94-paso} 84 Z`,VER,4);sh(`M${72-paso} 99 l-3 2 M${80-paso} 99 l0 3 M${88-paso} 99 l3 2`,null,2.5);
  sh(`M${-2+paso} 84 L${-8+paso} 99 L${8+paso} 99 L${12+paso} 84 Z`,VER,4);sh(`M${-10+paso} 99 l-3 2 M${-2+paso} 99 l0 3 M${6+paso} 99 l3 2`,null,2.5);
  if(!cabH){
    // cabeza de caimán
    ctx.save();ctx.translate(-14,76);ctx.scale(1.12,1/VS*1.15);
    sh('M0 -10 L-58 -4 Q-66 -2 -64 4 L0 6 Z',VER,5); // mandíbula de arriba
    ctx.save();ctx.rotate(-boca);sh('M0 6 L-60 6 Q-64 10 -58 13 L0 16 Z',VER,5);ctx.restore();
    ctx.lineWidth=2.5;ctx.strokeStyle='#FFFFFF';ctx.beginPath();for(let x=-56;x<-4;x+=7){ctx.moveTo(x,5);ctx.lineTo(x+3.5,9);ctx.lineTo(x+7,5)}ctx.stroke();
    ci(-6,-12,8,VER,4);ci(-6,-13,4,'#F2D24A',0);ctx.fillStyle=INK;ctx.fillRect(-7,-17,2,8);ci(-58,-5,2,INK,0);
    ctx.restore();
  }else{
    // cuello que sube y cabeza de Saúl con sombrero de paja
    const bob=Math.sin(t*2)*1.5;
    sh(`M-16 66 Q-30 68 -32 78 Q-30 88 -14 90 Z`,VER,5);
    ctx.save();ctx.translate(-32,64+bob*0.6);ctx.scale(1,1/VS);
    if(typeof PLANO!=='undefined'){const cv=dibCaimanIco.cv||(dibCaimanIco.cv=document.createElement('canvas'));cv.width=400;cv.height=380;const x2=cv.getContext('2d');x2.clearRect(0,0,400,380);
      const pers=Object.assign({color:'#FF8C42',pose:'parado',cara:g.cara||'triste',accesorio:'ninguno',tam:'mediano',mirar:-1,ropa:'campesino',cejas:true,barba:'bigote'},g.persona||{});
      x2.save();x2.beginPath();x2.rect(0,0,400,280);x2.ellipse(197,286,90,70,0,0,7);x2.clip();PLANO.dibujar(x2,pers,200,700,600,lf,null);x2.restore();
      const k=0.32;ctx.drawImage(cv,-197*k,-290*k,400*k,380*k)}
    ctx.restore();
  }
  // gotas mágicas (escena del derrame)
  if(tg!=null){
    for(let i=0;i<5;i++){const d=tg-0.55+i*0.11,u=(t-d)/0.45;if(u>0&&u<1){const x=-38+(i-2)*6,y=-70+u*(70+30);sh(`M${x} ${y-7} Q${x+5} ${y+1} ${x} ${y+4} Q${x-5} ${y+1} ${x} ${y-7} Z`,'#F6F8FF',2.5)}}
    if(t>tg-0.05&&t<tg+0.9){const u=(t-tg+0.05)/0.95;ctx.save();ctx.globalAlpha=Math.max(0,1-u);const gr=ctx.createRadialGradient(-34,24,0,-34,24,90);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gr;ctx.fillRect(-130,-70,200,190);ctx.restore()}
    if(t>tg){for(let i=0;i<8;i++){const a=i/8*6.28+t,r=30+((t-tg)*40%30);const x=-34+Math.cos(a)*r,y=24+Math.sin(a)*r,s=3+Math.sin(t*8+i)*1.5;ctx.fillStyle='#FFE58A';ctx.beginPath();ctx.moveTo(x,y-s*2);ctx.lineTo(x+s*0.6,y-s*0.6);ctx.lineTo(x+s*2,y);ctx.lineTo(x+s*0.6,y+s*0.6);ctx.lineTo(x,y+s*2);ctx.lineTo(x-s*0.6,y+s*0.6);ctx.lineTo(x-s*2,y);ctx.lineTo(x-s*0.6,y-s*0.6);ctx.fill()}}
  }
  // gotas de agua al salir del río
  if(g.modo==='sale'){for(let i=0;i<7;i++){const u=((t*1.2+i/7)%1),x=-6+i*22,y=66+u*36;ctx.save();ctx.globalAlpha=1-u;sh(`M${x} ${y-4} Q${x+3} ${y+1} ${x} ${y+3} Q${x-3} ${y+1} ${x} ${y-4} Z`,'#BFE6FF',1.5);ctx.restore()}
    ctx.save();ctx.globalAlpha=0.5;ctx.beginPath();ctx.ellipse(50,100,120,4,0,0,7);ctx.fillStyle='#8FC7E8';ctx.fill();ctx.restore()}
  // botella que cae y se rompe (o rota en el piso)
  const bx=g.botellaX??-158;
  if(g.botella){const te=g.botellaEn??1.4;
    if(t<te){const u=Math.max(0,(t-(te-0.45))/0.45),y=26+u*u*62;ctx.save();ctx.translate(bx,y);ctx.rotate(u*2.4);dibPocima(ctx,0,0,1,'#F6F4EE');ctx.restore()}
    else{const u=Math.min(1,(t-te)/0.5);
      ctx.save();ctx.globalAlpha=0.85;ctx.beginPath();ctx.ellipse(bx,100,8+u*30,3+u*5,0,0,7);ctx.fillStyle='#F6F4EE';ctx.fill();ctx.restore();
      [[-14,-6,0.4],[10,-4,-0.6],[0,-10,1.2],[18,-2,2]].forEach(([dx,dy,r])=>{ctx.save();ctx.translate(bx+dx*(0.4+u*0.6),96+dy*(1-u)*2);ctx.rotate(r);sh('M-5 0 L0 -7 L5 0 Z','rgba(220,240,255,0.9)',2);ctx.restore()});
      if(u<1)for(let i=0;i<8;i++){const a=-Math.PI*(0.1+0.8*i/7),r=u*34;ci(bx+Math.cos(a)*r,96+Math.sin(a)*r,3,'#F6F4EE',0)}}}
  if(g.rota){const x=bx;ctx.save();ctx.globalAlpha=0.85;ctx.beginPath();ctx.ellipse(x,100,34,7,0,0,7);ctx.fillStyle='#F6F4EE';ctx.fill();ctx.restore();
    [[-16,0.4],[10,-0.6],[22,2]].forEach(([dx,r])=>{ctx.save();ctx.translate(x+dx,96);ctx.rotate(r);sh('M-6 0 L0 -8 L6 0 Z','rgba(220,240,255,0.9)',2);ctx.restore()});
    ctx.save();ctx.translate(x-4,92);ctx.rotate(-1.4);sh('M-5 -6 L5 -6 L6 6 L-6 6 Z','#C49A63',2.5);ctx.restore()}
  ctx.restore()}
// botella de pócima (centro arriba en x,y; alto ~40*k)
function dibPocima(ctx,x,y,k,cl,lf=0){
  const t=lf/30;ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  const sh=(d,f,w=3)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}};
  sh('M-5 -2 L5 -2 L5 8 Q16 12 16 24 L16 34 Q16 38 12 38 L-12 38 Q-16 38 -16 34 L-16 24 Q-16 12 -5 8 Z','rgba(225,240,250,0.55)',3.5);
  sh('M-14 20 Q0 17 14 20 L14 34 Q14 36 12 36 L-12 36 Q-14 36 -14 34 Z',cl,0);
  sh('M-6 -10 L6 -10 L5 -1 L-5 -1 Z','#C49A63',2.5);
  ctx.save();ctx.globalAlpha=0.6;sh('M-10 14 Q-12 22 -11 30',null,0);ctx.lineWidth=2.5;ctx.strokeStyle='#FFFFFF';ctx.stroke(new Path2D('M-10 14 Q-12 22 -11 30'));ctx.restore();
  for(let i=0;i<3;i++){const u=(t*0.8+i/3)%1;ctx.save();ctx.globalAlpha=1-u;ctx.beginPath();ctx.arc(-6+i*6,34-u*14,1.8,0,7);ctx.fillStyle='rgba(255,255,255,0.9)';ctx.fill();ctx.restore()}
  ctx.restore()}
function dibIcono(ctx,tipo,x,y,tam,color,lf=0){
  const k=tam/112;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.translate(6,6);ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=INK;
  const sh=(d,fill,w=8)=>{const p=new Path2D(d);if(fill){ctx.fillStyle=fill;ctx.fill(p)}ctx.lineWidth=w;ctx.stroke(p)};
  const circ=f=>sh('M94 50 A44 44 0 1 1 6 50 A44 44 0 1 1 94 50 Z',f);
  if(tipo==='trono'){ctx.translate(-6,-6);dibTrono(ctx,50,100,96,'trono',!!(ICOG&&ICOG.tachado))}
  else if(tipo==='imanFlota'){const t=lf/30,u=Math.min(1,t/1.2);ctx.save();ctx.translate(50,22+Math.sin(t*2)*1.5);ctx.rotate(Math.sin(t*1.6)*0.08);sh('M-20 -14 L-20 4 A20 20 0 0 0 20 4 L20 -14 L10 -14 L10 4 A10 10 0 0 1 -10 4 L-10 -14 Z','#E63946',4);sh('M-20 -14 L-10 -14 L-10 -6 L-20 -6 Z','#D9DCE3',3);sh('M10 -14 L20 -14 L20 -6 L10 -6 Z','#D9DCE3',3);ctx.restore();
    [[-26,0.2],[-12,0.9],[10,0.4],[26,1.3],[0,1.7]].forEach(([dx,d],i)=>{const v=Math.min(1,Math.max(0,(t-d*0.4)/1.6)),x0=50+dx*1.2,y0=96,x1=50+dx*1.05,y1=60+(i%2)*9,xx=x0+(x1-x0)*v,yy=y0+(y1-y0)*v+Math.sin(t*3+i)*2.2*v;ctx.save();ctx.translate(xx,yy);ctx.rotate(Math.sin(t*2+i)*0.4*v+i);
      if(i%2){sh('M-4 0 L12 0 M8 0 L8 5 M12 0 L12 4','#000',3);sh('M-3 0 A5.5 5.5 0 1 1 -14 0 A5.5 5.5 0 1 1 -3 0 Z','#E9C46A',3);sh('M-7 0 A1.8 1.8 0 1 1 -10.6 0 A1.8 1.8 0 1 1 -7 0 Z','#FFF8E7',1.5)}else{sh('M8 0 A8 8 0 1 1 -8 0 A8 8 0 1 1 8 0 Z','#E9C46A',3);sh('M3 -3 L-3 3',null,2)}ctx.restore();
      if(v>0.2&&v<1){ctx.save();ctx.globalAlpha=0.5*Math.sin(v*Math.PI);ctx.setLineDash([3,5]);sh(`M${xx} ${yy-9} L${50+dx*0.35} 36`,null,2);ctx.restore()}});
    [[22,40],[80,46],[50,72]].forEach(([x,y],i)=>{const s=1+Math.sin(t*5+i*2)*0.5;ctx.fillStyle='#FFF4C2';ctx.beginPath();ctx.moveTo(x,y-5*s);ctx.lineTo(x+1.5,y-1.5);ctx.lineTo(x+5*s,y);ctx.lineTo(x+1.5,y+1.5);ctx.lineTo(x,y+5*s);ctx.lineTo(x-1.5,y+1.5);ctx.lineTo(x-5*s,y);ctx.lineTo(x-1.5,y-1.5);ctx.fill()})}
  else if(tipo==='hipopotamo'){ctx.translate(-6,-6);dibHipoIco(ctx,lf,ICOG||{})}
  else if(tipo==='caiman'||tipo==='hombreCaiman'){dibCaimanIco(ctx,lf,Object.assign({},ICOG||{},tipo==='hombreCaiman'&&!(ICOG&&ICOG.gotas!=null)?{humano:true}:{}))}
  else if(tipo==='pocimas'){const t=lf/30;[['#E63946',26,-0.08],['#F6F4EE',74,0.08]].forEach(([cl,px,r],i)=>{const g=ctx.createRadialGradient(px,60,0,px,60,46);g.addColorStop(0,i?'rgba(255,255,255,0.55)':'rgba(255,90,90,0.45)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(px-50,10,100,100);ctx.save();ctx.translate(px,24+Math.sin(t*2+i)*2);ctx.rotate(r);dibPocima(ctx,0,0,2,cl,lf);ctx.restore()});
    for(let i=0;i<6;i++){const x=10+((i*37)%84),y=14+((i*23)%60),s=2.5+Math.abs(Math.sin(t*4+i))*3;ctx.fillStyle='#FFE58A';ctx.beginPath();ctx.moveTo(x,y-s*2);ctx.lineTo(x+s*0.5,y-s*0.5);ctx.lineTo(x+s*2,y);ctx.lineTo(x+s*0.5,y+s*0.5);ctx.lineTo(x,y+s*2);ctx.lineTo(x-s*0.5,y+s*0.5);ctx.lineTo(x-s*2,y);ctx.lineTo(x-s*0.5,y-s*0.5);ctx.fill()}}
  else if(tipo==='pocimaBlanca'){dibPocima(ctx,50,16,2.2,'#F6F4EE',lf)}
  else if(tipo==='check'){circ('#6BCB77');sh('M28 52 L44 68 L74 34',null,10)}
  else if(tipo==='equis'){circ('#FF6B6B');sh('M32 32 L68 68 M68 32 L32 68',null,10)}
  else if(tipo==='estrella')sh('M50 6 L62 38 L96 38 L68 58 L79 92 L50 72 L21 92 L32 58 L4 38 L38 38 Z',color);
  else if(tipo==='corazon')sh('M50 88 C10 60 4 34 22 20 C36 10 48 18 50 30 C52 18 64 10 78 20 C96 34 90 60 50 88 Z','#FF6B6B');
  else if(tipo==='reloj'){circ('#FFFFFF');sh('M50 22 L50 50 L70 62')}
  else if(tipo==='bombillo'){sh('M50 8 C26 8 16 28 22 44 C26 56 36 60 36 72 L64 72 C64 60 74 56 78 44 C84 28 74 8 50 8 Z','#FFD93D');sh('M38 82 L62 82 M42 92 L58 92')}
  else if(tipo==='flecha')sh('M8 40 L60 40 L60 20 L94 50 L60 80 L60 60 L8 60 Z',color);
  else if(tipo==='luna'||tipo==='eclipse'){
    const e=tipo==='eclipse'?lerp(lf,10,70,0,1):0,mix=(a,b)=>Math.round(a+(b-a)*e);
    circ(`rgb(${mix(244,192)},${mix(241,57)},${mix(234,43)})`);
    ctx.fillStyle=`rgba(${mix(200,120)},${mix(193,30)},${mix(178,25)},0.55)`;[[34,36,9],[62,62,12],[64,30,6],[36,70,6]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill()});
    if(e>0&&e<1){ctx.save();ctx.beginPath();ctx.arc(50,50,44,0,7);ctx.clip();ctx.fillStyle='rgba(30,30,36,0.45)';ctx.beginPath();ctx.arc(-40+e*180,50,48,0,7);ctx.fill();ctx.restore()}
    sh('M94 50 A44 44 0 1 1 6 50 A44 44 0 1 1 94 50 Z',null)}
  else if(tipo==='tulipanMaceta'){ctx.save();ctx.translate(19,-4);ctx.scale(0.62,0.62);dibIcono(ctx,'tulipan',-6,-6,112,color,lf);ctx.restore();sh('M30 60 L70 60 L64 98 L36 98 Z','#C0603A',5);sh('M26 54 L74 54 L74 64 L26 64 Z','#D8754A',5)}
  else if(tipo==='tulipan'){const o=Math.sin(lf/30*2)*2;sh(`M50 52 Q48 76 50 98`,null,10);ctx.strokeStyle='#4E9A4F';sh(`M50 52 Q48 76 50 98`,null,5);ctx.strokeStyle=INK;
    sh('M49 96 C22 90 14 70 16 54 C34 60 46 74 49 96 Z','#5FAE55',4);sh('M51 96 C74 90 86 74 86 62 C68 66 54 78 51 96 Z','#4E9A4F',4);
    ctx.save();ctx.translate(o,0);const p='M22 8 Q36 14 40 22 Q44 6 50 0 Q56 6 60 22 Q64 14 78 8 Q90 46 66 58 Q50 66 34 58 Q10 46 22 8 Z';sh(p,'#FFF3DC',0.1);ctx.save();ctx.clip(new Path2D(p));ctx.strokeStyle='#D6303F';sh('M28 12 Q22 38 38 60 M50 4 Q44 30 50 64 M72 12 Q78 38 62 60',null,7);sh('M38 22 Q32 36 40 48 M62 22 Q68 36 60 48',null,3);ctx.restore();sh(p,null,5);ctx.restore()}
  else if(tipo==='bulbo'){sh('M4 26 Q50 18 96 26 L96 96 L4 96 Z','#8A5A36',5);ctx.fillStyle='rgba(30,20,10,0.35)';[[16,44],[84,40],[20,78],[80,80],[90,60],[12,62],[66,90],[32,90]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,2.5,0,7);ctx.fill()});
    ctx.strokeStyle='#6BAF55';sh('M50 44 Q50 22 40 8 M50 40 Q54 24 64 14',null,5);ctx.strokeStyle='#EBD9B0';sh('M42 84 L36 94 M50 86 L50 95 M58 84 L65 93',null,2.5);ctx.strokeStyle=INK;
    sh('M50 40 C54 50 76 56 74 72 C72 90 28 90 26 72 C24 56 46 50 50 40 Z','#C98B52',5);ctx.strokeStyle='rgba(90,50,20,0.7)';sh('M50 44 Q36 62 40 84 M50 44 Q64 62 60 84',null,2.5);ctx.strokeStyle=INK;sh('M4 26 Q50 18 96 26',null,7)}
  else if(tipo==='casona'){sh('M18 96 L18 40 L28 40 L28 28 L38 28 L38 16 L45 16 L45 6 L55 6 L55 16 L62 16 L62 28 L72 28 L72 40 L82 40 L82 96 Z','#B5523C',5);
    [[27,46],[44,46],[61,46],[27,63],[44,63],[61,63],[44,27]].forEach(([a,b])=>sh(`M${a} ${b} h12 v12 h-12 Z`,'#FFE39A',3));sh('M43 96 V80 Q50 74 57 80 V96 Z','#4A2E1A',4);sh('M10 96 L90 96',null,6)}
  else if(tipo==='billete'){const o=Math.sin(lf/30*3)*2;ctx.translate(0,o-52);sh('M-6 22 L106 22 L106 80 L-6 80 Z','#CFE3B4',5);sh('M1 29 L99 29 L99 73 L1 73 Z',null,2);sh('M63 51 A13 15 0 1 1 37 51 A13 15 0 1 1 63 51 Z','#F4F1EA',2.5);sh('M43 47 L43 40 L47 44 L50 38 L53 44 L57 40 L57 47 Z','#E8C45A',2);sh('M45 51 h2 M53 51 h2 M45 58 q5 3 10 0',null,2.5);
    ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(13);ctx.fillText('50',17,41);ctx.fillText('50',83,64);ctx.font=font(8);ctx.fillText('NORTON I',19,62);sh('M70 40 h22 M70 46 h22 M10 70 h18',null,2)}
  else if(tipo==='caballo'){ctx.translate(-6,-6);dibCaballo(ctx,56,104,64,lf,{...(ICOG||{}),colorIcono:color})}
  else if(tipo==='carro'){const t=lf/30,G=ICOG||{},anda=G.anda!==false,bo=anda?Math.sin(t*22)*0.8:0;
    const S2=(d,f,w=4)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)};
    if(anda)for(let i=0;i<4;i++){const k=((t*1.3+i/4)%1),x=140+k*26,y=86-k*16,r=6+k*12;ctx.fillStyle=`rgba(214,190,150,${0.7*(1-k)})`;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
    ctx.save();ctx.translate(0,bo);
    // respaldo del asiento de atrás
    const cCar=G.colorCarro||'#B3261E',cCar2=G.colorCarro?'#1E1E24':'#8E2C2C';S2('M84 54 L86 22 Q88 14 98 14 L128 14 Q138 14 138 24 L136 56 Z',cCar2,4);for(const x of [96,110,124])S2(`M${x} 20 L${x} 50`,null,1.6);
    // pasajeros (solo se ve de la cintura para arriba)
    const pj=(c,x,alto)=>{if(typeof dibPersonaje!=='function')return;ctx.save();ctx.beginPath();ctx.rect(-60,-80,240,134);ctx.clip();const m=ctx.getTransform(),q=m.transformPoint(new DOMPoint(x,4+alto)),sc=Math.hypot(m.a,m.b);ctx.setTransform(1,0,0,1,0,0);
      dibPersonaje(ctx,{pose:'parado',cara:'feliz',accesorio:'ninguno',tam:'grande',mirar:-1,...c,pose:c.pose&&c.pose!=='camina'&&c.pose!=='corre'&&c.pose!=='duerme'?c.pose:'parado'},q.x,q.y-(P.diseno==='plano'?26:0),alto*sc,lf);ctx.restore()};
    if(G.chofer!==false)pj({ropa:'traje',colorRopa:'#6B4A32',accesorio:'gorra',cara:'serio',barba:'bigote',...(typeof G.chofer==='object'?G.chofer:{})},54,104);
    if(G.pasajero)pj(typeof G.pasajero==='object'?G.pasajero:{ropa:'corredor',cara:'picaro'},108,104);
    // carrocería
    S2('M-34 58 Q-36 44 -22 42 L40 42 Q46 42 48 50 L60 50 L60 56 L140 56 Q146 56 146 62 L144 80 L-30 80 Z',cCar,5);if(G.colorCarro)S2('M-26 47 L38 47 M64 60 L140 60','rgba(255,255,255,0.35)',3);
    S2('M-34 58 L40 58',null,2.5);S2('M-30 44 L-30 78','#E8C45A',3);for(let i=0;i<4;i++)S2(`M${-24+i*14} 46 L${-24+i*14} 56`,null,1.8);
    S2('M-40 46 L-32 44 L-32 80 L-40 78 Z','#E8C45A',3.5);for(let i=0;i<4;i++)S2(`M-39 ${50+i*7} L-33 ${50+i*7}`,null,1.4);
    S2('M66 60 L134 60 L134 76 L66 76 Z','rgba(0,0,0,0.12)',2);
    S2('M-46 52 A6 6 0 1 1 -46 51.9 Z','#F4F1EA',3);S2('M52 50 L44 28','#3A2A20',3.5);S2('M38 26 Q44 20 52 26 Q46 32 38 26 Z','#3A2A20',3);
    S2('M-14 70 Q-14 58 0 56 Q14 58 14 70','rgba(0,0,0,0)',4);S2('M92 70 Q92 56 108 54 Q124 56 124 70','rgba(0,0,0,0)',4);
    ctx.restore();
    const rueda=(x,y,r)=>{S2(`M${x+r} ${y} A${r} ${r} 0 1 1 ${x-r} ${y} A${r} ${r} 0 1 1 ${x+r} ${y} Z`,'#2B2B33',5);S2(`M${x+r-5} ${y} A${r-5} ${r-5} 0 1 1 ${x-r+5} ${y} A${r-5} ${r-5} 0 1 1 ${x+r-5} ${y} Z`,'#E8D8B0',2.5);
      ctx.save();ctx.translate(x,y);ctx.rotate(anda?-t*7:0);for(let a=0;a<10;a++){ctx.rotate(Math.PI/5);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(r-5,0);ctx.stroke()}ctx.restore();S2(`M${x+5} ${y} A5 5 0 1 1 ${x-5} ${y} A5 5 0 1 1 ${x+5} ${y} Z`,'#C9923B',2.5)};
    rueda(-8,80,20);rueda(116,80,22);
    S2('M-34 66 Q-8 48 18 66','rgba(0,0,0,0)',5);S2('M88 64 Q116 44 142 64','rgba(0,0,0,0)',5)}
  else if(tipo==='carro90'){const t=lf/30,G=ICOG||{},modo=G.modo||'parado';let off=0,bo=0,inc=0,giro=0;
    if(modo==='cruza'){const T=0.55;if(t<T){const k=t/T;off=-560*(1-k)*(1-k);giro=-t*30}else{const d=t-T;inc=Math.sin(d*14)*Math.exp(-d*5)*0.05;giro=-T*30}}
    else if(modo==='atras'){const d=Math.max(0,t-0.4);off=-Math.min(d,3.2)*3.5;giro=off/18;bo=Math.sin(t*9)*0.4}
    else if(modo==='anda'){giro=-t*12;bo=Math.sin(t*22)*0.8}
    const S2=(d,f,w=4)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)};
    const C2=(x,y,r)=>{ctx.fillStyle='rgba(200,200,205,1)';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()},R2=(x,y,w,h)=>{ctx.fillStyle='#2B2B33';ctx.fillRect(x,y,w,h)};
    if(modo==='cruza'&&t>=0.4){ctx.save();ctx.globalAlpha=Math.max(0,0.55-(t-0.4)*0.12);S2('M-150 101 L-10 101 M-120 97 L-20 97','rgba(0,0,0,0)',7);ctx.strokeStyle='rgba(20,20,24,0.7)';ctx.lineWidth=7;ctx.stroke(new Path2D('M-170 101 L-8 101 M40 101 L104 101'));ctx.restore();
      for(let i=0;i<3;i++){const k=Math.min(1,(t-0.45)*1.4+i*0.15);if(k<1){ctx.save();ctx.globalAlpha=0.5*(1-k);C2(-10-k*40-i*20,92-k*14,8+k*18);ctx.restore()}}}
    if(modo==='cruza'&&t<0.55)for(let i=0;i<4;i++){ctx.save();ctx.globalAlpha=0.6;ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(off-80-i*30,30+i*16);ctx.lineTo(off-160-i*40,30+i*16);ctx.stroke();ctx.restore()}
    ctx.save();ctx.translate(off,bo);ctx.translate(60,100);ctx.rotate(inc);ctx.translate(-60,-100);
    const cCar=G.colorCarro||'#D63A30',osc='#2B2B33';
    // chofer detrás del vidrio
    const pj=(c,x,alto)=>{if(typeof dibPersonaje!=='function')return;ctx.save();ctx.beginPath();ctx.moveTo(32,48);ctx.lineTo(48,16);ctx.lineTo(108,16);ctx.lineTo(118,48);ctx.closePath();ctx.clip();const m=ctx.getTransform(),q=m.transformPoint(new DOMPoint(x,4+alto)),sc=Math.hypot(m.a,m.b);ctx.setTransform(1,0,0,1,0,0);
      dibPersonaje(ctx,{pose:'parado',cara:'feliz',accesorio:'ninguno',tam:'grande',mirar:1,ropa:'moderno',...c},q.x,q.y-(P.diseno==='plano'?26:0),alto*sc,lf);ctx.restore()};
    S2('M32 48 L48 16 L108 16 L118 48 Z','#CFE6F2',4);
    if(G.chofer!==false)pj({cara:'serio',...(typeof G.chofer==='object'?G.chofer:{})},84,104);
    S2('M32 48 L48 16 L108 16 L118 48 Z','rgba(200,230,245,0.25)',4);S2('M74 16 L72 48',null,5);S2('M52 22 L60 22 L48 44 L40 44 Z','rgba(255,255,255,0.45)',0);
    // carrocería
    S2('M-44 86 L-44 62 Q-42 50 -28 48 L28 48 L32 48 L118 48 L150 54 Q160 56 160 66 L160 86 Q160 90 154 90 L-38 90 Q-44 90 -44 86 Z',cCar,5);
    S2('M-40 66 L156 66','rgba(255,255,255,0.35)',3);S2('M30 52 L30 88 M74 52 L74 88',null,2.5);R2(44,58,12,4);R2(90,58,12,4);
    S2('M150 58 L160 60 L160 70 L150 70 Z','#FFF3B0',3);S2('M-44 60 L-36 60 L-36 70 L-44 70 Z','#E63946',3);
    S2('M-46 80 L-30 80 M146 80 L162 80','rgba(0,0,0,0)',6);ctx.strokeStyle='#9A9AA2';ctx.lineWidth=6;ctx.stroke(new Path2D('M-46 82 L-28 82 M144 82 L162 82'));
    const rueda=(x,y,r)=>{S2(`M${x+r} ${y} A${r} ${r} 0 1 1 ${x-r} ${y} A${r} ${r} 0 1 1 ${x+r} ${y} Z`,osc,5);S2(`M${x+r-7} ${y} A${r-7} ${r-7} 0 1 1 ${x-r+7} ${y} A${r-7} ${r-7} 0 1 1 ${x+r-7} ${y} Z`,'#C9CCD2',2.5);
      ctx.save();ctx.translate(x,y);ctx.rotate(-giro);for(let a=0;a<5;a++){ctx.rotate(Math.PI*2/5);ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(r-8,0);ctx.stroke()}ctx.restore()};
    S2('M-20 90 A22 22 0 0 1 24 90','#1E1E24',3);S2('M104 90 A22 22 0 0 1 148 90','#1E1E24',3);rueda(2,88,18);rueda(126,88,18);
    ctx.restore()}
  else if(tipo==='multa'){const G=ICOG||{};
    sh('M18 6 L82 6 L82 94 L18 94 Z','#FBF6E6',6);sh('M18 6 L82 6 L82 24 L18 24 Z','#E8C45A',5);
    ctx.fillStyle=INK;ctx.font=font(15);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('MULTA',50,15.5);
    for(const y of [36,48,60])sh(`M28 ${y} L72 ${y}`,null,3);ctx.font=font(16);ctx.fillStyle='#C0392B';ctx.fillText('$$$',40,78);sh('M62 70 L74 82 M74 70 L62 82','rgba(0,0,0,0)',0);
    if(G.tachado){ctx.strokeStyle='#E63946';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(6,10);ctx.lineTo(94,92);ctx.moveTo(94,10);ctx.lineTo(6,92);ctx.stroke()}}
  else if(tipo==='veneno'){const tt=lf/30;
    sh('M34 26 L66 26 L66 36 Q84 44 84 62 L84 92 Q84 98 78 98 L22 98 Q16 98 16 92 L16 62 Q16 44 34 36 Z','#4A6B3A',6);
    sh('M38 8 L62 8 L64 26 L36 26 Z','#C49A63',5);sh('M40 14 L60 14 M40 20 L60 20',null,1.5);
    sh('M22 56 L78 56 L78 88 L22 88 Z','#F4E7C6',4);
    ctx.fillStyle='#C0392B';ctx.font=font(11);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('VENENO',50,63);
    sh('M34 80 Q36 70 48 70 Q60 70 64 78 L70 77 L66 80 Q60 84 46 84 Q36 84 34 80 Z','#8C8C96',2.5);sh('M34 80 Q26 82 24 76','rgba(0,0,0,0)',2);sh('M48 70 A4 4 0 1 1 48 69.9 Z','#8C8C96',2);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(63,76,1.2,0,7);ctx.fill();
    sh('M28 50 Q26 70 28 90','rgba(255,255,255,0.35)',4);
    for(let i=0;i<3;i++){const k=(tt*0.5+i/3)%1;ctx.save();ctx.globalAlpha=1-k;sh(`M${40+i*10} ${6-k*22} q-4 -5 0 -10 q4 -5 0 -10`,null,3);ctx.restore()}}
  else if(tipo==='cerdo'){const tt=lf/30,f=color&&color!=='#FF8C42'?color:'#F2A3B3',o='#E07F95',lg=Math.sin(tt*5)*2.5,cw=Math.sin(tt*9)*3,hb=Math.sin(tt*2.4)*1.2;
    ctx.save();ctx.globalAlpha=0.2;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(48,94,42,5,0,0,7);ctx.fill();ctx.restore();
    [[22,lg],[34,-lg],[60,-lg],[72,lg]].forEach(([x,d])=>sh(`M${x-5+d} 70 L${x+5+d} 70 L${x+5+d} 90 Q${x+d} 93 ${x-5+d} 90 Z`,o,3.5));
    sh(`M12 52 Q2 ${48+cw} 6 ${40+cw} Q12 ${36+cw} 12 ${44+cw}`,null,3.5);
    sh('M12 56 Q12 34 44 34 Q74 32 78 52 Q80 76 46 78 Q14 78 12 56 Z',f,4);
    ctx.save();ctx.globalAlpha=0.35;sh('M22 50 Q30 40 44 40',null,2.5);ctx.restore();
    ctx.save();ctx.translate(0,hb);
    sh('M62 32 L66 14 L78 28 Z',o,3.5);
    sh('M62 50 A15 14 0 1 0 92 50 A15 14 0 1 0 62 50 Z',f,4);
    sh('M86 54 A7 6.5 0 1 0 100 54 A7 6.5 0 1 0 86 54 Z',o,3.5);
    ctx.fillStyle=INK;[[91,54],[95.5,54]].forEach(([x,y])=>{ctx.beginPath();ctx.ellipse(x,y,1.3,2,0,0,7);ctx.fill()});
    ctx.beginPath();ctx.ellipse(80,45,2.2,3,0,0,7);ctx.fill();
    ctx.save();ctx.globalAlpha=0.5;ctx.fillStyle='#FF7F9A';ctx.beginPath();ctx.ellipse(75,56,4,2.5,0,0,7);ctx.fill();ctx.restore();
    ctx.restore()}
  else if(tipo==='gato'){const tt=lf/30,f=color==='#FF8C42'?'#E8A04A':(color||'#E8A04A'),b=Math.abs(Math.sin(tt*7))*3,c=Math.sin(tt*3)*6;
    ctx.save();ctx.globalAlpha=0.2;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(52,94,44,5,0,0,7);ctx.fill();ctx.restore();
    sh(`M84 72 Q100 ${56+c} ${94+c} ${34}`,null,9);ctx.strokeStyle=f;ctx.lineWidth=5;ctx.stroke(new Path2D(`M84 72 Q100 ${56+c} ${94+c} ${34}`));ctx.strokeStyle=INK;
    sh('M34 72 Q36 52 62 52 Q90 52 88 74 Q86 90 60 90 Q36 90 34 72 Z',f,4);
    sh('M48 56 L52 70 M62 53 L64 68 M76 56 L74 70',null,3);
    [[40,82],[50,84],[74,84],[82,82]].forEach(([x,y])=>sh(`M${x} ${y} L${x} 92`,null,7));
    ctx.save();ctx.translate(0,b);
    sh('M14 70 L16 52 L26 60 Z M34 58 L40 46 L44 62 Z',f,3.5);
    sh('M42 70 A16 14 0 1 1 10 70 A16 14 0 1 1 42 70 Z',f,4);
    sh('M18 70 Q20 67 23 70 M30 70 Q33 67 36 70',null,2.5);sh('M24 77 L27 79 L30 77',null,2);sh('M6 74 L18 75 M6 79 L18 77 M44 74 L34 75',null,1.5);
    ctx.restore();
    sh('M2 90 Q4 80 16 82 Q30 82 30 90 Q28 96 16 96 Q4 96 2 90 Z','#C8323A',3);sh('M8 86 Q16 83 25 87',null,0.01);ctx.strokeStyle='#F6CDBE';ctx.lineWidth=3;ctx.stroke(new Path2D('M8 86 Q16 83 25 87'));ctx.strokeStyle=INK;}
  else if(tipo==='manzana'){const tt=lf/30;
    sh('M50 26 C30 14 8 26 10 54 C12 82 32 98 50 92 C68 98 88 82 90 54 C92 26 70 14 50 26 Z','#B5523A',6);
    sh('M70 40 C86 46 86 70 76 78 C70 70 64 52 70 40 Z','#F1E2B8',4);
    [[30,46,8],[40,74,6],[58,62,7],[26,66,5]].forEach(([x,y,r])=>sh(`M${x+r} ${y} A${r} ${r*0.8} 0 1 1 ${x-r} ${y} A${r} ${r*0.8} 0 1 1 ${x+r} ${y} Z`,'#5A3A22',2.5));
    sh('M50 26 Q50 12 56 4',null,5);sh('M54 12 Q66 2 76 10 Q64 18 54 12 Z','#7A8A3A',3);
    const w=Math.sin(tt*5)*4;sh(`M74 60 Q${80+w} 52 ${84} ${44+w} Q${90} ${38} ${86+w} ${34}`,'rgba(0,0,0,0)',9);ctx.lineWidth=5;ctx.strokeStyle='#F2A5B5';ctx.stroke(new Path2D(`M74 60 Q${80+w} 52 ${84} ${44+w} Q${90} ${38} ${86+w} ${34}`));ctx.fillStyle=INK;ctx.beginPath();ctx.arc(86+w,35,1.5,0,7);ctx.fill();
    for(let i=0;i<3;i++){ctx.save();ctx.globalAlpha=0.5+0.5*Math.sin(tt*3+i);sh(`M${20+i*18} ${16-i*3} q-5 -5 0 -10 q5 -5 0 -10`,null,3);ctx.strokeStyle='#7A9A3A';ctx.lineWidth=3;ctx.stroke(new Path2D(`M${20+i*18} ${16-i*3} q-5 -5 0 -10 q5 -5 0 -10`));ctx.restore()}}
  else if(tipo==='dosMedallas'){const tt=lf/30;const fl=(d,c)=>{ctx.fillStyle=c;ctx.fill(new Path2D(d))};
    const pat=(cx,cy,r,w)=>{let d='';[[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b],i)=>{const px=-b,py=a;d+=`M${cx+a*w*0.35+px*w*0.35} ${cy+b*w*0.35+py*w*0.35} L${cx+a*r+px*r*0.42} ${cy+b*r+py*r*0.42} Q${cx+a*r*0.9} ${cy+b*r*0.9} ${cx+a*r-px*r*0.42} ${cy+b*r-py*r*0.42} L${cx+a*w*0.35-px*w*0.35} ${cy+b*w*0.35-py*w*0.35} Z `});return d};
    sh('M12 2 L36 2 L36 44 L12 44 Z','#1E1E24',3);fl('M18 2 L30 2 L30 44 L18 44 Z','#F4F1EA');fl('M22 2 L26 2 L26 44 L22 44 Z','#C0392B');sh('M12 2 L36 2 L36 44 L12 44 Z',null,3);
    sh(pat(24,64,19,10),'#C9CED6',4);fl(pat(24,64,14,7),'#1E1E24');fl('M19 59 L29 59 L29 69 L19 69 Z','#1E1E24');
    sh('M64 2 L88 2 L88 44 L64 44 Z','#E58FA0',3);fl('M64 2 L68 2 L68 44 L64 44 Z','#B9BEC6');fl('M84 2 L88 2 L88 44 L84 44 Z','#B9BEC6');sh('M64 2 L88 2 L88 44 L64 44 Z',null,3);
    sh(pat(76,64,19,10),'#D7DCE2',4);sh('M83 64 A7 7 0 1 1 69 64 A7 7 0 1 1 83 64 Z','#C0392B',3);fl('M79.5 64 A3.5 3.5 0 1 1 72.5 64 A3.5 3.5 0 1 1 79.5 64 Z',ORO);
    const a=(Math.sin(tt*2)+1)/2;ctx.fillStyle=`rgba(255,255,255,${0.3+0.45*a})`;ctx.beginPath();ctx.ellipse(17,56,3,8,-0.6,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(69,56,3,8,-0.6,0,7);ctx.fill()}
  else if(tipo==='balsaOro'){ctx.translate(-6,-6);dibBalsaMuisca(ctx,50,74,0.205,true,lf/30,false)}
  else if(tipo==='esmeralda'){const tt=lf/30;ctx.translate(0,Math.sin(tt*2)*2);
    sh('M30 16 L70 16 L88 34 L88 70 L70 88 L30 88 L12 70 L12 34 Z','#16904F',6);
    sh('M36 30 L64 30 L74 40 L74 64 L64 74 L36 74 L26 64 L26 40 Z','#3CC878',3);
    ctx.fillStyle='rgba(0,60,30,0.35)';ctx.fill(new Path2D('M64 74 L74 64 L88 70 L70 88 Z M36 74 L30 88 L12 70 L26 64 Z'));
    sh('M30 16 L36 30 M70 16 L64 30 M88 34 L74 40 M88 70 L74 64 M70 88 L64 74 M30 88 L36 74 M12 70 L26 64 M12 34 L26 40',null,3);
    ctx.fillStyle='rgba(255,255,255,0.55)';ctx.fill(new Path2D('M38 34 L52 34 L36 58 L30 52 L30 42 Z'));
    const a=(Math.sin(tt*3)+1)/2;if(a>0.3){const r=4+a*7;ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.beginPath();ctx.moveTo(70,22-r*2);ctx.lineTo(70+r*0.4,22-r*0.4);ctx.lineTo(70+r*2,22);ctx.lineTo(70+r*0.4,22+r*0.4);ctx.lineTo(70,22+r*2);ctx.lineTo(70-r*0.4,22+r*0.4);ctx.lineTo(70-r*2,22);ctx.lineTo(70-r*0.4,22-r*0.4);ctx.closePath();ctx.fill()}}
  else if(tipo==='medallaLezo'){const tt=lf/30;
    sh('M96 50 A46 46 0 1 1 4 50 A46 46 0 1 1 96 50 Z','#B87333',6);sh('M88 50 A38 38 0 1 1 12 50 A38 38 0 1 1 88 50 Z','#D4955A',3);
    ctx.fillStyle='#8A5226';for(let a=0;a<36;a++){ctx.beginPath();ctx.arc(50+42*Math.cos(a/36*6.283),50+42*Math.sin(a/36*6.283),1.3,0,7);ctx.fill()}
    const bz='#7A4A22';ctx.strokeStyle=bz;ctx.fillStyle=bz;ctx.lineWidth=3.5;
    ctx.beginPath();ctx.moveTo(20,74);ctx.lineTo(80,74);ctx.stroke();
    ctx.beginPath();ctx.arc(35,30,5.5,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(27,26);ctx.lineTo(35,20);ctx.lineTo(43,26);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(31,37);ctx.lineTo(39,37);ctx.lineTo(41,58);ctx.lineTo(29,58);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(32,58);ctx.lineTo(30,73);ctx.moveTo(38,58);ctx.lineTo(41,73);ctx.moveTo(39,41);ctx.lineTo(50,47);ctx.moveTo(31,41);ctx.lineTo(25,52);ctx.stroke();
    ctx.beginPath();ctx.arc(66,47,5,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(62,52);ctx.lineTo(69,52);ctx.lineTo(70,64);ctx.lineTo(61,64);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(62,64);ctx.lineTo(56,66);ctx.lineTo(56,74);ctx.moveTo(69,64);ctx.lineTo(74,73);ctx.moveTo(62,55);ctx.lineTo(55,56);ctx.stroke();
    ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(56,57);ctx.lineTo(44,48);ctx.stroke();
    ctx.font='bold 8px Fredoka, sans-serif';ctx.textAlign='center';ctx.fillText('DON BLASS',66,37);ctx.font='bold 9px Fredoka, sans-serif';ctx.fillText('1741',50,86);
    const a=(Math.sin(tt*2)+1)/2;ctx.fillStyle=`rgba(255,240,200,${0.25+0.35*a})`;ctx.beginPath();ctx.ellipse(26,24,5,11,-0.7,0,7);ctx.fill();
    if(ICOG&&ICOG.tachado){ctx.lineWidth=10;ctx.strokeStyle='#E23B3B';ctx.beginPath();ctx.moveTo(10,10);ctx.lineTo(90,90);ctx.moveTo(90,10);ctx.lineTo(10,90);ctx.stroke()}}
  else if(tipo==='medalla'){const tt=lf/30;
    sh('M30 4 L46 4 L58 46 L42 46 Z','#C0392B',4);sh('M70 4 L54 4 L42 46 L58 46 Z','#2C4A8C',4);
    sh('M86 66 A34 34 0 1 1 18 66 A34 34 0 1 1 86 66 Z',ORO,6);sh('M74 66 A22 22 0 1 1 30 66 A22 22 0 1 1 74 66 Z','#F7D774',3);
    sh('M52 50 L56 62 L69 62 L58 70 L62 82 L52 74 L42 82 L46 70 L35 62 L48 62 Z','#E0A92E',2.5);
    const a=(Math.sin(tt*2)+1)/2;ctx.fillStyle=`rgba(255,255,255,${0.35+0.4*a})`;ctx.beginPath();ctx.ellipse(36,54,6,11,-0.6,0,7);ctx.fill()}
  else if(tipo==='nevera'||tipo==='neveraOro'){const ab=tipo==='neveraOro',tt=lf/30;
    sh('M14 10 L86 10 L86 90 L14 90 Z','#A8693A',6);for(let i=0;i<5;i++)sh(`M${22+i*14} 12 L${22+i*14} 88`,null,1.5);
    sh('M10 2 L90 2 L90 12 L10 12 Z','#7A4A28',5);sh('M18 90 L26 90 L26 98 L18 98 Z M74 90 L82 90 L82 98 L74 98 Z','#5A3820',4);
    sh('M20 18 L80 18 L80 40 L20 40 Z','#BD7F48',5);sh('M70 26 L76 26 L76 32 L70 32 Z','#E8C45A',3);
    if(!ab){sh('M20 46 L80 46 L80 84 L20 84 Z','#BD7F48',5);sh('M70 60 L76 60 L76 70 L70 70 Z','#E8C45A',3);sh('M20 52 L16 52 M20 78 L16 78',null,5)}
    else{const g=ctx.createRadialGradient(50,70,4,50,70,44);g.addColorStop(0,'rgba(255,220,110,0.95)');g.addColorStop(1,'rgba(255,200,80,0)');
      sh('M20 46 L80 46 L80 84 L20 84 Z','#3A2618',5);ctx.fillStyle=g;ctx.fillRect(0,26,100,90);
      [[30,78,9],[44,74,11],[58,77,10],[70,79,8],[37,66,8],[52,63,10],[64,67,8],[46,54,7]].forEach(([x,y,r])=>{const p=new Path2D(`M${x-r} ${y} Q${x-r} ${y-r} ${x} ${y-r} Q${x+r*1.1} ${y-r*0.8} ${x+r} ${y+r*0.2} Q${x} ${y+r*0.9} ${x-r} ${y} Z`);ctx.fillStyle='#F2C230';ctx.fill(p);ctx.lineWidth=3;ctx.stroke(p);ctx.fillStyle='#FFF2B0';ctx.beginPath();ctx.arc(x-r*0.3,y-r*0.4,r*0.25,0,7);ctx.fill()});
      sh('M20 46 L4 40 L4 90 L20 84 Z','#BD7F48',5);sh('M8 60 L12 60 L12 70 L8 70 Z','#E8C45A',2);
      for(let i=0;i<5;i++){const a=Math.max(0,Math.sin(tt*3+i*1.7));if(a<0.2)continue;const x=[26,50,72,38,62][i],y=[50,44,52,36,40][i],r=4+a*4;ctx.fillStyle=`rgba(255,250,200,${a})`;ctx.beginPath();ctx.moveTo(x,y-r*2);ctx.lineTo(x+r*0.4,y-r*0.4);ctx.lineTo(x+r*2,y);ctx.lineTo(x+r*0.4,y+r*0.4);ctx.lineTo(x,y+r*2);ctx.lineTo(x-r*0.4,y+r*0.4);ctx.lineTo(x-r*2,y);ctx.lineTo(x-r*0.4,y-r*0.4);ctx.fill()}}}
  else if(tipo==='pepitas'){const tt=lf/30;ctx.translate(0,24);
    sh('M2 60 Q50 92 98 60 Q90 48 50 48 Q10 48 2 60 Z','#6E6A66',6);sh('M10 58 Q50 76 90 58 Q50 50 10 58 Z','#8C8682',3);
    [[30,58,9],[46,56,12],[62,59,10],[74,57,7],[38,50,8],[55,48,10]].forEach(([x,y,r])=>{const p=new Path2D(`M${x-r} ${y} Q${x-r} ${y-r} ${x} ${y-r} Q${x+r*1.1} ${y-r*0.8} ${x+r} ${y+r*0.2} Q${x} ${y+r*0.9} ${x-r} ${y} Z`);ctx.fillStyle='#F2C230';ctx.fill(p);ctx.lineWidth=3;ctx.stroke(p);ctx.fillStyle='#FFF2B0';ctx.beginPath();ctx.arc(x-r*0.3,y-r*0.4,r*0.25,0,7);ctx.fill()});
    for(let i=0;i<4;i++){const a=Math.max(0,Math.sin(tt*3+i*1.9));if(a<0.2)continue;const x=[34,58,72,46][i],y=[34,30,42,24][i],r=4+a*5;ctx.fillStyle=`rgba(255,236,120,${a})`;ctx.beginPath();ctx.moveTo(x,y-r*2);ctx.lineTo(x+r*0.4,y-r*0.4);ctx.lineTo(x+r*2,y);ctx.lineTo(x+r*0.4,y+r*0.4);ctx.lineTo(x,y+r*2);ctx.lineTo(x-r*0.4,y+r*0.4);ctx.lineTo(x-r*2,y);ctx.lineTo(x-r*0.4,y-r*0.4);ctx.fill()}}
  else if(tipo==='sacos'){const s=(x,y,k)=>{ctx.save();ctx.translate(x,y);ctx.scale(k,k);sh('M-14 -34 Q-34 -14 -28 14 Q-24 24 0 24 Q24 24 28 14 Q34 -14 14 -34 L20 -46 Q0 -38 -20 -46 Z','#E3CB98',5);sh('M-15 -33 Q0 -28 15 -33',null,5);ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(15);ctx.fillText('ARROZ',0,-5);ctx.restore()};s(30,72,0.95);s(76,74,0.9);s(52,34,0.85)}
  else if(tipo==='monedaBarba'){ctx.translate(0,Math.sin(lf/30*3)*2-4);const BR='#B5652F',OS='#5A2E14';
    const o=(r,c,l)=>{ctx.beginPath();ctx.arc(50,50,r,0,7);if(c){ctx.fillStyle=c;ctx.fill()}if(l){ctx.lineWidth=l;ctx.stroke()}};
    ctx.strokeStyle=INK;o(48,'#D98B4A',4);ctx.strokeStyle=OS;o(41,BR,1.8);for(let i=0;i<36;i++){const a=i/36*6.283;ctx.beginPath();ctx.arc(50+44.5*Math.cos(a),50+44.5*Math.sin(a),1.3,0,7);ctx.fillStyle=OS;ctx.fill()}
    ctx.strokeStyle=OS;sh('M26 46 Q20 70 33 74 Q34 84 43 82 Q50 90 57 82 Q66 84 67 74 Q80 70 74 46 Q66 60 50 60 Q34 60 26 46 Z','#F2C585',2.6);
    sh('M36 68 Q39 74 36 78 M50 72 V84 M64 68 Q61 74 64 78 M43 70 Q45 76 43 80 M57 70 Q55 76 57 80',null,1.5);
    sh('M45 22 Q47 36 43 43 Q50 49 57 43 Q53 36 55 22',null,2.8);
    sh('M50 49 Q40 45 33 52 Q28 57 23 53 Q27 65 38 62 Q46 60 50 54 Q54 60 62 62 Q73 65 77 53 Q72 57 67 52 Q60 45 50 49 Z','#7A3E1C',2.2);sh('M43 65 Q50 70 57 65 Q50 62 43 65 Z','#5A2E14',1.6);ctx.strokeStyle=INK;
    if(ICOG&&ICOG.frase){ctx.fillStyle='#FFF1C9';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(6.4);const t2='LA BARBA ES UNA CARGA INÚTIL';ctx.save();ctx.translate(50,50);const paso=0.178;[...t2].forEach((ch,i)=>{const a=(i-(t2.length-1)/2)*paso;ctx.save();ctx.rotate(a);ctx.fillText(ch,0,-34.5);ctx.restore()});ctx.restore()}}
  else if(tipo==='tijeras'){const a=0.12+0.2*Math.abs(Math.sin(lf/30*6));[-1,1].forEach(s=>{ctx.save();ctx.translate(50,52);ctx.rotate(s*a);sh('M-5 8 L-2 -52 L4 -46 L7 8 Z','#D5DCE3',4);ctx.beginPath();ctx.arc(s*8,30,14,0,7);ctx.lineWidth=13;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=6;ctx.strokeStyle='#E8453C';ctx.stroke();ctx.strokeStyle=INK;sh('M0 4 L'+(s*5)+' 19',null,8);ctx.restore()});ctx.beginPath();ctx.arc(50,52,4,0,7);ctx.fillStyle='#5A5F66';ctx.fill()}
  else if(tipo==='periodicoCarne'){ctx.translate(0,-18);sh('M2 6 L98 6 L98 96 L2 96 Z','#F4EDDC',5);ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(11);ctx.fillText('NOTICIAS 1876',50,16);sh('M8 25 H92',null,3);ctx.font=font(14);ctx.fillText('¡LLUEVE',50,36);ctx.fillText('CARNE!',50,51);sh('M14 66 Q16 60 24 60 Q32 58 36 64 Q40 72 30 76 Q20 80 14 74 Q10 70 14 66 Z','#B8283A',2.5);sh('M18 66 Q26 62 34 66',null,0.01);ctx.strokeStyle='#F3D2C4';ctx.lineWidth=2.5;ctx.stroke(new Path2D('M18 66 Q26 62 34 66'));ctx.strokeStyle=INK;sh('M48 62 h42 M48 70 h42 M48 78 h42 M10 88 h80',null,2.5)}
  else if(tipo==='periodico'){ctx.translate(0,-18);sh('M2 6 L98 6 L98 96 L2 96 Z','#F4EDDC',5);ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font(13);ctx.fillText('THE BULLETIN',50,17);sh('M8 26 H92',null,3);ctx.font=font(15);ctx.fillText('NORTON I',50,38);ctx.font=font(9);ctx.fillText('EMPERADOR',50,50);sh('M10 62 h36 M10 70 h36 M10 78 h36 M10 86 h28 M56 62 h34 M56 70 h34 M56 78 h34 M56 86 h26',null,2.5)}
  else if(tipo==='pizarra'){ctx.translate(0,8);dibPizarra(ctx,(ICOG&&ICOG.texto)||'3 + 2',6)}
  else if(tipo==='documento'){sh('M18 8 L82 8 L82 92 L18 92 Z','#FBF0D0',6);sh('M12 8 L88 8 M12 92 L88 92',null,10);sh('M30 24 L70 24 M30 36 L70 36 M30 48 L70 48 M30 60 L52 60',null,4);sh('M30 77 q8 -12 14 0 t14 -2',null,3);sh('M77 73 A11 11 0 1 1 55 73 A11 11 0 1 1 77 73 Z','#C0392B',4)}
  else if(tipo==='barco'){sh('M48 6 L48 62',null,6);sh('M54 10 C70 22 80 38 84 56 L54 56 Z','#FFFFFF',5);sh('M42 18 C32 30 26 42 22 56 L42 56 Z','#FFFFFF',5);sh('M64 30 L70 38 L66 44',null,3);
    sh('M4 60 L96 60 L82 90 L18 90 Z',color==='#FF8C42'?'#A0522D':color,7);sh('M36 66 L44 74 L40 84 M64 68 L70 76',null,4)}
  else if(tipo==='canasta'){[[34,40,'#FF6B6B'],[52,32,'#FFD93D'],[68,42,'#6BCB77'],[48,46,'#FF8C42']].forEach(([a,b,f])=>sh(`M${a+13} ${b} A13 13 0 1 1 ${a-13} ${b} A13 13 0 1 1 ${a+13} ${b} Z`,f,5));
    sh('M8 50 L92 50 L80 94 L20 94 Z','#C68642',7);sh('M14 66 L86 66 M18 80 L82 80',null,4)}
  else if(tipo==='torre'){const f=color==='#FF8C42'?'#A0522D':color;sh('M50 0 L50 12',null,5);sh('M45 12 L55 12 L59 36 L41 36 Z',f,6);sh('M33 36 L67 36 L67 43 L33 43 Z',f,6);sh('M37 43 L63 43 L70 64 L30 64 Z',f,6);sh('M41 47 L66 61 M59 47 L34 61',null,3);sh('M24 64 L76 64 L76 71 L24 71 Z',f,6);sh('M28 71 L72 71 L94 98 L71 98 C66 84 34 84 29 98 L6 98 Z',f,6)}
  else if(tipo==='libro'){sh('M50 26 C36 16 18 16 4 22 L4 86 C18 80 36 80 50 90 C64 80 82 80 96 86 L96 22 C82 16 64 16 50 26 Z',color==='#FF8C42'?'#FF6B6B':color,7);
    sh('M50 26 C38 20 22 20 12 24 L12 78 C22 74 38 74 50 82 C62 74 78 74 88 78 L88 24 C78 20 62 20 50 26 Z','#F4F1EA',5);sh('M50 26 L50 82',null,5);sh('M20 38 L42 40 M20 50 L42 52 M20 62 L42 64 M58 40 L80 38 M58 52 L80 50 M58 64 L80 62',null,3)}
  else if(tipo==='emu'){const f=color==='#FF8C42'?'#8B6F4E':color,sw=Math.sin(lf/30*8)*8,cb=Math.sin(lf/30*4)*2;
    sh(`M40 50 L${38+sw} 74 L${34+sw*1.5} 96 L${43+sw*1.5} 97`,null,5);sh(`M50 50 L${52-sw} 74 L${56-sw*1.5} 96 L${65-sw*1.5} 97`,null,5);
    sh(`M58 30 C66 22 64 12 ${68+cb} 6`,null,13);ctx.strokeStyle='#7A8FA6';sh(`M58 30 C66 22 64 12 ${68+cb} 6`,null,6);ctx.strokeStyle=INK;
    sh('M10 34 C10 18 32 14 46 16 C60 18 66 28 64 40 C62 52 46 56 30 54 C16 52 10 44 10 34 Z',f,6);
    sh('M16 40 L10 48 M26 48 L22 56 M38 52 L36 59 M50 50 L52 57',null,3);
    sh(`M${74+cb} 5 L${88+cb} 8 L${74+cb} 11 Z`,'#F4F1EA',4);
    sh(`M${78+cb} 6 A9 9 0 1 1 ${60+cb} 6 A9 9 0 1 1 ${78+cb} 6 Z`,'#7A8FA6',5);
    ctx.fillStyle=INK;ctx.beginPath();ctx.arc(72+cb,3.5,2.4,0,7);ctx.fill()}
  else if(tipo==='perro'){const f=color==='#FF8C42'?'#E3A869':color,sw=Math.sin(lf/30*6)*4,wg=Math.sin(lf/30*10)*4;
    sh(`M18 52 C6 ${46+wg} 6 ${30+wg} 18 ${32+wg} C26 ${34+wg} 22 ${44+wg} 16 ${42+wg}`,null,10);ctx.strokeStyle=f;sh(`M18 52 C6 ${46+wg} 6 ${30+wg} 18 ${32+wg} C26 ${34+wg} 22 ${44+wg} 16 ${42+wg}`,null,4);ctx.strokeStyle=INK;
    sh(`M24 64 L${22+sw} 94 M33 66 L${33-sw} 94 M58 66 L${58-sw} 94 M66 64 L${68+sw} 94`,null,6);
    sh('M16 56 C16 44 30 42 46 42 C62 42 72 46 72 58 C72 68 60 72 44 72 C28 72 16 68 16 56 Z',f,6);
    sh('M65 30 L67 16 L77 24 Z',f,5);sh('M79 24 L87 14 L89 30 Z',f,5);
    sh('M80 37 C92 35 99 40 97 46 C95 51 86 51 80 49 Z',f,5);
    sh('M91 38 A15 15 0 1 1 61 38 A15 15 0 1 1 91 38 Z',f,6);ctx.fillStyle=f;ctx.beginPath();ctx.ellipse(87,43,7,5.5,0,0,7);ctx.fill();
    ctx.fillStyle=INK;ctx.beginPath();ctx.arc(96,43,3.2,0,7);ctx.fill();ctx.beginPath();ctx.arc(78,34,2.6,0,7);ctx.fill()}
  else if(['bosco','boscoCamina','boscoFeliz','estatuaBosco','urna'].includes(tipo)){const t=lf/30,est=tipo==='estatuaBosco';
    const P1=est?'#B07A3C':'#35303A',P2=est?'#C99550':'#4A4350',P3=est?'#D6A862':'#6A5E66';
    const el=(x,y,rx,ry,f,lw=3,r=0)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,r,0,7);ctx.fillStyle=f;ctx.fill();if(lw){ctx.lineWidth=lw;ctx.stroke()}};
    const cola=(d)=>{ctx.strokeStyle=INK;sh(d,null,11);ctx.strokeStyle=P1;sh(d,null,6);ctx.strokeStyle=INK};
    const cabeza=(cx,cy,feliz)=>{sh(`M${cx-17} ${cy-12} C${cx-34} ${cy-14} ${cx-34} ${cy+12} ${cx-24} ${cy+16} C${cx-17} ${cy+12} ${cx-15} ${cy} ${cx-12} ${cy-8} Z`,P2,3);sh(`M${cx+17} ${cy-12} C${cx+34} ${cy-14} ${cx+34} ${cy+12} ${cx+24} ${cy+16} C${cx+17} ${cy+12} ${cx+15} ${cy} ${cx+12} ${cy-8} Z`,P2,3);
      el(cx,cy,21,20,P1,3.5);el(cx-7,cy-12,7,4,'rgba(255,255,255,0.22)',0,-0.4);el(cx,cy+9,13,10,P3,2.5);
      if(feliz){sh(`M${cx-7} ${cy+12} Q${cx} ${cy+25} ${cx+7} ${cy+12} Z`,'#7A2A2E',2.5);el(cx,cy+18,4,4,'#FF8A8E',0)}else sh(`M${cx-6} ${cy+13} Q${cx-3} ${cy+16} ${cx} ${cy+12} Q${cx+3} ${cy+16} ${cx+6} ${cy+13}`,null,2);
      el(cx,cy+5,6,4,INK,0);el(cx-2,cy+4,1.8,1,'#FFFFFF',0);
      [-9,9].forEach(a=>{const bl=!est&&(lf%96)<4;el(cx+a,cy-4,4.6,bl?0.8:5,est?P3:'#FFFFFF',2);if(!bl){el(cx+a,cy-3,3,3.4,est?'#7A5228':'#4A2A18',0);el(cx+a-1,cy-4.5,1.2,1.2,'#FFFFFF',0)}el(cx+a,cy-11,3.4,1.8,est?P3:'#B98A5A',0)})};
    const panuelo=(cx,y)=>{const c=est?P2:'#D93A34';sh(`M${cx-17} ${y} Q${cx} ${y+7} ${cx+17} ${y} L${cx+2} ${y+17} Z`,c,3);if(!est){el(cx-5,y+7,1.5,1.5,'#FFFFFF',0);el(cx+6,y+6,1.5,1.5,'#FFFFFF',0)}};
    const sentado=(feliz)=>{const wg=est?0:Math.sin(t*(feliz?16:6))*7;cola(`M68 86 Q92 ${88} 90 ${66+wg}`);
      el(28,79,14,16,P1,3.5);el(72,79,14,16,P1,3.5);sh('M30 52 C26 66 28 84 36 93 L64 93 C72 84 74 66 70 52 Z',P1,3.5);el(50,68,10,15,P3,0);
      [40,60].forEach(x=>{sh(`M${x-6} 68 L${x-6} 94 L${x+6} 94 L${x+6} 68`,P1,3);el(x,94,8,5,P2,2.5)});el(21,94,9,4.5,P2,2.5);el(79,94,9,4.5,P2,2.5);
      const b=est?0:Math.sin(t*3)*0.8;panuelo(50,48+b);cabeza(50,30+b,feliz)};
    if(tipo==='bosco')sentado(false);
    else if(tipo==='boscoFeliz'){sentado(true);[[8,22,'#FF6B6B'],[90,14,'#4D96FF'],[96,44,'#6BCB77'],[4,52,'#FFD93D'],[22,2,'#B37BFF'],[76,0,'#FF8C42']].forEach(([x,y,c],i)=>{ctx.save();ctx.translate(x,(y+t*22+i*5)%62);ctx.rotate(t*3+i);ctx.fillStyle=c;ctx.fillRect(-3,-2,7,5);ctx.restore()})}
    else if(tipo==='boscoCamina'){const sw=Math.sin(t*8)*6,wg=Math.sin(t*12)*7;ctx.save();if(ICOG.mirar===-1){ctx.translate(100,0);ctx.scale(-1,1)}
      cola(`M14 56 Q0 ${52} 6 ${32+wg}`);[[24,-1],[34,1],[60,1],[70,-1]].forEach(([x,d])=>{ctx.strokeStyle=INK;sh(`M${x} 68 L${x+sw*d} 93`,null,12);ctx.strokeStyle=P1;sh(`M${x} 68 L${x+sw*d} 92`,null,7);ctx.strokeStyle=INK;el(x+sw*d+2,94,6,3.5,P2,2)});
      el(44,62,33,18,P1,3.5);el(38,53,18,5,'rgba(255,255,255,0.14)',0);const b=Math.sin(t*16)*1;panuelo(68,52+b);cabeza(71,34+b,true);ctx.restore()}
    else if(est){sh('M14 98 L18 90 L82 90 L86 98 Z','#9A958C',3);sh('M24 90 L27 62 L73 62 L76 90 Z','#BDB7AC',3);sh('M20 62 L80 62 L80 55 L20 55 Z','#CFC9BE',3);
      sh('M37 69 H63 V83 H37 Z',P1,2.5);ctx.fillStyle='#FFF3D6';ctx.font=font(8);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('BOSCO',50,76.5);
      sh('M30 55 C32 40 38 36 50 36 C62 36 68 40 70 55 Z',P1,3);panuelo(50,38);cabeza(50,20,true);
      const br=0.5+0.5*Math.sin(t*5);[[18,14],[84,30]].forEach(([x,y],i)=>{const r=5+(i?1-br:br)*4;sh(`M${x} ${y-r} Q${x+1} ${y-1} ${x+r} ${y} Q${x+1} ${y+1} ${x} ${y+r} Q${x-1} ${y+1} ${x-r} ${y} Q${x-1} ${y-1} ${x} ${y-r} Z`,'#FFF3A8',1.5)})}
    else{sh('M12 94 V58 H18 V94 M82 94 V58 H88 V94','#7A5232',3);sh('M4 58 H96 V68 H4 Z','#A8704A',3.5);sh('M24 58 V24 H76 V58 Z','#4D96FF',3.5);sh('M20 24 H80 V16 H20 Z','#2C4A8C',3.5);
      const p=(t*0.9)%1,y=-8+p*24;ctx.save();ctx.beginPath();ctx.rect(0,-20,100,40);ctx.clip();sh(`M40 ${y} H60 V${y+22} H40 Z`,'#FFFFFF',2.5);sh(`M44 ${y+9} l4 5 l8 -9`,null,2.5);ctx.restore();sh('M34 20 H66',null,4);
      ctx.fillStyle='#FFFFFF';ctx.font=font(13);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('VOTOS',50,42)}}
  else if(tipo==='periodicoPerro'||tipo==='periodicoChina'){const ch=tipo==='periodicoChina';
    const T=(s,x,y,px,cl=INK)=>{ctx.fillStyle=cl;ctx.font=font(px);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y)};
    sh('M4 2 H96 V98 H4 Z','#F4EEDC',4);if(ch){ctx.fillStyle='#B5352E';ctx.fillRect(8,6,84,17);T('DIARIO DE CHINA',50,15,9,'#FFFFFF')}else T('NOTICIAS',50,15,15);
    sh('M10 27 H90',null,2);T('¡UN PERRO',50,37,12);T('ALCALDE!',50,50,13);
    sh('M30 59 H70 V92 H30 Z','#CFE3EE',2);ctx.save();ctx.translate(31,59);ctx.scale(0.34,0.34);dibIcono(ctx,'bosco',0,0,100,color,lf);ctx.restore();
    ctx.lineWidth=2;[63,70,77,84,91].forEach(y=>sh(`M10 ${y} H26 M74 ${y} H90`,null,2))}
  else if(tipo==='ganso'){const t=lf/30,al=Math.sin(t*14)*0.45,pk=Math.abs(Math.sin(t*9))*4,cb=Math.sin(t*5)*2;
    ctx.strokeStyle='#FF8C42';sh('M38 78 L36 94 M52 78 L54 94',null,5);ctx.strokeStyle=INK;
    sh('M28 94 L40 94 L34 99 Z M48 94 L60 94 L54 99 Z','#FF8C42',3);
    sh('M14 60 L2 48 L10 66 Z','#FFFFFF',5);
    sh('M14 60 C14 44 34 40 52 44 C64 46 72 52 74 62 C76 76 62 84 42 84 C24 84 14 74 14 60 Z','#FFFFFF',6);
    sh(`M64 52 C66 38 ${62+cb} 26 ${74+cb} 16`,null,16);ctx.strokeStyle='#FFFFFF';sh(`M64 52 C66 38 ${62+cb} 26 ${74+cb} 16`,null,9);ctx.strokeStyle=INK;
    sh(`M${86+cb} ${12-pk/2} L${100+cb} ${13-pk} L${86+cb} ${16} Z`,'#FF8C42',4);sh(`M${86+cb} 16 L${99+cb} ${18+pk} L${86+cb} 20 Z`,'#FF8C42',4);
    sh(`M${88+cb} 14 A12 12 0 1 1 ${64+cb} 14 A12 12 0 1 1 ${88+cb} 14 Z`,'#FFFFFF',5);
    ctx.fillStyle=INK;ctx.beginPath();ctx.arc(80+cb,11,2.6,0,7);ctx.fill();
    ctx.save();ctx.translate(30,54);ctx.rotate(-al-0.15);sh('M0 0 C8 -24 30 -26 40 -12 C30 -4 14 4 0 0 Z','#E4E7EB',5);sh('M12 -6 L30 -10 M8 -12 L24 -18',null,3);ctx.restore()}
  else if(tipo==='conejos'){const t=lf/30,d=ICOG.mirar===-1?-1:1;
    [[18,76,0.6],[68,74,0.6],[-6,100,0.8],[44,96,0.78],[92,101,0.8]].forEach(([cx,cy,sc],i)=>conejo(ctx,d>0?cx:100-cx,cy,sc,d,t,COLCON[(i+1)%COLCON.length],i*1.1))}
  else if(tipo==='jaulas'){const t=lf/30,ab=!!ICOG.abiertas;
    const jaula=(x,y,w,h,i)=>{ctx.fillStyle='rgba(60,40,20,0.25)';ctx.fillRect(x,y,w,h);
      if(!ab)conejo(ctx,x+w/2,y+h-3,0.34,i%2?-1:1,t,COLCON[i],i,false);
      ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.strokeRect(x,y,w,h);ctx.lineWidth=3.5;ctx.strokeStyle='#8B5A2B';ctx.strokeRect(x,y,w,h);
      if(!ab){ctx.strokeStyle=INK;ctx.lineWidth=2.5;for(let b=x+8;b<x+w-2;b+=8){ctx.beginPath();ctx.moveTo(b,y);ctx.lineTo(b,y+h);ctx.stroke()}}
      else{ctx.save();ctx.translate(x,y);ctx.transform(1,0.25,0,1,0,0);ctx.lineWidth=2.5;ctx.strokeStyle=INK;ctx.fillStyle='rgba(139,90,43,0.25)';ctx.fillRect(-w*0.45,0,w*0.45,h);ctx.strokeRect(-w*0.45,0,w*0.45,h);for(let b=-w*0.45+8;b<0;b+=8){ctx.beginPath();ctx.moveTo(b,0);ctx.lineTo(b,h);ctx.stroke()}ctx.restore()}
      ctx.fillStyle='#A0704A';ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.fillRect(x-3,y-5,w+6,6);ctx.strokeRect(x-3,y-5,w+6,6)};
    jaula(-14,60,40,38,0);jaula(30,60,40,38,1);jaula(74,60,40,38,2);jaula(8,18,40,38,3);jaula(52,18,40,38,4);
    if(ab)[[-10,4],[50,1],[108,5]].forEach(([cx,i],j)=>conejo(ctx,cx,104,0.4,j%2?1:-1,t,COLCON[i],j*1.4))}
  else if(tipo==='carruaje'){const t=lf/30,pa=Math.sin(t*6)*5;ctx.translate(9,0);
    const S2=(d,f,w=4)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)};
    const rueda=(x,y,r)=>{S2(`M${x+r} ${y} A${r} ${r} 0 1 1 ${x-r} ${y} A${r} ${r} 0 1 1 ${x+r} ${y} Z`,'#C9923B',4.5);ctx.save();ctx.translate(x,y);ctx.rotate(ICOG.anda?t*4:0);for(let a=0;a<6;a++){ctx.rotate(Math.PI/3);ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(r-2,0);ctx.stroke()}ctx.restore();S2(`M${x+4} ${y} A4 4 0 1 1 ${x-4} ${y} A4 4 0 1 1 ${x+4} ${y} Z`,'#5A3E2B',2.5)};
    // caballo (mira a la izquierda)
    [[-30,72],[-24,72],[-2,72],[4,72]].forEach(([lx,ly],i)=>S2(`M${lx} ${ly} L${lx+(i%2?pa:-pa)*0.6} 98`,null,5));[[-30,72],[-24,72],[-2,72],[4,72]].forEach(([lx,ly],i)=>{ctx.lineWidth=3;ctx.strokeStyle='#7A4A28';ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(lx+(i%2?pa:-pa)*0.6,98);ctx.stroke()});
    S2('M8 54 Q24 58 20 80',null,5);S2('M-12 68 C-40 70 -44 56 -38 48 C-30 40 -2 40 10 46 C20 52 18 68 -12 68 Z','#8B5A2B');
    S2('M-34 52 Q-40 36 -44 26 L-36 22 Q-26 34 -22 48 Z','#8B5A2B');S2('M-36 22 C-46 18 -60 24 -62 32 C-63 38 -56 40 -48 37 C-44 36 -40 32 -36 30 Z','#8B5A2B',4);
    S2('M-40 21 L-38 12 L-34 21','#8B5A2B',3);S2('M-36 22 Q-30 30 -26 46','#3A2A20',4);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(-46,27,2,0,7);ctx.fill();ctx.beginPath();ctx.arc(-59,33,1.3,0,7);ctx.fill();
    S2('M-24 50 L2 50 L2 58 L-24 58 Z','#C0392B',2.5);S2('M4 52 L26 60',null,3);
    // carruaje
    S2('M26 38 Q26 22 44 20 L114 20 Q130 22 130 38 L126 76 L30 76 Z','#1F4E3D',5);S2('M24 18 L132 18 L128 12 L28 12 Z','#163A2D',4);
    ctx.lineWidth=3;ctx.strokeStyle='#F2C14E';ctx.strokeRect(36,28,82,42);
    S2('M52 28 L102 28 L102 62 L52 62 Z','#CFE5FF',3.5);
    if(ICOG.pasajero){ctx.save();ctx.beginPath();ctx.rect(52,28,50,34);ctx.clip();const hc=ICOG.colorIcono||'#F4F1EA',bo=Math.sin(t*20)*1;
      S2(`M93 ${54+bo} A16 16 0 1 1 61 ${54+bo} A16 16 0 1 1 93 ${54+bo} Z`,hc,3);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(71,52+bo,3,0,7);ctx.arc(83,52+bo,3,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(77,61+bo,2.6,3.2,0,0,7);ctx.fill();
      S2(`M54 ${44+bo} Q77 ${22+bo} 100 ${44+bo} Q77 ${37+bo} 54 ${44+bo} Z`,'#1E1E24',2.5);ctx.restore()}
    ctx.lineWidth=3;ctx.strokeStyle=INK;ctx.strokeRect(52,28,50,34);
    rueda(44,82,14);rueda(112,80,18);
    if(ICOG.conejos){conejo(ctx,52,14,0.36,1,t,COLCON[0],0);conejo(ctx,100,14,0.36,-1,t,COLCON[2],1.5);conejo(ctx,96,62,0.3,-1,t,COLCON[1],0,false);conejo(ctx,140,100,0.4,-1,t,COLCON[3],2.2)}}
  else if(tipo==='babuino'||tipo==='babuinoPalanca'||tipo==='babuinoCarrito'||tipo==='tren'){
    const t=lf/30,PE='#8A7A64',PO='#6B5D4C',CA='#4A4038';
    const cabeza=(x,y)=>{sh(`M${x-8} ${y-14} L${x-11} ${y-23} L${x-2} ${y-18} Z`,PO,3);sh(`M${x+11} ${y-6} A13 13 0 1 1 ${x-15} ${y-6} A13 13 0 1 1 ${x+11} ${y-6} Z`,PE,5);
      sh(`M${x-2} ${y-8} L${x+22} ${y-5} C${x+27} ${y-4} ${x+27} ${y+5} ${x+22} ${y+7} L${x+2} ${y+9} C${x-4} ${y+6} ${x-5} ${y-4} ${x-2} ${y-8} Z`,CA,4);
      sh(`M${x+1} ${y+9} C${x+8} ${y+14} ${x+16} ${y+13} ${x+21} ${y+8}`,null,3);
      ctx.fillStyle='#F2C14E';[[-1,-11],[5,-11]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(x+a,y+b,2.6,0,7);ctx.fill()});ctx.fillStyle=INK;[[-0.5,-11],[5.5,-11]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(x+a,y+b,1.4,0,7);ctx.fill()});
      sh(`M${x-5} ${y-15} L${x+9} ${y-14}`,null,4);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(x+24,y,1.5,0,7);ctx.fill()};
    const gru=(p,w=13)=>{sh(p,null,w);ctx.strokeStyle=PE;sh(p,null,w-6);ctx.strokeStyle=INK};
    const erguido=(hx,hy,sw)=>{
      gru('M14 76 C0 70 0 52 8 48',11);
      gru(`M20 78 L${30+sw} 86 L${24+sw*1.4} 95`,14);gru(`M16 80 L${22-sw} 88 L${16-sw*1.4} 95`,14);
      [[24+sw*1.4,95],[16-sw*1.4,95]].forEach(([x,y])=>sh(`M${x-3} ${y} L${x+7} ${y}`,CA,7));
      gru('M30 50 L28 68 L32 78',12);
      sh('M8 78 C6 64 18 46 32 40 C42 36 50 44 46 54 C42 66 34 80 26 86 C18 90 9 86 8 78 Z',PE,6);
      sh('M10 76 C8 72 12 70 15 72 C16 76 14 80 11 80 Z','#E8907A',3);
      sh('M26 44 C32 34 46 32 50 42 C46 50 36 52 26 50 Z','#A39378',4);
      cabeza(50,30);
      const ex=(42+hx)/2,ey=Math.max(48,hy)+8;gru(`M42 48 L${ex} ${ey} L${hx} ${hy}`,13);
      sh(`M${hx+5} ${hy} A5 5 0 1 1 ${hx-5} ${hy} A5 5 0 1 1 ${hx+5} ${hy} Z`,CA,3)};
    if(tipo==='babuino'){const sw=Math.sin(t*7)*6,cb=Math.abs(Math.sin(t*7))*1.5;
      sh('M18 52 C16 30 2 26 4 50',null,11);ctx.strokeStyle=PE;sh('M18 52 C16 30 2 26 4 50',null,5);ctx.strokeStyle=INK;
      const tr=`M24 60 L${16+sw} 74 L${22+sw} 92 M34 62 L${30-sw} 76 L${36-sw} 92`,de=`M62 50 L${60-sw} 92 M72 48 L${74+sw} 92`;
      [tr,de].forEach(p=>{sh(p,null,12);ctx.strokeStyle=PE;sh(p,null,6);ctx.strokeStyle=INK});
      [[22+sw,92],[36-sw,92],[60-sw,92],[74+sw,92]].forEach(([x,y])=>sh(`M${x-4} ${y} L${x+5} ${y}`,CA,6));
      sh('M14 56 C12 46 22 44 36 42 C50 38 56 26 70 26 C82 26 84 40 78 52 C72 62 54 66 38 66 C22 66 16 62 14 56 Z',PE,6);
      sh('M14 54 C12 48 16 46 20 48 C22 52 20 58 16 58 Z','#E8907A',3);
      cabeza(82,46-cb)}
    else if(tipo==='babuinoPalanca'){const a=Math.sin(t*2.2)*0.35,lx=64+Math.sin(a)*50,ly=88-Math.cos(a)*50;
      sh('M4 88 L98 88 L98 98 L4 98 Z','#8B5E3C',5);
      [[78,-0.15,'#F4F1EA'],[92,0.1,'#E8453C']].forEach(([x,aa,c])=>{const tx=x+Math.sin(aa)*50,ty=88-Math.cos(aa)*50;sh(`M${x} 88 L${tx} ${ty}`,null,6);sh(`M${tx+6} ${ty} A6 6 0 1 1 ${tx-6} ${ty} A6 6 0 1 1 ${tx+6} ${ty} Z`,c,3)});
      sh(`M64 88 L${lx} ${ly}`,null,6);sh(`M${lx+6} ${ly} A6 6 0 1 1 ${lx-6} ${ly} A6 6 0 1 1 ${lx+6} ${ly} Z`,'#FFD93D',3);
      ctx.save();ctx.translate(0,-8);erguido(lx,ly+8,0);ctx.restore()}
    else if(tipo==='babuinoCarrito'){const sw=Math.sin(t*7)*5,r=t*4;
      sh('M52 72 L98 72 L98 80 L52 80 Z','#A0522D',5);sh('M54 74 L52 50',null,6);
      [[62,88],[90,88]].forEach(([x,y])=>{sh(`M${x+8} ${y} A8 8 0 1 1 ${x-8} ${y} A8 8 0 1 1 ${x+8} ${y} Z`,'#5A3E2B',4);sh(`M${x+Math.cos(r)*7} ${y+Math.sin(r)*7} L${x-Math.cos(r)*7} ${y-Math.sin(r)*7} M${x+Math.sin(r)*7} ${y-Math.cos(r)*7} L${x-Math.sin(r)*7} ${y+Math.cos(r)*7}`,null,3)});
      erguido(52,52,sw)}
    else{const r=t*5;
      for(let j=0;j<4;j++){const u=((t*0.7+j/4)%1);ctx.fillStyle=`rgba(240,240,240,${0.85*(1-u)})`;ctx.beginPath();ctx.arc(75+u*-30,14-u*40,6+u*12,0,7);ctx.fill()}
      sh('M68 24 L82 24 L79 40 L71 40 Z','#2B2B33',5);sh('M30 40 L86 40 L86 68 L30 68 Z','#2B2B33',6);sh('M30 48 L86 48',ORO,3);sh('M30 60 L86 60','#C0392B',4);
      sh('M52 40 C52 32 60 32 60 40 Z',ORO,3);sh('M86 58 L98 76 L86 76 Z','#C0392B',4);sh('M86 44 A5 5 0 1 1 86 54 Z',ORO,3);
      sh('M6 24 L36 24 L36 70 L6 70 Z','#C0392B',6);sh('M2 18 L40 18 L40 26 L2 26 Z','#2B2B33',4);sh('M12 32 L30 32 L30 46 L12 46 Z','#9ED8FF',4);
      sh('M4 70 L92 70 L92 76 L4 76 Z','#3A3A48',4);
      [[20,82,12],[46,82,12],[76,84,9]].forEach(([x,y,rr])=>{sh(`M${x+rr} ${y} A${rr} ${rr} 0 1 1 ${x-rr} ${y} A${rr} ${rr} 0 1 1 ${x+rr} ${y} Z`,'#C0392B',5);sh(`M${x+Math.cos(r)*rr*0.8} ${y+Math.sin(r)*rr*0.8} L${x-Math.cos(r)*rr*0.8} ${y-Math.sin(r)*rr*0.8}`,null,3)});
      sh(`M${20+Math.cos(r)*7} ${82+Math.sin(r)*7} L${46+Math.cos(r)*7} ${82+Math.sin(r)*7}`,'#AEB6BF',5)}}
  else if(tipo==='guerrero'){ctx.restore();ctx.save();ctx.translate(x,y);tcGuerrero(ctx,tam/2,tam,tam);ctx.restore();return}
  else if(tipo==='turco'){ctx.restore();ctx.save();ctx.translate(x,y);dibTurco(ctx,tam*0.5,tam,tam*0.92,lf,ICOG);ctx.restore();return}
  else if(tipo==='cabezaBarro'){const tb=lf/30;
    sh('M86 54 A36 38 0 1 1 14 54 A36 38 0 1 1 86 54 Z','#B08A6C',5);
    sh('M14 58 A6 9 0 1 1 14.1 58 Z','#B08A6C',4);sh('M86 58 A6 9 0 1 1 86.1 58 Z','#B08A6C',4);
    sh('M15 46 Q22 14 50 14 Q78 14 85 46 Q72 28 50 28 Q28 28 15 46 Z','#7E604A',4.5);sh('M80 6 A11 11 0 1 1 79.9 6 Z','#7E604A',4.5);sh('M70 16 L76 22',null,3);
    sh('M30 47 Q36 44 42 46 M58 46 Q64 44 70 47',null,4);ctx.fillStyle=INK;[36,64].forEach(a=>{ctx.beginPath();ctx.arc(a+Math.sin(tb*0.8)*1.5,55,4.5,0,7);ctx.fill()});ctx.fillStyle='#FFF';[36,64].forEach(a=>{ctx.beginPath();ctx.arc(a+1.5+Math.sin(tb*0.8)*1.5,53.5,1.4,0,7);ctx.fill()});
    sh('M50 58 L47 68 L52 69',null,3);sh('M38 76 Q44 72 50 75 Q56 72 62 76',null,4);sh('M26 36 L32 46 L28 52',null,2.2);
    ctx.fillStyle='rgba(255,255,255,0.18)';ctx.beginPath();ctx.ellipse(32,44,8,12,0.4,0,7);ctx.fill();
    sh('M-14 104 Q6 78 26 84 Q40 76 52 82 Q66 76 78 84 Q96 78 114 104 Z','#B85A3A',5);
    [[8,94,5],[30,97,4],[70,96,5],[92,95,4],[50,100,3.5]].forEach(([a,b,r])=>sh(`M${a+r} ${b} A${r} ${r} 0 1 1 ${a-r} ${b} A${r} ${r} 0 1 1 ${a+r} ${b} Z`,'#9C4A30',2.5))}
  else if(tipo==='tinaja'){sh('M30 14 L70 14 L68 26 Q94 40 90 66 Q84 96 50 96 Q16 96 10 66 Q6 40 32 26 Z','#C0703F',7);
    sh('M26 10 L74 10 L74 18 L26 18 Z','#A65A30',5);sh('M18 56 Q50 66 82 56',null,4);sh('M20 64 Q50 74 80 64',null,3);
    sh('M24 34 Q12 30 14 44',null,6);sh('M76 34 Q88 30 86 44',null,6);ctx.fillStyle='rgba(255,255,255,0.25)';ctx.beginPath();ctx.ellipse(30,56,5,16,0.3,0,7);ctx.fill()}
  else if(tipo==='balde'){sh('M22 34 Q50 -8 78 34',null,5);sh('M20 34 L80 34 L72 94 L28 94 Z','#A9B2BA',7);
    sh('M20 34 Q50 44 80 34 Q50 24 20 34 Z','#3A3F46',5);sh('M23 56 L77 56 M26 78 L74 78',null,3.5);ctx.fillStyle='rgba(255,255,255,0.35)';ctx.fillRect(30,40,7,50)}
  else if(tipo==='pedazos'){const T='#A98468',D='#7E604A';
    sh('M-30 96 Q50 84 130 96 L130 104 L-30 104 Z','#B85A3A',5);
    sh('M-22 86 L14 62 L22 72 L-12 94 Z',T,5);sh('M14 62 L22 58 L26 66 L22 72 Z',T,4);sh('M-4 76 L0 82 L-6 84',null,2.5);
    sh('M30 90 L34 50 L50 50 L48 90 Z',T,5);sh('M26 90 L52 90 L54 98 L24 98 Z',D,4);sh('M34 50 L38 44 L44 54 L50 46 L50 50 Z',T,3);
    sh('M76 92 A18 16 0 0 1 58 76 Q60 62 76 60 L84 66 L80 74 L88 80 Q86 92 76 92 Z',T,5);sh('M64 72 L70 71',null,3);sh('M64 82 Q70 79 76 82',null,3);
    [[96,84,-0.5],[110,90,0.4],[122,82,-0.2]].forEach(([a,b,r])=>{ctx.save();ctx.translate(a,b);ctx.rotate(r);sh('M0 -12 L5 0 L2 0 L2 8 L-2 8 L-2 0 L-5 0 Z','#8A9A5B',3);ctx.restore()})}
  else if(tipo==='tomate'){const b=Math.sin(lf/30*4)*1.5;
    sh(`M90 ${58+b} C90 82 72 94 50 94 C28 94 10 82 10 ${58+b} C10 36 28 26 50 26 C72 26 90 36 90 ${58+b} Z`,'#E8453C',7);
    ctx.fillStyle='rgba(255,255,255,0.55)';ctx.beginPath();ctx.ellipse(30,46,7,11,-0.5,0,7);ctx.fill();
    sh('M50 30 L38 20 L48 22 L50 12 L54 22 L64 18 L56 28 Z','#6BCB77',4);sh('M50 22 L53 6',null,5)}
  else if(tipo==='calentador'){const tt=lf/30;ctx.translate(0,4);
    sh('M50 54 L96 4',null,13);ctx.strokeStyle='#8A5A34';ctx.lineWidth=7;ctx.stroke(new Path2D('M50 54 L96 4'));ctx.strokeStyle=INK;
    sh('M86 12 L94 20',null,4);
    sh('M2 66 A32 26 0 1 0 66 66 A32 26 0 1 0 2 66 Z','#C8743A',6);
    sh('M8 62 A26 20 0 1 0 60 62 A26 20 0 1 0 8 62 Z','#E0954F',4);
    ctx.fillStyle=INK;[[22,54],[34,50],[46,54],[18,64],[30,62],[42,62],[52,64],[26,72],[38,72],[48,72]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,2.4,0,7);ctx.fill()});
    sh('M52 50 L60 44',null,6);
    const a=(Math.sin(tt*2)+1)/2;ctx.fillStyle=`rgba(255,240,200,${0.35+0.4*a})`;ctx.beginPath();ctx.ellipse(18,56,5,9,-0.9,0,7);ctx.fill()}
  else if(tipo==='carbon'){const tt=lf/30;ctx.translate(0,22);
    sh('M0 76 Q50 84 100 76',null,5);
    [[18,66,16],[40,64,18],[62,66,17],[82,68,14],[28,50,15],[52,48,17],[72,52,14],[40,34,14],[60,34,12],[50,20,11]].forEach(([x,y,r],i)=>{
      const p=new Path2D(`M${x-r} ${y+r*0.5} L${x-r*0.7} ${y-r*0.6} L${x+r*0.1} ${y-r} L${x+r} ${y-r*0.3} L${x+r*0.8} ${y+r*0.7} L${x-r*0.2} ${y+r*0.9} Z`);
      ctx.fillStyle='#2E2E36';ctx.fill(p);ctx.lineWidth=4;ctx.stroke(p);
      ctx.fillStyle='#5A5A66';ctx.beginPath();ctx.moveTo(x-r*0.6,y-r*0.5);ctx.lineTo(x+r*0.1,y-r*0.85);ctx.lineTo(x+r*0.2,y-r*0.2);ctx.closePath();ctx.fill()});
    for(let i=0;i<3;i++){const a=Math.max(0,Math.sin(tt*2.5+i*2.1));if(a<0.25)continue;const x=[30,56,74][i],y=[46,30,62][i],r=2+a*3;ctx.fillStyle=`rgba(255,255,255,${a*0.9})`;ctx.beginPath();ctx.moveTo(x,y-r*2);ctx.lineTo(x+r*0.4,y-r*0.4);ctx.lineTo(x+r*2,y);ctx.lineTo(x+r*0.4,y+r*0.4);ctx.lineTo(x,y+r*2);ctx.lineTo(x-r*0.4,y+r*0.4);ctx.lineTo(x-r*2,y);ctx.lineTo(x-r*0.4,y-r*0.4);ctx.closePath();ctx.fill()}}
  else if(tipo==='paginaSignos'){const tt=lf/30;ctx.translate(0,-14);
    sh('M8 2 L92 2 L92 98 L8 98 Z','#F4EDDC',5);sh('M8 2 L92 2 L92 98 L8 98 Z',null,5);
    ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';
    const S=['.',',',';',':','!','?'],n=Math.min(42,Math.floor(tt*9));
    ctx.font=font(15);
    for(let i=0;i<n;i++){const f=Math.floor(i/6),c=i%6;ctx.fillText(S[(c+f)%6],20+c*12,14+f*12.5)}
    sh('M14 96 L86 96',null,1)}
  else if(tipo==='pastillas'){const f=color==='#FF8C42'?'#F2A65A':color;
    sh('M26 24 L74 24 L74 90 C74 94 72 96 68 96 L32 96 C28 96 26 94 26 90 Z',f,7);
    sh('M30 6 L70 6 L70 24 L30 24 Z','#FFFFFF',7);sh('M36 6 L36 24 M44 6 L44 24 M52 6 L52 24 M60 6 L60 24',null,3);
    sh('M26 44 L74 44 L74 76 L26 76 Z','#F4F1EA',5);
    ctx.strokeStyle='#E8453C';sh('M50 50 L50 70 M40 60 L60 60',null,7);ctx.strokeStyle=INK}
  ctx.restore();
}
// título: lo que va entre asteriscos (*palabra*) sale resaltado en amarillo con borde oscuro
function partesTitulo(t){const W2=[];let hl=false;String(t).split(/\s+/).filter(Boolean).forEach(w=>{const pz=[];let cur='';for(const ch of w){if(ch==='*'){if(cur)pz.push({t:cur,hl});cur='';hl=!hl}else cur+=ch}if(cur)pz.push({t:cur,hl});if(pz.length)W2.push(pz)});return W2}
function dibTitulo(ctx,s,lf){
  if(!s.titulo.trim())return SAFE.top;
  const maxW=W-SAFE.left-SAFE.right,pal=partesTitulo(s.titulo);let size=s.tamTitulo||110,lines;
  const ancho=w=>w.reduce((a,p)=>a+ctx.measureText(p.t).width,0);
  for(;;){ctx.font=font(size);const sp=ctx.measureText(' ').width;lines=[];let cur=[],cw=0;
    pal.forEach(w=>{const ww=ancho(w);if(cur.length&&cw+sp+ww>maxW){lines.push({cur,cw});cur=[];cw=0}cw+=(cur.length?sp:0)+ww;cur.push(w)});if(cur.length)lines.push({cur,cw});
    if((lines.length<=3&&Math.max(...lines.map(l=>l.cw))<=maxW)||size<=48)break;size-=4}
  const lh=size*1.05,h=lines.length*lh,p=spring(lf,10,140)*(1+pulsoTitulo(s,lf));
  withPop(ctx,p,CX(),SAFE.top+h/2,()=>{ctx.font=font(size);const sp=ctx.measureText(' ').width;ctx.textAlign='left';ctx.textBaseline='top';ctx.lineJoin='round';
    lines.forEach((l,i)=>{let x=CX()-l.cw/2;const y=SAFE.top+i*lh+size*0.02;l.cur.forEach(w=>{w.forEach(pz=>{if(pz.hl){ctx.lineWidth=size*0.17;ctx.strokeStyle=INK;ctx.strokeText(pz.t,x,y);ctx.fillStyle='#FFD93D'}else ctx.fillStyle=s.colorTitulo||INK;ctx.fillText(pz.t,x,y);x+=ctx.measureText(pz.t).width});x+=sp})})});
  return SAFE.top+h;
}
function dibNumero(ctx,g,box,lf){
  const v=Math.round(lerp(lf,5,40,0,Number(g.valor)||0));const txt=(g.prefijo||'')+v.toLocaleString('es')+(g.sufijo||'');
  const full=(g.prefijo||'')+(Number(g.valor)||0).toLocaleString('es')+(g.sufijo||'');
  let size=Math.min(300,box.h*0.9);ctx.font=font(size);while(ctx.measureText(full).width>box.w&&size>40){size-=6;ctx.font=font(size)}
  ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,box.x+box.w/2,box.y+box.h/2);
}
function dibBarras(ctx,datos,box,lf){
  if(!datos.length)return;const n=datos.length,max=Math.max(1,...datos.map(d=>Math.abs(Number(d.valor)||0)));
  const ancho=Math.min(220,(Math.min(box.w,860))/n-30),gap=30,tot=n*ancho+(n-1)*gap,x0=box.x+(box.w-tot)/2;
  const top=box.y+70,base=box.y+box.h-62,maxH=Math.max(40,base-top);
  datos.forEach((d,i)=>{const p=spring(lf-8-i*6,15,100),x=x0+i*(ancho+gap),val=Number(d.valor)||0,h=Math.max(0,(Math.abs(val)/max)*maxH*p);
    ctx.fillStyle=d.color||'#FF8C42';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.roundRect(x,base-h,ancho,h,18);if(h>2){ctx.fill();ctx.stroke()}
    ctx.textAlign='center';ctx.fillStyle=INK;ctx.globalAlpha=Math.min(1,Math.max(0,p));ctx.font=font(56);ctx.textBaseline='bottom';ctx.fillText(String(d.texto??val),x+ancho/2,base-h-12);ctx.globalAlpha=1;
    let fs=44;ctx.font=font(fs,600);while(ctx.measureText(d.etiqueta||'').width>ancho+gap-6&&fs>20){fs-=2;ctx.font=font(fs,600)}
    ctx.textBaseline='top';ctx.fillText(d.etiqueta||'',x+ancho/2,base+12)});
}
function dibLista(ctx,items,box,lf){
  items=items.filter(t=>String(t).trim());if(!items.length)return;
  let fs=58,layout;
  const medir=()=>{ctx.font=font(fs,600);const tw=box.w-36*2-70-28-16;let tot=0;const L=items.map(t=>{const lines=wrapText(ctx,t,tw).slice(0,3);const h=Math.max(70,lines.length*fs*1.1)+48+16;tot+=h;return{lines,h}});tot+=(items.length-1)*28;return{L,tot}};
  for(;;){layout=medir();if(layout.tot<=box.h||fs<=26)break;fs-=4}
  let y=box.y+(box.h-layout.tot)/2;
  layout.L.forEach((it,i)=>{const p=spring(lf-6-i*15,10,140),x=box.x,w=box.w,h=it.h,yy=y;
    withPop(ctx,p,x+w/2,yy+h/2,()=>{ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.roundRect(x+4,yy+4,w-8,h-8,30);ctx.fill();ctx.stroke();
      const cx=x+36+35,cy=yy+h/2;ctx.beginPath();ctx.arc(cx,cy,35,0,7);ctx.fillStyle='#FF8C42';ctx.fill();ctx.lineWidth=6;ctx.stroke();
      ctx.fillStyle=INK;ctx.font=font(42);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(i+1),cx,cy+2);
      ctx.font=font(fs,600);ctx.textAlign='left';const lh=fs*1.1,th=it.lines.length*lh;it.lines.forEach((l,j)=>ctx.fillText(l,x+36+70+28,cy-th/2+lh*j+lh/2+2))});
    y+=h+28});
}
// celular con interfaz de reel (dibujo propio, sin logos): zonas en rojo, zona verde, etiquetas con números y un texto que puede quedar tapado o subir
function dibCelular(ctx,g,box,lf){
  const h=Math.min(box.h,box.w/0.5),w=h*0.49,x=box.x+(box.w-w)/2,y=box.y+(box.h-h)/2,p=spring(lf-2,10,140);
  withPop(ctx,p,x+w/2,y+h/2,()=>{ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
    if(FXon('sombras')){ctx.fillStyle='rgba(0,0,0,0.22)';ctx.beginPath();ctx.roundRect(x+14,y+18,w,h,w*0.13);ctx.fill()}
    ctx.fillStyle='#2B2B33';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.roundRect(x,y,w,h,w*0.13);ctx.fill();ctx.stroke();
    const m=w*0.045,sx=x+m,sy=y+m,sw=w-2*m,sh=h-2*m,u=sw/100,t=lf/30;
    ctx.save();ctx.beginPath();ctx.roundRect(sx,sy,sw,sh,w*0.09);ctx.clip();
    // el video que se ve en la pantalla
    let gr=ctx.createLinearGradient(0,sy,0,sy+sh);gr.addColorStop(0,'#8EC5FF');gr.addColorStop(0.6,'#FFE3B3');gr.addColorStop(1,'#F2B36B');ctx.fillStyle=gr;ctx.fillRect(sx,sy,sw,sh);
    ctx.fillStyle='#FFD93D';ctx.beginPath();ctx.arc(sx+sw*0.72,sy+sh*0.3,u*11,0,7);ctx.fill();
    ctx.fillStyle='#7FC97F';ctx.beginPath();ctx.moveTo(sx,sy+sh*0.62);ctx.quadraticCurveTo(sx+sw*0.35,sy+sh*0.5,sx+sw*0.6,sy+sh*0.6);ctx.quadraticCurveTo(sx+sw*0.85,sy+sh*0.54,sx+sw,sy+sh*0.6);ctx.lineTo(sx+sw,sy+sh);ctx.lineTo(sx,sy+sh);ctx.fill();
    // texto de la persona (abajo = tapado, centro, sube = de abajo al centro)
    if(g.texto){const pos=g.textoPos||'abajo',ya=sy+sh*0.83,yc=sy+sh*0.45,ty=pos==='centro'?yc:pos==='sube'?ya+(yc-ya)*Math.min(1,Math.max(0,spring(lf-14,14,90))):ya;
      let fs=u*9;ctx.font=font(fs);while(ctx.measureText(g.texto).width>sw*0.78&&fs>8){fs-=1;ctx.font=font(fs)}const tw=ctx.measureText(g.texto).width;
      ctx.fillStyle='#FFFFFF';ctx.strokeStyle=INK;ctx.lineWidth=u*0.9;ctx.beginPath();ctx.roundRect(sx+sw/2-tw/2-u*4,ty-fs*0.75,tw+u*8,fs*1.5,u*3);ctx.fill();ctx.stroke();
      ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(g.texto,sx+sw/2,ty+fs*0.05);
      if(g.parpadeo&&pos==='abajo'){const a=0.5+0.5*Math.sin(t*9);ctx.strokeStyle=`rgba(255,40,40,${a})`;ctx.lineWidth=u*1.6;ctx.beginPath();ctx.roundRect(sx+sw/2-tw/2-u*7,ty-fs*1.05,tw+u*14,fs*2.1,u*4);ctx.stroke()}}
    // interfaz encima (blanca con sombrita)
    ctx.save();ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=u*2.5;ctx.fillStyle='#FFFFFF';ctx.strokeStyle='#FFFFFF';ctx.lineWidth=u*1.4;
    const ln=(a,b,c,d)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()},bar=(a,b,c,d)=>{ctx.beginPath();ctx.roundRect(a,b,c,d,d/2);ctx.fill()};
    const ty0=sy+sh*0.06;ln(sx+u*8,ty0,sx+u*4,ty0+u*4);ln(sx+u*4,ty0+u*4,sx+u*8,ty0+u*8);bar(sx+u*36,ty0+u*1.5,u*28,u*5);
    ctx.beginPath();ctx.arc(sx+u*80,ty0+u*3.5,u*3.2,0,7);ctx.stroke();ln(sx+u*82.5,ty0+u*6,sx+u*85,ty0+u*8.5);ctx.strokeRect(sx+u*88,ty0+u*1,u*8,u*6);
    const rx=sx+sw-u*9;[0.52,0.62,0.72,0.82].forEach((k,i)=>{const yy=sy+sh*k;
      if(i===0){ctx.beginPath();ctx.moveTo(rx,yy+u*3.5);ctx.bezierCurveTo(rx-u*6,yy-u*1,rx-u*3,yy-u*5,rx,yy-u*1.5);ctx.bezierCurveTo(rx+u*3,yy-u*5,rx+u*6,yy-u*1,rx,yy+u*3.5);ctx.fill()}
      if(i===1){ctx.beginPath();ctx.ellipse(rx,yy,u*4.5,u*3.5,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(rx-u*3,yy+u*2);ctx.lineTo(rx-u*4,yy+u*5);ctx.lineTo(rx,yy+u*3);ctx.fill()}
      if(i===2){ctx.beginPath();ctx.moveTo(rx-u*4,yy+u*3);ctx.lineTo(rx+u*4.5,yy-u*1);ctx.lineTo(rx-u*4,yy-u*4.5);ctx.closePath();ctx.fill()}
      if(i===3)[-3,0,3].forEach(d=>{ctx.beginPath();ctx.arc(rx+d*u,yy,u*1,0,7);ctx.fill()});
      if(i<3)bar(rx-u*3,yy+u*5,u*6,u*1.6)});
    const by0=sy+sh*0.8;ctx.beginPath();ctx.arc(sx+u*9,by0,u*4.5,0,7);ctx.fill();bar(sx+u*16,by0-u*1.6,u*26,u*3.2);ctx.lineWidth=u*0.9;ctx.beginPath();ctx.roundRect(sx+u*46,by0-u*2.6,u*16,u*5.2,u*2.6);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,0.85)';bar(sx+u*5,by0+u*7,u*70,u*2.6);bar(sx+u*5,by0+u*12,u*52,u*2.6);
    ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(sx+u*7,by0+u*20,u*1.8,0,7);ctx.fill();ctx.lineWidth=u*0.9;ln(sx+u*8.6,by0+u*20,sx+u*8.6,by0+u*14.5);bar(sx+u*12,by0+u*18.6,u*34,u*2.4);
    ctx.restore();
    // zonas
    const M=P.zona==='meta'?{a:14,b:35,i:6,d:6}:{a:15,b:35,i:11,d:18},ha=sh*M.a/100,hb=sh*M.b/100,wi=sw*M.i/100,wd=sw*M.d/100,hm=sh-ha-hb;
    const Z={arriba:[sx,sy,sw,ha,M.a+' %'],abajo:[sx,sy+sh-hb,sw,hb,M.b+' %'],izquierda:[sx,sy+ha,wi,hm,M.i+' %'],derecha:[sx+sw-wd,sy+ha,wd,hm,M.d+' %'],centro:[sx+wi,sy+ha,sw-wi-wd,hm,'AQUÍ']};
    (g.zonas||[]).forEach((z,i)=>{const a=Math.min(1,Math.max(0,spring(lf-8-i*10,14,110)));if(a<=0)return;ctx.globalAlpha=a;
      const caja=r=>{const v=z==='centro';ctx.fillStyle=v?'rgba(107,203,119,0.55)':'rgba(255,45,45,0.5)';ctx.fillRect(r[0],r[1],r[2],r[3]);ctx.setLineDash([u*3,u*2]);ctx.strokeStyle=v?'#1E7A34':'#D10000';ctx.lineWidth=u*1;ctx.strokeRect(r[0]+u*0.5,r[1]+u*0.5,r[2]-u,r[3]-u);ctx.setLineDash([])};
      const eti=(cx,cy,txt,v)=>{ctx.font=font(u*(txt.length>4?10:13));const tw=ctx.measureText(txt).width;ctx.fillStyle=v?'#1E7A34':'#D10000';ctx.strokeStyle='#FFFFFF';ctx.lineWidth=u*1;ctx.beginPath();ctx.roundRect(cx-tw/2-u*3,cy-u*7,tw+u*6,u*14,u*7);ctx.fill();ctx.stroke();ctx.fillStyle='#FFFFFF';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,cx,cy+u*0.6)};
      const lado=k=>{const r=Z[k];caja(r);eti(k==='izquierda'?r[0]+r[2]+u*9:r[0]-u*9,r[1]+r[3]*0.4,r[4])};
      if(z==='lados'){lado('izquierda');lado('derecha')}else if(z==='izquierda'||z==='derecha')lado(z);
      else if(Z[z]){const r=Z[z];caja(r);eti(r[0]+r[2]/2,r[1]+r[3]/2,r[4],z==='centro')}
      ctx.globalAlpha=1});
    ctx.restore();
    ctx.fillStyle='#111';ctx.beginPath();ctx.roundRect(x+w/2-w*0.12,y+m*0.9,w*0.24,w*0.05,w*0.025);ctx.fill();
    // etiquetas con números, por fuera del celular
    (g.etiquetas||[]).forEach((e,i)=>{const a=spring(lf-10-i*12,10,140);if(a<=0.01)return;const R0=Math.min(60,w*0.13);
      const pt={arriba:[sx+sw*0.3,sy+sh*0.07],derecha:[sx+sw-u*9,sy+sh*0.67],abajo:[sx+sw*0.3,sy+sh*0.86]}[e.en]||[sx+sw/2,sy+sh/2];
      const izq=e.en!=='derecha',cx=izq?Math.max(box.x+R0,x-R0*1.9):Math.min(box.x+box.w-R0,x+w+R0*1.9),cy=pt[1];
      withPop(ctx,a,cx,cy,()=>{ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(cx+(izq?R0:-R0),cy);ctx.lineTo(pt[0],pt[1]);ctx.stroke();
        ctx.fillStyle=INK;ctx.beginPath();ctx.arc(pt[0],pt[1],10,0,7);ctx.fill();
        ctx.fillStyle='#FF8C42';ctx.beginPath();ctx.arc(cx,cy,R0,0,7);ctx.fill();ctx.lineWidth=7;ctx.stroke();
        ctx.fillStyle=INK;ctx.font=font(R0*1.15);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(e.n??i+1),cx,cy+R0*0.06)})});
    ctx.restore()});
}
function sombraBosco(ctx,cx,y){if(!FXon('sombras'))return;ctx.save();ctx.translate(cx,y);ctx.scale(1,0.18);const g=ctx.createRadialGradient(0,0,0,0,0,150);g.addColorStop(0,'rgba(0,0,0,0.46)');g.addColorStop(0.6,'rgba(0,0,0,0.24)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-150,-150,300,300);ctx.restore()}
function dibCaballo(ctx,cx,by,ph,lf,G){G=G||{};const t=lf/30,jin=G.jinete!==false,modo=G.modo||(jin?'galopa':'parado'),dir=G.mirar===-1?-1:1,s=ph/100,dob=modo==='doblado'||!!G.doblado,salta=modo==='salta',corre=modo==='galopa'||modo==='doblado',golpea=modo==='golpea',
  col=G.colorIcono&&G.colorIcono!=='#FF8C42'?G.colorIcono:'#8B4A2B',dk=(h,k)=>{const n=parseInt(h.slice(1),16);return `rgb(${(n>>16)*k|0},${(n>>8&255)*k|0},${(n&255)*k|0})`},crin='#2A1C15',lw=1.25,
  f=corre?(t/0.5)%1:0,TAU=Math.PI*2,bob=corre?-Math.abs(Math.sin(f*TAU))*3:salta?-30+Math.sin(t*3)*2:Math.sin(t*2)*0.4,rot=salta?-0.07:corre?Math.sin(f*TAU)*0.025:0;
  const F=(d,fl,w=lw)=>{const p=new Path2D(d);if(fl){ctx.fillStyle=fl;ctx.fill(p)}if(w){ctx.lineWidth=w;ctx.strokeStyle=INK;ctx.stroke(p)}},L=(d,c,w)=>{ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke(new Path2D(d))};
  ctx.save();ctx.translate(cx,by);ctx.lineJoin='round';ctx.lineCap='round';
  if(FXon('sombras')){ctx.save();ctx.scale(1,0.13);const r=ph*(salta?0.6:0.75),g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(0,0,0,${salta?0.25:0.38})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore()}
  ctx.scale(dir*s,s);
  if(corre)for(let i=0;i<5;i++){const k=((t*1.6+i/5)%1);ctx.fillStyle=`rgba(205,180,140,${0.55*(1-k)})`;ctx.beginPath();ctx.arc(-56-k*40,-3-k*9,3+k*9,0,7);ctx.fill()}
  if(salta){F('M-34 0 L-34 -22 Q-30 -36 -18 -32 Q-10 -42 0 -34 Q10 -42 20 -32 Q30 -38 36 -24 L36 0 Z','#3F7A35');for(let i=0;i<9;i++)L(`M${-28+i*7} -4 L${-30+i*7} -26`,'rgba(20,50,20,0.45)',1.2);
    F('M-38 -16 L40 -16 L40 -11 L-38 -11 Z','#F6F3EA');F('M-40 0 L-40 -22 L-35 -22 L-35 0 Z','#F6F3EA');F('M37 0 L37 -22 L42 -22 L42 0 Z','#F6F3EA')}
  ctx.translate(0,bob);ctx.translate(0,-68);ctx.rotate(rot);ctx.translate(0,68);
  const pata=(ax,ay,a1,a2,c,del)=>{const kx=ax+Math.sin(a1)*26,ky=ay+Math.cos(a1)*26,hx=kx+Math.sin(a1+a2)*27,hy=ky+Math.cos(a1+a2)*27;
    L(`M${ax} ${ay-4} L${kx} ${ky}`,INK,15.5);L(`M${kx} ${ky} L${hx} ${hy}`,INK,9.5);L(`M${kx} ${ky} L${hx} ${hy}`,c,7);L(`M${ax} ${ay-4} L${kx} ${ky}`,c,13);ctx.fillStyle=c;ctx.beginPath();ctx.arc(kx,ky,4.2,0,7);ctx.fill();
    ctx.save();ctx.translate(hx,hy);ctx.rotate(-(a1+a2));F('M-4.2 -3 L4.2 -3 L5 3 L-5 3 Z','#2B2B33',1.1);ctx.restore()};
  const ang=(o,del)=>{if(salta)return del?[1.05,-2.1]:[-0.95,0.35];if(!corre)return del?[0.03,0]:[-0.06,0.1];const a=TAU*(f+o),sn=Math.sin(a),cs=Math.cos(a);return del?[0.5*sn,cs>0?-cs*1.4:0]:[0.45*sn-0.1,cs>0?cs*1.1:0]};
  const cOsc=dk(col,0.72);let a;
  a=ang(0.12,1);pata(25,-56,a[0],a[1],cOsc,1);a=ang(0.62,0);pata(-36,-58,a[0],a[1],cOsc,0);
  // cola
  const cola=corre?`M-54 -82 Q-72 -90 -92 ${-80+Math.sin(t*9)*4} Q-78 -76 -66 -74 Q-80 -66 -96 ${-64+Math.sin(t*9+1)*4} Q-74 -62 -56 -72 Z`:salta?'M-54 -82 Q-74 -86 -94 -70 Q-76 -72 -60 -70 Q-74 -60 -86 -50 Q-66 -58 -56 -72 Z':`M-54 -82 Q-68 -78 -68 ${-52+Math.sin(t*1.5)*2} Q-66 -38 -58 -34 Q-62 -50 -56 -72 Z`;F(cola,crin);
  const hx=corre||salta?72:60,hy=corre||salta?-108:-120,ha=corre||salta?0.62:0.98;
  // cuello y crin
  F(`M16 -86 Q28 ${hy+4} ${hx-8} ${hy-6} L${hx+4} ${hy+10} Q48 -86 44 -66 Z`,col);
  for(let i=0;i<6;i++){const k=i/6,x=22+(hx-26)*k,y=-90+(hy+8+90)*k-6;F(`M${x} ${y+4} Q${x-10} ${y-2+Math.sin(t*(corre?10:2)+i)*2} ${x-14} ${y+6} Q${x-6} ${y+7} ${x+4} ${y+9} Z`,crin,1)}
  L(`M18 -88 Q30 ${hy+2} ${hx-8} ${hy-6}`,crin,4.5);
  // cuerpo
  F('M-56 -76 Q-52 -91 -34 -90 Q-8 -84 14 -88 Q26 -95 36 -90 Q48 -80 46 -64 Q44 -50 32 -47 Q8 -44 -16 -46 Q-38 -45 -50 -52 Q-60 -60 -56 -76 Z',col);
  ctx.save();ctx.clip(new Path2D('M-56 -76 Q-52 -91 -34 -90 Q-8 -84 14 -88 Q26 -95 36 -90 Q48 -80 46 -64 Q44 -50 32 -47 Q8 -44 -16 -46 Q-38 -45 -50 -52 Q-60 -60 -56 -76 Z'));
  const gr=ctx.createLinearGradient(0,-92,0,-44);gr.addColorStop(0,'rgba(255,255,255,0.18)');gr.addColorStop(0.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,0.25)');ctx.fillStyle=gr;ctx.fillRect(-70,-100,130,60);ctx.restore();
  L('M-40 -80 Q-30 -66 -40 -52','rgba(0,0,0,0.18)',1.4);L('M30 -84 Q36 -70 30 -56','rgba(0,0,0,0.15)',1.4);
  // montura
  if(jin||G.silla){F('M-14 -88 L18 -90 L20 -70 L-12 -68 Z',G.colorSilla||'#2F8F5B',1.1);L('M-11 -85 L16 -87 L17.5 -73 L-9.5 -71 Z','rgba(255,255,255,0.75)',1.2);L('M-10 -86 L16 -88','rgba(0,0,0,0.25)',1);F('M-8 -90 Q2 -96 14 -92 L14 -86 L-6 -85 Z','#6B3A22',1.1);L('M4 -86 L6 -50','#5A3B2A',2.2)}
  let gN=0,gL=0;if(golpea){const per=G.ritmo||0.62,k=Math.max(0,(t-(G.desde??0.6))/per);gN=Math.floor(k);gL=Math.sin(Math.PI*(k%1));if(t<(G.desde??0.6))gL=0;if(G.cuenta&&gN>=G.cuenta){gN=G.cuenta;gL=0}}
  if(golpea&&gL>0){pata(32,-56,0.8*gL,-1.75*gL,col,1)}else{a=ang(0,1);pata(32,-56,a[0],a[1],col,1)}a=ang(0.5,0);pata(-44,-58,a[0],a[1],col,0);
  if(golpea&&gN>0&&G.numeros!==false){const k2=Math.max(0,(t-(G.desde??0.6))/(G.ritmo||0.62))-gN,pp=G.cuenta&&gN>=G.cuenta?1:Math.min(1,0.6+k2*1.6);ctx.save();ctx.translate(-14,G.numY??-118);ctx.scale(dir*pp,pp);ctx.font='700 30px Fredoka, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.strokeText(String(gN),0,0);ctx.fillStyle=G.colorNumero||'#FFD93D';ctx.fillText(String(gN),0,0);ctx.restore();
    if(gL<0.15&&!(G.cuenta&&gN>=G.cuenta)){ctx.save();ctx.globalAlpha=0.6;L('M24 2 l-10 -6 M44 2 l10 -6 M34 0 l0 -10','#FFFFFF',2.5);ctx.restore()}}
  if(G.pizarra){ctx.save();ctx.translate(98,-100);ctx.scale(1.0*dir,1.0);ctx.translate(dir<0?-100:0,0);dibPizarra(ctx,G.pizarra,2.2);ctx.restore()}
  // cabeza
  ctx.save();ctx.translate(hx,hy);ctx.rotate(ha);
  F('M-6 -4 L-13 -17 L-1 -9 Z',col,1.1);F('M-2 -6 L-7 -16 L4 -9 Z',dk(col,0.85),1);
  F('M-7 -9 Q10 -12 25 -7 Q33 -4 33 2 Q31 9 24 9 Q12 10 2 11 Q-8 9 -7 -9 Z',col);
  F('M6 -10 Q16 -11 26 -7 Q22 -5 8 -6 Z','#F6F3EA',0.6);
  ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(5,-3,1.9,2.3,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(5.6,-3.8,0.7,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(28,1,1.6,1.1,0.4,0,7);ctx.fillStyle=INK;ctx.fill();L('M23 7 Q27 8 30 6','rgba(0,0,0,0.5)',0.9);
  F(`M-6 ${-12} Q0 -20 6 -11 Q2 -9 -6 -10 Z`,crin,0.8);
  L('M20 -8 L20 9 M-2 -9 L18 6',INK,1.6);L('M20 -8 L20 9',G.colorRienda||'#7A3B22',1);
  ctx.restore();
  const bx=hx+Math.cos(ha)*20-Math.sin(ha)*4,byb=hy+Math.sin(ha)*20+Math.cos(ha)*4;
  // jinete
  if(jin){const hipX=2,hipY=-92,lean=dob?1.2:salta?0.55:corre?0.72:0.15,m=ctx.getTransform(),q=m.transformPoint(new DOMPoint(hipX,hipY)),sc=Math.hypot(m.a,m.b),ap=100*sc,giro=Math.atan2(m.b,m.a)*(dir<0?-1:1)*0;
    const c={ropa:'jinete',cara:'serio',accesorio:'ninguno',tam:'grande',...(typeof G.jinete==='object'?G.jinete:{}),pose:'camina',mirar:dir};if(dob){c.dormido=true;c.cara='serio'}
        ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.translate(q.x,q.y);ctx.rotate(dir*(lean+rot));ctx.beginPath();ctx.rect(-ap*2,-ap*2,ap*4,ap*2+ap*0.04);ctx.clip();
    if(typeof dibPersonaje==='function')dibPersonaje(ctx,c,0,ap*(G.cadera||0.43),ap,lf);ctx.restore();
    const kn=dob?[16,-84]:[17,-86],pie=dob?[9,-70]:[9,-72];
    L(`M${hipX} ${hipY} L${kn[0]} ${kn[1]} L${pie[0]} ${pie[1]}`,INK,9.5);L(`M${hipX} ${hipY} L${kn[0]} ${kn[1]} L${(kn[0]+pie[0])/2} ${(kn[1]+pie[1])/2}`,'#F6F3EA',7);
    L(`M${(kn[0]*0.6+pie[0]*0.4)} ${(kn[1]*0.6+pie[1]*0.4)} L${pie[0]} ${pie[1]}`,'#25212a',7);F(`M${pie[0]-2} ${pie[1]-3} L${pie[0]+8} ${pie[1]-1} L${pie[0]+8} ${pie[1]+2} L${pie[0]-2} ${pie[1]+2} Z`,'#25212a',1);
    L(`M${pie[0]+3} ${pie[1]+3} L${pie[0]-1} -84 M${pie[0]-2} ${pie[1]+3} L${pie[0]+8} ${pie[1]+3}`,'#8C8C96',1.2);
    const mano=dob?[13,-86]:salta?[17,-93]:corre?[17,-93]:[12,-95],sh=[hipX+8.5*Math.sin(lean)-2*Math.cos(lean),hipY-8.5*Math.cos(lean)-2*Math.sin(lean)],el=dob?[sh[0]+1.5,sh[1]+5.5]:[(sh[0]+mano[0])/2-0.5,Math.max(sh[1],mano[1])+3],ropaC=c.colorRopa||'#2F8F5B';
    L(`M${sh[0]} ${sh[1]} L${el[0]} ${el[1]} L${mano[0]} ${mano[1]}`,INK,7);L(`M${sh[0]} ${sh[1]} L${el[0]} ${el[1]} L${mano[0]} ${mano[1]}`,ropaC,4.8);
    ctx.beginPath();ctx.arc(mano[0],mano[1],3,0,7);ctx.fillStyle='#f5c9a0';ctx.fill();ctx.lineWidth=1.2;ctx.strokeStyle=INK;ctx.stroke();
    L(`M${bx} ${byb} Q${(bx+mano[0])/2} ${(byb+mano[1])/2+6} ${mano[0]} ${mano[1]}`,G.colorRienda||'#7A3B22',1.4)}
  else if(G.riendas!==false)L(`M${bx} ${byb} Q${hx-14} ${hy+18} 30 -88`,G.colorRienda||'#7A3B22',1.4);
  ctx.restore()}
// Adornos en el piso que sobra (detrás de los personajes y en las esquinas de abajo)
const ADORNOS={gallinas:'Gallinas picoteando',balde:'Balde',carretilla:'Carretilla con heno',barril:'Barril',perro:'Perro',ganso:'Ganso',vecino:'Vecino curioso',vecina:'Vecina curiosa'};
function dibAdornos(ctx,lista,lf,fr){const t=lf/30,SL=fr?[[40,1990,2.1],[1060,2000,2.1],[540,2060,2.2]]:[[150,1330,0.62],[930,1335,0.62],[90,1830,0.9],[1000,1840,0.9],[560,1300,0.42]];
  lista.slice(0,5).forEach((a,i)=>{const o=typeof a==='string'?{tipo:a}:a,[x0,y0,k0]=o.pos||SL[i],x=x0,y=y0,k=k0*(o.tam||1),tp=o.tipo;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
    const sombra=(w)=>{if(FXon('sombras')){ctx.save();ctx.translate(x,y);ctx.scale(1,0.18);const g=ctx.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,'rgba(0,0,0,0.32)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-w,-w,2*w,2*w);ctx.restore()}};
    const F=(d,f,w)=>{const p=new Path2D(d);if(f){ctx.fillStyle=f;ctx.fill(p)}ctx.lineWidth=w||5;ctx.strokeStyle=INK;ctx.stroke(p)};
    if(tp==='vecino'||tp==='vecina'){const c={pose:o.pose||'parado',cara:o.cara||'sorpresa',ropa:o.ropa||(tp==='vecina'?'vestido':'campesino'),accesorio:o.accesorio||(tp==='vecina'?'cofia':'ninguno'),pelo:o.pelo||(tp==='vecina'?'mono':'ninguno'),colorRopa:o.colorRopa||'',tam:'mediano',mirar:o.mirar||(x<540?1:-1),cejas:true,barba:o.barba||'ninguna',color:'#F4F1EA'};dibPersonaje(ctx,c,x,y,520*k,lf+i*17)}
    else if(tp==='perro'||tp==='ganso'||tp==='balde'){sombra(110*k);const tm=(tp==='balde'?210:260)*k;ctx.save();if((o.mirar||(x<540?1:-1))<0){ctx.translate(x,0);ctx.scale(-1,1);ctx.translate(-x,0)}dibIcono(ctx,tp,x-tm/2,y-tm*0.93,tm,o.color||'#FF8C42',lf);ctx.restore()}
    else{ctx.translate(x,y);ctx.scale(k,k);
      if(tp==='gallinas'){ctx.scale(1.7,1.7);[[-70,0,1],[40,10,-1],[120,-6,1]].forEach(([gx,gy,d],j)=>{const pk=Math.max(0,Math.sin(t*2.2+j*2))*0.5;ctx.save();ctx.translate(gx,gy);sombra0();ctx.scale(d,1);ctx.save();ctx.translate(18,-60);ctx.rotate(pk);ctx.translate(-18,60);F('M6 -54 Q8 -82 28 -90 L46 -80 Q34 -72 28 -50 Z','#FFFFFF',4);ctx.translate(4,-16);
          F('M18 -60 Q18 -88 34 -88 Q48 -88 48 -72 Q48 -62 40 -58 Z','#FFFFFF',4);F('M30 -88 Q32 -100 38 -94 Q42 -102 46 -92 Q50 -96 48 -86 Z','#D93A34',3);F('M48 -76 L60 -72 L48 -68 Z','#FFB347',3);F('M44 -66 Q46 -58 42 -56 Q38 -60 42 -66 Z','#D93A34',2);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(39,-77,3,0,7);ctx.fill();ctx.restore();
          F('M-40 -40 Q-52 -70 -34 -66 Q-30 -76 -20 -66 Q0 -70 22 -58 Q34 -40 24 -22 Q6 -10 -18 -14 Q-38 -20 -40 -40 Z','#FFFFFF',4);F('M-10 -46 Q6 -40 4 -26 Q-10 -30 -10 -46 Z','#EDE6DA',3);
          ctx.lineWidth=4;ctx.strokeStyle='#E08A2E';ctx.stroke(new Path2D('M-4 -14 L-6 0 M8 -14 L10 0 M-10 0 L0 0 M4 0 L14 0'));ctx.restore()});function sombra0(){if(FXon('sombras')){ctx.save();ctx.scale(1,0.2);const g=ctx.createRadialGradient(0,0,0,0,0,50);g.addColorStop(0,'rgba(0,0,0,0.3)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-50,-50,100,100);ctx.restore()}}}
      else if(tp==='carretilla'){if(FXon('sombras')){ctx.save();ctx.scale(1,0.16);const g=ctx.createRadialGradient(0,0,0,0,0,170);g.addColorStop(0,'rgba(0,0,0,0.32)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-170,-170,340,340);ctx.restore()}
        F('M-150 -60 L-180 -100 M-150 -60 L60 -40 M-120 -56 L-110 0 M30 -42 L40 0',null,14);ctx.lineWidth=9;ctx.strokeStyle='#8B5E3C';ctx.stroke(new Path2D('M-150 -60 L-180 -100 M-150 -60 L60 -40 M-120 -56 L-110 0'));
        for(let j=0;j<9;j++){const a=-0.4+j*0.1;F(`M${-100+j*18} -130 q${10+Math.sin(t*2+j)*3} -30 ${6} -40`,null,3);ctx.lineWidth=3;ctx.strokeStyle='#E8C35A'}
        F('M-130 -130 Q-20 -175 100 -130 L80 -60 L-110 -66 Z','#E8C35A',5);for(let j=0;j<8;j++){ctx.lineWidth=3;ctx.strokeStyle='rgba(150,110,30,0.6)';ctx.stroke(new Path2D(`M${-110+j*26} -70 Q${-100+j*26} -110 ${-90+j*26} -140`))}
        F('M-140 -130 L110 -120 L90 -56 L-120 -62 Z','#A0673F',6);ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,0.3)';ctx.stroke(new Path2D('M-130 -108 L102 -100 M-125 -84 L96 -78'));
        ctx.save();ctx.translate(90,-30);ctx.beginPath();ctx.arc(0,0,32,0,7);ctx.fillStyle='#6B4A32';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=INK;ctx.stroke();ctx.stroke(new Path2D('M-30 0 H30 M0 -30 V30'));ctx.restore()}
      else if(tp==='barril'){if(FXon('sombras')){ctx.save();ctx.scale(1,0.18);const g=ctx.createRadialGradient(0,0,0,0,0,90);g.addColorStop(0,'rgba(0,0,0,0.32)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-90,-90,180,180);ctx.restore()}
        F('M-60 0 Q-76 -90 -60 -180 L60 -180 Q76 -90 60 0 Z','#A0673F',6);ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,0.3)';ctx.stroke(new Path2D('M-30 -4 Q-38 -90 -30 -176 M0 -2 V-178 M30 -4 Q38 -90 30 -176'));F('M-66 -40 Q0 -30 66 -40 M-70 -140 Q0 -150 70 -140',null,10);ctx.lineWidth=6;ctx.strokeStyle='#6E6E78';ctx.stroke(new Path2D('M-66 -40 Q0 -30 66 -40 M-70 -140 Q0 -150 70 -140'));F('M-60 -180 Q0 -196 60 -180 Q0 -166 -60 -180 Z','#7A4A2C',5)}}
    ctx.restore()})}
function CAM(s){const c=s&&s.camara;return !c?1:c==='cerca'?2.1:c==='media'?1.3:(+c||1)}
function dibContenido(ctx,s,lf,top){
  if(s.adornos&&s.adornos.length)dibAdornos(ctx,s.adornos,lf);
  const area={x:SAFE.left,y:top,w:W-SAFE.left-SAFE.right,h:(P.usarPiso?H-150:(H-SAFE.bottom-(zonaAncha()?120:160)))-top-(s.grafico&&s.grafico.tipo==='icono'&&s.grafico.iconoArriba?70:0)},g=s.grafico||{},chars=s.personajes||[];
  const iconoArriba=g.tipo==='icono'&&g.iconoArriba,hayGraf=['numero','barras','lista','celular'].includes(g.tipo)||iconoArriba,icono=g.tipo==='icono'&&!iconoArriba;
  let charArea=area,grafBox=null;
  if(g.tipo==='celular'&&chars.length){grafBox={x:area.x,y:area.y,w:area.w*0.5,h:area.h};charArea={x:area.x+area.w*0.5,y:area.y,w:area.w*0.5,h:area.h}}
  else if(hayGraf&&chars.length){const ch=Math.min(360,area.h*0.42);grafBox={x:area.x,y:area.y,w:area.w,h:area.h-ch-20};charArea={x:area.x,y:area.y+area.h-ch,w:area.w,h:ch}}
  else if(hayGraf)grafBox=area;
  ICOG=g;
  if(grafBox){if(g.tipo==='numero')dibNumero(ctx,g,grafBox,lf);if(g.tipo==='barras')dibBarras(ctx,g.barras||[],grafBox,lf);if(g.tipo==='lista'){ctx.save();if(g.bosco){ctx.translate(CX(),grafBox.y);ctx.scale(0.74,0.74);ctx.translate(-CX(),-grafBox.y)}dibLista(ctx,g.lista||[],grafBox,lf);ctx.restore()}if(g.tipo==='celular')dibCelular(ctx,g,grafBox,lf);
    if(iconoArriba){const t=Math.min(520,grafBox.h,grafBox.w),ix=grafBox.x+(grafBox.w-t)/2,iy=grafBox.y+(grafBox.h-t)/2,p=spring(lf-6,10,140);withPop(ctx,p,ix+t/2,iy+t/2,()=>dibIcono(ctx,g.icono,ix,iy,t,g.colorIcono||'#FF8C42',lf))}}
  // fila de personajes (+ icono)
  const kb=P.usarPiso?1.4:1,base={grande:760*kb,mediano:560*kb,pequeno:380*kb},gap=30;
  const items=chars.map(c=>({c,h:Math.min(base[c.tam]||560,charArea.h)}));
  const lupaMano=icono&&g.lupa==='mano'&&chars.length>0;
  if(icono&&g.icono==='caballo'&&P.usarPiso&&chars.length){const ph=(g.escala||1)*Math.min(charArea.h*0.56,580),byc=charArea.y+charArea.h-250+(g.dy||0),cxc=CX()+charArea.w*(g.lado??0.04)+(g.dx||0);ICOG=g;const pp=spring(lf-12,10,140);withPop(ctx,pp,cxc,byc-ph*0.6,()=>dibCaballo(ctx,cxc,byc,ph,lf,g));charArea={...charArea,w:charArea.w*0.6}}
  else if(icono&&g.icono==='caballo'){const solo=g.jinete===false,ph=(g.escala||1)*Math.min(chars.length?Math.min(base[chars[0].tam]||560,charArea.h):9e9,charArea.h/(solo?1.34:g.modo==='salta'?1.8:(g.modo==='parado'||g.modo==='golpea')?1.68:1.48),(charArea.w+260)/(g.pizarra?2.7:1.8)),byc=charArea.y+charArea.h-30+(g.dy||0),cxc=chars.length?CX()+charArea.w*(g.lado??0.16):CX()+ph*(g.pizarra?0.5:0.12)*(g.mirar===-1?1:-1)+(g.dx||0);ICOG=g;const pp=spring(lf-12,10,140);withPop(ctx,pp,cxc,byc-ph*0.6,()=>dibCaballo(ctx,cxc,byc,ph,lf,g));if(chars.length)charArea={...charArea,w:charArea.w*0.5}}
  if(icono&&g.icono==='carro90'&&chars.length){const ch=Math.min(base[chars[0].tam]||560,charArea.h),tam=(g.escala||1)*ch*0.98,k=tam/112,byc=charArea.y+charArea.h-30,front=charArea.x+charArea.w*(g.frente??0.6),x0=front-168*k;ICOG=g;
    if(FXon('sombras')){ctx.save();ctx.translate((x0+front)/2,byc);ctx.scale(1,0.08);const gr=ctx.createRadialGradient(0,0,0,0,0,(front-x0)*0.55);gr.addColorStop(0,'rgba(0,0,0,0.35)');gr.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gr;ctx.fillRect(-(front-x0),-(front-x0),2*(front-x0),2*(front-x0));ctx.restore()}
    dibIcono(ctx,'carro90',x0,byc-tam,tam,g.colorIcono||'#FF8C42',lf);const md=g.mimoDesde??((g.frente??0.6)-0.02);charArea={...charArea,x:charArea.x+charArea.w*md,w:charArea.w*(1-md)}}
  if(icono&&!lupaMano&&g.icono!=='caballo'&&!(g.icono==='carro90'&&chars.length))items.push({icon:true,h:Math.min(g.icono==='cerdo'?330:['paginaSignos','pizarra','barco','canasta','libro','torre','pastillas','perro','emu','ganso','babuino','babuinoPalanca','babuinoCarrito','tren','sacos','nevera','neveraOro','periodico','periodicoCarne','monedaBarba','tijeras','periodicoPerro','periodicoChina','bosco','boscoCamina','boscoFeliz','urna','trono','imanFlota'].includes(g.icono)||['tulipan','bulbo','casona','cabezaBarro','tinaja'].includes(g.icono)?420:260,charArea.h)});
  if(g.tipo==='lista'&&g.bosco){const t=270;sombraBosco(ctx,CX(),1128);dibIcono(ctx,'bosco',CX()-t/2,1132-t*0.9375,t,'#FF8C42',lf)}
  if(g.urna){const t=200;dibIcono(ctx,'urna',CX()-t/2,936-t*0.893,t,'#FF8C42',lf)}
  if(!items.length)return;
  ICOG=g;if(icono&&['conejos','jaulas','carruaje','carro','carro90'].includes(g.icono)&&!(g.icono==='carro90'&&chars.length)){const it=items[items.length-1];if(g.icono==='carruaje'||g.icono==='carro'||g.icono==='carro90'){it.w=Math.min(charArea.w,chars.length?charArea.w*0.55:charArea.w);it.h=Math.min(charArea.h,it.w/1.75)}else{it.h=Math.min(g.icono==='jaulas'?380:330,charArea.h);it.w=it.h*(g.icono==='jaulas'?1.25:1.15)}}
  if(icono&&g.icono==='guerrero'){const it=items[items.length-1];it.h=Math.min(items.length>1?items[0].h:560,charArea.h);it.w=it.h*0.42}
  if(icono&&g.icono==='imanFlota'&&!iconoArriba&&chars.length){const it=items[items.length-1],n=items.length,ch=Math.min(items[0].h,(charArea.w-gap*(n-1))/((n-1)*2/3+0.62));items.forEach(o=>{if(!o.icon)o.h=Math.min(o.h,ch)});it.h=Math.min(ch*0.62,charArea.h);it.w=it.h;it.r=1}
  if(icono&&g.icono==='turco'){const it=items[items.length-1],n=items.length;if(n>1){const e=g.escala||1,ch=Math.min(items[0].h,(charArea.w-gap*(n-1))/((n-1)*2/3+0.912*e));items.forEach(o=>{if(!o.icon)o.h=Math.min(o.h,ch)});it.h=Math.min(ch*0.95*e,charArea.h)}else it.h=Math.min(860,charArea.h)*(g.escala||1);it.w=it.h*0.96;it.r=0.96}
  if(icono&&g.icono==='pedazos'){const it=items[items.length-1];it.h=Math.min(420,charArea.h);it.w=it.h*1.6}
  if(icono&&String(g.icono).startsWith('bosco')){const it=items[items.length-1];it.h=Math.min(270,charArea.h);if(chars.length>1){it.w=it.h*0.3;items.pop();items.splice(1,0,it)}}
  if(icono&&g.icono==='estatuaBosco'){const it=items[items.length-1];it.h=Math.min(390,charArea.h)}
  if(icono&&(g.icono==='caiman'||g.icono==='hombreCaiman')){const it=items[items.length-1];it.h=Math.min(g.alto||(chars.length?300:440),charArea.h);const rr=chars.length?1.6:2.3;it.w=it.h*rr;it.r=rr;g._desp=chars.length?42:0}
  if(icono&&g.icono==='hipopotamo'){const it=items[items.length-1],gr=(g.grupo||1)>1;it.h=Math.min(g.alto||520,charArea.h);const rr=(g.grupo||1)>1?1.7:1.6;it.w=it.h*rr;it.r=rr}
  if(icono&&g.icono==='pocimaBlanca'){const it=items[items.length-1];it.h=Math.min(200,charArea.h)}
  if(icono&&g.icono==='balde'){const it=items[items.length-1];it.h=Math.min(220,charArea.h)}
  if(icono&&!lupaMano&&(g.lupa||g.icono==='tulipanMaceta')){const it=items[items.length-1];it.h=Math.min(g.icono==='bulbo'?130:160,charArea.h);it.w=g.lupa?280:it.h*0.8}
  if(icono&&g.iconoPrimero&&items.length>1&&items[items.length-1].icon)items.unshift(items.pop()); /* icono a la izquierda de los personajes */
  const wOf=it=>it.icon?(it.w||it.h):it.h*2/3;let totW=items.reduce((a,it)=>a+wOf(it),0)+gap*(items.length-1);
  if(totW>charArea.w){const ic=items.filter(it=>it.icon),falta=totW-charArea.w;ic.forEach(it=>{const r=it.r||1,q=Math.min(falta/ic.length/r,it.h-200);if(q>0){it.h-=q;if(it.r)it.w=it.h*r;totW-=q*r}})} /* primero se achica el icono, para que los personajes no cambien de tamaño */
  if(totW>charArea.w){const k=(charArea.w-gap*(items.length-1))/(totW-gap*(items.length-1));items.forEach(it=>it.h*=k);totW=charArea.w}
  const maxH=Math.max(...items.map(it=>it.h)),by=charArea.y+charArea.h-30;let x=charArea.x+(charArea.w-totW)/2;
  items.forEach(it=>{const w=wOf(it);if(it.icon&&String(g.icono).startsWith('bosco'))it.h=Math.min(270,charArea.h);const pisa=it.icon&&P.diseno==='plano'&&/^(bosco|estatuaBosco|periodico(Perro|China))/.test(g.icono),dy=pisa?26+it.h*(g.icono==='boscoCamina'?0.076:g.icono==='estatuaBosco'?0.071:0.0625):0;if(it.icon&&String(g.icono).startsWith('bosco')){ctx.save();ctx.globalAlpha*=Math.min(1,Math.max(0,spring(lf-12,10,140)));sombraBosco(ctx,x+w/2,by+22);ctx.restore()}else if(it.icon&&FXon('sombras')){ctx.save();ctx.translate(0,pisa?24:0);const g=ctx.createRadialGradient(x+w/2,by,0,x+w/2,by,w*0.55);g.addColorStop(0,'rgba(0,0,0,0.32)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.translate(x+w/2,by);ctx.scale(1,0.16);ctx.translate(-x-w/2,-by);ctx.fillStyle=g;ctx.fillRect(x-w*0.1,by-w*0.6,w*1.2,w*1.2);ctx.restore();ctx.restore()}if(it.icon){const p=g.icono==='carro90'?1:spring(lf-12,10,140);withPop(ctx,p,x+w/2,by-it.h/2,()=>g.icono==='guerrero'?tcGuerrero(ctx,x+w/2,by,it.h):dibIcono(ctx,g.icono,x+(w-it.h)/2,by-it.h+dy,it.h,g.colorIcono||'#FF8C42',lf));
      if(g.lupa){const cx=x+w/2-(g.icono==='billete'?75:0),cy=by-(g.icono==='billete'?520:440),r=g.icono==='billete'?150:135,q=spring(lf-18,10,140);withPop(ctx,q,cx,cy,()=>{ctx.save();ctx.lineCap='round';
        ctx.setLineDash([14,14]);ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.beginPath();ctx.moveTo(cx,cy+r+22);ctx.lineTo(x+w/2,by-it.h-6);ctx.stroke();ctx.setLineDash([]);
        const mango=(c,l)=>{ctx.strokeStyle=c;ctx.lineWidth=l;ctx.beginPath();ctx.moveTo(cx+r*0.72,cy+r*0.72);ctx.lineTo(cx+r*1.12,cy+r*1.12);ctx.stroke()};mango(INK,40);mango('#8B5A2B',24);
        ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle='#EAF6FF';ctx.fill();ctx.save();ctx.clip();dibIcono(ctx,g.icono==='tulipanMaceta'?'tulipan':g.icono,cx-112,cy-112+(g.icono==='billete'?104:0),224,g.colorIcono||'#FF8C42',lf);ctx.restore();ctx.beginPath();ctx.arc(cx,cy,r,0,7);
        ctx.lineWidth=26;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=14;ctx.strokeStyle=ORO;ctx.stroke();ctx.restore()})}}
    else{let px=x+w/2+(it.c.dx||0),py=by,ph=it.h;if(it.c.subir){const k=Math.max(it.c.subirHasta||0.5,1-it.c.subir*lf/30),vx=CX(),vy=by-(it.c.subirAlto||760);px=vx+(px-vx)*k;py=vy+(by-vy)*k;ph=it.h*k}dibPersonaje(ctx,it.c,px,py,ph,lf);if(!it.mx){it.mx=x+w/2;it.mw=w}}x+=w+gap});
  if(lupaMano){const c0=items.find(it=>!it.icon),d=c0.c.mirar===-1?-1:1,hx=c0.mx+d*c0.h*0.24,hy=by-c0.h*0.52,c1=items.filter(it=>!it.icon)[1],r=c1?100:130,cx=c1?(c0.mx+c1.mx)/2:Math.min(W-SAFE.right-r-20,Math.max(SAFE.left+r+20,hx+d*(r+40))),cy=c1?hy-150:Math.max(SAFE.top+r+140,hy-r-200),q=spring(lf-18,10,140);
    withPop(ctx,q,cx,cy,()=>{ctx.save();ctx.lineCap='round';ctx.setLineDash([14,14]);ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.beginPath();const sx=hx<cx?-1:1,ua=c1?null:Math.atan2(hy-14-cy,hx-cx),ux=c1?sx*0.7071:Math.cos(ua),uy=c1?0.7071:Math.sin(ua),m0=c1?1.02:0.98,m1=c1?1.58:1.42;ctx.moveTo(cx+ux*r*(m1+0.05),cy+uy*r*(m1+0.05));ctx.lineTo(hx,hy-14);ctx.stroke();ctx.setLineDash([]);
      const mango=(c,l)=>{ctx.strokeStyle=c;ctx.lineWidth=l;ctx.beginPath();ctx.moveTo(cx+ux*r*m0,cy+uy*r*m0);ctx.lineTo(cx+ux*r*m1,cy+uy*r*m1);ctx.stroke()};mango(INK,40);mango('#8B5A2B',24);
      ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle='#EAF6FF';ctx.fill();ctx.save();ctx.clip();if(g.texto){ctx.fillStyle='#FBF0D0';ctx.fillRect(cx-r,cy-r,r*2,r*2);let fs=r*0.5;ctx.font=font(fs);while(ctx.measureText(g.texto).width>r*1.7&&fs>12){fs-=2;ctx.font=font(fs)}ctx.fillStyle=INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(g.texto,cx,cy-r*0.22);ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx-r*0.7,cy+r*0.2);ctx.lineTo(cx+r*0.7,cy+r*0.2);ctx.moveTo(cx-r*0.7,cy+r*0.42);ctx.lineTo(cx+r*0.15,cy+r*0.42);ctx.stroke();ctx.beginPath();ctx.arc(cx+r*0.5,cy+r*0.62,r*0.22,0,7);ctx.fillStyle='#C0392B';ctx.fill();ctx.lineWidth=5;ctx.stroke()}else dibIcono(ctx,g.icono,cx-r*0.86,cy-r*0.86,r*1.72,g.colorIcono||'#FF8C42',lf);ctx.restore();ctx.beginPath();ctx.arc(cx,cy,r,0,7);
      ctx.lineWidth=26;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=14;ctx.strokeStyle=ORO;ctx.stroke();ctx.restore()})}
}
function dibSubs(ctx,s,lf,dur){
  const pal=String(s.voz||'').split(/\s+/).filter(Boolean);if(!pal.length)return;
  if(P.subs==='palabra'){const m=6,util=Math.max(1,dur-m*2),pes=pal.map(p=>p.length+3),tot=pes.reduce((a,b)=>a+b,0);let acc=0,act=-1,st=0;pes.forEach((w,i)=>{const v=m+(acc/tot)*util;if(lf>=v){act=i;st=v}acc+=w});if(act<0)return;
    const w=pal[act].toUpperCase().replace(/[.,]/g,'');let fs=118;ctx.font=font(fs);const maxW=W-SAFE.left-SAFE.right;while(ctx.measureText(w).width>maxW&&fs>60){fs-=6;ctx.font=font(fs)}
    const pr=spring(lf-st,14,260),sc=0.7+0.3*Math.min(1,pr),cy=s.subsY||P.subsY||1222;ctx.save();ctx.translate(CX(),cy);ctx.scale(sc,sc);ctx.transform(1,0,-0.14,1,0,0);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    ctx.fillStyle='rgba(0,0,0,0.45)';ctx.fillText(w,6,8);ctx.lineWidth=16;ctx.strokeStyle=INK;ctx.strokeText(w,0,0);ctx.fillStyle='#FFFFFF';ctx.fillText(w,0,0);ctx.restore();return}
  const m=6,util=Math.max(1,dur-m*2),pes=pal.map(p=>p.length+3),tot=pes.reduce((a,b)=>a+b,0);let acc=0;
  const ini=pes.map(w=>{const v=m+(acc/tot)*util;acc+=w;return v});let act=-1;ini.forEach((v,i)=>{if(lf>=v)act=i});if(act<0)return;
  const maxW=W-SAFE.left-SAFE.right;ctx.font=font(80);const grp=[];let cu=[];pal.forEach((w,i)=>{const t=cu.concat(i),wd=t.reduce((a,j)=>a+ctx.measureText(pal[j].toUpperCase()).width,0)+38*(t.length-1);if(cu.length&&(cu.length>=3||(zonaAncha()&&wd>maxW))){grp.push(cu);cu=[i]}else cu=t});grp.push(cu); // en zona ancha, si 3 palabras no caben grandes, van de a 2
  const G0=grp.find(x=>x.includes(act)),g0=G0[0],words=G0.map(j=>pal[j].toUpperCase());
  let fs=92,lines;
  for(;;){ctx.font=font(fs);const sp=38;lines=[];let cur=[],cw=0;words.forEach((w,k)=>{const ww=ctx.measureText(w).width;if(cur.length&&cw+sp+ww>maxW){lines.push({cur,cw});cur=[];cw=0}cur.push({w,ww,k});cw+=(cur.length>1?sp:0)+ww});lines.push({cur,cw});
    if((lines.length<=(zonaAncha()?1:2)&&lines.every(l=>l.cw<=maxW))||fs<=50)break;fs-=4}
  const lh=fs*1.15,yb=P.usarPiso?TBG+30+lines.length*lh:H-SAFE.bottom;ctx.textBaseline='middle';ctx.textAlign='left';ctx.lineJoin='round';
  lines.forEach((ln,li)=>{const cy=yb-(lines.length-li-0.5)*lh;let x=CX()-ln.cw/2;
    ln.cur.forEach(o=>{const i=g0+o.k,on=i===act;if(lf>=ini[i]){const pr=spring(lf-ini[i],12,200),sc=0.6+0.4*pr,cx=x+o.ww/2;
      ctx.save();ctx.translate(cx,cy-(on?6:0));ctx.scale(sc,sc);ctx.font=font(fs);ctx.lineWidth=28;ctx.strokeStyle=INK;ctx.strokeText(o.w,-o.ww/2,0);ctx.fillStyle=on?'#FFD93D':'#FFFFFF';ctx.fillText(o.w,-o.ww/2,0);ctx.restore()}
      x+=o.ww+38})});
}
// efectos visuales automáticos (P.efectos === false los apaga): golpe = destello + líneas de velocidad, entrada con estelas,
// brasas en los incendios y destellos dorados donde la escena pide "aplausos" o "ding" en s.efectos
function momentosGolpe(s){const r=[];if(s.mov==='golpe')r.push(s.movEn!=null?s.movEn:0.6);if(Array.isArray(s.sacudon))s.sacudon.forEach(t=>{if(!r.some(x=>Math.abs(x-t)<0.15))r.push(t)});return r}
function pulsoTitulo(s,lf){if(P.efectos===false)return 0;const t=lf/FPS;let k=0;for(const t0 of momentosGolpe(s)){const d=t-t0;if(d>=0&&d<0.3)k=Math.max(k,Math.sin(Math.PI*d/0.3)*0.14)}return k}
function fxEscena(ctx,s,lf,dur){if(P.efectos===false)return;const t=lf/FPS;ctx.save();ctx.setTransform(1,0,0,1,0,0);
  const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
  // golpe: destello blanco y líneas de velocidad desde el centro
  for(const t0 of momentosGolpe(s)){const d=t-t0;if(d<0||d>0.45)continue;const a=1-d/0.45;
    ctx.fillStyle=`rgba(255,255,255,${0.32*Math.max(0,1-d/0.14)})`;ctx.fillRect(0,0,W,H);
    const cx=W/2,cy=s.movY||1000;ctx.lineCap='round';
    for(let i=0;i<26;i++){const an=i/26*Math.PI*2+rnd(i)*0.2,r0=330+rnd(i+9)*120+d*900,r1=r0+120+rnd(i+3)*160;
      ctx.strokeStyle=`rgba(255,255,255,${0.55*a})`;ctx.lineWidth=5+rnd(i+5)*6;ctx.beginPath();ctx.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0);ctx.lineTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1);ctx.stroke()}}
  // entrada: estelas que cruzan la pantalla en los primeros cuadros
  if((s.entrada==='slide'||s.entrada==='zoom')&&lf<10){const a=1-lf/10;ctx.lineCap='round';
    for(let i=0;i<9;i++){const y=SAFE.top+80+rnd(i+20)*(H-SAFE.top-SAFE.bottom-160),x=(s.entrada==='slide'?W*(1-lf/7):W/2)+(rnd(i+40)-0.5)*600,l=160+rnd(i+50)*260;
      ctx.strokeStyle=`rgba(255,255,255,${0.35*a})`;ctx.lineWidth=4+rnd(i+60)*4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+l,y);ctx.stroke()}}
  // brasas que suben en los incendios
  if(s.ambiente==='incendio'||/Fuego$/.test(s.escenario||'')){for(let i=0;i<34;i++){const v=0.25+rnd(i)*0.35,u=((t*v+rnd(i+70))%1),x=rnd(i+80)*W+Math.sin(t*2+i)*30,y=H*0.95-u*H*0.9,r=3+rnd(i+90)*5;
      ctx.fillStyle=`rgba(255,${150+Math.floor(rnd(i+95)*80)},60,${0.85*Math.sin(Math.PI*u)})`;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}}
  // destellos dorados (aplausos / ding)
  for(const e of (s.efectos||[])){if(e.s!=='aplausos'&&e.s!=='ding')continue;const d=t-(e.t||0);if(d<0||d>1.6)continue;
    for(let i=0;i<18;i++){const an=rnd(i+100)*Math.PI*2,r=120+d*(260+rnd(i+110)*220),x=W/2+Math.cos(an)*r,y=1050+Math.sin(an)*r*0.8,k=(1-d/1.6)*(10+rnd(i+120)*12),rot=d*4+i;
      ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=i%3?'#FFD93D':'#FFFFFF';ctx.beginPath();for(let j=0;j<8;j++){const rr=j%2?k*0.38:k;ctx.lineTo(Math.cos(j*Math.PI/4)*rr,Math.sin(j*Math.PI/4)*rr)}ctx.closePath();ctx.fill();ctx.restore()}}
  // campanita en las fechas: estrellitas junto al título si tiene un año
  if(/\b1[0-9]{3}\b/.test(s.titulo||'')){const d=t-0.15;if(d>=0&&d<0.9)for(let i=0;i<7;i++){const x=SAFE.left+60+rnd(i+200)*(W-SAFE.left-SAFE.right-120),y=SAFE.top-20+rnd(i+210)*150,k=(1-d/0.9)*(9+rnd(i+220)*9)*Math.min(1,d*8);ctx.save();ctx.translate(x,y);ctx.rotate(d*3);ctx.fillStyle='#FFE27A';ctx.beginPath();for(let j=0;j<8;j++){const rr=j%2?k*0.35:k;ctx.lineTo(Math.cos(j*Math.PI/4)*rr,Math.sin(j*Math.PI/4)*rr)}ctx.closePath();ctx.fill();ctx.restore()}}
  // chispitas de las velas flotando
  if(s.ambiente==='velas'||s.ambiente==='palacio'){for(let i=0;i<14;i++){const v=0.05+rnd(i+300)*0.08,u=(t*v+rnd(i+310))%1,x=rnd(i+320)*W+Math.sin(t*0.8+i)*25,y=H*0.75-u*H*0.6;ctx.fillStyle=`rgba(255,214,120,${0.5*Math.sin(Math.PI*u)})`;ctx.beginPath();ctx.arc(x,y,2.5+rnd(i+330)*2.5,0,7);ctx.fill()}}
  // olas que salpican en el mar
  if(s.escenario==='mar'){for(let k=0;k<10;k++){const t0=k*1.3+0.5,d=t-t0;if(d<0||d>0.7)continue;const x0=160+rnd(k+400)*(W-320),y0=1000+rnd(k+410)*70;for(let i=0;i<12;i++){const vx=(rnd(k*10+i+420)-0.5)*320,vy=-420-rnd(k*10+i+430)*300,x=x0+vx*d,y=y0+vy*d+1100*d*d;ctx.fillStyle=`rgba(240,250,255,${0.95*(1-d/0.7)})`;ctx.strokeStyle=`rgba(60,120,170,${0.6*(1-d/0.7)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,9+rnd(i+440)*8,0,7);ctx.fill();ctx.stroke()}}}
  // hojas de papel que vuelan (escenas con libro)
  if((s.grafico||{}).icono==='libro'){for(let i=0;i<3;i++){const u=((t*0.22+i*0.33)%1),x=W*1.1-u*W*1.3,y=SAFE.top+260+i*230+Math.sin(t*2+i)*50,r=t*1.5+i;ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(1,0.6+0.4*Math.abs(Math.cos(t*3+i)));ctx.fillStyle='#FBF7EE';ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.fillRect(-40,-52,80,104);ctx.strokeRect(-40,-52,80,104);ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.lineWidth=3;for(let j=0;j<5;j++){ctx.beginPath();ctx.moveTo(-28,-34+j*16);ctx.lineTo(28,-34+j*16);ctx.stroke()}ctx.restore()}}
  ctx.restore()}
// boca que habla con la voz (14 dic. 2026): el personaje con "habla": true mueve la boca; la escena trae "bocas" = [[segundo, forma A..H/X], ...] (de bocas_texto.py) o "boca" = volumen por cuadro (0..1); sin datos, la boca se mueve sola
let ESC_ACTUAL=null;function bocaNivel(lf){const bs=ESC_ACTUAL&&ESC_ACTUAL.bocas;if(bs&&bs.length){const tt=lf/30;let v='X';for(const [a,f] of bs){if(a<=tt)v=f;else break}return v}const b=ESC_ACTUAL&&ESC_ACTUAL.boca;if(!b||!b.length)return Math.abs(Math.sin(lf*0.45))*0.6;return b[Math.min(b.length-1,Math.max(0,lf))]||0}
// transiciones nuevas (14 dic. 2026): rasgado, quemado, humo, barrido, tinta, onda. Mezclan el último cuadro de la escena anterior (A) con la nueva (B)
const TR_NUEVAS=['rasgado','quemado','humo','barrido','tinta','onda'],TR_ORDEN=['iris','rasgado','cortina','quemado','destello','humo','pagina','barrido','tinta','onda'];
const _trC=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};let _trA,_trB,_trS,_trR,_trM,_trBo;
function _trRuido(){if(_trR)return _trR;const NW=270,NH=480,r=new Float32Array(NW*NH),rn=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},ez=u=>u*u*(3-2*u),g=(x,y)=>rn(x*57+y*131),lp=(a,b,t)=>a+(b-a)*t;
  for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){let v=0,a=1,s=0;for(let o=0;o<4;o++){const f=8*(1<<o),fx=x/NW*f,fy=y/NH*f*1.78,ix=Math.floor(fx),iy=Math.floor(fy),tx=ez(fx-ix),ty=ez(fy-iy);
    v+=a*lp(lp(g(ix+o*91,iy),g(ix+1+o*91,iy),tx),lp(g(ix+o*91,iy+1),g(ix+1+o*91,iy+1),tx),ty);s+=a;a*=0.5}r[y*NW+x]=v/s}
  _trM=document.createElement('canvas');_trM.width=NW;_trM.height=NH;_trBo=document.createElement('canvas');_trBo.width=NW;_trBo.height=NH;return _trR=r}
function transicionNueva(ctx,tr,i,u){const rn=k=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x)},ez=x=>x*x*(3-2*x),e=ez(u);
  if(!_trA){_trA=_trC();_trB=_trC();_trS=_trC()}
  const prev=P.escenas[i-1],dp=framesEsc(prev),ca=_trA.getContext('2d');ca.setTransform(1,0,0,1,0,0);ca.filter='none';ca.globalAlpha=1;ca.globalCompositeOperation='source-over';ca.clearRect(0,0,W,H);const safe=SAFE;dibEscena(ca,prev,dp-1,dp);SAFE=safe;
  const cb=_trB.getContext('2d');cb.setTransform(1,0,0,1,0,0);cb.clearRect(0,0,W,H);cb.drawImage(ctx.canvas,0,0,W,H);const A=_trA,B=_trB;
  ctx.save();ctx.setTransform(ctx.canvas.width/W,0,0,ctx.canvas.height/H,0,0);ctx.filter='none';ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(tr==='rasgado'){const pts=[];for(let y=-40,k=0;y<=H+40;y+=60,k++)pts.push([W/2+(rn(k)-0.5)*90,y]);
    for(const l of [-1,1]){ctx.save();ctx.translate(l*e*W*0.75,e*e*140);ctx.rotate(l*e*0.12);ctx.beginPath();const bx=l<0?-200:W+200;ctx.moveTo(bx,-40);pts.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.lineTo(bx,H+40);ctx.closePath();
      ctx.shadowColor='rgba(0,0,0,0.45)';ctx.shadowBlur=40;ctx.fillStyle='#F4EBD8';ctx.fill();ctx.shadowBlur=0;ctx.clip();ctx.drawImage(A,0,0);
      ctx.strokeStyle='#F4EBD8';ctx.lineWidth=18;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0]+(rn(k+9)-0.5)*14,p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.restore()}}
  else if(tr==='quemado'){const R=_trRuido(),NW=270,NH=480,mx=_trM.getContext('2d'),bx=_trBo.getContext('2d'),m=mx.createImageData(NW,NH),md=m.data,b=bx.createImageData(NW,NH),bd=b.data,th=u*1.3-0.12;
    for(let y=0;y<NH;y++)for(let x=0;x<NW;x++){const k=y*NW+x,j=k*4,q=R[k]*0.6+Math.hypot(x/NW-0.5,(y/NH-0.5)*1.2)*0.75-th;
      if(q>=0.06)md[j+3]=255;else if(q>=0){if(q<0.025){bd[j]=255;bd[j+1]=150+q*3000;bd[j+2]=30}else{bd[j]=45;bd[j+1]=25;bd[j+2]=12}bd[j+3]=255}}
    mx.putImageData(m,0,0);bx.putImageData(b,0,0);const s=_trS.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.clearRect(0,0,W,H);s.drawImage(A,0,0);
    s.globalCompositeOperation='destination-in';s.filter='blur(4px)';s.drawImage(_trM,0,0,W,H);s.filter='none';s.globalCompositeOperation='source-over';
    ctx.filter='blur(3px)';ctx.drawImage(_trBo,0,0,W,H);ctx.filter='none';ctx.drawImage(_trS,0,0);
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=0.6*Math.sin(Math.PI*u);ctx.filter='blur(24px)';ctx.drawImage(_trBo,0,0,W,H);ctx.filter='none'}
  else if(tr==='humo'){ctx.drawImage(u<0.5?A:B,0,0);const k=Math.sin(Math.PI*u);
    for(let n=0;n<46;n++){const r=(180+rn(n+90)*260)*(0.4+k),x=rn(n)*W+(rn(n+7)-0.5)*300*u,y=H*0.15+rn(n+50)*H*0.8-200*u,c=200+rn(n+3)*40|0,g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,`rgba(${c},${c},${c+8},${0.95*k})`);g.addColorStop(1,`rgba(${c},${c},${c},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}}
  else if(tr==='barrido'){const off=-e*W,v=Math.sin(Math.PI*u),n=9;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
    for(let k=0;k<n;k++){const d=(k/(n-1)-0.5)*v*260;ctx.globalAlpha=1.6/n;ctx.drawImage(A,off+d,0);ctx.drawImage(B,off+W+d,0)}ctx.globalAlpha=v*0.45;ctx.drawImage(A,off,0);ctx.drawImage(B,off+W,0)}
  else if(tr==='tinta'){ctx.drawImage(A,0,0);const cs=[[W*0.3,H*0.35,0],[W*0.75,H*0.55,0.12],[W*0.4,H*0.8,0.22],[W*0.8,H*0.18,0.3]],rad=c=>Math.max(0,(u-c[2])/(1-c[2]))**1.3*1900,
      forma=(cx,cy,r,s)=>{ctx.moveTo(cx+r,cy);for(let a=0;a<=64;a++){const t=a/64*Math.PI*2,w=1+0.18*Math.sin(t*5+s)+0.1*Math.sin(t*11+s*2)+0.06*Math.sin(t*19+s*3);ctx.lineTo(cx+Math.cos(t)*r*w,cy+Math.sin(t)*r*w)}};
    ctx.beginPath();cs.forEach((c,k)=>{const r=rad(c);if(r>0)forma(c[0],c[1],r*1.08+55,k*2)});ctx.fillStyle=INK;ctx.fill();
    ctx.save();ctx.beginPath();cs.forEach((c,k)=>{const r=rad(c);if(r>0)forma(c[0],c[1],r,k*2)});ctx.clip();ctx.drawImage(B,0,0);ctx.restore();
    for(let k=0;k<14;k++){const c=cs[k%4],r=rad(c);if(r<=0)continue;const a=rn(k)*6.28,d=r*1.15+40+rn(k+5)*120;ctx.fillStyle=INK;ctx.beginPath();ctx.arc(c[0]+Math.cos(a)*d,c[1]+Math.sin(a)*d,10+rn(k+8)*22,0,7);ctx.fill()}}
  else if(tr==='onda'){const k=Math.sin(Math.PI*u),st=12;for(const img of [A,B]){ctx.globalAlpha=img===A?1:e;
      for(let y=0;y<H;y+=st){const dx=Math.sin(y*0.012+u*14)*70*k+Math.sin(y*0.031-u*9)*25*k;ctx.drawImage(img,0,y,W,st,dx-110,y,W+220,st)}}}
  ctx.restore()}
// transiciones al entrar a una escena (s.transicion o, si no, una distinta cada vez, en el orden de TR_ORDEN)
function transicion(ctx,s,lf){if(P.efectos===false)return;const i=P.escenas.indexOf(s);if(i<=0)return;const tr=s.transicion||TR_ORDEN[i%TR_ORDEN.length],N=10;if(tr==='ninguna')return;if(TR_NUEVAS.includes(tr)){if(lf<16)transicionNueva(ctx,tr,i,lf/16);return}if(lf>=N)return;
  const u=lf/N,e=u*u*(3-2*u);ctx.save();ctx.setTransform(1,0,0,1,0,0);
  if(tr==='iris'){ctx.fillStyle='#1E1E24';ctx.beginPath();ctx.rect(0,0,W,H);ctx.arc(W/2,H*0.52,Math.max(1,e*1250),0,7,true);ctx.fill('evenodd');ctx.strokeStyle='#FFD93D';ctx.lineWidth=10;ctx.beginPath();ctx.arc(W/2,H*0.52,Math.max(1,e*1250),0,7);ctx.stroke()}
  else if(tr==='cortina'){const x=e*(W+300)-150;ctx.fillStyle='#1E1E24';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(W,0);ctx.lineTo(W,H);ctx.lineTo(x-260,H);ctx.closePath();ctx.fill();ctx.strokeStyle='#FF8C42';ctx.lineWidth=22;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x-260,H);ctx.stroke()}
  else if(tr==='destello'){ctx.fillStyle=`rgba(255,250,235,${1-e})`;ctx.fillRect(0,0,W,H)}
  else if(tr==='pagina'){ctx.translate(-e*W*1.15,0);ctx.rotate(-e*0.12);ctx.shadowColor='rgba(0,0,0,0.35)';ctx.shadowBlur=40;ctx.fillStyle='#F2E8D2';ctx.fillRect(0,-40,W,H+80);ctx.shadowBlur=0;ctx.strokeStyle='rgba(120,100,70,0.25)';ctx.lineWidth=3;for(let y=120;y<H;y+=70){ctx.beginPath();ctx.moveTo(90,y);ctx.lineTo(W-90,y);ctx.stroke()}}
  ctx.restore()}
// movimientos de cámara por escena: s.mov (paneo por defecto) y s.sacudon (true = con el hipo; o lista de segundos)
function camMov(s,lf,dur){const m=s.mov||'paneo',u=Math.min(1,lf/Math.max(1,dur-1)),ez=x=>x*x*(3-2*x),e=ez(u),t=lf/30;let z=1,dx=0,dy=0;
  if(m==='acerca')z=1+0.14*e;else if(m==='aleja')z=1.18-0.18*e;else if(m==='diagonal')z=1+0.1*e;else if(m==='sube'){dy=-45+90*e;z=1.06}else if(m==='baja'){dy=45-90*e;z=1.06}/* z 1.06: con la zona de todas las apps no se ve el borde de abajo */
  else if(m==='golpe'){const t0=s.movEn!=null?s.movEn:0.6,k=ez(Math.max(0,Math.min(1,(t-t0)/0.25)));z=1+0.16*k}
  let tiempos=[];if(s.sacudon===true){const c=(s.personajes||[]).find(c=>c.hipo);if(c){const ph=hipoFase(c,t);if(ph>=0)tiempos=[t-ph]}}else if(Array.isArray(s.sacudon))tiempos=s.sacudon;
  for(const t0 of tiempos){const d=t-t0;if(d>=0&&d<0.35){const a=(1-d/0.35)*16;dx+=Math.sin(d*90)*a;dy+=Math.cos(d*70)*a*0.6}}
  return {z,dx,dy,ax:W/2,ay:s.movY||1250}}
function aplicaCam(ctx,cm){ctx.translate(cm.dx,cm.dy);if(cm.z!==1){ctx.translate(cm.ax,cm.ay);ctx.scale(cm.z,cm.z);ctx.translate(-cm.ax,-cm.ay)}}
function dibEscena(ctx,s,lf,dur){ESC_ACTUAL=s;
  SAFE=ZONAS[P.zona]||ZONAS.normal;
  // paneo: la cámara se desliza de un lado al otro (cada escena al revés de la anterior); el escenario va un poco ampliado para que no se vean los bordes
  const cm=camMov(s,lf,dur),pan=P.paneo!==false&&(!s.mov||s.mov==='paneo'||s.mov==='diagonal')?55*Math.cos(Math.PI*Math.min(1,lf/Math.max(1,dur-1)))*(P.escenas.indexOf(s)%2?-1:1):0;
  ctx.save();ctx.fillStyle=s.fondo;ctx.fillRect(0,0,W,H);
  if(s.escenario&&s.escenario!=='ninguno'){ctx.save();if(P.paneo!==false||zonaAncha()){ctx.translate(W/2,H/2);ctx.scale(1.12,1.12);ctx.translate(-W/2,-H/2)}if(zonaAncha()&&!P.usarPiso)ctx.translate(0,-100);/* zona para todas las apps: el escenario sube 100 px para que los personajes pisen el piso */if(CAM(s)>1){const z=1+(CAM(s)-1)*0.55;ctx.translate(W/2,1120);ctx.scale(z,z);ctx.translate(-W/2,-1120)}aplicaCam(ctx,cm);dibEscenario(ctx,s.escenario,lf,pan);if(P.tono==='calido'){ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(246,214,170,0.55)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}ctx.restore()}
  const p=spring(lf,14,120);ctx.save();
  if(s.entrada==='pop'){const k=lerp(p,0,1,0.85,1);ctx.translate(W/2,H/2);ctx.scale(k,k);ctx.translate(-W/2,-H/2)}
  if(s.entrada==='zoom'){const k=lerp(p,0,1,1.25,1);ctx.translate(W/2,H/2);ctx.scale(k,k);ctx.translate(-W/2,-H/2)}
  if(s.entrada==='slide')ctx.translate(W*(1-Math.min(p,1.2)),0);
  const tb=dibTitulo(ctx,s,lf);TITB=s.titulo&&s.titulo.trim()?tb:0;TBG=Math.max(zonaAncha()?300:420,tb);ctx.save();aplicaCam(ctx,cm);ctx.translate(pan,0);if(CAM(s)>1){const z=CAM(s),ax=W/2+(s.camX||0),ay=s.camY||(z>=1.5?1630:2480);ctx.translate(ax,ay);ctx.scale(z,z);ctx.translate(-ax,-ay)}dibContenido(ctx,s,lf,Math.max(zonaAncha()?380:500,tb+40+(P.usarPiso?150:0)));ctx.restore();if(s.frente&&s.frente.length){ctx.save();ctx.translate(pan*1.25,0);dibAdornos(ctx,s.frente,lf,1);ctx.restore()}if(CAM(s)>1&&s.titulo)dibTitulo(ctx,s,lf);
  if(s.oscurece){const o=s.oscurece===true?{}:s.oscurece,k=Math.max(0,Math.min(1,(lf/FPS-(o.desde||0))/1.5)),x=o.x??540,y=o.y??1150,fl=1+Math.sin(lf*0.5)*0.04;if(k>0){ctx.save();ctx.setTransform(1,0,0,1,0,0);const g=ctx.createRadialGradient(x,y,40*fl,x,y,(o.r||330)*fl);g.addColorStop(0,'rgba(8,6,12,0)');g.addColorStop(1,`rgba(8,6,12,${0.9*k})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();if(s.titulo)dibTitulo(ctx,s,lf)}}// todo se oscurece menos un punto de luz (s.oscurece = true o {desde,x,y,r})
  ctx.restore();
  fxEscena(ctx,s,lf,dur);transicion(ctx,s,lf);
  if(P.subtitulos)dibSubs(ctx,s,lf,dur);ctx.restore();
}
function dibFrame(ctx,f){let acc=0;for(const s of P.escenas){const d=framesEsc(s);if(f<acc+d){dibEscena(ctx,s,f-acc,d);return}acc+=d}
  const s=P.escenas[P.escenas.length-1];if(s){const d=framesEsc(s);dibEscena(ctx,s,d-1,d)}else{ctx.fillStyle='#F4F1EA';ctx.fillRect(0,0,W,H)}}

// ===================== audio =====================
let AC=null;const getAC=()=>AC||(AC=new (window.AudioContext||window.webkitAudioContext)({sampleRate:48000}));
const leerDataURL=f=>new Promise((r,j)=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=j;fr.readAsDataURL(f)});
async function cargarAudio(dataUrl,name,id=uid()){const ab=await (await fetch(dataUrl)).arrayBuffer();const buf=await getAC().decodeAudioData(ab);AUD[id]={name,dataUrl,buf,dur:buf.duration};return id}
let MIX=null,mixKey='';
async function mezcla(){
  const key=JSON.stringify([P.escenas.map(s=>[s.audioId,framesEsc(s)]),P.musicaId,P.volumen]);if(MIX&&key===mixKey)return MIX;
  const hay=P.escenas.some(s=>s.audioId&&AUD[s.audioId])||(P.musicaId&&AUD[P.musicaId]);if(!hay){MIX=null;mixKey=key;return null}
  const total=totalFrames()/FPS,oc=new OfflineAudioContext(2,Math.ceil(total*48000),48000);let t=0;
  for(const s of P.escenas){const a=s.audioId&&AUD[s.audioId];if(a){const src=oc.createBufferSource();src.buffer=a.buf;src.connect(oc.destination);src.start(t+0.1)}t+=framesEsc(s)/FPS}
  const mu=P.musicaId&&AUD[P.musicaId];if(mu){const src=oc.createBufferSource(),g=oc.createGain();src.buffer=mu.buf;src.loop=true;g.gain.setValueAtTime(P.volumen,0);g.gain.setValueAtTime(P.volumen,Math.max(0,total-1.2));g.gain.linearRampToValueAtTime(0,total);src.connect(g).connect(oc.destination);src.start(0)}
  MIX=await oc.startRendering();mixKey=key;return MIX;
}
