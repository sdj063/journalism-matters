/* Submit a story: nominations are stored in a SQLite database (sql.js, running in the browser)
   and kept on this device in IndexedDB. */
(function () {
  var form = document.getElementById('sf');
  if (!form) return;
  var err = document.getElementById('sf-err');
  var done = document.getElementById('sf-done');
  var COLS = ['created_at', 'name', 'email', 'role', 'relationship', 'linkedin', 'x', 'title', 'url', 'outlet', 'country', 'theme', 'published', 'author', 'author_linkedin', 'author_x', 'author_website', 'case_type', 'on_record', 'changed', 'evidence', 'notes'];
  var DB_KEY = 'jm-submissions.sqlite';
  var db = null, SQL = null;

  // --- IndexedDB persistence for the SQLite file ---
  function idb() {
    return new Promise(function (res, rej) {
      var r = indexedDB.open('journalism-matters', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('files'); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function loadBytes() {
    return idb().then(function (d) {
      return new Promise(function (res) {
        var q = d.transaction('files').objectStore('files').get(DB_KEY);
        q.onsuccess = function () { res(q.result || null); };
        q.onerror = function () { res(null); };
      });
    }).catch(function () { return null; });
  }
  function saveBytes(bytes) {
    return idb().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction('files', 'readwrite');
        t.objectStore('files').put(bytes, DB_KEY);
        t.oncomplete = res; t.onerror = function () { rej(t.error); };
      });
    });
  }

  function ready() {
    if (db) return Promise.resolve(db);
    if (!window.initSqlJs) return Promise.reject(new Error('The database engine did not load.'));
    return initSqlJs({ locateFile: function (f) { return 'assets/sqljs/' + f; } }).then(function (S) {
      SQL = S;
      return loadBytes();
    }).then(function (bytes) {
      db = bytes ? new SQL.Database(new Uint8Array(bytes)) : new SQL.Database();
      db.run('CREATE TABLE IF NOT EXISTS submissions (id INTEGER PRIMARY KEY AUTOINCREMENT, ' + COLS.map(function (c) { return c + ' TEXT'; }).join(', ') + ')');
      return db;
    });
  }

  // --- Add another evidence link ---
  var ev = document.getElementById('sf-ev');
  document.getElementById('sf-add').addEventListener('click', function () {
    var n = ev.querySelectorAll('input').length + 1;
    var i = document.createElement('input');
    i.type = 'url'; i.name = 'evidence'; i.placeholder = 'https://'; i.setAttribute('aria-label', 'Evidence link ' + n);
    ev.appendChild(i); i.focus();
  });

  function showErr(msg, el) {
    err.textContent = msg; err.hidden = false;
    if (el) { el.focus(); el.setAttribute('aria-invalid', 'true'); }
  }

  form.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.hidden = true;
    var req = ['name', 'email', 'title', 'url', 'outlet', 'country'];
    for (var k = 0; k < req.length; k++) {
      var el = form.elements[req[k]];
      if (!el.value.trim()) { var lab = form.querySelector('label[for="' + req[k] + '"]'); return showErr('Please fill in: ' + (lab ? lab.textContent.replace('*', '').trim() : req[k]) + '.', el); }
    }
    if (!form.elements.email.checkValidity()) return showErr('Please enter a valid email address.', form.elements.email);
    if (!/^https?:\/\//i.test(form.elements.url.value.trim())) return showErr('The link to the reporting should start with https://', form.elements.url);
    if (!form.elements.on_record.value.trim() && !form.elements.changed.value.trim()) return showErr('Please describe what was put on the record, what changed afterward, or both.', form.elements.on_record);

    var evidence = [].slice.call(form.querySelectorAll('input[name="evidence"]')).map(function (i) { return i.value.trim(); }).filter(Boolean);
    var row = {};
    COLS.forEach(function (c) {
      if (c === 'created_at') row[c] = new Date().toISOString();
      else if (c === 'evidence') row[c] = JSON.stringify(evidence);
      else if (c === 'case_type') { var r = form.querySelector('input[name="case_type"]:checked'); row[c] = r ? r.value : ''; }
      else row[c] = (form.elements[c] && form.elements[c].value || '').trim();
    });
    var btn = form.querySelector('button[type="submit"]'); btn.disabled = true;
    ready().then(function (d) {
      d.run('INSERT INTO submissions (' + COLS.join(',') + ') VALUES (' + COLS.map(function () { return '?'; }).join(',') + ')', COLS.map(function (c) { return row[c]; }));
      return saveBytes(d.export());
    }).then(function () {
      form.reset(); ev.innerHTML = '<input type="url" name="evidence" placeholder="https://" aria-label="Evidence link 1">';
      form.hidden = true; done.hidden = false; done.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (!document.getElementById('sf-saved').hidden) renderSaved();
    }).catch(function (x) {
      showErr('Sorry, the nomination could not be saved: ' + (x && x.message ? x.message : 'unknown error') + '.');
    }).then(function () { btn.disabled = false; });
  });

  document.getElementById('sf-again').addEventListener('click', function () {
    done.hidden = true; form.hidden = false; form.elements.name.focus();
  });

  // --- Saved submissions on this device ---
  function rows() {
    var res = db.exec('SELECT id,' + COLS.join(',') + ' FROM submissions ORDER BY id DESC');
    return res.length ? res[0] : { columns: ['id'].concat(COLS), values: [] };
  }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function renderSaved() {
    ready().then(function () {
      var r = rows(), t = document.getElementById('sf-table');
      if (!r.values.length) { t.innerHTML = '<p>No submissions saved on this device yet.</p>'; return; }
      var show = ['id', 'created_at', 'name', 'email', 'title', 'outlet', 'country', 'case_type'];
      var idx = show.map(function (c) { return r.columns.indexOf(c); });
      t.innerHTML = '<table><thead><tr>' + show.map(function (c) { return '<th>' + esc(c.replace('_', ' ')) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        r.values.map(function (v) { return '<tr>' + idx.map(function (i) { return '<td>' + esc(v[i]) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }).catch(function (x) { document.getElementById('sf-table').textContent = 'Could not open the database: ' + x.message; });
  }
  document.getElementById('sf-show').addEventListener('click', function () {
    var s = document.getElementById('sf-saved'); s.hidden = !s.hidden; if (!s.hidden) { renderSaved(); s.scrollIntoView({ behavior: 'smooth' }); }
  });
  function download(name, blob) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  document.getElementById('sf-dl-db').addEventListener('click', function () {
    ready().then(function (d) { download('journalism-matters-submissions.sqlite', new Blob([d.export()], { type: 'application/x-sqlite3' })); });
  });
  document.getElementById('sf-dl-csv').addEventListener('click', function () {
    ready().then(function () {
      var r = rows();
      var q = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      var csv = [r.columns.map(q).join(',')].concat(r.values.map(function (v) { return v.map(q).join(','); })).join('\n');
      download('journalism-matters-submissions.csv', new Blob([csv], { type: 'text/csv' }));
    });
  });
})();
