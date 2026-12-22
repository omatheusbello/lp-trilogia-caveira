/* Leads das LPs Quebre a Banca -> Supabase (tabela public.leads_precheckout). */
(function () {
  var SB_URL = 'https://lqhsrppuwdckfbxpbhik.supabase.co/rest/v1/leads_precheckout';
  var SB_KEY = 'sb_publishable_w72ZKxHskq0fQ9kqfcuiIQ_1hd5_M8o';
  var UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var qs = new URLSearchParams(location.search);

  function utms(defaults) {
    var out = {};
    UTMS.forEach(function (k) { var v = qs.get(k) || (defaults && defaults[k]); if (v) out[k] = String(v).slice(0, 150); });
    return out;
  }

  // Salva o lead; resolve sempre (no máximo em 3,5 s) para nunca travar o visitante.
  function saveLead(lead) {
    var body = Object.assign({ pagina: location.href.slice(0, 300) }, utms(), lead);
    return new Promise(function (resolve) {
      var done = false, finish = function () { if (!done) { done = true; resolve(); } };
      setTimeout(finish, 3500);
      try {
        fetch(SB_URL, {
          method: 'POST', keepalive: true,
          headers: { apikey: SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify(body)
        }).then(finish, finish);
      } catch (e) { finish(); }
    });
  }

  function maskPhone(input) {
    if (!input) return;
    input.addEventListener('input', function () {
      var d = input.value.replace(/\D/g, '');
      if (d.length > 11 && d.indexOf('55') === 0) d = d.slice(2);
      d = d.slice(0, 11);
      var cut = d.length > 10 ? 7 : 6, o = '';
      if (d.length > 0) o = '(' + d.slice(0, 2);
      if (d.length >= 3) o += ') ' + d.slice(2, cut);
      if (d.length > cut) o += '-' + d.slice(cut);
      input.value = o;
    });
  }

  window.QB = { saveLead: saveLead, utms: utms, maskPhone: maskPhone };
})();
