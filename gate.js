/* Preview password screen. This only keeps casual visitors out: the check runs in the browser. */
(function () {
  var KEY = 'jm-preview-ok', HASH = '91c3cb3746a950ecbe7594a6479f1a0edc68dafe25a3104762c2013ff5c19131';
  var ok = false;
  try { ok = sessionStorage.getItem(KEY) === HASH; } catch (e) { ok = false; }
  if (ok) return;
  document.documentElement.classList.add('jm-locked');
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
  function check(pw) {
    if (window.crypto && crypto.subtle && window.TextEncoder) return crypto.subtle.digest('SHA-256', new TextEncoder().encode(pw)).then(hex);
    return Promise.resolve('');
  }
  function build() {
    var g = document.createElement('div');
    g.id = 'jm-gate';
    g.innerHTML = '<form class="jm-gate-box" novalidate>' +
      '<img src="assets/jm-quill.png" alt="" width="56" height="53">' +
      '<p class="jm-gate-name">Journalism Matters</p>' +
      '<p class="jm-gate-note">This preview is private. Enter the password to continue.</p>' +
      '<label for="jm-pw">Password</label>' +
      '<input id="jm-pw" type="password" autocomplete="current-password" required>' +
      '<p class="jm-gate-err" role="alert"></p>' +
      '<button type="submit">Enter</button></form>';
    document.body.appendChild(g);
    var f = g.querySelector('form'), inp = g.querySelector('input'), err = g.querySelector('.jm-gate-err');
    inp.focus();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      check(inp.value).then(function (h) {
        if (h === HASH) {
          try { sessionStorage.setItem(KEY, HASH); } catch (x) { /* storage blocked: unlocks this page only */ }
          document.documentElement.classList.remove('jm-locked');
          g.remove();
        } else {
          err.textContent = 'That password is not right. Please try again.';
          inp.value = ''; inp.focus();
        }
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
