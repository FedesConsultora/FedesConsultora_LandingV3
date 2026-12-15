import { describe, expect, it } from 'vitest';
import { honeypotCompleto, parseContactoForm } from './contacto-form';

const valido = () => {
  const form = new FormData();
  form.set('nombre', 'Ana Pérez');
  form.set('empresa', 'Empresa SA');
  form.set('email', 'ANA@EXAMPLE.COM');
  form.set('tamano', 'Hasta 10 empleados');
  form.set('resolver', 'Tecnología');
  form.set('privacidad', 'on');
  return form;
};

describe('parseContactoForm', () => {
  it('normaliza un envío válido y no acepta campos retirados del formulario', () => {
    const form = valido();
    form.set('cargo', 'No debe persistirse');
    form.set('comentarios', 'No debe persistirse');
    const r = parseContactoForm(form);
    expect(r).toEqual({
      ok: true,
      fields: {
        nombre: 'Ana Pérez',
        empresa: 'Empresa SA',
        email: 'ana@example.com',
        cargo: null,
        whatsapp: null,
        tamano: 'Hasta 10 empleados',
        resolver: 'Tecnología',
        ruta_referido: null,
        comentarios: null,
        gclid: null,
        gbraid: null,
        wbraid: null,
      },
    });
  });

  it('guarda el clic de Google Ads y descarta los mal formados sin rechazar el envío', () => {
    const form = valido();
    form.set('gclid', 'Cj0KCQjw_abc-123');
    form.set('gbraid', '0AAAAA<script>');
    form.append('wbraid', 'uno');
    form.append('wbraid', 'dos');
    const r = parseContactoForm(form);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.fields.gclid).toBe('Cj0KCQjw_abc-123');
    expect(r.fields.gbraid).toBeNull();
    expect(r.fields.wbraid).toBeNull();

    const largo = valido();
    largo.set('gclid', 'a'.repeat(201));
    const r2 = parseContactoForm(largo);
    expect(r2.ok && r2.fields.gclid).toBeNull();
  });

  it('exige consentimiento exacto y único', () => {
    for (const valor of ['', 'off', 'false', '1']) {
      const form = valido();
      if (valor) form.set('privacidad', valor);
      else form.delete('privacidad');
      expect(parseContactoForm(form)).toEqual({ ok: false, error: 'privacy' });
    }
    const repetido = valido();
    repetido.append('privacidad', 'on');
    expect(parseContactoForm(repetido)).toEqual({ ok: false, error: 'privacy' });
  });

  it('rechaza valores fuera de las listas controladas', () => {
    const tamano = valido();
    tamano.set('tamano', '999 empleados');
    expect(parseContactoForm(tamano)).toEqual({ ok: false, error: 'invalid_tamano' });

    const resolver = valido();
    resolver.set('resolver', 'Otra cosa');
    expect(parseContactoForm(resolver)).toEqual({ ok: false, error: 'invalid_resolver' });

    const ruta = valido();
    ruta.set('ruta_referido', 'ruta-inventada');
    expect(parseContactoForm(ruta)).toEqual({ ok: false, error: 'invalid_ruta_referido' });
  });

  it('rechaza campos repetidos, archivos, controles y longitudes excesivas', () => {
    const repetido = valido();
    repetido.append('email', 'otro@example.com');
    expect(parseContactoForm(repetido)).toEqual({ ok: false, error: 'invalid_email' });

    const archivo = valido();
    archivo.set('nombre', new File(['x'], 'x.txt'));
    expect(parseContactoForm(archivo)).toEqual({ ok: false, error: 'invalid_nombre' });

    const control = valido();
    control.set('empresa', 'Empresa\ninyectada');
    expect(parseContactoForm(control)).toEqual({ ok: false, error: 'invalid_empresa' });

    const largo = valido();
    largo.set('email', `${'a'.repeat(310)}@example.com`);
    expect(parseContactoForm(largo)).toEqual({ ok: false, error: 'invalid_email' });
  });

  it('detecta el honeypot sin confiar en el tipo del campo', () => {
    const vacio = valido();
    expect(honeypotCompleto(vacio)).toBe(false);
    vacio.set('web', 'bot');
    expect(honeypotCompleto(vacio)).toBe(true);

    const archivo = valido();
    archivo.set('web', new File(['x'], 'bot.txt'));
    expect(honeypotCompleto(archivo)).toBe(true);
  });
});

