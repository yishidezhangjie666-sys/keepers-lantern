import { WIDTH, HEIGHT } from './config.js';
import { seededRandom } from './world.js';

const ink = '#161d22';
const brass = '#d9a763';

function shape(ctx, fill, points, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function oval(ctx, x, y, rx, ry, color, angle = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function gradient(ctx, x1, y1, x2, y2, colors) {
  const paint = ctx.createLinearGradient(x1, y1, x2, y2);
  colors.forEach((color, index) => paint.addColorStop(index / (colors.length - 1), color));
  return paint;
}

function glow(ctx, x, y, radius, color) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, color);
  light.addColorStop(1, 'transparent');
  ctx.fillStyle = light;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function windowPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(365, 350);
  ctx.lineTo(365, 181);
  ctx.bezierCurveTo(395, 55, 722, 39, 824, 145);
  ctx.lineTo(824, 350);
  ctx.closePath();
}

function paintSea(ctx, random) {
  ctx.fillStyle = gradient(ctx, 510, 75, 550, 350, ['#233049', '#4d6473', '#de9b77', '#3a626c', '#152c3a']);
  ctx.fillRect(350, 54, 500, 303);
  for (let i = 0; i < 470; i++) {
    const x = 360 + random() * 480;
    const y = 80 + random() * 171;
    const length = 13 + random() * 100;
    oval(ctx, x, y, length, 2 + random() * 8, i % 3 ? '#1b283e16' : '#ffd2a41c', -0.13);
  }
  ctx.fillStyle = gradient(ctx, 500, 236, 500, 354, ['#455f69', '#183e50', '#102935']);
  ctx.fillRect(356, 241, 490, 114);
  for (let i = 0; i < 490; i++) {
    const x = 350 + random() * 485;
    const y = 244 + random() * 109;
    const length = 2 + random() * (4 + (y - 240) / 4);
    shape(ctx, null, [[x, y], [x + length * .55, y - 1], [x + length, y]], i % 4 ? '#bacbc638' : '#e8c9a384', 0.7);
  }
  shape(ctx, '#172b39', [[363, 340], [402, 324], [443, 321], [473, 299], [486, 301], [501, 312], [518, 311], [552, 350]]);
  shape(ctx, '#506872', [[405, 327], [446, 323], [474, 301], [483, 304], [469, 312], [465, 320], [447, 327]]);
  shape(ctx, '#152631', [[365, 351], [431, 343], [465, 327], [482, 327], [493, 334], [515, 329], [555, 350]]);
}

function paintRoom(ctx, seed) {
  const random = seededRandom(seed);
  ctx.fillStyle = gradient(ctx, 75, 310, 1220, 60, ['#2c2829', '#51382f', '#263038']);
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  glow(ctx, 929, 340, 570, '#d58c514e');
  for (let row = 0; row < 11; row++) {
    const y = row * 42;
    shape(ctx, null, [[0, y + 24], [316, y - 4], [849, y - 3], [1280, y + 24]], '#131b2270');
    for (let col = 0; col < 12; col++) {
      const x = col * 110 + (row % 2) * 47;
      shape(ctx, null, [[x, y + (x < 300 || x > 900 ? 11 : 0)], [x + 2, y + 40]], '#1e20254d');
    }
  }
  for (let i = 0; i < 2300; i++) {
    const x = random() * WIDTH;
    const y = random() * 440;
    const length = random() * 38;
    shape(ctx, null, [[x, y], [x + length, y - 1]], i % 3 ? '#eeb28a0f' : '#060e192b', .8);
  }
  const floor = gradient(ctx, 0, 397, 0, 620, ['#26272b', '#685041', '#332f32']);
  shape(ctx, floor, [[0, 478], [290, 402], [912, 402], [1280, 474], [1280, 620], [0, 620]]);
  for (let i = -4; i < 14; i++) {
    shape(ctx, null, [[350 + i * 65, 403], [i * 160 - 36, 620]], '#201e28aa', 2);
    shape(ctx, null, [[352 + i * 65, 405], [i * 160 - 32, 620]], '#edb18328', 1);
  }
  for (let i = 0; i < 1350; i++) {
    const x = random() * WIDTH;
    const y = 479 + random() * 141;
    const length = 2 + random() * 14;
    shape(ctx, null, [[x, y], [x + (x - 640) / 530 * length, y + length]], i % 3 ? '#d5a87714' : '#13182642', .9);
  }

  ctx.save();
  windowPath(ctx);
  ctx.lineWidth = 42;
  ctx.strokeStyle = '#201f25';
  ctx.stroke();
  ctx.lineWidth = 29;
  ctx.strokeStyle = '#82604b';
  ctx.stroke();
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#493931';
  ctx.stroke();
  ctx.clip();
  paintSea(ctx, random);
  ctx.restore();
  shape(ctx, '#4c3631', [[334, 347], [838, 347], [867, 367], [850, 380], [341, 380], [322, 367]], ink);
  shape(ctx, null, [[326, 367], [860, 366]], '#b17a54', 2);

  paintDoor(ctx, random);
  paintDesk(ctx, random);
  shape(ctx, '#211f24', [[14, 0], [44, 0], [58, 454], [32, 503], [0, 494], [0, 24]]);
  shape(ctx, '#22262b', [[1236, 0], [1280, 0], [1280, 479], [1254, 471], [1229, 228]]);
}

