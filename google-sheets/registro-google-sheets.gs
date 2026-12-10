/**
 * ============================================================
 *  REGISTRO DE CONTACTOS — MALL UNICACHI LURÍN
 *  Este script conecta el formulario de la página web con una
 *  hoja de cálculo de Google Sheets, para que cada persona que
 *  llena el formulario quede registrada automáticamente.
 * ============================================================
 *
 *  PASO 1 — Crear la hoja de cálculo
 *  ----------------------------------
 *  1. Ve a https://sheets.google.com y crea una hoja nueva.
 *  2. Ponle un nombre, por ejemplo: "Registros Mall Unicachi Lurín".
 *  3. En la primera fila, escribe estos encabezados (uno por columna):
 *     Fecha | Nombre | Celular | Rubro | Mensaje
 *
 *  PASO 2 — Agregar este script
 *  ----------------------------------
 *  1. En la misma hoja, ve al menú: Extensiones > Apps Script.
 *  2. Borra el código de ejemplo que aparece y pega TODO el
 *     contenido de este archivo.
 *  3. Guarda el proyecto (ícono de disquete o Ctrl+S).
 *
 *  PASO 3 — Publicar como aplicación web
 *  ----------------------------------
 *  1. Arriba a la derecha, haz clic en "Implementar" > "Nueva implementación".
 *  2. En "Selecciona el tipo", elige el ícono de engranaje y selecciona "Aplicación web".
 *  3. Configura así:
 *       - Descripción: Registro Mall Unicachi (o lo que prefieras)
 *       - Ejecutar como: Yo (tu correo de Google)
 *       - Quién tiene acceso: Cualquier usuario
 *  4. Haz clic en "Implementar".
 *  5. Google te pedirá autorizar permisos: acepta (es tu propia hoja).
 *  6. Copia la "URL de la aplicación web" que te entrega. Se ve así:
 *       https://script.google.com/macros/s/XXXXXXXXXXXXXXXX/exec
 *
 *  PASO 4 — Conectar con la página web
 *  ----------------------------------
 *  1. Abre el archivo de la landing page (mall-unicachi-lurin-landing.html)
 *     con un editor de texto.
 *  2. Busca la línea que dice:
 *       const SHEETS_WEBAPP_URL = "PEGA_AQUI_TU_URL_DE_GOOGLE_APPS_SCRIPT";
 *  3. Reemplaza el texto entre comillas por la URL que copiaste en el Paso 3.
 *  4. Guarda el archivo. Listo: cada registro del formulario caerá
 *     automáticamente como una fila nueva en tu Google Sheet.
 *
 *  NOTA: si en el futuro modificas el formulario y agregas o quitas
 *  campos, recuerda actualizar también la función doPost() de abajo
 *  para que coincida con los nombres de los campos nuevos.
 * ============================================================
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.fecha || new Date(),
      data.nombre || "",
      data.celular || "",
      data.lugar || "",
      data.rubro || "",
      data.mensaje || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
