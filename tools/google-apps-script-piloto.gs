/**
 * PK-Bayes — Envío automático de solicitudes de piloto (30 días)
 * ----------------------------------------------------------------------
 * 1) Envía el aviso completo a pabloisaezr@gmail.com (con Reply-To al solicitante).
 * 2) Envía automáticamente una copia exacta al correo del solicitante.
 *
 * Cómo publicar (toma 2 minutos):
 * 1. Abre https://script.google.com con tu cuenta pabloisaezr@gmail.com
 * 2. Crea un "Nuevo proyecto" (ej: PK-Bayes Piloto Mailer)
 * 3. Borra el código inicial y pega TODO este archivo
 * 4. Haz clic en "Implementar" > "Nueva implementación"
 * 5. Tipo: "Aplicación web"
 *    - Ejecutar como: "Yo (pabloisaezr@gmail.com)"
 *    - Quién tiene acceso: "Cualquier persona"
 * 6. Haz clic en "Implementar", autoriza los permisos de Gmail y copia la URL
 *    que termina en /exec
 */

const ADMIN_EMAIL = "pabloisaezr@gmail.com";
const SENDER_NAME = "PK-Bayes · Farmacocinética Clínica";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    // Protección antispam silenciosa (honeypot)
    if (data.botcheck === true || data.botcheck === "true" || data.botcheck === "on") {
      return jsonResponse({ success: true });
    }

    const name = String(data.name || "").trim().slice(0, 120);
    const email = String(data.email || "").trim().slice(0, 160);
    const organization = String(data.organization || "").trim().slice(0, 140);
    const role = String(data.role || "").trim().slice(0, 80);
    const phone = String(data.phone || "").trim().slice(0, 40);
    const whatsapp = String(data.whatsapp || "No").trim().slice(0, 10);
    const comments = String(data.comments || "").trim().slice(0, 900);
    const lang = String(data.language || "es").trim().toLowerCase().slice(0, 5);
    const sourceUrl = String(data.source_url || "https://pk-bayes.com/#demo").trim().slice(0, 300);

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !organization) {
      return jsonResponse({ success: false, message: "Faltan datos obligatorios o el correo es inválido." });
    }

    const phoneDigits = phone.replace(/[^\d]/g, "");
    const waUrl = (whatsapp === "Sí" && phoneDigits.length >= 8)
      ? ("https://wa.me/" + phoneDigits)
      : "";

    const timestamp = Utilities.formatDate(new Date(), "America/Santiago", "dd/MM/yyyy HH:mm 'CLT'");

    // =========================================================================
    // 1. CORREO PARA EL ADMINISTRADOR (pabloisaezr@gmail.com)
    // =========================================================================
    const adminSubject = "PK-Bayes | Piloto 30 días — " + organization + " (" + name + ")";
    const adminPlain = [
      "Nueva solicitud de piloto de 30 días — PK-Bayes",
      "------------------------------------------------------------",
      "Fecha: " + timestamp,
      "Nombre: " + name,
      "Correo institucional: " + email,
      "Hospital o institución: " + organization,
      "Rol profesional: " + role,
      "Número de contacto: " + (phone || "(No indicado)"),
      "¿Contactar por WhatsApp?: " + whatsapp,
      waUrl ? ("Enlace directo WhatsApp: " + waUrl) : "",
      "Comentarios: " + (comments || "(Sin comentarios)"),
      "Idioma del sitio: " + lang,
      "Origen: " + sourceUrl,
    ].filter(Boolean).join("\n");

    const adminHtml =
      '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;background:#f4f7fb;padding:24px;color:#1d1d1f;">' +
        '<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e0e6ef;border-radius:16px;padding:28px;">' +
          '<div style="font-size:12px;font-weight:700;letter-spacing:0.08em;color:#0066cc;text-transform:uppercase;margin-bottom:8px;">PK-Bayes · Nueva solicitud de piloto (30 días)</div>' +
          '<h2 style="margin:0 0 18px;font-size:22px;color:#1d1d1f;">' + escapeHtml(organization) + '</h2>' +
          '<table style="width:100%;border-collapse:collapse;font-size:15px;">' +
            '<tr><td style="padding:8px 0;color:#59595e;width:42%;"><strong>Nombre:</strong></td><td style="padding:8px 0;">' + escapeHtml(name) + '</td></tr>' +
            '<tr><td style="padding:8px 0;color:#59595e;"><strong>Correo institucional:</strong></td><td style="padding:8px 0;"><a href="mailto:' + escapeHtml(email) + '" style="color:#0066cc;">' + escapeHtml(email) + '</a></td></tr>' +
            '<tr><td style="padding:8px 0;color:#59595e;"><strong>Hospital / Institución:</strong></td><td style="padding:8px 0;">' + escapeHtml(organization) + '</td></tr>' +
            '<tr><td style="padding:8px 0;color:#59595e;"><strong>Rol profesional:</strong></td><td style="padding:8px 0;">' + escapeHtml(role) + '</td></tr>' +
            '<tr><td style="padding:8px 0;color:#59595e;"><strong>Número de contacto:</strong></td><td style="padding:8px 0;">' + escapeHtml(phone || "No indicado") + '</td></tr>' +
            '<tr><td style="padding:8px 0;color:#59595e;"><strong>Contacto por WhatsApp:</strong></td><td style="padding:8px 0;"><strong>' + escapeHtml(whatsapp) + '</strong></td></tr>' +
            '<tr><td style="padding:8px 0;color:#59595e;vertical-align:top;"><strong>Comentarios:</strong></td><td style="padding:8px 0;white-space:pre-wrap;">' + escapeHtml(comments || "Sin comentarios") + '</td></tr>' +
          '</table>' +
          (waUrl
            ? '<div style="margin-top:20px;"><a href="' + escapeHtml(waUrl) + '" style="display:inline-block;background:#047857;color:#ffffff;text-decoration:none;font-weight:700;padding:11px 18px;border-radius:999px;font-size:14px;">Abrir chat en WhatsApp →</a></div>'
            : '') +
          '<p style="margin:22px 0 0;font-size:12px;color:#59595e;border-top:1px solid #edf1f7;padding-top:12px;">Recibido el ' + escapeHtml(timestamp) + ' · Idioma: ' + escapeHtml(lang) + ' · Responde directamente a este correo para escribirle a ' + escapeHtml(name) + '.</p>' +
        '</div>' +
      '</div>';

    MailApp.sendEmail({
      to: ADMIN_EMAIL,
      replyTo: email,
      name: SENDER_NAME,
      subject: adminSubject,
      body: adminPlain,
      htmlBody: adminHtml,
    });

    // =========================================================================
    // 2. COPIA AUTOMÁTICA PARA EL SOLICITANTE (en su idioma)
    // =========================================================================
    const copyDict = {
      es: {
        subject: "Copia de tu solicitud de piloto (30 días) — PK-Bayes",
        eyebrow: "PK-Bayes · Confirmación de solicitud",
        heading: "Recibimos tu solicitud de piloto",
        intro: "Hola " + name + ", confirmamos que recibimos correctamente tu solicitud para evaluar PK-Bayes durante 30 días. Recibirás respuesta en tu correo institucional a la brevedad (máximo 24 horas desde el envío de tu solicitud).",
        summaryTitle: "Copia de los datos enviados:",
        lName: "Nombre",
        lEmail: "Correo institucional",
        lOrg: "Hospital o institución",
        lRole: "Rol profesional",
        lPhone: "Número de contacto",
        lWa: "¿Desea contacto por WhatsApp?",
        lComments: "Comentarios",
        noComments: "Sin comentarios",
        footer: "Si necesitas agregar información adicional, puedes responder directamente a este correo.",
      },
      en: {
        subject: "Copy of your 30-day pilot request — PK-Bayes",
        eyebrow: "PK-Bayes · Request Confirmation",
        heading: "We received your pilot request",
        intro: "Hello " + name + ", we have received your request to evaluate PK-Bayes for 30 days. You will receive a reply at your institutional email shortly (within 24 hours of submitting your request).",
        summaryTitle: "Copy of your submitted details:",
        lName: "Full name",
        lEmail: "Work email",
        lOrg: "Hospital or institution",
        lRole: "Professional role",
        lPhone: "Contact phone",
        lWa: "Contact via WhatsApp?",
        lComments: "Comments",
        noComments: "No comments",
        footer: "If you need to add any details, simply reply directly to this email.",
      },
      zh: {
        subject: "PK-Bayes 30 天试用申请副本确认",
        eyebrow: "PK-Bayes · 申请确认",
        heading: "我们已收到您的试用申请",
        intro: "您好 " + name + "，我们已收到您的 PK-Bayes 30 天试用申请，将在提交申请后最多 24 小时内通过工作邮箱回复您。",
        summaryTitle: "您提交的信息副本：",
        lName: "姓名",
        lEmail: "工作邮箱",
        lOrg: "医院或机构",
        lRole: "专业角色",
        lPhone: "联系电话",
        lWa: "是否通过 WhatsApp 联系",
        lComments: "备注说明",
        noComments: "无备注",
        footer: "如需补充信息，请直接回复此邮件。",
      },
      ja: {
        subject: "PK-Bayes 30日間パイロットお申し込み控え",
        eyebrow: "PK-Bayes · お申し込み確認",
        heading: "パイロットのお申し込みを受け付けました",
        intro: name + " 様、PK-Bayes 30日間パイロットのお申し込みありがとうございます。送信から最大24時間以内にご入力のメールアドレスへご連絡いたします。",
        summaryTitle: "送信内容の控え：",
        lName: "お名前",
        lEmail: "メールアドレス",
        lOrg: "病院・施設名",
        lRole: "職種・役割",
        lPhone: "連絡先電話番号",
        lWa: "WhatsApp での連絡希望",
        lComments: "コメント",
        noComments: "なし",
        footer: "追加のご連絡がある場合は、このメールへそのままご返信ください。",
      },
    };
    const t = copyDict[lang] || copyDict.es;

    const userPlain = [
      t.heading,
      "",
      t.intro,
      "",
      t.summaryTitle,
      "- " + t.lName + ": " + name,
      "- " + t.lEmail + ": " + email,
      "- " + t.lOrg + ": " + organization,
      "- " + t.lRole + ": " + role,
      "- " + t.lPhone + ": " + (phone || "-"),
      "- " + t.lWa + ": " + whatsapp,
      "- " + t.lComments + ": " + (comments || t.noComments),
      "",
      t.footer,
      "https://pk-bayes.com",
    ].join("\n");

    const userHtml =
      '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;background:#f4f7fb;padding:24px;color:#1d1d1f;">' +
        '<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e0e6ef;border-radius:16px;padding:28px;">' +
          '<div style="font-size:12px;font-weight:700;letter-spacing:0.08em;color:#0066cc;text-transform:uppercase;margin-bottom:8px;">' + escapeHtml(t.eyebrow) + '</div>' +
          '<h2 style="margin:0 0 12px;font-size:22px;color:#1d1d1f;">' + escapeHtml(t.heading) + '</h2>' +
          '<p style="margin:0 0 20px;font-size:15px;line-height:1.55;color:#424245;">' + escapeHtml(t.intro) + '</p>' +
          '<div style="background:#f8fafc;border:1px solid #e5ebf3;border-radius:12px;padding:16px 18px;">' +
            '<div style="font-size:13px;font-weight:700;color:#047857;margin-bottom:10px;">' + escapeHtml(t.summaryTitle) + '</div>' +
            '<table style="width:100%;border-collapse:collapse;font-size:14px;">' +
              '<tr><td style="padding:5px 0;color:#59595e;width:42%;"><strong>' + escapeHtml(t.lName) + ':</strong></td><td style="padding:5px 0;">' + escapeHtml(name) + '</td></tr>' +
              '<tr><td style="padding:5px 0;color:#59595e;"><strong>' + escapeHtml(t.lEmail) + ':</strong></td><td style="padding:5px 0;">' + escapeHtml(email) + '</td></tr>' +
              '<tr><td style="padding:5px 0;color:#59595e;"><strong>' + escapeHtml(t.lOrg) + ':</strong></td><td style="padding:5px 0;">' + escapeHtml(organization) + '</td></tr>' +
              '<tr><td style="padding:5px 0;color:#59595e;"><strong>' + escapeHtml(t.lRole) + ':</strong></td><td style="padding:5px 0;">' + escapeHtml(role) + '</td></tr>' +
              '<tr><td style="padding:5px 0;color:#59595e;"><strong>' + escapeHtml(t.lPhone) + ':</strong></td><td style="padding:5px 0;">' + escapeHtml(phone || "-") + '</td></tr>' +
              '<tr><td style="padding:5px 0;color:#59595e;"><strong>' + escapeHtml(t.lWa) + ':</strong></td><td style="padding:5px 0;">' + escapeHtml(whatsapp) + '</td></tr>' +
              '<tr><td style="padding:5px 0;color:#59595e;vertical-align:top;"><strong>' + escapeHtml(t.lComments) + ':</strong></td><td style="padding:5px 0;white-space:pre-wrap;">' + escapeHtml(comments || t.noComments) + '</td></tr>' +
            '</table>' +
          '</div>' +
          '<p style="margin:20px 0 0;font-size:13px;color:#59595e;">' + escapeHtml(t.footer) + '</p>' +
          '<p style="margin:8px 0 0;font-size:12px;color:#86868b;">PK-Bayes · <a href="https://pk-bayes.com" style="color:#0066cc;text-decoration:none;">pk-bayes.com</a></p>' +
        '</div>' +
      '</div>';

    // Evita enviar doble correo si el usuario probó con el mismo correo del administrador
    if (email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      MailApp.sendEmail({
        to: email,
        replyTo: ADMIN_EMAIL,
        name: SENDER_NAME,
        subject: t.subject,
        body: userPlain,
        htmlBody: userHtml,
      });
    }

    return jsonResponse({ success: true, copySent: true });
  } catch (err) {
    return jsonResponse({ success: false, message: String(err) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: "PK-Bayes Pilot Mailer" });
}