function paintDoor(ctx, random) {
  const wood = gradient(ctx, 58, 0, 201, 0, ['#28272b', '#534035', '#312b2b']);
  shape(ctx, wood, [[53, 461], [54, 219], [97, 174], [187, 185], [208, 224], [212, 442]], '#211e22', 11);
  for (let x = 74; x < 205; x += 23) {
    shape(ctx, null, [[x, 221], [x + 4, 449]], '#25242a', 2);
  }
  for (let i = 0; i < 140; i++) {
    const x = 62 + random() * 134;
    const y = 228 + random() * 215;
    shape(ctx, null, [[x, y], [x + 1, y + random() * 20]], '#dfa46722', 1.2);
  }
  for (const y of [242, 390]) {
    shape(ctx, '#302c2e', [[61, y], [205, y - 11], [205, y + 10], [62, y + 22]], '#241f23');
    oval(ctx, 81, y + 9, 4, 4, brass);
  }
  oval(ctx, 179, 322, 10, 12, '#201e23');
  oval(ctx, 178, 320, 6, 7, '#967352');
  shape(ctx, '#543c32', [[217, 236], [247, 236], [247, 291], [217, 291]], ink);
  oval(ctx, 232, 255, 6, 7, '#bc9362');
}

function paintDesk(ctx, random) {
  for (const x of [943, 1160]) {
    shape(ctx, '#3b2c2b', [[x, 414], [x + 23, 411], [x + 30, 519], [x + 11, 528]], ink, 3);
  }
  shape(ctx, '#483330', [[916, 406], [1189, 405], [1193, 456], [925, 462]], ink, 3);
  const top = gradient(ctx, 0, 369, 0, 428, ['#77523c', '#b48056', '#554035']);
  shape(ctx, top, [[947, 370], [1165, 366], [1206, 403], [1191, 423], [910, 429], [898, 414]], ink, 3);
  shape(ctx, null, [[903, 414], [1199, 403]], '#d49c67', 2);
  for (let i = 0; i < 42; i++) {
    const x = 943 + random() * 200;
    const y = 376 + random() * 29;
    shape(ctx, null, [[x, y], [x + random() * 30, y - 1]], '#ebbf792e');
  }
  shape(ctx, '#654637', [[1083, 238], [1191, 242], [1208, 254], [1193, 265], [1081, 259]], ink, 3);
  shape(ctx, '#ad7950', [[1086, 240], [1190, 243], [1201, 252], [1080, 250]]);
  oval(ctx, 1105, 229, 13, 12, '#3e4a45');
  oval(ctx, 1176, 229, 10, 16, '#453d37');
  oval(ctx, 1176, 214, 8, 3, brass);

  // The desk candle casts the warm pool on the log.
  glow(ctx, 1096, 346, 132, '#fdb46458');
  oval(ctx, 1096, 392, 19, 6, '#5f442e');
  ctx.fillStyle = '#cda47b';
  ctx.fillRect(1089, 351, 14, 39);
  oval(ctx, 1096, 341, 4, 13, '#f7b660', .13);
  oval(ctx, 1096, 344, 2, 6, '#fff0b0');
}

