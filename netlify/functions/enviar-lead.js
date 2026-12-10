exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: 'Método no permitido' }) };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    if (!data.nombre || !data.lugar || !data.rubro || !/^\d{9}$/.test(String(data.celular || ''))) {
      return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: 'Datos inválidos o incompletos' }) };
    }

    const sheetsUrl = process.env.SHEETS_WEBAPP_URL;
    if (!sheetsUrl || !/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(sheetsUrl)) {
      return { statusCode: 500, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: 'Configura SHEETS_WEBAPP_URL en Netlify' }) };
    }

    const sheetResponse = await fetch(sheetsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      redirect: 'follow'
    });
    const text = await sheetResponse.text();
    let sheetResult = {};
    try { sheetResult = JSON.parse(text); } catch (_) {}

    if (!sheetResponse.ok || sheetResult.result !== 'success') {
      throw new Error(sheetResult.message || `Google Sheets respondió ${sheetResponse.status}`);
    }

    return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    console.error('Error al guardar lead:', err);
    return { statusCode: 500, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: false, error: err.message || 'Error interno' }) };
  }
};
