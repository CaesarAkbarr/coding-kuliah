/* Sistem Penggajian - vanilla frontend for the Flask payroll API.
   API paths are absolute from the site root ('/login', '/karyawan', ...).
   Set window.API_BASE = '/api' BEFORE this script loads if the API is mounted under a prefix. */
(function () {
  'use strict';

  var API_BASE = (typeof window.API_BASE === 'string') ? window.API_BASE.replace(/\/$/, '') : '';
  var TOKEN_KEY = 'penggajian_token';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var state = { rows: [], loaded: false, query: '', editId: null, deleteRow: null };

  // ---------- helpers ----------
  function rupiah(n) {
    n = Number(n) || 0;
    return 'Rp ' + n.toLocaleString('id-ID');
  }
  function parseMoney(str) {
    var d = String(str == null ? '' : str).replace(/[.\s]/g, '').replace(/^Rp/i, '');
    if (d === '') return null;
    return /^\d+$/.test(d) ? parseInt(d, 10) : NaN;
  }
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { n.appendChild(c); });
    return n;
  }
  function getToken() { try { return localStorage.getItem(TOKEN_KEY); } catch (e) { return null; } }
  function setToken(t) { try { localStorage.setItem(TOKEN_KEY, t); } catch (e) {} }
  function clearToken() { try { localStorage.removeItem(TOKEN_KEY); } catch (e) {} }

  function toast(msg, isError) {
    msg = String(msg || '').replace(/^./, function (c) { return c.toUpperCase(); });
    var box = $('#toasts');
    box.textContent = ''; // one toast at a time, newest replaces older
    var t = el('div', { class: 'toast' + (isError ? ' is-error' : ''), role: isError ? 'alert' : 'status', text: msg });
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, 4000);
  }

  // ---------- API ----------
  // Returns {ok, status, data, res}. Throws only on network failure (Error with .network = true).
  function api(method, path, body, opts) {
    opts = opts || {};
    var headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (opts.auth !== false) {
      var tk = getToken();
      if (tk) headers['Authorization'] = 'Bearer ' + tk;
    }
    return fetch(API_BASE + path, {
      method: method, headers: headers,
      body: body !== undefined ? JSON.stringify(body) : undefined
    }).then(function (res) {
      if (opts.raw) return { ok: res.ok, status: res.status, res: res };
      return res.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        return { ok: res.ok, status: res.status, data: data };
      });
    }).then(function (r) {
      if (r.status === 401 && opts.auth !== false) {
        logout('Sesi berakhir atau token tidak valid. Silakan masuk kembali.');
        var err = new Error('unauthorized'); err.unauthorized = true; throw err;
      }
      return r;
    }, function () {
      var err = new Error('Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.');
      err.network = true; throw err;
    });
  }
  function msgOf(r, fallback) {
    if (r && r.data && r.data.message) return r.data.message;
    return fallback || ('Terjadi kesalahan server (' + (r ? r.status : '?') + ').');
  }

  // ---------- views ----------
  function showAuth(notice) {
    $('#view-app').hidden = true;
    $('#view-auth').hidden = false;
    if (!getToken()) resetSummary();
    setNotice(notice);
    switchTab('login');
  }
  function showApp() {
    $('#view-auth').hidden = true;
    $('#view-app').hidden = false;
    loadKaryawan();
  }
  function logout(notice) {
    clearToken();
    closeDialog($('#dlg-form'));
    closeDialog($('#dlg-confirm'));
    state.rows = []; state.loaded = false; state.query = ''; $('#search').value = '';
    resetSummary();
    showAuth(notice);
  }
  function setNotice(msg) {
    var n = $('#auth-notice');
    n.textContent = msg || '';
    n.hidden = !msg;
  }

  // ---------- form utils ----------
  function clearErrors(form) {
    form.querySelectorAll('.field-error').forEach(function (p) { p.textContent = ''; });
    form.querySelectorAll('input').forEach(function (i) { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); });
    var fe = form.querySelector('.form-error'); if (fe) fe.textContent = '';
  }
  function fieldError(form, name, msg) {
    var p = form.querySelector('[data-error-for="' + name + '"]');
    var input = form.querySelector('[name="' + name + '"]');
    if (p) {
      p.textContent = msg;
      if (!p.id) p.id = form.id + '-err-' + name;
    }
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      if (p) input.setAttribute('aria-describedby', p.id);
    }
  }
  function formError(form, msg) {
    var fe = form.querySelector('.form-error'); if (fe) fe.textContent = msg;
  }
  function focusFirstInvalid(form) {
    var i = form.querySelector('[aria-invalid="true"]'); if (i) i.focus();
  }
  function busy(btn, on, label) {
    if (on) { btn.dataset.label = btn.textContent; btn.textContent = label || 'Memproses...'; btn.disabled = true; }
    else { btn.textContent = btn.dataset.label || btn.textContent; btn.disabled = false; }
  }

  // ---------- auth ----------
  function switchTab(which) {
    var login = which === 'login';
    $('#tab-login').setAttribute('aria-selected', String(login));
    $('#tab-register').setAttribute('aria-selected', String(!login));
    $('#form-login').hidden = !login;
    $('#form-register').hidden = login;
    $('.auth-heading').textContent = login ? 'Masuk ke akun' : 'Buat akun baru';
    clearErrors($('#form-login')); clearErrors($('#form-register'));
  }
  $('#tab-login').addEventListener('click', function () { setNotice(''); switchTab('login'); });
  $('#tab-register').addEventListener('click', function () { setNotice(''); switchTab('register'); });

  $('#form-login').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.currentTarget; clearErrors(f); setNotice('');
    var username = f.username.value.trim(), password = f.password.value;
    if (!username) fieldError(f, 'username', 'Username wajib diisi.');
    if (!password) fieldError(f, 'password', 'Password wajib diisi.');
    if (f.querySelector('[aria-invalid]')) return focusFirstInvalid(f);
    var btn = f.querySelector('button[type=submit]'); busy(btn, true, 'Masuk...');
    api('POST', '/login', { username: username, password: password }, { auth: false }).then(function (r) {
      if (r.ok && r.data && r.data.token) {
        setToken(r.data.token); f.reset(); showApp();
      } else {
        formError(f, msgOf(r));
      }
    }).catch(function (err) { formError(f, err.message); }).then(function () { busy(btn, false); });
  });

  $('#form-register').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.currentTarget; clearErrors(f); setNotice('');
    var username = f.username.value.trim(), password = f.password.value, p2 = f.password2.value;
    if (!username) fieldError(f, 'username', 'Username wajib diisi.');
    if (!password) fieldError(f, 'password', 'Password wajib diisi.');
    else if (password.length < 6) fieldError(f, 'password', 'Password minimal 6 karakter.');
    if (password && p2 !== password) fieldError(f, 'password2', 'Ulangi password dengan sama persis.');
    if (f.querySelector('[aria-invalid]')) return focusFirstInvalid(f);
    var btn = f.querySelector('button[type=submit]'); busy(btn, true, 'Mendaftar...');
    api('POST', '/register', { username: username, password: password }, { auth: false }).then(function (r) {
      if (r.ok) {
        f.reset(); switchTab('login');
        setNotice('Registrasi berhasil. Silakan masuk dengan akun Anda.');
        $('#login-username').value = username; $('#login-password').focus();
      } else {
        var m = msgOf(r);
        if (/username/i.test(m) && !/password/i.test(m)) fieldError(f, 'username', m); else formError(f, m);
      }
    }).catch(function (err) { formError(f, err.message); }).then(function () { busy(btn, false); });
  });

  $('#btn-logout').addEventListener('click', function () { logout(''); });

  // ---------- karyawan list ----------
  function loadKaryawan() {
    showState('loading');
    api('GET', '/karyawan').then(function (r) {
      if (!r.ok || !Array.isArray(r.data)) { showState('error', msgOf(r, 'Data karyawan gagal dimuat.')); return; }
      state.rows = r.data; state.loaded = true; render();
    }).catch(function (err) { if (!err.unauthorized) showState('error', err.message); });
  }

  function showState(kind, msg) {
    var box = $('#state-box'), wrap = $('#table-wrap');
    box.className = 'state'; box.textContent = '';
    if (kind === 'none') { box.hidden = true; wrap.hidden = false; return; }
    wrap.hidden = true; box.hidden = false;
    var title, text, action = null;
    if (kind === 'loading') { title = 'Memuat data...'; text = 'Mengambil daftar karyawan dari server.'; }
    else if (kind === 'error') {
      box.classList.add('is-error'); title = 'Data tidak dapat dimuat'; text = msg;
      action = el('button', { class: 'btn', type: 'button', text: 'Coba lagi' });
      action.addEventListener('click', loadKaryawan);
    } else if (kind === 'empty') {
      title = 'Belum ada karyawan'; text = 'Tambahkan karyawan pertama untuk mulai mencatat gaji.';
      action = el('button', { class: 'btn btn-primary', type: 'button', text: 'Tambah karyawan' });
      action.addEventListener('click', function () { openForm(null); });
    } else if (kind === 'nomatch') {
      title = 'Tidak ada hasil'; text = 'Tidak ada karyawan yang cocok dengan "' + msg + '".';
    }
    box.appendChild(el('h3', { text: title }));
    box.appendChild(el('p', { text: text }));
    if (action) box.appendChild(action);
  }

  function sum(key) { return state.rows.reduce(function (a, k) { return a + (Number(k[key]) || 0); }, 0); }
  function resetSummary() {
    $('#sum-count').textContent = '-';
    $('#sum-pokok').textContent = '-';
    $('#sum-tunjangan').textContent = '-';
    $('#sum-total').textContent = '-';
    $('#aside-pokok').textContent = 'Rp 0';
    $('#aside-tunjangan').textContent = 'Rp 0';
    $('#aside-total').textContent = 'Rp 0';
    $('#aside-ledger-status').textContent = 'Masuk untuk melihat ringkasan gaji akun Anda.';
  }
  function renderSummary() {
    if (!state.loaded) { resetSummary(); return; }
    var pokok = rupiah(sum('gaji_pokok'));
    var tunjangan = rupiah(sum('tunjangan'));
    var total = rupiah(sum('total_gaji'));
    $('#sum-count').textContent = state.rows.length.toLocaleString('id-ID');
    $('#sum-pokok').textContent = pokok;
    $('#sum-tunjangan').textContent = tunjangan;
    $('#sum-total').textContent = total;
    $('#aside-pokok').textContent = pokok;
    $('#aside-tunjangan').textContent = tunjangan;
    $('#aside-total').textContent = total;
    $('#aside-ledger-status').textContent = state.rows.length
      ? 'Ringkasan akun aktif (' + state.rows.length.toLocaleString('id-ID') + ' karyawan)'
      : 'Belum ada data karyawan.';
  }

  function matches(k, q) {
    return [k.nip, k.nama, k.jabatan].some(function (v) { return String(v || '').toLowerCase().indexOf(q) !== -1; });
  }

  function render() {
    renderSummary();
    var q = state.query.trim().toLowerCase();
    var list = q ? state.rows.filter(function (k) { return matches(k, q); }) : state.rows;
    $('#result-meta').textContent = state.rows.length
      ? (q ? list.length + ' dari ' + state.rows.length + ' karyawan' : state.rows.length + ' karyawan') : '';
    if (!state.rows.length) return showState('empty');
    if (!list.length) return showState('nomatch', state.query.trim());
    showState('none');
    var tbody = $('#rows'); tbody.textContent = '';
    list.forEach(function (k) {
      var tr = el('tr');
      tr.appendChild(el('td', { class: 'nip', text: k.nip, 'data-label': 'NIP' }));
      tr.appendChild(el('td', { class: 'nama', text: k.nama }));
      tr.appendChild(el('td', { class: 'jabatan', text: k.jabatan }));
      tr.appendChild(el('td', { class: 'r', 'data-label': 'Gaji Pokok', text: rupiah(k.gaji_pokok) }));
      tr.appendChild(el('td', { class: 'r', 'data-label': 'Tunjangan', text: rupiah(k.tunjangan) }));
      tr.appendChild(el('td', { class: 'r total', 'data-label': 'Total Gaji', text: rupiah(k.total_gaji) }));
      var act = el('div', { class: 'row-actions' });
      var bEdit = el('button', { class: 'btn btn-sm', type: 'button', text: 'Edit', 'aria-label': 'Edit ' + k.nama });
      var bDel = el('button', { class: 'btn btn-sm', type: 'button', text: 'Hapus', 'aria-label': 'Hapus ' + k.nama });
      var bPdf = el('button', { class: 'btn btn-sm', type: 'button', text: 'Unduh Slip PDF', 'aria-label': 'Unduh slip PDF ' + k.nama });
      bEdit.addEventListener('click', function () { openForm(k); });
      bDel.addEventListener('click', function () { openConfirm(k); });
      bPdf.addEventListener('click', function () { downloadSlip(k, bPdf); });
      act.appendChild(bEdit); act.appendChild(bDel); act.appendChild(bPdf);
      tr.appendChild(el('td', { class: 'actions' }, [act]));
      tbody.appendChild(tr);
    });
  }

  $('#search').addEventListener('input', function (e) { state.query = e.target.value; if (state.loaded) render(); });
  $('#btn-add').addEventListener('click', function () { openForm(null); });

  // ---------- dialogs ----------
  function openDialog(d) { if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', ''); }
  function closeDialog(d) { if (d.open) { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); } }
  document.querySelectorAll('dialog [data-close]').forEach(function (b) {
    b.addEventListener('click', function () { closeDialog(b.closest('dialog')); });
  });
  // click on backdrop closes
  document.querySelectorAll('dialog').forEach(function (d) {
    d.addEventListener('mousedown', function (e) { if (e.target === d) closeDialog(d); });
  });

  // ---------- add / edit ----------
  var fk = $('#form-karyawan');
  function updateTotal() {
    var g = parseMoney(fk.gaji_pokok.value), t = parseMoney(fk.tunjangan.value);
    $('#k-total').textContent = rupiah((isNaN(g) || g === null ? 0 : g) + (isNaN(t) || t === null ? 0 : t));
  }
  fk.gaji_pokok.addEventListener('input', updateTotal);
  fk.tunjangan.addEventListener('input', updateTotal);

  function openForm(k) {
    clearErrors(fk); fk.reset();
    state.editId = k ? k.id : null;
    $('#dlg-form-title').textContent = k ? 'Edit karyawan' : 'Tambah karyawan';
    $('#k-submit').textContent = k ? 'Simpan perubahan' : 'Simpan';
    if (k) {
      fk.nip.value = k.nip; fk.nama.value = k.nama; fk.jabatan.value = k.jabatan;
      fk.gaji_pokok.value = k.gaji_pokok; fk.tunjangan.value = k.tunjangan || 0;
    }
    updateTotal();
    openDialog($('#dlg-form'));
    fk.nip.focus();
  }

  fk.addEventListener('submit', function (e) {
    e.preventDefault(); clearErrors(fk);
    var nip = fk.nip.value.trim(), nama = fk.nama.value.trim(), jabatan = fk.jabatan.value.trim();
    var gaji = parseMoney(fk.gaji_pokok.value), tunj = parseMoney(fk.tunjangan.value);
    if (!nip) fieldError(fk, 'nip', 'NIP wajib diisi.');
    if (!nama) fieldError(fk, 'nama', 'Nama wajib diisi.');
    if (!jabatan) fieldError(fk, 'jabatan', 'Jabatan wajib diisi.');
    if (gaji === null) fieldError(fk, 'gaji_pokok', 'Gaji pokok wajib diisi.');
    else if (isNaN(gaji)) fieldError(fk, 'gaji_pokok', 'Isi angka bulat tanpa huruf.');
    else if (gaji <= 0) fieldError(fk, 'gaji_pokok', 'Gaji pokok harus lebih dari 0.');
    if (tunj !== null && isNaN(tunj)) fieldError(fk, 'tunjangan', 'Isi angka bulat tanpa huruf.');
    if (fk.querySelector('[aria-invalid]')) return focusFirstInvalid(fk);

    var payload = { nip: nip, nama: nama, jabatan: jabatan, gaji_pokok: gaji, tunjangan: tunj === null ? 0 : tunj };
    var editing = state.editId !== null;
    var btn = $('#k-submit'); busy(btn, true, 'Menyimpan...');
    api(editing ? 'PUT' : 'POST', editing ? '/karyawan/' + state.editId : '/karyawan', payload).then(function (r) {
      if (r.ok) {
        closeDialog($('#dlg-form'));
        toast(msgOf(r, editing ? 'Karyawan diperbarui' : 'Karyawan ditambahkan'));
        loadKaryawan();
      } else {
        var m = msgOf(r);
        if (/nip/i.test(m) && /terdaftar/i.test(m)) fieldError(fk, 'nip', m), focusFirstInvalid(fk);
        else if (r.status === 404) { formError(fk, m + '. Data mungkin sudah dihapus; tutup form lalu muat ulang.'); }
        else formError(fk, m);
      }
    }).catch(function (err) { if (!err.unauthorized) formError(fk, err.message); }).then(function () { busy(btn, false); });
  });

  // ---------- delete ----------
  function openConfirm(k) {
    state.deleteRow = k;
    $('#confirm-error').textContent = '';
    $('#confirm-text').textContent = '';
    $('#confirm-text').appendChild(document.createTextNode('Data '));
    $('#confirm-text').appendChild(el('strong', { text: k.nama }));
    $('#confirm-text').appendChild(document.createTextNode(' (NIP ' + k.nip + ') akan dihapus permanen dan tidak bisa dikembalikan.'));
    openDialog($('#dlg-confirm'));
    $('#dlg-confirm .btn-quiet').focus();
  }
  $('#confirm-ok').addEventListener('click', function () {
    var k = state.deleteRow; if (!k) return;
    var btn = $('#confirm-ok'); busy(btn, true, 'Menghapus...');
    api('DELETE', '/karyawan/' + k.id).then(function (r) {
      if (r.ok) {
        closeDialog($('#dlg-confirm')); toast(msgOf(r, 'Karyawan dihapus')); loadKaryawan();
      } else if (r.status === 404) {
        closeDialog($('#dlg-confirm')); toast(msgOf(r), true); loadKaryawan();
      } else $('#confirm-error').textContent = msgOf(r);
    }).catch(function (err) { if (!err.unauthorized) $('#confirm-error').textContent = err.message; })
      .then(function () { busy(btn, false); });
  });

  // ---------- slip PDF ----------
  function downloadSlip(k, btn) {
    busy(btn, true, 'Menyiapkan...');
    api('GET', '/karyawan/' + k.id + '/slip', undefined, { raw: true }).then(function (r) {
      if (!r.ok) {
        return r.res.json().catch(function () { return null; }).then(function (d) {
          toast(r.status === 404 ? ((d && d.message) || 'Karyawan tidak ditemukan') + '. Muat ulang daftar.' :
            ((d && d.message) || 'Slip gagal diunduh (' + r.status + ').'), true);
          if (r.status === 404) loadKaryawan();
        });
      }
      var cd = r.res.headers.get('Content-Disposition') || '';
      var m = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(cd);
      var name = m ? decodeURIComponent(m[1]) : 'slip_gaji_' + String(k.nip).replace(/[^A-Za-z0-9_-]/g, '_') + '.pdf';
      return r.res.blob().then(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a'); a.href = url; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        toast('Slip diunduh: ' + name);
      });
    }).catch(function (err) { if (!err.unauthorized) toast(err.message, true); })
      .then(function () { busy(btn, false); });
  }

  // ---------- boot ----------
  if (getToken()) showApp(); else showAuth('');
})();