function paintWindowWeather(ctx, time, world, rain) {
  ctx.save();
  windowPath(ctx);
  ctx.clip();
  const safe = world.result === 'won';
  if (safe) {
    const sweep = Math.sin(time * 1.8);
    ctx.globalCompositeOperation = 'screen';
    const beam = gradient(ctx, 721, 267, 365, 200, ['#ffe29eb0', '#efab5780', '#e4ba763a']);
    shape(ctx, beam, [[725, 258], [359, 158 + sweep * 93], [360, 340 + sweep * 19]]);
    shape(ctx, '#ffda8e2a', [[729, 263], [360, 229 + sweep * 59], [360, 293 + sweep * 45]]);
    ctx.globalCompositeOperation = 'source-over';
  }
  const shipX = safe ? 555 : 592 + world.elapsed * .048;
  const shipY = 263 + Math.sin(time * 2) * 2;
  ctx.save();
  ctx.translate(shipX, shipY);
  shape(ctx, '#182a33', [[-48, 9], [-25, 7], [-18, -6], [3, -7], [9, 3], [47, 1], [35, 13], [-40, 17]]);
  shape(ctx, null, [[-11, -7], [-11, -34], [-29, -21], [-11, -23], [16, 2]], '#24303b', 1.4);
  shape(ctx, null, [[-37, 19], [4, 15], [43, 14]], '#c5cfb685', 1);
  const signal = time % 2.7;
  const flash = safe && (signal < .23 || signal > .43 && signal < .7);
  for (const x of [-17, -8, 2]) {
    glow(ctx, x, 0, flash ? 23 : 9, flash ? '#ffe4a9' : '#ea9f64b0');
    oval(ctx, x, 0, flash ? 3 : 1.6, 1.6, '#ffe0a2');
  }
  ctx.restore();
  for (const [x, y, speed] of rain) {
    const currentX = 348 + (x + time * speed * .7) % 500;
    const currentY = 67 + (y + time * speed) % 290;
    shape(ctx, null, [[currentX, currentY], [currentX - 9, currentY - 17]], '#c5e5ed42', 1);
  }
  ctx.restore();
  for (const x of [514, 625, 748]) {
    shape(ctx, null, [[x, x === 514 ? 114 : 99], [x + 3, 348]], '#25272cd9', 6);
    shape(ctx, null, [[x + 4, x === 514 ? 114 : 99], [x + 7, 348]], '#bf896c5b', 1);
  }
}

function paintChest(ctx, open) {
  oval(ctx, 422, 480, 113, 17, '#1719208c');
  shape(ctx, '#523a32', [[328, 418], [487, 409], [515, 422], [508, 475], [351, 489], [331, 472]], ink, 3);
  shape(ctx, '#2d292b', [[484, 425], [515, 422], [508, 475], [480, 481]]);
  shape(ctx, '#745039', [[336, 430], [483, 419], [478, 469], [346, 480]], '#a3744b');
  for (const y of [443, 458, 473]) shape(ctx, null, [[341, y], [480, y - 11]], '#392b28');
  for (const x of [361, 455]) {
    shape(ctx, '#9f7248', [[x, 426], [x + 10, 423], [x + 7, 478], [x - 3, 480]], '#453127', 1);
    oval(ctx, x + 2, 466, 2, 2, '#e5bc7f');
  }
  if (open) {
    shape(ctx, '#27282c', [[327, 414], [340, 372], [483, 368], [493, 407], [515, 421], [352, 435]], '#ac7d4c', 3);
    shape(ctx, '#714c36', [[341, 376], [480, 371], [483, 399], [333, 411]], ink);
    shape(ctx, '#142027', [[337, 416], [482, 403], [504, 418], [356, 431]]);
  } else {
    shape(ctx, '#976742', [[329, 415], [349, 392], [480, 383], [512, 402], [515, 422], [352, 435], [331, 428]], ink, 3);
    shape(ctx, null, [[331, 416], [356, 423], [506, 410]], '#d3a26c', 2);
    shape(ctx, '#cc9958', [[399, 424], [423, 422], [425, 446], [401, 449]], '#352521');
    oval(ctx, 412, 434, 3, 4, '#281f24');
  }
}

function paintLog(ctx) {
  shape(ctx, '#473430', [[940, 405], [956, 376], [994, 368], [1048, 370], [1071, 394], [1023, 413], [991, 405]], ink);
  shape(ctx, '#c7a777', [[944, 400], [958, 375], [994, 369], [1008, 397], [984, 395]], '#f0d4a2', 1.5);
  shape(ctx, '#e1c394', [[994, 370], [1026, 362], [1045, 371], [1064, 392], [1011, 401]], '#f9da9e', 1.5);
  for (let i = 0; i < 6; i++) {
    const y = 378 + i * 3;
    shape(ctx, null, [[962 - i, y + 4], [981 + i, y]], '#685342', .9);
    shape(ctx, null, [[1008 + i, y], [1034 + i * 2, y - 5]], '#8d573c', .9);
  }
  shape(ctx, '#a65040', [[1011, 395], [1015, 396], [1026, 411], [1021, 409], [1019, 413]]);
}