describe('formulario de /mercado-libre', () => {
  const ml = () => {
    const form = new FormData();
    form.set('origen', 'mercado-libre');
    form.set('nombre', 'Ana Pérez');
    form.set('empresa', 'Empresa SA');
    form.set('email', 'ANA@EXAMPLE.COM');
    form.set('telefono', '+54 9 11 5555-5555');
    form.set('tienda_ml', 'mercadolibre.com.ar/tienda/empresa-sa');
    form.set('facturacion_ml', 'Hasta $10 millones');
    form.set('privacidad', 'on');
    return form;
  };

  it('entra al pipeline como Mercado Libre, con teléfono en whatsapp y el resto en comentarios', () => {
    const r = parseContactoForm(ml());
    expect(r).toEqual({
      ok: true,
      fields: {
        nombre: 'Ana Pérez',
        empresa: 'Empresa SA',
        email: 'ana@example.com',
        cargo: null,
        whatsapp: '+54 9 11 5555-5555',
        tamano: 'Sin dato',
        resolver: 'Mercado Libre',
        ruta_referido: 'Mercado Libre',
        comentarios:
          'Link a tu tienda de Mercado Libre: https://mercadolibre.com.ar/tienda/empresa-sa · Facturación mensual en Mercado Libre: Hasta $10 millones',
        gclid: null,
        gbraid: null,
        wbraid: null,
      },
    });
  });

  it('acepta el envío sin tienda (todavía no vende) pero exige teléfono y rango válido', () => {
    const sinTienda = ml();
    sinTienda.delete('tienda_ml');
    const r = parseContactoForm(sinTienda);
    expect(r.ok && r.fields.comentarios).toContain('sin tienda');

    const sinTelefono = ml();
    sinTelefono.delete('telefono');
    expect(parseContactoForm(sinTelefono)).toEqual({ ok: false, error: 'missing_telefono' });

    const telefonoRaro = ml();
    telefonoRaro.set('telefono', 'llamame');
    expect(parseContactoForm(telefonoRaro)).toEqual({ ok: false, error: 'invalid_telefono' });

    const rango = ml();
    rango.set('facturacion_ml', 'Un montón');
    expect(parseContactoForm(rango)).toEqual({ ok: false, error: 'invalid_facturacion_ml' });

    const tienda = ml();
    tienda.set('tienda_ml', 'javascript:alert(1)');
    expect(parseContactoForm(tienda)).toEqual({ ok: false, error: 'invalid_tienda_ml' });

    const sinPrivacidad = ml();
    sinPrivacidad.delete('privacidad');
    expect(parseContactoForm(sinPrivacidad)).toEqual({ ok: false, error: 'privacy' });
  });

  it('rechaza orígenes desconocidos o repetidos', () => {
    const otro = ml();
    otro.set('origen', 'otro');
    expect(parseContactoForm(otro)).toEqual({ ok: false, error: 'invalid_origen' });

    const doble = ml();
    doble.append('origen', 'mercado-libre');
    expect(parseContactoForm(doble)).toEqual({ ok: false, error: 'invalid_origen' });
  });

  it('Contacto acepta como origen las páginas de unidades, pero no cualquier ruta', () => {
    for (const ruta of ['Mercado Libre', 'Tienda Nube', 'Humand']) {
      const form = valido();
      form.set('ruta_referido', ruta);
      const r = parseContactoForm(form);
      expect(r.ok && r.fields.ruta_referido).toBe(ruta);
    }
    const form = valido();
    form.set('ruta_referido', 'Cualquier cosa');
    expect(parseContactoForm(form)).toEqual({ ok: false, error: 'invalid_ruta_referido' });
  });
});
