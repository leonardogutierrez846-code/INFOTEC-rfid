/* -------- Bienvenida y Despedida -------- */
function iniciarApp() {
  document.getElementById("bienvenida").style.display = "none";
  document.getElementById("tabsMenu").style.display = "block";
  document.querySelector("h1").style.display = "block";
  showTab("menu");
}

function exitProgram() {
  document.querySelectorAll('.tab').forEach(tab => tab.style.display = "none");
  document.getElementById("tabsMenu").style.display = "none";
  document.querySelector("h1").style.display = "none";
  document.getElementById("despedida").style.display = "block";
}

/* -------- Variables globales -------- */
let aciertos = 0;
let errores = 0;
let progresoChart = null;

function actualizarGrafica() {
  if (!progresoChart) {
    const ctx = document.getElementById('progresoChart').getContext('2d');
    progresoChart = new Chart(ctx, {
      type: 'bar',
      data: { labels: ['Aciertos', 'Errores'], datasets: [{ data: [aciertos, errores], backgroundColor: ['lightgreen','red'] }] },
      options: { responsive: true, scales: { y: { beginAtZero: true } } }
    });
  } else {
    progresoChart.data.datasets[0].data = [aciertos, errores];
    progresoChart.update();
  }
}

/* -------- Control de pestañas -------- */
function showTab(tabId) {
  document.querySelectorAll('.tab').forEach(tab => {
    if (tab.id !== "bienvenida" && tab.id !== "despedida") tab.style.display = "none";
  });
  document.getElementById(tabId).style.display = "block";
  if (tabId === 'identificador') iniciarIdentificador();
  if (tabId === 'progreso') actualizarGrafica();
  if (tabId === 'configuracion') cargarTabla();
}

/* -------- Identificador -------- */
const imagenes = [
  { src: 'imagenes/carro.png', nombre: 'carro' },
  { src: 'imagenes/nino.png', nombre: 'nino' },
  { src: 'imagenes/paleta.png', nombre: 'paleta' },
  { src: 'imagenes/papalote.png', nombre: 'papalote' },
  { src: 'imagenes/ardilla.png', nombre: 'ardilla' }
];
let cantidadCorrecta = 0, intentos = 0, maxIntentos = 4, objetoActual = null;

function iniciarIdentificador() {
  intentos = 0;
  generarEscena();
  document.getElementById('verificarBtn').onclick = () => verificarRespuesta();
  document.getElementById('siguienteIdentificadorBtn').onclick = () => generarEscena();
}

function generarEscena() {
  if (intentos >= maxIntentos) {
    document.getElementById('pregunta').textContent = "¡Fin de la actividad!";
    document.getElementById('siguienteIdentificadorBtn').style.display = "none";
    setTimeout(() => showTab('menu'), 1500);
    return;
  }
  const container = document.getElementById('imagenContainer');
  container.innerHTML = "";
  const randomIndex = Math.floor(Math.random() * imagenes.length);
  objetoActual = imagenes[randomIndex];
  const cantidad = Math.floor(Math.random() * 9) + 1;
  cantidadCorrecta = cantidad;

  const containerWidth = container.offsetWidth - 60;
  const containerHeight = container.offsetHeight - 60;

  for (let i = 0; i < cantidad; i++) {
    const img = document.createElement('img');
    img.src = objetoActual.src;
    img.classList.add('object');
    img.style.left = Math.floor(Math.random() * containerWidth) + 'px';
    img.style.top = Math.floor(Math.random() * containerHeight) + 'px';
    container.appendChild(img);
  }

  document.getElementById('pregunta').textContent = `Pregunta ${intentos + 1}: ¿Cuántos ${objetoActual.nombre}s hay?`;
  document.getElementById('resultado').textContent = "";
  document.getElementById('respuestaInput').value = "";
  document.getElementById('siguienteIdentificadorBtn').style.display = "none";
}

function verificarRespuesta(respuesta = null) {
  if (respuesta === null) respuesta = Number(document.getElementById('respuestaInput').value.trim());
  else respuesta = Number(respuesta);
  const resultado = document.getElementById('resultado');
  if (respuesta === cantidadCorrecta) { resultado.textContent = "✅ Correcto"; resultado.style.color = "lightgreen"; aciertos++; }
  else { resultado.textContent = `❌ Incorrecto, era ${cantidadCorrecta}`; resultado.style.color = "red"; errores++; }
  actualizarGrafica();
  intentos++;
  document.getElementById('siguienteIdentificadorBtn').style.display = "block";
}

/* -------- Operaciones -------- */
let operacionActual = null, respuestaOperacionCorrecta = 0, operacionesHechas = 0, maxOperaciones = 4;

function startOperacion(tipo) {
  operacionActual = tipo;
  operacionesHechas = 0;
  document.getElementById('tipoOperacionTitulo').textContent = `Operaciones de ${tipo}`;
  showTab('operacion');
  generarOperacion();
  document.getElementById('verificarOperacionBtn').onclick = () => verificarOperacion();
  document.getElementById('siguienteOperacionBtn').onclick = () => generarOperacion();
}