function paintLamp(ctx, world, time) {
  const metal = gradient(ctx, 650, 0, 801, 0, ['#352b2a', '#b27c46', '#e3b478', '#805435', '#362c2b']);
  oval(ctx, 721, 503, 113, 22, '#14192199');
  shape(ctx, '#40332d', [[689, 367], [759, 369], [767, 470], [791, 485], [778, 501], [663, 500], [650, 485], [680, 469]], ink, 4);
  shape(ctx, metal, [[697, 381], [749, 381], [750, 473], [767, 485], [679, 485], [696, 470]], '#231f24', 2);
  for (const y of [396, 402, 468, 474, 490]) {
    shape(ctx, null, [[682, y], [765, y]], '#d1a77583', 2);
  }
  shape(ctx, '#273640', [[670, 227], [785, 227], [779, 344], [676, 344]], '#363036', 4);
  const glass = gradient(ctx, 668, 227, 788, 343, ['#819791af', '#27384400', '#c7b18c72']);
  shape(ctx, glass, [[670, 227], [785, 227], [779, 344], [676, 344]]);
  oval(ctx, 727, 282, 39, 49, '#191f26');
  if (world.stage > 0) {
    const lit = world.result === 'won';
    if (lit) {
      glow(ctx, 727, 280, 225, '#ffb3557b');
      glow(ctx, 727, 280, 105 + Math.sin(time * 15) * 5, '#ffdb7ede');
    }
    for (let ring = 7; ring > 0; ring--) {
      oval(ctx, 727, 280, ring * 5.1, ring * 6.6,
        lit ? (ring % 2 ? '#ffe3a1' : '#d8883a') : (ring % 2 ? '#729c9f' : '#476570'));
    }
    oval(ctx, 727, 280, 10, 16, lit ? '#fffbe1' : '#abbbb2');
  } else {
    shape(ctx, null, [[695, 283], [690, 269], [698, 250], [713, 239], [739, 239], [754, 254], [763, 276], [759, 297], [751, 314], [736, 325]], '#ab855a', 2);
  }
  for (const x of [673, 776]) {
    shape(ctx, metal, [[x - 5, 227], [x + 6, 227], [x + 7, 347], [x - 2, 348]], '#473327', 1.5);
  }
  shape(ctx, metal, [[650, 230], [657, 216], [681, 201], [711, 196], [715, 187], [736, 187], [740, 196], [766, 204], [792, 220], [799, 230]], ink, 3);
  shape(ctx, null, [[664, 220], [692, 205], [736, 202], [770, 214]], '#f0bf7a', 2);
  oval(ctx, 725, 184, 8, 8, '#a2784c');
  shape(ctx, metal, [[669, 339], [786, 339], [795, 351], [783, 371], [663, 372], [653, 354]], ink, 4);
  shape(ctx, null, [[659, 353], [787, 351]], '#e4b378', 3);
  oval(ctx, 726, 365, 14, 7, '#241f22');
  oval(ctx, 725, 363, 8, 3, world.stage >= 2 ? '#efb365' : '#8f684a');
}

function paintPickup(ctx, world) {
  if (!world.owned.has('key') && world.stage === 0) {
    oval(ctx, 232, 269, 8, 11, '#e1b875');
    oval(ctx, 232, 267, 4, 5, '#624334');
    shape(ctx, '#e1b875', [[230, 275], [234, 275], [235, 296], [241, 296], [241, 301], [230, 301]]);
  }
  if (!world.owned.has('oil') && world.stage < 2) {
    shape(ctx, '#9b693a', [[1134, 192], [1151, 192], [1150, 207], [1159, 219], [1157, 242], [1128, 241], [1127, 222], [1136, 206]], '#2a2424');
    shape(ctx, '#d1a674', [[1133, 216], [1153, 215], [1154, 228], [1132, 230]]);
    shape(ctx, null, [[1134, 193], [1152, 193]], '#e8b97b', 3);
  }
}

function paintPip(ctx, time) {
  ctx.save();
  ctx.translate(435, 344);
  oval(ctx, -3, 10, 44, 8, '#2b282b72');
  shape(ctx, null, [[-1, -2], [-2, 12], [8, 13]], '#b88251', 3);
  shape(ctx, null, [[10, -3], [12, 10], [21, 11]], '#dc9b5d', 3);
  shape(ctx, '#e7dfca', [[-42, -7], [-26, -20], [-10, -31], [10, -31], [28, -18], [23, -7], [5, 1], [-18, -1]], '#343c43');
  oval(ctx, -9, -14, 28, 12, '#8b989f', -.29);
  shape(ctx, '#344450', [[-45, -6], [-23, -15], [-6, -16], [-25, -5]]);
  oval(ctx, 19, -35 + Math.sin(time * 2) * 1.5, 15, 16, '#f1ead8');
  shape(ctx, '#e8ad65', [[29, -38], [43, -35], [32, -30]], '#7c5741', 1);
  oval(ctx, 24, -39, 2.2, 2.5, '#222a32');
  ctx.restore();
}

