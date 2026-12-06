// Chapter 2: ប្រព័ន្ធ និងបណ្ដាញ (a company network, system and network careers).
import { W, P, C, G, svg, t, rect, line, path, arr, head, note, stairs, monitor, laptop, server, printer, router, cloud, wifiArcs } from './lib.mjs';

function clientServer() {
  const h = 540;
  const sw = { x: 280, y: 278, w: 200, h: 34 };
  const clients = [170, 280, 390, 500];
  const brick = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      const off = r % 2 ? 11 : 0;
      const bx = 314 + c * 22 + off;
      if (bx + 20 > 448) continue;
      brick.push(rect(bx, 142 + r * 12, 20, 10, { fill: G.orangeL, stroke: G.orange, sw: 1 }));
    }
  }
  return svg(W, h, [
    head(W, 'បណ្ដាញក្នុងក្រុមហ៊ុនមួយ', 'ម៉ាស៊ីនកូនស្នើសុំ — ម៉ាស៊ីនមេផ្ដល់សេវា'),
    cloud(W / 2, 98, 0.95),
    t(W / 2, 102, 'អ៊ីនធឺណិត', { size: 13, weight: 700, color: C.blue }),
    line(W / 2, 113, W / 2, 140, { stroke: C.line, sw: 2 }),
    brick,
    t(462, 160, 'ជញ្ជាំងភ្លើង (Firewall)', { size: 12.5, weight: 700, anchor: 'start', color: G.orange }),
    t(462, 176, 'ត្រងចរាចរចេញ-ចូល', { size: 11.5, anchor: 'start', color: C.mute }),
    line(W / 2, 178, W / 2, 210, { stroke: C.line, sw: 2 }),
    router(W / 2, 226, 1),
    t(410, 232, 'រ៉ោតទ័រ (Router)', { size: 12.5, weight: 700, anchor: 'start' }),
    line(W / 2, 236, W / 2, sw.y, { stroke: C.line, sw: 2 }),
    // switch
    rect(sw.x, sw.y, sw.w, sw.h, { fill: '#e2e8f0', stroke: C.line, sw: 1.8, rx: 4 }),
    Array.from({ length: 8 }, (_, i) => rect(sw.x + 16 + i * 22, sw.y + 18, 12, 8, { fill: '#ffffff', stroke: C.line, sw: 1 })),
    t(W / 2, sw.y + 13, 'ស្វីច (Switch)', { size: 11.5, weight: 700 }),
    // servers
    line(170, 232, 250, 232, { stroke: C.line, sw: 2 }),
    line(170, 330, 250, 330, { stroke: C.line, sw: 2 }),
    path(`M250,232 L250,330 M250,${sw.y + 17} L${sw.x},${sw.y + 17}`, { stroke: C.line, sw: 2 }),
    server(120, 232, 1.1),
    t(120, 274, 'ម៉ាស៊ីនមេឯកសារ', { size: 12.5, weight: 700 }),
    server(120, 330, 1.1, C.line, G.tealL),
    t(120, 372, 'ម៉ាស៊ីនមេទិន្នន័យ', { size: 12.5, weight: 700 }),
    rect(40, 188, 160, 200, { stroke: G.teal, sw: 1.4, rx: 10, dash: '5 4' }),
    t(120, 204, 'ម៉ាស៊ីនមេ (Server)', { size: 12, color: G.teal, weight: 700 }),
    // clients + printer
    path(`M${W / 2},${sw.y + sw.h} L${W / 2},${sw.y + sw.h + 30} M${clients[0]},${sw.y + sw.h + 30} L620,${sw.y + sw.h + 30}`, { stroke: C.line, sw: 2 }),
    [...clients, 620].map((x) => line(x, sw.y + sw.h + 30, x, 400, { stroke: C.line, sw: 2 })),
    clients.map((x) => monitor(x, 420, 1)),
    printer(620, 426, 1.1),
    rect(130, 450, 410, 46, { stroke: C.blue, sw: 1.4, rx: 10, dash: '5 4' }),
    t(335, 470, 'ម៉ាស៊ីនកូន (Client)', { size: 12.5, weight: 700, color: C.blue }),
    t(335, 487, 'កុំព្យូទ័ររបស់បុគ្គលិក', { size: 11.5, color: C.mute }),
    t(620, 470, 'ម៉ាស៊ីនបោះពុម្ពរួម', { size: 12.5, weight: 700 }),
    // WiFi access point
    line(sw.x + sw.w, sw.y + 17, 590, sw.y + 17, { stroke: C.line, sw: 2 }),
    router(620, sw.y + 22, 0.8),
    wifiArcs(620, sw.y - 2, 0.7, C.blue),
    t(620, sw.y + 50, 'ចំណុច WiFi', { size: 12, weight: 700 }),
    laptop(705, 236, 0.8),
    laptop(705, 330, 0.8),
    path('M640,262 Q670,240 682,240', { stroke: C.blue, sw: 1.4, dash: '3 3' }),
    path('M640,300 Q670,326 682,326', { stroke: C.blue, sw: 1.4, dash: '3 3' }),
    note(W, h - 14, 'ម៉ាស៊ីនកូនស្នើសុំឯកសារ ទិន្នន័យ ឬការបោះពុម្ព ហើយម៉ាស៊ីនមេឆ្លើយតប'),
  ]);
}

function sysadminLadder() {
  const h = 470;
  return svg(W, h, [
    head(W, 'គន្លងការងារផ្នែកប្រព័ន្ធ និងបណ្ដាញ', ''),
    stairs(20, 400, W - 40, [
      { lines: ['អ្នកឯកទេសជំនួយ', '(help desk)', 'ជួយអ្នកប្រើ ដំឡើង', 'ជួសជុល ការពារមេរោគ'], pal: P.slate },
      { lines: ['អ្នកគ្រប់គ្រងប្រព័ន្ធ', '(system administrator)', 'ថែទាំម៉ាស៊ីនមេ', 'គណនី និង backup'], pal: P.teal },
      { lines: ['វិស្វករប្រព័ន្ធ /', 'វិស្វករបណ្ដាញ', 'រចនាប្រព័ន្ធ និងបណ្ដាញ', 'សុវត្ថិភាព'], pal: P.blue },
      { lines: ['ប្រធាន IT', '(IT manager)', 'ផែនការ ថវិកា', 'ដឹកនាំផ្នែក IT'], pal: P.violet },
    ], { bh: 100, rise: 62, gap: 22, size: 12 }),
    arr(30, 424, W - 30, 424, C.mute, { sw: 2 }),
    t(W / 2, 446, 'បទពិសោធន៍ ការសិក្សា និងទំនួលខុសត្រូវកើនឡើង', { size: 12.5, color: C.mute }),
  ]);
}

export const FIGS2 = {
  'client-server': clientServer,
  'sysadmin-ladder': sysadminLadder,
};