function generarOperacion() {
  if (operacionesHechas >= maxOperaciones) {
    document.getElementById('preguntaOperacion').textContent = "¡Fin de la actividad!";
    document.getElementById('siguienteOperacionBtn').style.display = "none";
    setTimeout(() => showTab('menu'), 1500);
    return;
  }
  let a, b;
  do {
    a = Math.floor(Math.random() * 10);
    b = Math.floor(Math.random() * 10);
    switch (operacionActual) {
      case 'suma': respuestaOperacionCorrecta = a + b; break;
      case 'resta': if (a < b) [a,b] = [b,a]; respuestaOperacionCorrecta = a - b; break;
      case 'multiplicacion': respuestaOperacionCorrecta = a * b; break;
      case 'division': b = Math.floor(Math.random()*9)+1; a = b*Math.floor(Math.random()*10); respuestaOperacionCorrecta = a / b; break;
    }
  } while (respuestaOperacionCorrecta >= 10);
  document.getElementById('preguntaOperacion').textContent =
    operacionActual === 'suma' ? `${a}+${b}` :
    operacionActual === 'resta' ? `${a}-${b}` :
    operacionActual === 'multiplicacion' ? `${a}×${b}` : `${a}÷${b}`;
  document.getElementById('resultadoOperacion').textContent = "";
  document.getElementById('respuestaOperacion').value = "";
  document.getElementById('siguienteOperacionBtn').style.display = "none";
}

function verificarOperacion(respuesta = null) {
  if (respuesta === null) respuesta = Number(document.getElementById('respuestaOperacion').value.trim());
  else respuesta = Number(respuesta);
  const resultado = document.getElementById('resultadoOperacion');
  if (respuesta === respuestaOperacionCorrecta) { resultado.textContent = "✅ Correcto"; resultado.style.color = "lightgreen"; aciertos++; }
  else { resultado.textContent = `❌ Incorrecto, era ${respuestaOperacionCorrecta}`; resultado.style.color = "red"; errores++; }
  actualizarGrafica();
  operacionesHechas++;
  document.getElementById('siguienteOperacionBtn').style.display = "block";
}

/* -------- Configuración de tarjetas -------- */
let ultimaUID = null;
let tarjetas = JSON.parse(localStorage.getItem("tarjetas")) || [];
let socket = new WebSocket(`ws://${location.hostname}/rfid`);

socket.onmessage = function(event) {
  try {
    const data = JSON.parse(event.data);
    if (data.uid) {
      ultimaUID = data.uid;
      document.getElementById("estado").innerText = `Tarjeta detectada: ${ultimaUID}`;
      const tarjeta = tarjetas.find(t => t.uid === ultimaUID);
      if (tarjeta) {
        if (document.getElementById('identificador').style.display === 'block') verificarRespuesta(tarjeta.valor);
        if (document.getElementById('operacion').style.display === 'block') verificarOperacion(tarjeta.valor);
      }
    }
  } catch { console.log("No JSON:", event.data); }
};

function cargarTabla() {
  const tbody = document.getElementById("tablaCuerpo");
  tbody.innerHTML = "";
  tarjetas.forEach(t => {
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>${t.uid}</td><td>${t.valor}</td>`;
    tbody.appendChild(fila);
  });
}

function registrarTarjeta() {
  const valor = document.getElementById("valorRegistrar").value;
  if (ultimaUID && valor) {
    const existe = tarjetas.find(t => t.uid === ultimaUID);
    if (existe) { document.getElementById("estado").innerText = `⚠️ ${ultimaUID} ya registrada`; return; }
    tarjetas.push({ uid: ultimaUID, valor: valor });
    localStorage.setItem("tarjetas", JSON.stringify(tarjetas));
    cargarTabla();
    socket.send(JSON.stringify({ accion: "registrar", uid: ultimaUID, valor: valor }));
    document.getElementById("estado").innerText = `Tarjeta ${ultimaUID} registrada con valor ${valor}`;
  }
}

function borrarTarjeta() {
  if (ultimaUID) {
    tarjetas = tarjetas.filter(t => t.uid !== ultimaUID);
    localStorage.setItem("tarjetas", JSON.stringify(tarjetas));
    cargarTabla();
    socket.send(JSON.stringify({ accion: "borrar", uid: ultimaUID }));
    document.getElementById("estado").innerText = `Tarjeta ${ultimaUID} borrada`;
  }
}

function modificarTarjeta() {
  const valor = document.getElementById("valorModificar").value;
  if (ultimaUID && valor) {
    const tarjeta = tarjetas.find(t => t.uid === ultimaUID);
    if (tarjeta) {
      tarjeta.valor = valor;
      localStorage.setItem("tarjetas", JSON.stringify(tarjetas));
      cargarTabla();
      socket.send(JSON.stringify({ accion: "modificar", uid: ultimaUID, valor: valor }));
      document.getElementById("estado").innerText = `Tarjeta ${ultimaUID} modificada con valor ${valor}`;
    } else document.getElementById("estado").innerText = `⚠️ No está registrada`;
  }
}

window.onload = cargarTabla;
