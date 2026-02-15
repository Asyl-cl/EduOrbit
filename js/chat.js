(function () {
  var panel = null;
  var list = null;
  var input = null;
  var sendBtn = null;
  var toggleBtn = null;
  var isOpen = false;

  function getLang() {
    try {
      return (window.EduOrbitLang && window.EduOrbitLang.get()) || (localStorage.getItem('eduorbit_lang') || 'ru');
    } catch (e) {
      return 'ru';
    }
  }

  function strings(lang) {
    return lang === 'en'
      ? { placeholder: 'Ask about admission, ENT, studying abroad...', send: 'Send', open: 'Open chat', close: 'Close chat', title: 'Admission consultant' }
      : { placeholder: 'Спросите про поступление, ЕНТ, учёбу за границу...', send: 'Отправить', open: 'Открыть чат', close: 'Закрыть чат', title: 'Консультант по поступлению' };
  }

  function createWidget() {
    if (document.getElementById('eduorbit-chat-root')) return;
    var root = document.createElement('div');
    root.id = 'eduorbit-chat-root';
    root.innerHTML =
      '<button type="button" id="eduorbit-chat-toggle" class="chat-toggle" aria-label="Открыть чат" title="Консультант по поступлению">' +
        '<span class="chat-toggle-icon">💬</span>' +
      '</button>' +
      '<div id="eduorbit-chat-panel" class="chat-panel" role="dialog" aria-label="Чат консультанта" hidden>' +
        '<div class="chat-panel-header">' +
          '<span class="chat-panel-title">Консультант по поступлению</span>' +
          '<button type="button" class="chat-panel-close" aria-label="Закрыть">×</button>' +
        '</div>' +
        '<div class="chat-messages" id="eduorbit-chat-messages"></div>' +
        '<div class="chat-input-wrap">' +
          '<input type="text" id="eduorbit-chat-input" class="chat-input" placeholder="Спросите про поступление, ЕНТ, учёбу за границу..." maxlength="500" />' +
          '<button type="button" id="eduorbit-chat-send" class="chat-send">Отправить</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);
    panel = document.getElementById('eduorbit-chat-panel');
    list = document.getElementById('eduorbit-chat-messages');
    input = document.getElementById('eduorbit-chat-input');
    sendBtn = document.getElementById('eduorbit-chat-send');
    toggleBtn = document.getElementById('eduorbit-chat-toggle');
    var closeBtn = panel && panel.querySelector('.chat-panel-close');
    var lang = getLang();
    var s = strings(lang);
    if (input) input.placeholder = s.placeholder;
    if (sendBtn) sendBtn.textContent = s.send;
    if (toggleBtn) { toggleBtn.setAttribute('aria-label', s.open); toggleBtn.title = s.title; }
    if (panel) panel.querySelector('.chat-panel-title').textContent = s.title;
    addBotMessage(lang === 'en'
      ? 'Hi! Ask me about admission to universities in Kazakhstan (ENT), studying abroad, IELTS/TOEFL, grants, or Bolashak.'
      : 'Привет! Спроси меня про поступление в вузы Казахстана (ЕНТ), учёбу за границу, IELTS/TOEFL, гранты или Болашак.');
    toggleBtn && toggleBtn.addEventListener('click', togglePanel);
    closeBtn && closeBtn.addEventListener('click', closePanel);
    sendBtn && sendBtn.addEventListener('click', sendUserMessage);
    input && input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendUserMessage(); }
    });
  }

  function addBotMessage(text) {
    if (!list) return;
    var div = document.createElement('div');
    div.className = 'chat-msg chat-msg-bot';
    div.innerHTML = '<span class="chat-msg-avatar">◇</span><div class="chat-msg-bubble">' + escapeHtml(text) + '</div>';
    list.appendChild(div);
    list.scrollTop = list.scrollHeight;
  }

  function addUserMessage(text) {
    if (!list) return;
    var div = document.createElement('div');
    div.className = 'chat-msg chat-msg-user';
    div.innerHTML = '<div class="chat-msg-bubble">' + escapeHtml(text) + '</div>';
    list.appendChild(div);
    list.scrollTop = list.scrollHeight;
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function sendUserMessage() {
    var raw = input && input.value ? input.value.trim() : '';
    if (!raw) return;
    input.value = '';
    addUserMessage(raw);
    var lang = getLang();
    var reply = typeof getChatReply === 'function' ? getChatReply(raw, lang) : null;
    if (!reply) reply = lang === 'en' ? 'Try asking about ENT, documents, or studying abroad.' : 'Попробуйте спросить про ЕНТ, документы или учёбу за границу.';
    setTimeout(function () {
      addBotMessage(reply);
    }, 400);
  }

  function openPanel() {
    isOpen = true;
    if (panel) {
      panel.hidden = false;
      panel.classList.add('chat-panel-open');
      input && input.focus();
    }
    if (toggleBtn) toggleBtn.classList.add('chat-toggle-hidden');
  }

  function closePanel() {
    isOpen = false;
    if (panel) {
      panel.classList.remove('chat-panel-open');
      panel.hidden = true;
    }
    if (toggleBtn) toggleBtn.classList.remove('chat-toggle-hidden');
  }

  function togglePanel() {
    isOpen ? closePanel() : openPanel();
  }

  window.EduOrbitChat = {
    open: openPanel,
    close: closePanel,
    toggle: togglePanel
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createWidget);
  } else {
    createWidget();
  }
})();
