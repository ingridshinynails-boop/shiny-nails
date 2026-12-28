(function () {
  // Número como está no WhatsApp da Ingrid (conferido em 28/12/2026).
  var ZAP = 'https://wa.me/555193642566?text=';
  var zap = function (texto) { return ZAP + encodeURIComponent(texto); };

  document.querySelectorAll('[data-zap]').forEach(function (a) {
    a.href = zap(a.dataset.zap);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  // Tabela de serviços: soma o que foi marcado e escreve a mensagem.
  var form = document.getElementById('pedido');
  var texto = document.getElementById('soma-texto');
  var botao = document.getElementById('soma-botao');
  var rotulo = botao.querySelector('span');

  function lista(nomes) {
    if (nomes.length < 2) return nomes.join('');
    return nomes.slice(0, -1).join(', ') + ' e ' + nomes[nomes.length - 1];
  }

  function somar() {
    var marcados = Array.prototype.slice.call(form.querySelectorAll('input:checked'));
    if (!marcados.length) {
      texto.textContent = 'Nada marcado ainda.';
      rotulo.textContent = 'Chamar a Ingrid';
      botao.href = zap(botao.dataset.zap);
      return;
    }
    var total = marcados.reduce(function (s, i) { return s + Number(i.dataset.preco); }, 0);
    var aberto = marcados.some(function (i) { return i.hasAttribute('data-aberto'); });
    var nomes = lista(marcados.map(function (i, n) { return n ? i.value.toLowerCase() : i.value; }));
    var valor = 'R$ ' + total;

    var forte = document.createElement('strong');
    forte.textContent = (aberto ? 'A partir de ' : '') + valor;
    texto.replaceChildren(forte, nomes);
    rotulo.textContent = 'Mandar para a Ingrid';
    botao.href = zap('Oi, Ingrid! Vim pelo site e quero marcar: ' + nomes + '. No site deu ' +
      (aberto ? 'a partir de ' : '') + valor + '. Quais horários você tem?');
  }

  form.addEventListener('change', function (e) {
    // Só um serviço principal por vez. Os de somar podem ser vários.
    if (e.target.name === 'base' && e.target.checked) {
      form.querySelectorAll('input[name=base]').forEach(function (i) { if (i !== e.target) i.checked = false; });
    }
    somar();
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  somar(); // o navegador pode devolver marcações antigas ao voltar para a página
})();
