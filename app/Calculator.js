'use client';

import { useEffect, useRef, useState } from 'react';

export default function Calculator() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // ---- All original JS logic ----
    var mode = 'rooms';
    var rooms = [];
    var roomSeq = 0;
    var prices = {
      cableWorkHidden: 220, cableWorkOpen: 140, cableMat: 85,
      outletWork: 700, outletMat: 360, switchWork: 550, switchMat: 260,
      lightWork: 650, lightMat: 120, panelWork: 7000, panelMat: 8200,
      junctionWork: 350, junctionMat: 160
    };
    var lastEstimate = null;

    function rub(n) { return Math.round(n).toLocaleString('ru-RU') + ' ₽'; }
    function num(id) { var el = document.getElementById(id); return el ? Math.max(0, parseFloat(el.value) || 0) : 0; }

    function setMode(next) {
      mode = next;
      var tabRooms = document.getElementById('tab-rooms');
      var tabManual = document.getElementById('tab-manual');
      var roomsMode = document.getElementById('roomsMode');
      var manualMode = document.getElementById('manualMode');
      if (tabRooms) tabRooms.classList.toggle('active', next === 'rooms');
      if (tabManual) tabManual.classList.toggle('active', next === 'manual');
      if (roomsMode) roomsMode.style.display = next === 'rooms' ? 'block' : 'none';
      if (manualMode) manualMode.style.display = next === 'manual' ? 'block' : 'none';
      var help = document.querySelector('.calc-card > .help-box');
      if (help) {
        help.innerHTML = next === 'manual'
          ? '<strong>Режим «Вручную»:</strong> задайте общую площадь, розетки, выключатели, свет и щиток. Каждое нажатие сразу пересчитывает смету.'
          : '<strong>Для простого расчёта:</strong> измерьте длину и ширину комнаты, посчитайте розетки, выключатели и свет. Кабель посчитается автоматически с запасом.';
      }
      calc();
    }
    window.setMode = setMode;

    function updateStudiaVisibility() {
      var objEl = document.getElementById('objectType');
      if (!objEl) return;
      var obj = objEl.value;
      var isHouse = obj === 'house';
      var isCommercial = obj === 'office' || obj === 'warehouse';
      var btnStudia = document.getElementById('btn-studia');
      if (btnStudia) btnStudia.style.display = (isHouse || isCommercial) ? 'none' : '';
      var btnsFlat = document.getElementById('btns-flat');
      var btnsCommercial = document.getElementById('btns-commercial');
      if (btnsFlat) btnsFlat.style.display = isCommercial ? 'none' : '';
      if (btnsCommercial) btnsCommercial.style.display = isCommercial ? '' : 'none';
      var btnAdd = document.getElementById('btn-add-room');
      if (btnAdd) btnAdd.textContent = isCommercial ? '+ Добавить помещение' : '+ Добавить комнату';
    }
    window.updateStudiaVisibility = updateStudiaVisibility;

    function escapeHtml(s) {
      return String(s).replace(/[&<>"]/g, function(c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; });
    }

    function addRoom(data) {
      roomSeq++;
      rooms.push(Object.assign({id: roomSeq, name: 'Комната ' + roomSeq, length: 4, width: 3, outlet: 4, sw: 1, light: 1}, data || {}));
      renderRooms();
      calc();
    }
    window.addRoom = addRoom;

    function removeRoom(id) { rooms = rooms.filter(function(r) { return r.id !== id; }); renderRooms(); calc(); }
    window.removeRoom = removeRoom;

    function updateRoom(id, key, value) {
      rooms.forEach(function(r) { if (r.id === id) { r[key] = key === 'name' ? value : Math.max(0, parseFloat(value) || 0); } });
      calc();
    }
    window.updateRoom = updateRoom;

    function renderRooms() {
      var box = document.getElementById('roomList');
      if (!box) return;
      box.innerHTML = rooms.map(function(r, i) {
        return '<div class="room-card">' +
          '<div class="room-top"><div class="room-title">' + (r.name || ('Комната ' + (i+1))) + '</div>' +
          (rooms.length > 1 ? '<button class="remove-room" onclick="removeRoom('+r.id+')">удалить</button>' : '') + '</div>' +
          '<div class="room-grid">' +
          '<div class="field"><label>Название</label><input class="input" value="'+escapeHtml(r.name)+'" oninput="updateRoom('+r.id+',\'name\',this.value)"></div>' +
          '<div class="field"><label>Длина, м</label><input class="input" type="number" step="0.1" value="'+r.length+'" oninput="updateRoom('+r.id+',\'length\',this.value)"></div>' +
          '<div class="field"><label>Ширина, м</label><input class="input" type="number" step="0.1" value="'+r.width+'" oninput="updateRoom('+r.id+',\'width\',this.value)"></div>' +
          '<div class="field"><label>Розетки, шт</label><input class="input" type="number" value="'+r.outlet+'" oninput="updateRoom('+r.id+',\'outlet\',this.value)"></div>' +
          '<div class="field"><label>Выключатели, шт</label><input class="input" type="number" value="'+r.sw+'" oninput="updateRoom('+r.id+',\'sw\',this.value)"></div>' +
          '<div class="field"><label>Свет, шт</label><input class="input" type="number" value="'+r.light+'" oninput="updateRoom('+r.id+',\'light\',this.value)"></div>' +
          '</div></div>';
      }).join('');
    }

    function presetFlat(type) {
      rooms = []; roomSeq = 0;
      if (type === 1) { addRoom({name:'Студия', length:5, width:4, outlet:8, sw:2, light:2}); addRoom({name:'Санузел', length:2, width:2, outlet:2, sw:1, light:1}); }
      if (type === 2) { addRoom({name:'Комната', length:4.5, width:3.5, outlet:6, sw:1, light:1}); addRoom({name:'Кухня', length:3.5, width:3, outlet:8, sw:1, light:2}); addRoom({name:'Санузел', length:2.2, width:1.8, outlet:2, sw:1, light:1}); addRoom({name:'Коридор', length:3, width:1.5, outlet:1, sw:2, light:1}); }
      if (type === 3) { presetFlat(2); addRoom({name:'Спальня', length:4, width:3, outlet:6, sw:1, light:1}); }
      if (type === 4) { presetFlat(3); addRoom({name:'Детская', length:4, width:3, outlet:6, sw:1, light:1}); }
      renderRooms(); calc();
    }
    window.presetFlat = presetFlat;

    function presetCommercial(count) {
      rooms = []; roomSeq = 0;
      var names = ['Помещение 1','Помещение 2','Помещение 3'];
      var presets = [{length:8, width:6, outlet:12, sw:3, light:4},{length:7, width:5, outlet:10, sw:2, light:3},{length:6, width:5, outlet:8, sw:2, light:3}];
      for (var i = 0; i < count; i++) { addRoom(Object.assign({name: names[i]}, presets[i] || presets[0])); }
      renderRooms(); calc();
    }
    window.presetCommercial = presetCommercial;

    function fillTypical() {
      rooms.forEach(function(r) {
        var area = r.length * r.width;
        r.outlet = Math.max(r.outlet, Math.ceil(area / 4));
        r.sw = Math.max(r.sw, 1);
        r.light = Math.max(r.light, area > 18 ? 2 : 1);
      });
      renderRooms(); calc();
    }
    window.fillTypical = fillTypical;

    function adjManual(key, delta) {
      var map = {area:'m_area', outlet:'m_outlet', sw:'m_sw', light:'m_light', panel:'m_panel'};
      var el = document.getElementById(map[key]);
      if (el) { el.value = Math.max(0, (parseFloat(el.value)||0) + delta); calc(); }
    }
    window.adjManual = adjManual;

    function getFactors() {
      var wall = (document.getElementById('wallType') || {value:'brick'}).value;
      var mount = (document.getElementById('mountType') || {value:'hidden'}).value;
      var repair = (document.getElementById('repairType') || {value:'rough'}).value;
      var object = (document.getElementById('objectType') || {value:'flat'}).value;
      var wallK = wall === 'concrete' ? 1.30 : wall === 'drywall' ? 0.90 : 1;
      var mountK = mount === 'open' ? 0.85 : mount === 'mixed' ? 1.05 : 1.15;
      var repairK = repair === 'clean' ? 1.18 : repair === 'partial' ? 0.92 : 1;
      var objectK = object === 'warehouse' ? 1.10 : object === 'office' ? 1.08 : object === 'house' ? 1.12 : 1;
      return {wallK:wallK, mountK:mountK, repairK:repairK, objectK:objectK, mount:mount, wall:wall, repair:repair, object:object};
    }

    function collectData() {
      var data = {area:0, outlet:0, sw:0, light:0, panel:1, cable:0, rooms:[]};
      if (mode === 'rooms') {
        rooms.forEach(function(r) {
          var area = r.length * r.width;
          data.area += area; data.outlet += r.outlet; data.sw += r.sw; data.light += r.light;
          data.rooms.push({name:r.name, area:area, outlet:r.outlet, sw:r.sw, light:r.light});
        });
        data.panel = data.area > 0 ? 1 : 0;
      } else {
        data.area = num('m_area'); data.outlet = num('m_outlet'); data.sw = num('m_sw'); data.light = num('m_light'); data.panel = num('m_panel');
      }
      data.cable = Math.ceil((data.area * 2.2 + data.outlet * 5 + data.sw * 3 + data.light * 6) * 1.2);
      data.junction = Math.ceil((data.outlet + data.sw + data.light) / 6);
      return data;
    }

    function calc() {
      var d = collectData();
      var f = getFactors();
      var cableWorkRate = f.mount === 'open' ? prices.cableWorkOpen : prices.cableWorkHidden;
      var workK = f.wallK * f.mountK * f.repairK * f.objectK;
      var materialK = f.object === 'warehouse' ? 1.08 : 1;
      var rows = [];
      rows.push({name:'Прокладка кабеля', q:d.cable, unit:'м', work:d.cable * cableWorkRate * workK, mat:d.cable * prices.cableMat * materialK});
      rows.push({name:'Розетки', q:d.outlet, unit:'шт.', work:d.outlet * prices.outletWork * workK, mat:d.outlet * prices.outletMat * materialK});
      rows.push({name:'Выключатели', q:d.sw, unit:'шт.', work:d.sw * prices.switchWork * workK, mat:d.sw * prices.switchMat * materialK});
      rows.push({name:'Точки освещения', q:d.light, unit:'шт.', work:d.light * prices.lightWork * workK, mat:d.light * prices.lightMat * materialK});
      rows.push({name:'Распределительные коробки', q:d.junction, unit:'шт.', work:d.junction * prices.junctionWork * workK, mat:d.junction * prices.junctionMat * materialK});
      rows.push({name:'Монтаж щитка и автоматики', q:d.panel, unit:'компл.', work:d.panel * prices.panelWork * workK, mat:d.panel * prices.panelMat * materialK});
      rows = rows.filter(function(r) { return r.q > 0; });
      var work = rows.reduce(function(s,r) { return s + r.work; }, 0);
      var mat = rows.reduce(function(s,r) { return s + r.mat; }, 0);
      var grand = work + mat;
      lastEstimate = {data:d, factors:f, rows:rows, work:work, mat:mat, grand:grand};
      var wtEl = document.getElementById('work_total');
      var mtEl = document.getElementById('mat_total');
      var gtEl = document.getElementById('grand_total');
      var ceEl = document.getElementById('calcExplain');
      if (wtEl) wtEl.textContent = rub(work);
      if (mtEl) mtEl.textContent = rub(mat);
      if (gtEl) gtEl.textContent = rub(grand);
      if (ceEl) ceEl.innerHTML = 'Площадь: <b>'+d.area.toFixed(1)+' м²</b>. Автоматический кабель с запасом: <b>'+d.cable+' м</b>. Коэффициенты: стены ×'+f.wallK+', монтаж ×'+f.mountK+', ремонт ×'+f.repairK+'.';
      updateTips(d);
    }
    window.calc = calc;

    function updateTips(d) {
      var tips = [];
      if (d.area > 0) { tips.push('📏 Площадь объекта: примерно ' + d.area.toFixed(1) + ' м².'); }
      var typicalOutletsMin = Math.ceil(d.area / 5), typicalOutletsMax = Math.ceil(d.area / 3);
      if (d.area > 0 && d.outlet < typicalOutletsMin) { tips.push('⚠️ Розеток может быть мало. Для такой площади часто ставят ' + typicalOutletsMin + '–' + typicalOutletsMax + ' шт.'); }
      else if (d.area > 0) { tips.push('✅ Количество розеток выглядит реалистично для первичной сметы.'); }
      if (d.cable > 0) { tips.push('🧵 Кабель посчитан автоматически: ' + d.cable + ' м с запасом 20%.'); }
      tips.push('📸 Следующий уровень: приложите фото плана или набросок — мастер уточнит трассы и щиток.');
      var el = document.getElementById('liveTips');
      if (el) el.innerHTML = tips.map(function(t) {
        return '<div class="tip '+(t.indexOf('✅')===0?'good':t.indexOf('⚠️')===0?'warn':'')+'">'+t+'</div>';
      }).join('');
    }

    function openModal() {
      if (!lastEstimate) calc();
      var e = lastEstimate;
      var html = e.rows.map(function(r) { return '<strong>'+r.name+'</strong> — '+r.q+' '+r.unit+': '+rub(r.work+r.mat); }).join('<br>') +
        '<br><br><strong>Работы: '+rub(e.work)+'</strong><br><strong>Материалы: '+rub(e.mat)+'</strong><br><strong>Итого: '+rub(e.grand)+'</strong>';
      var me = document.getElementById('modal-estimate');
      if (me) me.innerHTML = html;
      var mo = document.getElementById('modal');
      if (mo) mo.classList.add('open');
    }
    window.openModal = openModal;

    function closeModal() { var mo = document.getElementById('modal'); if (mo) mo.classList.remove('open'); }
    window.closeModal = closeModal;

    function sendRequest() {
      var contactEl = document.getElementById('modal-contact');
      if (!contactEl || !contactEl.value.trim()) { if (contactEl) contactEl.focus(); return; }
      var me = document.getElementById('modal-estimate');
      if (me) me.innerHTML = '<strong style="color:#EF9F27">Заявка отправлена. В рабочей версии сюда подключается Telegram/WhatsApp/MAX/Make webhook.</strong>';
      if (contactEl) contactEl.value = '';
      var mc = document.getElementById('modal-comment');
      if (mc) mc.value = '';
      setTimeout(closeModal, 2200);
    }
    window.sendRequest = sendRequest;

    function printEstimate() {
      if (!lastEstimate) calc();
      var e = lastEstimate;
      var date = new Date().toLocaleDateString('ru-RU');
      var rows = e.rows.map(function(r) {
        return '<tr><td>'+r.name+'</td><td style="text-align:center">'+r.q+' '+r.unit+'</td><td style="text-align:right">'+rub(r.work)+'</td><td style="text-align:right">'+rub(r.mat)+'</td><td style="text-align:right;font-weight:600">'+rub(r.work+r.mat)+'</td></tr>';
      }).join('');
      var roomsHtml = e.data.rooms.length ? '<p style="margin:6px 0;color:#555;font-size:13px">Помещения: ' + e.data.rooms.map(function(r){return r.name+' — '+r.area.toFixed(1)+' м²';}).join(', ') + '</p>' : '';
      var html = '<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>Смета электромонтаж</title>'
        + '<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:14px;color:#1a1a1a;padding:36px 40px;max-width:820px;margin:0 auto}'
        + 'h1{font-size:20px;font-weight:700;margin-bottom:4px}.meta{color:#666;font-size:13px;margin-bottom:16px}'
        + 'table{width:100%;border-collapse:collapse;margin:16px 0}thead tr{background:#0f1117;color:#fff}'
        + 'th{padding:9px 10px;text-align:left;font-size:13px;font-weight:600}td{padding:8px 10px;border-bottom:1px solid #eee;font-size:13px}'
        + 'tr:last-child td{border-bottom:none}tr:nth-child(even){background:#f9f9f9}'
        + '.totals{background:#fffbf2;border:1px solid #EF9F27;border-radius:8px;padding:14px 16px;margin-top:12px;display:flex;gap:32px}'
        + '.tot-item{display:flex;flex-direction:column;gap:3px}.tot-lbl{font-size:11px;color:#888;text-transform:uppercase;letter-spacing:.5px}'
        + '.tot-val{font-size:16px;font-weight:700;color:#1a1a1a}.tot-val.grand{color:#c47800;font-size:20px}'
        + '.footer{margin-top:24px;padding-top:14px;border-top:1px solid #eee;font-size:12px;color:#888;display:flex;justify-content:space-between}'
        + '.note{margin-top:14px;font-size:12px;color:#999;line-height:1.55}'
        + '.logo{font-size:17px;font-weight:700;letter-spacing:.03em;margin-bottom:2px}span.em{color:#c47800}'
        + '</style></head><body>'
        + '<div class="logo">Электро<span class="em">монтаж</span></div>'
        + '<h1>Предварительная смета</h1>'
        + '<div class="meta">Дата: '+date+' &nbsp;·&nbsp; Площадь: '+e.data.area.toFixed(1)+' м² &nbsp;·&nbsp; Кабель: '+e.data.cable+' м (с запасом 20%)</div>'
        + roomsHtml
        + '<table><thead><tr><th>Позиция</th><th style="text-align:center">Кол-во</th><th style="text-align:right">Работы</th><th style="text-align:right">Материалы</th><th style="text-align:right">Итого</th></tr></thead><tbody>'+rows+'</tbody></table>'
        + '<div class="totals"><div class="tot-item"><span class="tot-lbl">Работы</span><span class="tot-val">'+rub(e.work)+'</span></div><div class="tot-item"><span class="tot-lbl">Материалы</span><span class="tot-val">'+rub(e.mat)+'</span></div><div class="tot-item"><span class="tot-lbl">Итого</span><span class="tot-val grand">'+rub(e.grand)+'</span></div></div>'
        + '<p class="note">Расчёт предварительный. Финальная стоимость зависит от фактических трасс, состояния стен, щитка, высоты потолков и пожеланий заказчика.</p>'
        + '<div class="footer"><span>+7 (XXX) XXX-XX-XX &nbsp;·&nbsp; WhatsApp / Telegram</span><span>Гарантия 12 месяцев</span></div>'
        + '</body></html>';
      var blob = new Blob([html], {type: 'text/html;charset=utf-8'});
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = 'smeta-elektromontazh-' + date.replace(/\./g,'-') + '.html';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
    }
    window.printEstimate = printEstimate;

    function toggleMenu() {
      var nl = document.getElementById('nav-links');
      if (nl) nl.classList.toggle('open');
    }
    window.toggleMenu = toggleMenu;

    // Burger button
    var burger = document.getElementById('nav-burger');
    if (burger) burger.addEventListener('click', toggleMenu);

    // Modal close on overlay click
    var modalEl = document.getElementById('modal');
    if (modalEl) modalEl.addEventListener('click', function(e) { if (e.target === this) closeModal(); });

    // FAQ
    function toggleFaq(el) {
      var item = el.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(i) { i.classList.remove('open'); });
      if (!isOpen) item.classList.add('open');
    }
    window.toggleFaq = toggleFaq;

    document.querySelectorAll('.faq-q[data-faq]').forEach(function(el) {
      el.addEventListener('click', function() { toggleFaq(this); });
    });

    // Init
    presetFlat(2);
    setMode('rooms');
    calc();

  }, []);

  return (
    <>
      <div className="calc-card" id="calculator">
        <div className="calc-head">
          <div>
            <div className="calc-title">Быстрый расчёт стоимости</div>
            <div className="calc-mini">для квартиры, дома, склада, помещения</div>
          </div>
        </div>

        <div className="mode-tabs">
          <button className="mode-tab active" id="tab-rooms" type="button" onClick={() => window.setMode && window.setMode('rooms')}>🧩 По комнатам</button>
          <button className="mode-tab" id="tab-manual" type="button" onClick={() => window.setMode && window.setMode('manual')}>⚙️ Вручную</button>
        </div>

        <div className="help-box">
          <strong>Для простого расчёта:</strong> измерьте длину и ширину комнаты, посчитайте розетки, выключатели и свет. Кабель посчитается автоматически с запасом.
        </div>

        <div className="form-grid">
          <div className="field">
            <label>Тип помещения</label>
            <select className="select" id="objectType" onChange={() => { window.updateStudiaVisibility && window.updateStudiaVisibility(); window.calc && window.calc(); }}>
              <option value="flat">Квартира</option>
              <option value="house">Дом</option>
              <option value="office">Офис / коммерция</option>
              <option value="warehouse">Склад</option>
            </select>
          </div>
          <div className="field">
            <label>Тип ремонта</label>
            <select className="select" id="repairType" onChange={() => window.calc && window.calc()}>
              <option value="rough">Черновой</option>
              <option value="clean">Чистовой</option>
              <option value="partial">Частичный</option>
            </select>
          </div>
          <div className="field">
            <label>Стены</label>
            <select className="select" id="wallType" onChange={() => window.calc && window.calc()}>
              <option value="brick">Кирпич / газоблок</option>
              <option value="concrete">Бетон / монолит +30%</option>
              <option value="drywall">Гипсокартон −10%</option>
            </select>
          </div>
          <div className="field">
            <label>Монтаж</label>
            <select className="select" id="mountType" onChange={() => window.calc && window.calc()}>
              <option value="hidden">Скрытый в штробе</option>
              <option value="open">Открытый в кабель-канале</option>
              <option value="mixed">Смешанный</option>
            </select>
          </div>
        </div>

        <div id="roomsMode">
          <div className="quick-buttons" id="btns-flat">
            <button id="btn-studia" onClick={() => window.presetFlat && window.presetFlat(1)}>Студия</button>
            <button onClick={() => window.presetFlat && window.presetFlat(2)}>1-комн.</button>
            <button onClick={() => window.presetFlat && window.presetFlat(3)}>2-комн.</button>
            <button onClick={() => window.presetFlat && window.presetFlat(4)}>3-комн.</button>
            <button onClick={() => window.fillTypical && window.fillTypical()}>Я не знаю — предложить нормы</button>
          </div>
          <div className="quick-buttons" id="btns-commercial" style={{display:'none'}}>
            <button onClick={() => window.presetCommercial && window.presetCommercial(1)}>1-помещ.</button>
            <button onClick={() => window.presetCommercial && window.presetCommercial(2)}>2-помещ.</button>
            <button onClick={() => window.presetCommercial && window.presetCommercial(3)}>3-помещ.</button>
            <button onClick={() => window.fillTypical && window.fillTypical()}>Я не знаю — предложить нормы</button>
          </div>
          <div className="room-list" id="roomList"></div>
          <button className="add-room" id="btn-add-room" onClick={() => window.addRoom && window.addRoom()}>+ Добавить комнату</button>
        </div>

        <div id="manualMode" style={{display:'none'}}>
          <div className="help-box manual-help"><strong>Режим «Вручную» активен:</strong> укажите общую площадь и количество точек. Расчёт сразу меняется при нажатии на плюс/минус или вводе числа.</div>
          <div className="calc-row">
            <span className="cr-name"><span className="cr-icon">📏</span>Площадь объекта, м²</span>
            <div className="cr-ctrl">
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('area',-5)}>−</button>
              <input className="cr-val-input" id="m_area" type="number" defaultValue="40" onInput={() => window.calc && window.calc()}/>
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('area',5)}>+</button>
            </div>
          </div>
          <div className="calc-row">
            <span className="cr-name"><span className="cr-icon">🔌</span>Розетки, шт.</span>
            <div className="cr-ctrl">
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('outlet',-1)}>−</button>
              <input className="cr-val-input" id="m_outlet" type="number" defaultValue="20" onInput={() => window.calc && window.calc()}/>
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('outlet',1)}>+</button>
            </div>
          </div>
          <div className="calc-row">
            <span className="cr-name"><span className="cr-icon">☝️</span>Выключатели, шт.</span>
            <div className="cr-ctrl">
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('sw',-1)}>−</button>
              <input className="cr-val-input" id="m_sw" type="number" defaultValue="8" onInput={() => window.calc && window.calc()}/>
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('sw',1)}>+</button>
            </div>
          </div>
          <div className="calc-row">
            <span className="cr-name"><span className="cr-icon">💡</span>Точки света, шт.</span>
            <div className="cr-ctrl">
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('light',-1)}>−</button>
              <input className="cr-val-input" id="m_light" type="number" defaultValue="7" onInput={() => window.calc && window.calc()}/>
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('light',1)}>+</button>
            </div>
          </div>
          <div className="calc-row">
            <span className="cr-name"><span className="cr-icon">🧰</span>Щиток, компл.</span>
            <div className="cr-ctrl">
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('panel',-1)}>−</button>
              <input className="cr-val-input" id="m_panel" type="number" defaultValue="1" onInput={() => window.calc && window.calc()}/>
              <button className="cr-btn" onClick={() => window.adjManual && window.adjManual('panel',1)}>+</button>
            </div>
          </div>
        </div>

        <details className="details">
          <summary>Что входит в автоматический расчёт?</summary>
          <div className="details-box" id="calcExplain">Кабель, штробление/канал, подрозетники, розетки/выключатели, световые точки, щиток, автоматы и запас материалов.</div>
        </details>

        <div className="sum-grid">
          <div className="sum-card"><div className="sum-label">Работы</div><div className="sum-value" id="work_total">0 ₽</div></div>
          <div className="sum-card"><div className="sum-label">Материалы</div><div className="sum-value" id="mat_total">0 ₽</div></div>
        </div>
        <div className="calc-total">
          <span className="ct-label">Предварительная смета</span>
          <span className="ct-sum" id="grand_total">0 ₽</span>
        </div>
        <div className="live-tips" id="liveTips"></div>

        <div className="calc-actions">
          <button className="calc-secondary" onClick={() => window.printEstimate && window.printEstimate()}>Скачать смету</button>
          <button className="calc-cta" onClick={() => window.openModal && window.openModal()}>Зафиксировать цену на 48 ч →</button>
        </div>
      </div>

      {/* Modal */}
      <div className="modal-overlay" id="modal">
        <div className="modal">
          <h3>Получить точную смету</h3>
          <p className="modal-sub">Пришлите расчёт мастеру. Цена фиксируется на 48 часов после уточнения объекта.</p>
          <div className="modal-estimate" id="modal-estimate">Заполните калькулятор выше</div>
          <input className="modal-input" type="tel" placeholder="Телефон, Telegram или MAX" id="modal-contact"/>
          <textarea className="modal-input" rows="3" placeholder="Комментарий: адрес, когда удобно, что важно учесть" id="modal-comment" style={{resize:'none',lineHeight:1.5}}></textarea>
          <div className="modal-footer">
            <button className="modal-close" onClick={() => window.closeModal && window.closeModal()}>Закрыть</button>
            <button className="modal-send" onClick={() => window.sendRequest && window.sendRequest()}>Отправить заявку</button>
          </div>
        </div>
      </div>
    </>
  );
}