function paintMira(ctx, mira) {
  const step = mira.target ? Math.sin(mira.stride) * 12 : 0;
  oval(ctx, mira.x, mira.y, 38, 8, '#171a2393');
  ctx.save();
  ctx.translate(mira.x, mira.y);
  ctx.scale(mira.facing, 1);
  const coat = gradient(ctx, -26, -78, 26, -38, ['#42302b', '#98633e', '#cb8d50', '#765035']);
  for (const [offset, swing] of [[-10, step], [9, -step]]) {
    shape(ctx, '#26313b', [[offset - 7, -45], [offset + 7, -45], [offset + swing + 6, -8], [offset + swing - 6, -7]], ink);
    shape(ctx, '#252329', [[offset + swing - 7, -13], [offset + swing + 6, -12], [offset + swing + 14, -4], [offset + swing + 14, 1], [offset + swing - 8, 1]], ink);
  }
  shape(ctx, coat, [[-17, -107], [-4, -113], [15, -101], [18, -71], [31, -35], [9, -29], [-24, -34], [-20, -68], [-26, -91]], ink, 3);
  shape(ctx, '#755039', [[-20, -98], [-8, -94], [-6 + step * .3, -65], [4, -53], [-5, -49], [-20, -62], [-25, -84]], '#44322e');
  shape(ctx, '#c59070', [[-6, -62], [1, -59], [5, -54], [0, -49], [-5, -51]]);
  shape(ctx, null, [[11, -91], [12, -71], [18, -48]], '#e2ab6d', 1.6);
  shape(ctx, '#974c43', [[-17, -108], [13, -111], [18, -98], [5, -95], [-1, -104], [-18, -103]], '#342b2e');
  shape(ctx, '#e1ab88', [[-9, -133], [12, -136], [17, -123], [23, -119], [16, -116], [12, -110], [1, -109], [-10, -118]], ink);
  shape(ctx, '#49362e', [[-12, -131], [-1, -131], [0, -120], [-6, -116], [-13, -121]]);
  shape(ctx, '#37434d', [[-15, -133], [-14, -144], [-3, -149], [11, -147], [17, -142], [17, -136], [28, -133], [22, -129], [-15, -130]], ink, 2);
  shape(ctx, null, [[-13, -136], [15, -136]], '#c59860', 2);
  oval(ctx, 13, -124, 1.7, 1.6, ink);
  ctx.restore();
}

function paintFinish(ctx, seed) {
  const random = seededRandom(seed + 149);
  for (let i = 0; i < 27000; i++) {
    ctx.fillStyle = i % 3 ? '#f5dbb112' : '#10182018';
    ctx.fillRect(random() * WIDTH, random() * HEIGHT, 1 + random() * 2, 1);
  }
  const vignette = ctx.createRadialGradient(658, 298, 241, 650, 310, 749);
  vignette.addColorStop(0, '#0c121900');
  vignette.addColorStop(1, '#0c1219ba');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

export function createRenderer(canvas, seed) {
  function layer() {
    const buffer = document.createElement('canvas');
    buffer.width = WIDTH;
    buffer.height = HEIGHT;
    return buffer;
  }

  const room = layer();
  const finish = layer();
  const ctx = canvas.getContext('2d', { alpha: false });
  const random = seededRandom(seed + 83);
  const rain = Array.from({ length: 105 }, () => [random() * 500, random() * 290, 95 + random() * 120]);
  paintRoom(room.getContext('2d'), seed);
  paintFinish(finish.getContext('2d'), seed);

  return (world, time, destination) => {
    ctx.drawImage(room, 0, 0);
    paintWindowWeather(ctx, time, world, rain);
    paintLog(ctx);
    paintChest(ctx, world.stage >= 1);
    paintPickup(ctx, world);
    paintPip(ctx, time);
    paintLamp(ctx, world, time);
    if (destination) {
      const pulse = 5 + Math.sin(time * 9) * 1.4;
      oval(ctx, destination.x, destination.y, 12 + pulse, 4, '#ffd18b80');
      oval(ctx, destination.x, destination.y, 3, 2, '#ffe8bd');
    }
    paintMira(ctx, world.mira);
    ctx.drawImage(finish, 0, 0);
  };
}
