/**
 * ENERGYM — Registro de leads de la web en Google Sheets
 *
 * Cómo instalarlo (una sola vez, ~3 minutos):
 *  1. Crea una hoja nueva en https://sheets.new  (llámala "Leads Energym").
 *  2. Menú Extensiones > Apps Script. Borra lo que haya y pega TODO este archivo. Guarda.
 *  3. Botón "Implementar" > "Nueva implementación" > tipo "Aplicación web".
 *       - Ejecutar como: Yo
 *       - Quién tiene acceso: Cualquier usuario
 *     Autoriza los permisos que pida Google.
 *  4. Copia la URL que termina en /exec y pásasela a Claude (o pégala en
 *     LEADS_URL dentro de energymbucaramanga.html y deploy-energymbucaramanga/index.html).
 */

const COLUMNAS = ['fecha', 'tipo', 'nombre', 'correo', 'telefono', 'servicio', 'pagina'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(COLUMNAS);
      hoja.setFrozenRows(1);
    }
    const p = (e && e.parameter) || {};
    const fila = COLUMNAS.map(function (c) {
      if (c === 'fecha') return p.fecha ? new Date(p.fecha) : new Date();
      // Evita que un texto que empiece por = + - @ se ejecute como fórmula
      return String(p[c] || '').slice(0, 300).replace(/^[=+\-@]/, "'$&");
    });
    hoja.appendRow(fila);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Energym leads: activo');
}
