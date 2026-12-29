// ============================================================
// endings.js - 멀티 엔딩 16개
//  고른 셈의 경우의 수마다 다른 이야기가 나온다. 구구단과 곱하기 빈칸은 모두 "곱하기"로 센다.
//    한 가지 4개, 두 가지 6개, 세 가지 4개, 네 가지지만 빠진 단이나 셈이 있으면 near, 전부 골랐으면 true (진엔딩)
//  앞부분(로봇이 터지고 꼬마 대마왕이 나온다)은 함께 쓰고, 그 뒤가 달라진다.
// ============================================================
'use strict';

const Endings = (() => {
    const { hash, ramp, Sculpt, clamp } = GFX, { scene, me, party, heroId, prop, chalk } = Scenes.kit;
    const SIGN = { add: '+', sub: '-', mul: '×', div: '÷' };
    // [이름표, 제목, 마지막 한 줄]
    const LIST = [
        ['+', '하나만 더 탑', '욕심은 한 개씩 더해도 무너져요'], ['-', '앓던 이 빼기', '빼서 이렇게 시원한 건 처음이에요'], ['×', '곱하기 0 사건', '간식이 아무리 많아도 0을 곱하면 0'], ['÷', '0 나누기 7', '나누는 기쁨은 나머지가 없답니다'],
        ['+-', '제자리 간식', '더한 만큼 빼면 언제나 제자리'], ['+×', '하루에 두 배', '우주 사탕 10억 개, 아직도 갚는 중'], ['+÷', '똑같이 나눠 내기', '계산은 맞는데 기분은 틀렸어요'], ['-×', '진짜를 찾아라', '틀린 답도 가끔은 쓸모가 있어요'],
        ['-÷', '키위 재판관', '싸우는 사이에 간식은 사라져요'], ['×÷', '커졌다 작아졌다', '곱한 만큼 나누면 원래대로'], ['+-×', '끝나지 않는 회의', '나누기도 고르면 금방 끝나요'], ['+-÷', '처음부터 다시', '곱하기도 고르면 1초 만에 끝나요'],
        ['+×÷', '간식 화산', '빼기도 고르면 안 터져요'], ['-×÷', '1 더하기 1은?', '더하기도 고르면 진짜 답을 알 수 있어요'], ['near', '진엔딩 문 앞', '구구단과 셈을 전부 골라 다시 도전!'], ['true', '우주에서 제일 맛있는 답', '정답은, 함께 나눠 먹은 간식!']
    ];
    const info = id => LIST.find(e => e[0] === id);
    const NAME = { '+': '더하기', '-': '빼기', '×': '곱하기', '÷': '나누기' };
    const label = id => id === 'true' ? '진엔딩' : id === 'near' ? '거의 진엔딩' : id.length === 1 ? NAME[id] + '만 고른 엔딩' : id.length === 2 ? `${NAME[id[0]]}와 ${NAME[id[1]]} 엔딩` : `${NAME['+-×÷'.split('').find(c => !id.includes(c))]}만 빠진 엔딩`;
    const pick = study => Quiz.full(study) ? 'true' : Quiz.kinds(study).length === 4 ? 'near' : Quiz.kinds(study).map(o => SIGN[o]).join('');

    // ---------- 엔딩에만 나오는 소품 ----------
    const EXAM = { '+': ['2+2=22', '9+1=91', '4+4=44', '8+7=?'], '-': ['9-3=93', '7-7=77', '5-1=?', '8-6=86'], '×': ['2×2=22', '7×8=78', '3×0=30', '9×9=99'], '÷': ['6÷3=?', '8÷2=82', '9÷9=99', '7÷1=71'] };
    const GOOD = { '+': ['2+2=4', '9+1=10', '4+4=8', '8+7=15'], '-': ['9-3=6', '7-7=0', '5-1=4', '8-6=2'], '×': ['2×2=4', '7×8=56', '3×0=0', '9×9=81'], '÷': ['6÷3=2', '8÷2=4', '9÷9=1', '7÷1=7'] }, SUBJECT = { '+': '더하기 시험', '-': '빼기 시험', '×': '구구단 시험', '÷': '나누기 시험' };
    // 시험지. 고른 셈만 문제로 나온다
    const exam = (signs, good) => prop('exam' + signs + good, () => {
        const w = 74, h = 92, [c, g] = GFX.makeCanvas(w, h), T = good ? GOOD : EXAM, n = signs.length, L = [0, 1, 2, 3].map(i => { const s = signs[Math.floor(i * n / 4)], k = i - Math.ceil(Math.floor(i * n / 4) * 4 / n); return T[s][k % T[s].length]; });
        g.fillStyle = '#5A4A6A'; g.fillRect(0, 0, w, h); g.fillStyle = '#FFFBEE'; g.fillRect(1, 1, w - 2, h - 2); g.fillStyle = '#E8DCC0'; g.fillRect(1, h - 3, w - 2, 2); g.fillRect(w - 3, 1, 2, h - 2);
        Txt.draw(g, n > 1 ? '수학 시험' : SUBJECT[signs], w / 2, 5, { font: 'b', align: 'center', color: '#4A3A5A' }); g.fillStyle = '#B8C8E8'; for (let y = 22; y < 74; y += 13) g.fillRect(6, y + 12, w - 12, 1);
        L.forEach((t, i) => { Txt.draw(g, t, 8, 22 + i * 13, { font: 'b', color: '#3A4A8A' }); Txt.draw(g, good ? 'O' : 'X', 58, 22 + i * 13, { font: 'b', color: '#E8344A' }); });
        Txt.draw(g, (good ? 100 : 0) + '점', w / 2, 74, { font: 'L', align: 'center', color: '#E8344A' }); c.ox = w >> 1; c.oy = h >> 1; return c;
    });
    const tooth = () => prop('tooth', () => { const s = new Sculpt(18, 20, 9, 10), W = ramp('#FFFDF4', { contrast: 0.7 }); s.blob(W, [[-5, -5], [0, -3.6], [5, -5], [5.4, 1], [3.4, 7, 1], [0, 2.4], [-3.4, 7, 1], [-5.4, 1]], { inflate: 3 }); s.ball(ramp('#5A4038'), 1.6, -2.4, 1.6, 1.4, { ao: 0 }); return s.bake(); });
    const bowl = () => prop('bowl', () => { const s = new Sculpt(34, 18, 17, 15), R = ramp('#E0444E'), N = ramp('#4A2C20'); s.ball(N, 0, -9, 11, 2.6); for (let i = 0; i < 5; i++) s.line(ramp('#8A5A3A'), 5, -7 + i * 3, -10, -4 + i * 3, -9); s._fill(R, -13, -9, 13, 0, (x, y) => { const q = 13 - (y + 9) * (y + 9) * 0.08; return Math.abs(x) > q ? null : (y > -6 && y < -4) ? 6 : 4.6 - x * 0.08; }, { ao: 0.6 }); return s.bake(); });
    // 간식이 일곱 개씩 든 상자 열두 개
    const boxes = () => prop('boxes', () => {
        const s = new Sculpt(100, 60, 50, 56), D = ramp('#A86E3A'), Y = ramp('#FFE08A'), C = [ramp('#D89A58'), ramp('#E4AC6A')], R = ['#FF7AA8', '#7AC8F0', '#8ED23C', '#FFC72E'].map(h => ramp(h));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = -46 + c * 23, y = -17 - r * 17, B = C[(r + c) & 1]; s._fill(B, x, y, x + 22, y + 16, (u, v) => u < x + 1 ? 5.4 : u > x + 20 ? 2.4 : v < y + 4 ? 5.6 : v < y + 5 ? 1.6 : v > y + 14 ? 2.2 : 4); s._fill(Y, x + 9, y, x + 13, y + 5, () => 5); s.ball(R[(r * 3 + c) % 4], x + 11, y + 10, 3.6, 3, { ao: 0.3 }); s.line(D, 1, x, y + 16, x + 22, y + 16); }
        return s.bake();
    });
    const wand = () => prop('wand', () => { const s = new Sculpt(22, 30, 11, 26); s.limb(ramp('#8A5A3A'), 0, 0, 1.4, 0, -14, 1.4); Mobs.star(s, ramp('#FFC72E'), 0, -18, 6.5); return s.bake(); });
    // 케이크 반쪽. n: 키위가 베어 먹은 횟수
    const half = (right, n) => prop('half' + right + n, () => {
        const src = Mobs.cake(), w = src.width >> 1, h = src.height, [c, g] = GFX.makeCanvas(w, h); g.drawImage(src, right ? w : 0, 0, w, h, 0, 0, w, h);
        const im = g.getImageData(0, 0, w, h), D = im.data, plate = src.oy - 9;
        for (let y = 0; y < plate; y++) for (let x = 0; x < w; x++) for (let i = 0; i < n; i++) { const bx = right ? w - 6 - (i * 19) % w : 6 + (i * 19) % w, by = 14 + i * 13; if (y < by - 6 || Math.hypot(x - bx, y - by) < 17 || (i > 4)) { D[(y * w + x) * 4 + 3] = 0; break; } }
        g.putImageData(im, 0, 0); c.ox = right ? 0 : w; c.oy = src.oy; return c;
    });
    // 보라색을 분홍색으로 물들인 엄마 대마왕
    function pink(src, key) {
        return prop('pink' + key, () => {
            const [c, g] = GFX.makeCanvas(src.width, src.height); g.drawImage(src, 0, 0); const im = g.getImageData(0, 0, c.width, c.height), D = im.data;
            for (let i = 0; i < D.length; i += 4) { const [r, q, b] = [D[i], D[i + 1], D[i + 2]]; if (D[i + 3] && b > r && b > q + 12) { D[i] = Math.min(255, b + 8); D[i + 1] = Math.round(q * 0.9 + 14); D[i + 2] = Math.round((r + b) / 2 * 0.86); } }
            g.putImageData(im, 0, 0); c.ox = src.ox; c.oy = src.oy; return c;
        });
    }
    // 머리에 만 헤어롤
    const curl = (c, L, k) => { const g = c.getContext('2d'), s = prop('curl' + k, () => { const q = new Sculpt(24, 16, 12, 8), P = ramp('#7CE8E0'); q.limb(P, -4 * k, 0, 3 * k, 4 * k, 0, 3 * k); for (let i = -1; i <= 1; i++) q.line(P, 2, i * 3 * k, -2.4 * k, i * 3 * k, 2.4 * k, { onRamp: P }); return q.bake(); }); for (const [x, y] of L) GFX.spr(g, s, c.ox + x, c.oy + y); return c; };
    const momBot = (i, mood) => { const k = Math.floor(i) % Mobs.BOSS_N, key = 'bot' + k + mood; return prop('mom' + key, () => { const y = Math.round(Math.sin(k / Mobs.BOSS_N * Math.PI * 2) * 2); return curl(pink(Mobs.boss(k, mood), key), [[-24, -95 + y], [22, -95 + y]], 1.2); }); };
    const mom = (act, i) => { const n = Mobs.MINI[act] || 6, k = Math.floor(i) % n, key = 'mini' + act + k; return prop('mom' + key, () => curl(pink(Mobs.mini(act, k), key), [[-10, -36], [12, -34]], 0.7)); };
    UI.WHO['엄마 대마왕'] = [f => f.act ? prop('momP' + f.act, () => pink(Mobs.miniPortrait(f.act), 'P' + f.act)) : prop('momB' + (f.mood || 'n'), () => pink(Mobs.bossPortrait(f.mood || 'n'), 'B' + (f.mood || 'n'))), 'pink'];
    const heroFace = f => (f.shark ? Shark : Heroes).portrait('angry', 'big', 'angry'); UI.WHO['꼬마 대마왕 여덟'] = UI.WHO['꼬마 대마왕']; UI.WHO['모두'] = UI.WHO['크림이와 꼬마 대마왕'] = [heroFace, 'violet'];
    // 크기가 바뀐 친구들. 도트 크기는 그대로 두고 다시 조각한다
    const bigKiwi = a => prop('bigk' + Math.floor(a.at / 9) % 6, () => { const i = Math.floor(a.at / 9) % 6; return Heroes.kiwi(Heroes.KIWI.idle.f(i / 6, i), 250, 200, 110, 190, 1.9).bake(); });
    const tinyHouse = a => prop('tinyh' + Math.floor(a.at / 9) % 6, () => { const i = Math.floor(a.at / 9) % 6; return Heroes.house(Heroes.HOUSE.idle.f(i / 6, i), new Sculpt(34, 34, 16, 31, 0.36)).bake(); });

    // ---------- 대본 도우미 ----------
    const mobTalk = (S, ch, text) => S.say(`${NAME[ch] || ch} 도둑`, text, { ch, mood: 'happy' });
    function voices(S) {
        const ME = me(S);
        return {
            C: (t, eye = 'happy', mouth = 'open') => S.say(ME, t, { eye, mouth }), K: (t, eye = 'happy', mouth = 'n') => S.say('키위', t, { eye, mouth }), H: (t, eye = 'happy') => S.say('화이트하우스', t, { eye }),
            M: (t, act = 'idle') => S.say('꼬마 대마왕', t, { act }), Q: (t, act) => S.say('엄마 대마왕', t, act ? { act } : {})
        };
    }
    // 위쪽 숫자판
    function tally(S, y = 44) {
        const b = { s: '' }, old = S.over;
        S.over = (g, ox, oy, st) => { if (old) old(g, ox, oy, st); if (!b.s) return; const f = Txt.width(b.s, 'b') * 2 > S.W - 60 ? 1 : 2, w = Math.min(S.W - 16, Math.ceil((Txt.width(b.s, 'b') * f + 26) / 12) * 12), h = f > 1 ? 34 : 24, x = Math.round(ox - w / 2), top = S.lift + y; UI.panel(g, x, top, w, h, 'paper', { flat: 1 }); Txt.draw(g, b.s, ox, top + (f > 1 ? 4 : 5), { font: 'b', scale: f, align: 'center', color: '#C2284A' }); };
        return b;
    }
    // 뒤쪽에 뿌리는 간식
    const spill = (S, x, y, n, v = 3) => { for (let i = 0; i < n; i++) S.bits.snack(x, y, i, (hash(i, S.t) - 0.5) * 2 * v, -v * (0.6 + hash(i, S.t, 3) * 0.8)); };
    const all = (L, act) => { for (const a of L) a.act = a.k === 'mini' ? { cheer: 'happy', stand: 'idle', idle: 'idle', shock: 'shy', sad: 'cry', mad: 'cry' }[act] || act : a.k === 'cream' || a.k === 'shark' ? (act === 'idle' ? 'stand' : act) : act === 'shock' ? 'hurt' : act === 'cheer' ? 'cheer' : 'idle'; };
    const bounce = (S, L, n = 34) => L.forEach((p, i) => { p.fly = a => { if (!a.air && (S.t + i * 9) % n === 0) { a.vy = -3.2; a.air = 1; } }; });
    const pop = (S, x, y = -20) => { S.bits.sparks(x, y, 8, '#FFF0A8', 2); Snd.play('pop'); };
    // 마지막 추격전
    function* chase(S, L) { const E = S.edge + 30; for (const a of L) { a.fly = null; S.go(a, E + 40, 3.3, 'run'); yield* S.wait(9); } yield* S.until(() => L.every(a => a.to === undefined), 400); L.forEach((a, i) => { a.x = E + i * 64; S.go(a, -E - 330 + i * 64, 3.4, 'run'); }); yield* S.wait(50); }
    function* fin(S, id) {
        const e = info(id), gold = id === 'true'; S.over = null; S.cap = null; if (gold) S.party = 1;
        S.banner(e[1], e[2], { y: S.H < 265 ? 70 : 78, hex: gold ? undefined : '#8AD0FF', side: gold ? undefined : '#1E3A8A' }); S.caption(label(id), 9999); Snd.play('clear');
        yield* S.wait(70); S.hold = true; yield* S.until(() => !S.hold, 700); yield* S.fade(1); S.party = 0; S.cap = null;
    }

    // ============================================================
    // 앞부분: 로봇 옷이 터지고 진짜 대마왕이 나온다
    // ============================================================
    const SOB = {
        '+': ['으아아앙! 맞아! 나 더하기를 못 해! 2 더하기 2는 22잖아!', '간식도 22개인 줄 알았는데 세어 보니 네 개뿐이었다구! 그래서 자꾸 하나씩 더 훔쳤어!', '…그러다 지구까지 온 거야?'],
        '-': ['으아아앙! 맞아! 나 빼기를 못 해! 훔친 간식을 어떻게 빼서 돌려주는지 모른단 말이야!', '그래서 그냥 다 먹었더니… 아야! 아야야야!', '갑자기 왜 그래? 볼은 왜 잡고 있어?'],
        '×': ['으아아앙! 맞아! 나 곱하기를 못 해! 2 곱하기 2는 22잖아!', '간식을 두 배로 늘리고 싶었는데 아무리 곱해도 안 늘어나서… 훔친 거란 말이야!', '…외워야 늘어나지, 이 친구야.'],
        '÷': ['으아아앙! 맞아! 나 나누기를 못 해!', '간식을 나눠 줄 때마다 누구는 많고 누구는 적어서 졸개들이 맨날 싸웠다구! 그래서 온 세상 간식을 다 가져오면 되는 줄 알았어!', '…그게 더 어렵지 않아?'],
        '+-': ['으아아앙! 맞아! 나 더하기랑 빼기를 맨날 헷갈려!', '간식을 더해야 하는데 자꾸 빼 버려서, 모자란 만큼 훔친 거야!', '…표시가 가로줄 하나 차이이긴 해.'],
        '+×': ['으아아앙! 맞아! 더하기도 곱하기도 0점이야!', '졸개들 월급이 간식인데, 계산이 안 되니까 그냥 다 훔쳐 왔어!', '…월급을 훔쳐서 주면 어떡해!'],
        '+÷': ['으아아앙! 맞아! 더하기도 나누기도 0점이야!', '졸개들이랑 뭘 먹기만 하면 돈이 안 맞아서, 맨날 도망쳤단 말이야!', '…그래서 달리기가 빨랐구나.'],
        '-×': ['으아아앙! 맞아! 빼기도 곱하기도 0점이야!', '하지만 분신술은 100점이지! 잡을 테면 잡아 봐라!', '…분신술 시험도 있어?'],
        '-÷': ['으아아앙! 맞아! 빼기도 나누기도 0점이야!', '케이크 하나를 둘이 먹으려면 어떻게 잘라야 하는지 몰라서, 졸개들이랑 맨날 싸웠어!', '…그냥 반으로 자르면 되잖아?'],
        '×÷': ['으아아앙! 맞아! 곱하기도 나누기도 0점이야!', '그래서 발명했지! 뭐든지 대신 곱하고 나눠 주는 요술봉!', '…그걸 만들 시간에 공부를 하지.'],
        '+-×': ['으아아앙! 맞아! 셋 다 0점이야!', '간식은 잔뜩 모았는데, 어떻게 나눠 먹는지는 아무도 안 가르쳐 줬단 말이야!', '나누기? …어, 나도 이번 모험에서는 안 골랐는데.'],
        '+-÷': ['으아아앙! 맞아! 셋 다 0점이야!', '간식이 몇 개인지 세다가 맨날 잠들어서, 그냥 통째로 가져온 거야!', '…그럼 내가 세어 줄게. 금방이야!'],
        '+×÷': ['으아아앙! 맞아! 셋 다 0점이야!', '넣기만 하고 빼는 법을 몰라서 로봇도 터진 거라구!', '…뭔가 불길한 이야기인데.'],
        '-×÷': ['으아아앙! 맞아! 셋 다 0점이야! …하지만 아직 안 끝났다!', '마지막 문제! 너희는 절대로 못 푼다! 1 더하기 1은?!', '더, 더하기?! 8단도 9단도 풀었는데… 더하기는 안 골랐단 말이야!'],
        near: ['으아아앙! 맞아! 더하기, 빼기, 곱하기, 나누기… 전부 0점이야!', '너는 다 할 줄 알지? 그럼 저 문 너머로 갈 수 있을지도 몰라!', '문? 무슨 문?'],
        true: ['으아아앙! 맞아! 더하기, 빼기, 곱하기, 나누기… 전부 0점이야!', '엄마가 알면 큰일 나! 그래서 지구로 가출한 거란 말이야!', '가출?! 간식을 들고?!']
    };
    function* opening(S, id, o) {
        yield* scene(S, 'throne', 320); const ME = me(S), [n, k] = party(S, o.ride), b = S.add('boss', 112, { mood: 'hurt', shiver: 1 }); yield* S.fade(0);
        yield* S.say('숫자 대마왕', '이럴 수가! 9단까지 뚫리다니… 어? 어어? 내 로봇이 왜 이러지?', { mood: 'hurt' });
        for (let i = 0; i < 9; i++) { S.bits.boom(b.x + (hash(i, 1) - 0.5) * 70, -20 - hash(i, 2) * 90, 'fire', 0.6 + hash(i, 3) * 0.6); Snd.play('boom'); S.shake(8); yield* S.wait(9); }
        S.flash(); Snd.play('bigboom'); S.shake(30); for (let i = 0; i < 5; i++) S.bits.boom(b.x + (i - 2) * 24, -46 - (i % 2) * 26, 'fire', 1.6); S.bits.sparks(b.x, -50, 26, '#FFE36B', 4); S.del(b);
        const m = S.add('mini', b.x, { act: 'shy', face: -1 }); for (let i = 0; i < 12; i++) S.bits.snack(b.x, -50, i, (hash(i, 4) - 0.5) * 6, -3 - hash(i, 5) * 3); yield* S.wait(60);
        const px = b.x - 88, signs = id.length > 3 ? '+-×÷' : id, paper = S.add('paper', px, { y: -200, z: 6, shadow: 0, img: () => exam(signs, 0) }); paper.fly = a => { a.y = Math.min(-58, a.y + 1.4); a.x = px + (a.y < -58 ? Math.sin(S.t * 0.06) * 18 * Math.min(1, (-58 - a.y) / 40) : 0); };
        S.emote(n, '...', 90); S.emote(m, '...', 90); yield* S.wait(96);
        yield* S.say(ME, '…어? 엄청 작다.', { eye: 'wow', mouth: 'o' });
        S.emote(m, '!'); yield* S.say('꼬마 대마왕', '보, 보지 마! 키 커 보이려고 로봇을 입은 거란 말이야!', { act: 'shy' });
        yield* S.say(ME, `이 종이는 뭐지? ${signs.length > 1 ? '수학 시험' : SUBJECT[signs]}… 0점?`, { eye: 'wow' });
        const L = SOB[id]; S.set(m, 'cry'); S.shake(10); yield* S.say('꼬마 대마왕', L[0], { act: 'cry' });
        const last = /발명|분신술|마지막|저 문/.test(L[1]) ? 'happy' : 'cry'; S.set(m, last); yield* S.say('꼬마 대마왕', L[1], { act: last });
        S.emote(n, '...', 80); yield* S.say(ME, L[2], { mouth: 'n' }); S.del(paper);
        return { n, k, m };
    }

    // ============================================================
    // 한 가지만 골랐을 때
    // ============================================================
    const ACTS = {
        // 간식 탑 쌓기
        *'+'(S) {
            yield* scene(S, 'lawn', 330); const { C, K, H, M } = voices(S), X = 22, c = S.add(heroId(S), -104), m = S.add('mini', -52, { z: 1 }), k = S.add('kiwi', 122, { face: -1 }), h = S.add('house', -170, { z: -1 }), T = tally(S), pile = [];
            S.caption('화해 기념 간식 탑 쌓기', 120); yield* S.fade(0); yield* S.wait(50);
            yield* C('되찾은 간식을 하나씩 더하면서 배우자! 1 더하기 1은?'); S.set(m, 'happy'); yield* M('둘! 그럼 하나 더! 셋! 우와, 하나만 더!', 'happy');
            const put = i => { const a = S.add('snack:' + i % 8, X, { y: -230, z: 2, shadow: 0 }); a.base = -i * 17; a.air = 1; a.vy = 4; pile.push(a); };
            for (let i = 0; i < 9; i++) { put(i); if (i) T.s = `${i} + 1 = ${i + 1}`; Snd.play('pick'); yield* S.wait(Math.max(9, 26 - i * 3)); }
            yield* M('하나만 더! 딱 하나만 더! 진짜 마지막으로 하나만 더!', 'happy');
            for (let i = 10; i < 100; i += i < 30 ? 3 : 7) { T.s = `${i} + 1 = ${i + 1}`; Snd.play('key'); yield* S.wait(4); } T.s = '99 + 1 = 100'; Snd.play('right'); yield* S.wait(50);
            // 달까지 닿았다
            yield* scene(S, 'moon', 300); const a = S.add('mob:1', -34, { mood: 'happy', face: 1 }), b = S.add('mob:2', 40, { mood: 'happy' }); S.caption('그 시각, 달나라', 110); yield* S.fade(0); yield* S.wait(40);
            const tip = [0, 1, 2].map(i => S.add('snack:' + (3 + i), 4, { y: 40 - i * 17, z: 2, shadow: 0 })); for (let i = 0; i < 40; i++) { tip.forEach((q, j) => { q.y = 40 - j * 17 - i; }); yield; } S.emote(a, '!'); S.emote(b, '?'); yield* S.wait(30);
            yield* S.say('숫자 도둑', '어? 땅에서 간식이 자란다! 하나만 뽑아 먹자!', { ch: '1', mood: 'happy' }); for (const q of tip) { q.hide = true; pop(S, 4, q.y); yield* S.wait(8); }
            // 키위가 맨 밑을 노린다
            yield* scene(S, 'lawn', 330); const c2 = S.add(heroId(S), -104), m2 = S.add('mini', -52, { z: 1 }), k2 = S.add('kiwi', 122, { face: -1 }), h2 = S.add('house', -170, { z: -1 }), P = [...Array(10)].map((_, i) => { const q = S.add('snack:' + i % 8, X, { y: -i * 17, z: 2, shadow: 0 }); q.fly = z => { if (!z.air) z.x = X + Math.sin(S.t * 0.05 + i * 0.12) * i * 0.7; }; return q; }); yield* S.fade(0);
            yield* K('라룩? (번역: 맨 밑에 있는 거, 딱 하나만 먹어도 돼?)'); S.set(c2, 'shock'); S.emote(c2, '!'); S.emote(m2, '!'); yield* C('안 돼애애애애!!', 'wow', 'big');
            S.go(k2, 78, 3, 'run'); yield* S.until(() => k2.to === undefined); k2.face = -1; S.set(k2, 'attack', { once: 1 }); yield* S.wait(26); Snd.play('hit'); P[0].hide = true; pop(S, X, -6); yield* S.wait(16); S.set(k2, 'cheer', { once: 0 });
            yield* S.wait(20); S.shake(50); Snd.play('bigboom'); P.forEach((q, i) => { q.fly = null; q.air = 1; q.vy = -1 - hash(i, 2) * 2; q.fly = z => { if (z.air) z.x += (hash(i, 5) - 0.5) * 6; }; }); for (let i = 0; i < 50; i++) { S.bits.snack((hash(i, 8) - 0.5) * S.W, -230, i, 0, 2 + hash(i, 9) * 2); if (i % 3 === 0) yield; if (i % 9 === 0) Snd.play('land'); } yield* S.wait(60);
            // 머리마다 간식을 하나씩 이고 있다
            [[c2, -74, 3], [m2, -54, 1], [h2, -72, 5]].forEach(([q, y, s]) => S.add('snack:' + s, q.x + 2, { y, z: 7, shadow: 0 })); all([c2, m2], 'stand'); S.emote(h2, '...', 90); yield* S.wait(60);
            S.set(m2, 'write'); yield* M('탑은 사라졌지만 괜찮아! 떨어진 것도 하나, 둘, 셋… 세면 되니까!', 'write');
            S.emote(h2, 'sweat', 80); yield* H('얘들아, 세는 건 좋은데… 청소는 누가 하니?', 'n'); S.set(k2, 'cheer'); yield* K('라룩! (번역: 내가! 혀로!)', 'happy', 'big');
        },
        // 이 빼기
        *'-'(S) {
            yield* scene(S, 'shops', 330); const { C, K, H, M } = voices(S), h = S.add('house', 118, { face: -1 }), m = S.add('mini', -6, { act: 'cry', z: 1 }), c = S.add(heroId(S), -78), k = S.add('kiwi', -150, { z: -1 }), T = tally(S); T.s = '';
            S.caption('흔들흔들 어린이 치과', 130); yield* S.fade(0); yield* S.wait(50);
            yield* M('이가 흔들려! 훔친 간식만 먹고 이를 안 닦았더니…', 'cry'); yield* C('흔들리는 이는 빼면 돼! 걱정 마, 나 지금까지 빼기만 풀다 왔거든!', 'happy', 'big');
            S.emote(m, '!'); S.set(m, 'shy'); yield* M('그 빼기가 그 빼기가 아니잖아아아!', 'cry');
            // 이와 문손잡이를 실로 묶는다
            let tie = 0; const old = S.over; S.over = (g, ox, oy, st) => { old(g, ox, oy, st); if (!tie) return; const x0 = ox + m.x + 6, y0 = oy - 22 + m.y, x1 = x0 + (ox + h.x - 14 - x0) * tie, y1 = oy - 20; const n = Math.abs(Math.round(x1 - x0)); for (const [d, c, h] of [[-1, '#3A2A6A', 4], [0, '#FFF6D8', 2]]) { g.fillStyle = c; for (let i = 0; i <= n; i++) { const q = i / Math.max(1, n); g.fillRect(Math.round(x0 + (x1 - x0) * q), Math.round(y0 + (y1 - y0) * q + Math.sin(q * Math.PI) * 5) + d, 1, h); } } };
            for (let i = 0; i <= 24; i++) { tie = i / 24; yield; } Snd.play('select'); yield* C('실로 이랑 화이트하우스 문을 꽁꽁! 준비 끝!'); yield* H('문은 내게 맡기렴. 문 하나는 기가 막히게 닫는단다. 하나… 둘…'); S.emote(m, 'sweat', 90);
            yield* M('자, 잠깐! 마음의 준비가 아직…', 'cry'); yield* K('라룩? (번역: 셋은 언제 해?)', 'n'); yield* H('셋!!', 'angry');
            S.set(h, 'cheer'); S.shake(36); S.flash(); Snd.play('bigboom'); tie = 0; m.vy = -4.6; m.air = 1; S.set(m, 'shy'); const t = S.add('tooth', m.x + 8, { y: -26, z: 6, shadow: 0, img: tooth }); t.air = 1; t.vy = -6.4; t.grav = 0.2; t.fly = a => { if (a.air) a.x -= 1.9; }; S.set(k, 'cheer');
            yield* S.wait(38); S.set(h, 'idle'); T.s = '20 - 1 = 19'; Snd.play('right'); yield* S.until(() => !t.air, 120); t.hide = true; Snd.play('pop'); S.set(k, 'cheer'); yield* S.wait(24);
            yield* K('라룩. (번역: 꿀꺽. 사탕인 줄 알았어.)', 'blink'); S.set(c, 'shock'); S.emote(c, '...', 70); yield* S.wait(50); S.set(m, 'happy');
            yield* M('어? 안 아파! 스무 개에서 하나를 빼면 열아홉 개! 나 빼기 할 줄 안다!', 'happy'); S.set(c, 'cheer'); yield* C('참 잘했어! 이제 간식 먹고 나면 꼭 이 닦기다?'); S.set(c, 'stand');
            S.emote(h, '!'); yield* H('어머, 입 벌리니까 보이네. 흔들리는 이가 두 개 더 있구나?', 'wow'); S.emote(m, '!'); S.set(m, 'shy'); yield* S.wait(24); yield* M('…오늘 빼기는 여기까지!!', 'cry'); T.s = ''; yield* chase(S, [m, c, k, h]);
        },
        // 구구단 수업과 곱하기 0
        *'×'(S) {
            yield* lesson(S, '구구단 과외, 세 시간째', [['2×2', '큰 소리로 따라 해 봐! 이 일은 이! 이 이는?', '이 이는… 사! 사… 사이다!', '사이다는 빼고!!'], ['2×3', '다시! 이 삼은?', '이 삼은… 육! 육개장!', '식당 차리니?!']], '×', '배, 백 점이다! 이제 간식도 곱할 수 있어!');
            yield* scene(S, 'village', 330); const { C, K, M } = voices(S), c = S.add(heroId(S), -118), m = S.add('mini', -74, { act: 'happy', z: 1 }), k = S.add('kiwi', 138, { face: -1 }), T = tally(S), P = []; const spot = i => [-34 + (i % 8) * 16, -Math.floor(i / 8) * 13]; const put = i => { const [x, y] = spot(i); P.push(S.add('snack:' + i % 8, x, { y, z: 1 + (i >> 3) * 0.1, shadow: 0 })); };
            put(0); yield* S.fade(0); yield* M('간식 한 개, 곱하기 2!', 'happy'); for (let n = 1; n < 64; n *= 2) { T.s = `${n} × 2 = ${n * 2}`; for (let i = n; i < Math.min(n * 2, 48); i++) put(i); pop(S, 20, -20); Snd.play('pick'); yield* S.wait(26); }
            S.set(c, 'cheer'); yield* C('우와! 진짜 늘어난다! 더! 더! 곱하기 10!', 'happy', 'big'); T.s = '64 × 10 = 640'; spill(S, 20, -60, 40, 4); Snd.play('boom'); S.shake(16); yield* S.wait(40);
            S.emote(k, 'heart', 60); yield* K('라룩! (번역: 그럼 나도 곱하기!)', 'happy', 'big'); const X = [k, ...[-150, -20, 60, 106].map((x, i) => { const q = S.add('kiwi', x, { z: 2 + i, face: i & 1 ? 1 : -1, act: 'cheer' }); q.y = -40 - i * 10; q.air = 1; return q; })]; T.s = '키위 × 5'; Snd.play('bloom'); for (const q of X) pop(S, q.x, -30); yield* S.wait(50);
            for (const q of X) S.emote(q, 'cookie', 90); yield* S.wait(40); S.set(c, 'shock'); yield* C('키위가 다섯 마리면 간식이 하나도 안 남아! 그만! 영영 그만!!', 'wow', 'big');
            S.emote(m, '?'); yield* M('영? 영을 곱하라고? 알았어! 곱하기 영!', 'happy'); S.flash(); Snd.play('revert'); T.s = '640 × 0 = 0'; for (const q of P) { S.bits.sparks(q.x, q.y - 8, 2, '#FFFFFF', 1.4); S.del(q); } for (const q of X.slice(1)) S.del(q); S.bits.list = S.bits.list.filter(b => b.k !== 'snack');
            S.set(k, 'idle'); S.set(c, 'stand'); for (const q of [c, k]) S.emote(q, '...', 110); yield* S.wait(110);
            yield* M('어떤 수든 0을 곱하면 0! 이건 절대 안 까먹었지!', 'happy'); S.set(c, 'mad'); S.shake(40); Snd.play('bigboom'); yield* C('그걸 왜 하필 지금 기억해애애애!!', 'angry', 'big'); T.s = ''; yield* chase(S, [m, c, k]);
        },
        // 일곱 명이 나누기 (간식은 화이트하우스가 이미 먹었다)
        *'÷'(S, o, A) {
            const { C, K, H, M } = voices(S); let { n, k } = A; const m = A.m; S.set(m, 'idle'); S.emote(m, 'sweat', 60); yield* M('드, 듣고 보니 그러네. 이럴 땐… 도망이다!'); S.go(m, 200, 2.2); yield* S.wait(20);
            if (n === k) { const x = n.x; S.del(n); n = S.add(heroId(S), x - 10, { y: -12, z: 0 }); n.vy = -3; n.air = 1; k = S.add('kiwi', x, { z: 1 }); }
            S.go(k, 84, 5.4, 'run'); yield* S.until(() => k.to === undefined); S.set(k, 'attack', { once: 1 }); yield* S.wait(18); m.to = undefined; m.mv = null; Snd.play('hit'); S.set(m, 'shy'); S.emote(m, '!'); m.fly = a => { a.x += (k.x + 44 - a.x) * 0.2; }; yield* S.wait(24); S.set(k, 'cheer', { once: 0 }); m.fly = null; m.face = -1;
            yield* K('라룩! (번역: 잡았다! 비행접시보다는 맛있다!)', 'happy', 'big'); yield* C('어딜 가! 넌 오늘부터 나랑 나누기 공부야!', 'angry', 'big');
            yield* lesson(S, '나누기 과외, 세 시간째', [['6÷2', '간식 여섯 개를 둘이 나누면?', '싸움 나요!', '세 개씩이지!!'], ['8÷4', '여덟 개를 넷이 나누면?', '더 크게 싸움 나요!', '두 개씩이라고!!']], '÷', '배, 백 점이다! 나 이제 나누기도 할 수 있어!');
            const ALL = 7, total = Math.max(o.snacks, ALL), each = Math.floor(total / ALL), rest = total % ALL;
            yield* scene(S, 'village', 330); S.add('mat', 6, { z: -2, shadow: 0 }); const c = S.add(heroId(S), -56, { act: 'cheer' }), h = S.add('house', 104, { face: -1 }), mm = S.add('mini', 26, { act: 'write', z: 1 }), T = tally(S); k = S.add('kiwi', -128, { act: 'cheer' }); const Z = [['1', -90], ['2', -16], ['3', 158]].map(([ch, x]) => S.add('mob:' + ch, x, { z: -1, mood: 'happy' })); yield* S.fade(0); all([c, k], 'stand');
            yield* M(`되찾은 간식이 모두 ${total}개, 우리는 일곱 명이니까…`, 'write'); T.s = `${total} ÷ ${ALL} = ${each}` + (rest ? ` … ${rest}` : ''); Snd.play('right'); S.party = 1; all([c, k, mm], 'cheer'); bounce(S, Z); yield* S.wait(100); S.party = 0; all([c, k, mm], 'stand'); for (const a of Z) a.fly = null;
            if (rest) { yield* C(`한 명에 ${each}개씩! 그런데… 남은 ${rest}개는 누가 먹지?`); for (const a of [c, k, mm]) S.emote(a, '...', 80); yield* S.wait(80); } else yield* C(`한 명에 ${each}개씩! 딱 떨어졌으니 싸울 일도 없겠다!`, 'happy', 'big');
            T.s = ''; S.go(c, 26, 1.6); S.go(mm, 62, 1.4, 'run'); yield* S.until(() => c.to === undefined); yield* C('화이트하우스, 창고 문 열어 줘! 간식 꺼내자!');
            S.emote(h, 'sweat', 120); yield* S.wait(50); yield* H('그, 그게… 계산을 한 번 더 해야 할 것 같은데…', 'wow'); yield* burp(S, h);
            S.set(h, 'idle'); S.set(c, 'shock'); for (const a of [c, k, mm]) S.emote(a, '!'); yield* S.wait(50); T.s = '0 ÷ 7 = 0'; S.set(mm, 'write'); yield* M('간식이 0개야! 0을 일곱 명이 나누면… 0개씩!', 'cry');
            yield* H('봐, 아주 공평하지?'); T.s = ''; S.set(c, 'mad'); S.shake(40); Snd.play('bigboom'); yield* C('화! 이! 트! 하! 우! 스!!!', 'angry', 'big'); yield* chase(S, [h, c, k, mm, ...Z]);
        },

        // ============================================================
        // 두 가지를 골랐을 때
        // ============================================================
        *'+-'(S) {
            yield* scene(S, 'village', 330); const { C, K, M } = voices(S); S.add('mat', 4, { z: -2, shadow: 0 }); const c = S.add(heroId(S), -112), m = S.add('mini', -66, { z: 1 }), k = S.add('kiwi', 112, { face: -1 }), T = tally(S), P = [...Array(5)].map((_, i) => S.add('snack:' + i, -26 + i * 15, { y: -3, z: 0, shadow: 0 })); yield* S.fade(0);
            yield* C('그럼 연습하자! 간식이 다섯 개 있어. 내가 하나 더하면?'); const plus = () => { P[5] = S.add('snack:5', 49, { y: -70, z: 0, shadow: 0 }); P[5].base = -3; P[5].air = 1; T.s = '5 + 1 = 6'; Snd.play('pick'); }, eat = () => { if (P[5]) S.del(P[5]); P[5] = null; pop(S, 49, -8); T.s = '6 - 1 = 5'; };
            plus(); yield* S.wait(30); S.set(m, 'happy'); yield* M('여섯 개!', 'happy'); S.set(k, 'attack', { once: 1 }); yield* S.wait(26); eat(); yield* S.wait(20); S.set(k, 'idle', { once: 0 });
            S.emote(c, '?'); yield* C('응? 다시 다섯 개네? 하나 더!', 'wow', 'o'); plus(); yield* S.wait(24); yield* M('여섯… 어? 다섯?', 'idle');
            for (let i = 0; i < 6; i++) { if (i) plus(); yield* S.wait(Math.max(7, 18 - i * 2)); S.set(k, 'attack', { once: 1 }); yield* S.wait(14); eat(); yield* S.wait(Math.max(5, 14 - i * 2)); S.set(k, 'idle', { once: 0 }); }
            yield* S.fade(1, 14); yield* S.wait(16); all([c, m], 'sad'); S.caption('세 시간 뒤…', 110); yield* S.fade(0, 14); yield* S.wait(60);
            yield* C('이상하다… 백 번을 더했는데 왜 아직도 다섯 개지?', 'sad', 'n'); yield* K('라룩. (번역: 나도 이상해. 세 시간째 배가 부르네.)', 'blink');
            S.set(m, 'write'); T.s = '5 + 1 - 1 = 5'; yield* M('알았다! 하나 더하고 하나 빼면 제자리야! 그러니까 범인은 수학이 아니라…', 'write'); m.face = 1; S.set(m, 'idle'); S.emote(c, '!'); S.set(c, 'stand'); for (const a of [c, m]) a.face = 1; S.emote(k, 'sweat', 120); yield* S.wait(70);
            yield* K('…라룩? (번역: …나는 빼기야?)', 'wow'); S.set(c, 'mad'); S.shake(36); Snd.play('bigboom'); yield* C('키! 위! 야!!!', 'angry', 'big'); T.s = ''; yield* chase(S, [k, c, m]);
        },
        *'+×'(S) {
            yield* scene(S, 'candy', 330); const { C, K, H, M } = voices(S), c = S.add(heroId(S), -96), m = S.add('mini', -34, { face: -1, z: 1 }), h = S.add('house', 132, { face: -1, z: -1 }), k = S.add('kiwi', -158, { z: -1 }), T = tally(S); yield* S.fade(0);
            yield* C('훔친 건 갚아야지! 첫날은 사탕 한 개, 그다음 날부터는 날마다 두 배씩 어때?'); S.set(m, 'happy'); yield* M('푸하하! 겨우 한 개? 좋아! 한 달 동안 갚을게!', 'happy');
            S.emote(h, 'sweat', 90); yield* H('저 아이, 방금 큰일 난 것 같은데…', 'n');
            const D = [[1, '1개', 1], [2, '2개', 2], [3, '4개', 4], [4, '8개', 8], [10, '512개', 30], [20, '52만 4288개', 60], [30, '5억 3687만 912개', 90]], heap = []; let shown = 0; for (let y = 0; y < 13; y++) for (let x = 0; x < 13 - y; x++) heap.push([46 + (((x * 5) % (13 - y)) - (12 - y) / 2) * 8 + (hash(x, y) - 0.5) * 3, -y * 8 - Math.round(hash(x, y, 2) * 2)]); heap.push([46, -100]);
            for (const [d, t, n] of D) { T.s = `${d}일째 ${t}`; for (; shown < n; shown++) { const [x, y] = heap[shown]; S.add('snack:' + [2, 4, 2, 5, 4][shown % 5], x, { y, z: 0.5 + (90 - shown) * 0.001 - y * 0.0001, shadow: 0 }); } Snd.play(d > 9 ? 'boom' : 'pick'); if (d > 9) S.shake(d); S.set(m, d < 4 ? 'happy' : d < 10 ? 'idle' : d < 20 ? 'shy' : 'cry'); if (d > 4) S.emote(m, d > 20 ? '!' : 'sweat', 50); yield* S.wait(d < 4 ? 40 : 66); }
            T.s = '모두 더하면 10억 7374만 1823개'; Snd.play('bigboom'); S.shake(30); yield* M('시, 십억 개?! 처음에는 딱 한 개였잖아!!', 'cry'); S.set(c, 'cheer'); yield* C('곱하기로 불어나고 더하기로 모으면 이렇게 되는 거야!', 'happy', 'big'); S.set(c, 'stand');
            yield* M('우주에 있는 사탕을 다 가져와도 모자라… 나 평생 갚아야 해?', 'cry'); yield* K('라룩! (번역: 괜찮아, 난 시간 많아.)');
            yield* C('좋아! 대신 매일 우리 집에 와서 같이 간식 먹는 걸로 갚기!'); S.emote(m, 'heart', 90); S.set(m, 'happy'); S.party = 1; yield* M('그, 그건 벌이 아니라 상이잖아!', 'happy'); S.party = 0;
            S.emote(h, '...', 80); yield* H('잠깐, 그럼 매일 간식은 누가 차리니?', 'wow'); T.s = '';
        },
        *'+÷'(S) {
            yield* scene(S, 'shops', 330); const { C, K, H, M } = voices(S), c = S.add(heroId(S), -124), k = S.add('kiwi', -26, { z: -1 }), m = S.add('mini', -84, { z: 1 }), h = S.add('house', 106, { face: -1 }), T = tally(S); const dish = (x, i, z = 3) => S.add('bowl', x, { y: -i * 9, z: z + i * 0.01, shadow: 0, img: bowl }); dish(-102, 0); dish(-62, 0); dish(8, 0); dish(62, 0);
            S.caption('화해 기념 짜장면 파티', 120); yield* S.fade(0); yield* S.wait(60); all([c, m, k], 'cheer'); yield* C('잘 먹었습니다! 배부르다!', 'happy', 'big'); all([c, m, k], 'stand');
            yield* H('한 그릇 더!'); for (let i = 1; i < 13; i++) { S.set(h, i & 1 ? 'cheer' : 'idle'); dish(62, i); Snd.play('pop'); if (i === 5) for (const a of [c, m]) S.emote(a, '...', 100); yield* S.wait(Math.max(7, 22 - i * 2)); } S.set(h, 'idle');
            S.set(m, 'write'); T.s = '1 + 1 + 1 + 13 = 16'; Snd.play('right'); yield* M('모두 더하면 열여섯 그릇! 넷이서 똑같이 나누면…', 'write'); T.s = '16 ÷ 4 = 4'; Snd.play('right'); S.set(m, 'happy'); yield* M('한 명이 네 그릇 값씩 내면 돼! 딱 떨어진다!', 'happy');
            yield* H('어머나, 아주 공평하구나!'); for (const a of [c, k, m]) S.emote(a, '...', 110); yield* S.wait(110);
            S.set(c, 'mad'); S.shake(30); yield* C('공평하긴 뭐가 공평해! 나는 한 그릇 먹었는데!', 'angry', 'big'); yield* K('라룩. (번역: 나는 그릇까지 핥았는데도 한 그릇이야.)', 'sad'); S.set(m, 'idle'); yield* M('이상하다. 계산은 맞았는데… 왜 기분은 틀렸지?', 'idle');
            yield* burp(S, h); S.set(h, 'idle'); yield* H('자, 그럼 후식은 어디로 갈까? 이번에도 똑같이 나눠 내자꾸나!'); S.emote(c, '!'); S.emote(m, '!'); T.s = ''; yield* C('도망쳐!!', 'wow', 'big'); yield* chase(S, [k, m, c, h]);
        },
        *'-×'(S, o, A) {
            const { C, K, M } = voices(S), T = tally(S), { n, k, m } = A, X = [...Array(9)].map((_, i) => -26 + i * 21); S.set(m, 'happy'); S.flash(); Snd.play('bloom'); T.s = '1 × 9 = 9'; S.del(m);
            const L = X.map((x, i) => S.add('mini', x, { y: -60 - i * 6, z: i & 1 ? 2 : 3, act: 'happy', face: -1, at: i * 7 })); for (const a of L) { a.air = 1; pop(S, a.x, -30); yield* S.wait(4); } yield* S.wait(40);
            yield* M('음하하하! 누가 진짜인지 절대로 모를걸!', 'happy'); S.emote(n, '!'); yield* C('아홉 명?! 진짜는 하나니까… 9 빼기 8! 가짜 여덟을 빼면 돼!', 'wow', 'big');
            yield* K('라룩? (번역: 전부 똑같이 맛있게 생겼는데?)', 'n'); yield* C('좋은 수가 있지. 자, 쿠키 먹고 싶은 사람?'); L.forEach((a, i) => { a.vy = -4 - (i % 3) * 0.5; a.air = 1; }); Snd.play('jump'); yield* M('저요! 저요! 저요! 저요! 저요!', 'happy');
            S.emote(n, 'sweat', 80); yield* C('…안 통하네. 그럼 문제! 이 이는?', 'n', 'n'); L.forEach((a, i) => { a.act = i === 4 ? 'happy' : 'idle'; }); yield* S.say('꼬마 대마왕 여덟', '사!', { act: 'idle' }); S.emote(L[4], 'note', 100); yield* M('사이다!', 'happy');
            S.set(L[4], 'shy'); S.shake(24); Snd.play('hit'); yield* C('너다!!!', 'angry', 'big'); for (let i = 0; i < 9; i++) if (i !== 4) { pop(S, L[i].x, -24); S.bits.puff(L[i].x, -16, 4); S.del(L[i]); T.s = `9 - ${i < 4 ? i + 1 : i} = ${i < 4 ? 8 - i : 9 - i}`; yield* S.wait(8); } Snd.play('right'); yield* S.wait(40);
            S.emote(L[4], 'sweat', 90); yield* M('어, 어떻게 알았지?!', 'shy'); yield* C('세상에 그렇게 틀리는 사람은 너밖에 없거든.', 'happy', 'n'); S.set(L[4], 'idle'); S.emote(L[4], '...', 90); yield* S.wait(80); S.set(L[4], 'happy'); S.emote(L[4], 'heart', 90);
            yield* M('세상에 나 하나뿐이라고…? 그거 칭찬이지?', 'happy'); yield* K('라룩. (번역: 아니야.)', 'blink'); T.s = '';
            // 크림이가 내려와 나란히 선다 (제목이 얼굴을 가리지 않게)
            if (n.k.includes('+')) { const x = n.x, up = n.k.endsWith('house'); S.del(n); S.add(up ? 'house' : 'kiwi', x, { z: 0 }); const c = S.add(heroId(S), x, { y: up ? -46 : -14, z: 4, air: 1, vy: -3 }); Snd.play('jump'); S.go(c, x + 46, 1.6); yield* S.until(() => c.to === undefined && !c.air); S.set(c, 'cheer'); }
            yield* C('좋아, 특별히 봐준다! 간식 돌려주고, 내일부터 우리 집으로 구구단 외우러 와!');
        },
        *'-÷'(S) {
            yield* scene(S, 'village', 330); const { C, K, M } = voices(S), c = S.add(heroId(S), -122), m = S.add('mini', 128, { face: -1 }), k = S.add('kiwi', -30, { z: -1, face: 1 }), T = tally(S), E = [0, 0], whole = S.add('cake', 2, { z: 2, shadow: 0 }); yield* S.fade(0);
            yield* C('케이크 하나를 둘이 먹으려면? 1 나누기 2! 반으로 싹둑!'); S.flash(); Snd.play('swish'); S.del(whole); T.s = '1 ÷ 2 = 반쪽씩'; const A = S.add('half', 0, { z: 2, shadow: 0, img: () => half(0, E[0]) }), B = S.add('half', 4, { z: 2, shadow: 0, img: () => half(1, E[1]) }); S.go(A, -36, 0.8, ''); S.go(B, 40, 0.8, ''); yield* S.until(() => B.to === undefined); k.x = 2;
            S.emote(m, '!'); yield* M('잠깐! 왼쪽이 조금 더 크잖아!', 'cry'); yield* C('무슨 소리야! 오른쪽이 더 크거든!', 'angry', 'big');
            yield* K('라룩! (번역: 싸우지 마! 재판관 키위가 똑같이 맞춰 줄게.)', 'happy', 'big'); const bite = function* (i, w = 22) { k.face = i ? 1 : -1; S.set(k, 'attack', { once: 1 }); yield* S.wait(w); E[i]++; pop(S, i ? 70 : -66, -50 + E[i] * 9); Snd.play('hit'); yield* S.wait(10); S.set(k, 'idle', { once: 0 }); };
            yield* bite(0); yield* M('어? 이번에는 오른쪽이 더 큰데?', 'idle'); yield* bite(1); yield* C('이제는 왼쪽이 더 커!', 'wow', 'o'); yield* bite(0); yield* K('라룩! (번역: 어허, 가만히 있어 봐. 거의 다 됐어.)', 'happy', 'big');
            for (const i of [1, 1, 0, 0, 1, 1, 0, 1, 0]) yield* bite(i, 12); E[0] = E[1] = 6; T.s = '1 - 1 = 0'; Snd.play('revert'); S.emote(c, '...', 110); S.emote(m, '...', 110); yield* S.wait(110);
            yield* C('…케이크 어디 갔어?', 'wow', 'n'); S.set(k, 'cheer'); yield* K('라룩! (번역: 봐, 이제 둘 다 똑같이 0이야! 재판 끝!)', 'happy', 'big'); S.set(c, 'mad'); S.set(m, 'cry'); S.shake(40); Snd.play('bigboom');
            yield* S.say('크림이와 꼬마 대마왕', '키이이이위이이이!!!', { shark: S.shark }); T.s = ''; S.del(A); S.del(B); yield* chase(S, [k, c, m]);
        },
        *'×÷'(S) {
            yield* scene(S, 'lawn', 330); const { C, K, H, M } = voices(S), c = S.add(heroId(S), -134), m = S.add('mini', -76, { act: 'happy', z: 3 }), k = S.add('kiwi', 26, { face: -1 }), h = S.add('house', 142, { face: -1, z: -1 }), T = tally(S), w = S.add('wand', -64, { y: -24, z: 4, shadow: 0, img: wand }), zap = function* (a) { S.set(m, 'happy'); Snd.play('magic'); for (let i = 0; i < 16; i++) { S.bits.sparks(w.x + (a.x - w.x) * i / 16, -42 + 14 * i / 16, 2, ['#FFE36B', '#8CD8FF', '#FF9AC8'][i % 3], 1); yield; } S.flash(); S.bits.sparks(a.x, -30, 20, '#FFFFFF', 3.4); }; yield* S.fade(0);
            yield* M('봐! 이걸로 간식을 두 배로! 곱하기 2! 얍!', 'happy'); yield* zap(k); k.img = bigKiwi; k.shadow = 50; T.s = '키위 × 2'; Snd.play('bigboom'); S.shake(30); yield* S.wait(30);
            yield* K('라아아루우우욱! (번역: 세상이 작아졌다아아!)', 'wow', 'big'); S.set(c, 'shock'); yield* C('키위가 산만 해졌잖아! 빨리 나누기!', 'wow', 'big'); yield* M('나, 나누기 4! 얍! 앗, 빗나갔다!', 'shy');
            yield* zap(h); h.img = tinyHouse; h.shadow = 10; T.s = '화이트하우스 ÷ 4'; Snd.play('revert'); yield* S.wait(40); yield* H('크림아… 내 목소리… 들리니…?', 'sad'); S.emote(c, '!'); yield* C('화이트하우스가 주먹만 해졌어! 내 방은?! 내 침대는?!', 'wow', 'o');
            S.set(m, 'cry'); yield* M('으앙! 어떻게 되돌리는지 몰라!', 'cry'); yield* C('침착해! 2를 곱했으면 2로 나누고, 4로 나눴으면 4를 곱하면 돼!', 'happy', 'big');
            yield* zap(k); k.img = null; k.shadow = 26; T.s = '키위 × 2 ÷ 2 = 키위'; Snd.play('right'); yield* S.wait(50); yield* zap(h); h.img = null; h.shadow = 30; T.s = '집 ÷ 4 × 4 = 집'; Snd.play('right'); all([c, k, h], 'cheer'); yield* S.wait(60); all([c, k, h], 'stand');
            yield* M('우와! 곱하기랑 나누기는 서로 반대구나! 이제 다 알겠어!', 'happy'); yield* C('잘했어! 그럼 이제 내 간식 돌려줘!'); S.set(m, 'shy'); S.emote(m, 'sweat', 100); yield* S.wait(40); yield* M('간식? 그게… 아까 연습하다가 나누기 1000을 해 버려서…', 'shy');
            T.s = '간식 ÷ 1000'; S.over = (f => (g, ox, oy, st) => { f(g, ox, oy, st); g.fillStyle = '#A8623A'; g.fillRect(ox - 34, oy - 2, 2, 2); if (S.t & 16) { g.fillStyle = '#FFFFFF'; g.fillRect(ox - 33, oy - 7, 1, 3); g.fillRect(ox - 38, oy - 1, 3, 1); g.fillRect(ox - 31, oy - 1, 3, 1); } })(S.over); yield* S.wait(60); S.emote(k, '?'); yield* K('라룩? (번역: 방금 먼지를 먹었는데 쿠키 맛이 났어.)', 'blink');
            S.set(c, 'mad'); S.shake(36); Snd.play('bigboom'); yield* C('내 간시이이익!!!', 'angry', 'big'); S.over = null; S.del(w); yield* chase(S, [m, k, c, h]);
        },

        // ============================================================
        // 세 가지를 골랐을 때: 빠진 셈 도둑이 뒤늦게 나타난다
        // ============================================================
        *'+-×'(S) {
            const { C, K, H, M } = voices(S); let c, m, k, h; const set = function* () { yield* scene(S, 'classroom', 320); S.add('desk', 0, { z: 2, shadow: 0 }); for (let i = 0; i < 6; i++) S.add('snack:' + i, -20 + i * 8, { y: -26 - (i % 2) * 8, z: 3, shadow: 0 }); c = S.add(heroId(S), -62); m = S.add('mini', 48, { face: -1 }); k = S.add('kiwi', -134, { z: -1 }); h = S.add('house', 150, { face: -1, z: -1 }); };
            yield* set(); S.caption('제1회 간식 나눠 먹기 회의', 130); yield* S.fade(0); yield* S.wait(60); yield* C('간식을 어떻게 나눌지 좋은 생각 있는 사람?'); yield* M('내가 다 먹는다!', 'happy'); yield* H('내가 잘 맡아 둔다!'); yield* K('라룩! (번역: 지금 먹는다!)', 'happy', 'big'); S.set(c, 'mad'); yield* C('전부 안 돼!!', 'angry', 'big');
            for (const [t, a] of [['세 시간 뒤…', 'stand'], ['사흘 뒤…', 'sad'], ['제87회 회의', 'sad']]) { yield* S.fade(1, 12); all([c, m, k, h], a); yield* S.wait(12); S.caption(t, 100); yield* S.fade(0, 12); yield* S.wait(70); }
            yield* M('가위바위보도 아흔 번째 비겼어…', 'cry'); yield* H('그럼 제88회 회의를 시작하마…', 'sad'); yield* C('나누기를 고를걸 그랬어…', 'sad', 'n');
            const d = S.add('mob:÷', S.edge + 20, { mood: 'happy', z: 4 }); S.go(d, 94, 1.6); yield* S.until(() => d.to === undefined); yield* mobTalk(S, '÷', '저기… 여섯 개니까 한 명에 한 개씩, 남는 건 두 개인데요.'); for (const a of [c, m, k, h]) S.emote(a, '!'); all([c], 'shock'); yield* S.wait(50);
            yield* C('천재다!! 너 누구야?!', 'wow', 'big'); yield* mobTalk(S, '÷', '나누기 도둑이요. 이번 모험에서는 아무도 저를 안 고르셔서…'); S.party = 1; all([c, m, h], 'cheer'); yield* S.wait(70); S.party = 0; all([c, m, h], 'stand'); yield* C('좋아! 그럼 드디어 간식을… 어?', 'happy', 'big');
            for (const a of S.actors.filter(a => a.k.startsWith('snack:'))) S.del(a); S.set(k, 'cheer'); S.emote(c, '...', 90); S.emote(m, '...', 90); yield* S.wait(80); yield* K('라룩. (번역: 회의가 너무 길어서 다 먹었어.)', 'blink'); all([c, m], 'mad'); S.shake(30); yield* S.wait(40);
        },
        *'+-÷'(S) {
            yield* scene(S, 'city', 320); const { C, K, H, M } = voices(S), c = S.add(heroId(S), -96), m = S.add('mini', -44, { act: 'write', z: 1 }), k = S.add('kiwi', 42, { face: -1, z: -1, y: -51, base: -51, shadow: 1 }), h = S.add('house', 136, { face: -1 }), T = tally(S), count = function* (a, b, w) { for (let i = a; i <= b; i++) { T.s = String(i); Snd.play('key'); yield* S.wait(w); } }; S.add('boxes', 42, { img: boxes, nat: -1, shadow: 44, z: -2 }); S.caption('간식 세는 밤', 120); yield* S.fade(0); yield* S.wait(50);
            yield* C('일곱 개씩 열두 상자니까, 하나씩 세면 금방이야! 하나, 둘, 셋…'); yield* count(1, 6, 14); yield* count(7, 71, 1); yield* C('일흔하나, 일흔둘! 거의 다 셌다!', 'happy', 'big'); T.s = '72';
            yield* K('라룩? (번역: 지금 몇 시야?)', 'n'); yield* C('세 시. …넷, 다섯, 여섯, 일곱…'); yield* count(4, 7, 16); S.set(c, 'shock'); S.emote(c, '!'); S.emote(m, '!'); yield* C('으악! 처음부터 다시!!', 'wow', 'big');
            yield* count(1, 83, 1); S.set(c, 'stand'); yield* M('팔십삼! 이제 딱 하나 남았어!', 'happy'); T.s = '83'; S.emote(h, '?'); yield* H('꼬마야, 너는 몇 살이니?'); yield* M('여섯 살이요! …일곱, 여덟, 아홉…', 'write'); yield* count(7, 9, 18); for (const a of [c, m]) S.emote(a, '...', 90); yield* S.wait(80); S.set(c, 'mad'); S.set(m, 'cry'); S.shake(24); yield* C('으아아아악!!', 'angry', 'big');
            yield* scene(S, 'village', 330); const c2 = S.add(heroId(S), -96, { act: 'sad' }), m2 = S.add('mini', -44, { act: 'cry', z: 1 }), k2 = S.add('kiwi', 42, { face: -1, z: -1, y: -51, base: -51, shadow: 1 }), h2 = S.add('house', 136, { face: -1 }), T2 = tally(S); S.add('boxes', 42, { img: boxes, nat: -1, shadow: 44, z: -2 }); S.caption('해가 떴습니다', 120); yield* S.fade(0); yield* S.wait(60); T2.s = '2'; yield* C('…하나…… 둘……', 'sad', 'n');
            const x = S.add('mob:×', -S.edge - 20, { mood: 'happy', z: 4, face: 1 }); S.go(x, -146, 1.8); yield* S.until(() => x.to === undefined); yield* mobTalk(S, '×', '저기… 7 곱하기 12는 84인데요.'); T2.s = '7 × 12 = 84'; Snd.play('right'); for (const a of [c2, m2, k2, h2]) S.emote(a, '...', 110); yield* S.wait(110);
            all([c2, m2], 'mad'); S.shake(30); Snd.play('bigboom'); yield* C('그걸 왜 이제 말해!!!', 'angry', 'big'); S.emote(x, 'sweat', 90); yield* mobTalk(S, '×', '아무도 저를 안 고르셔서… 문 앞에서 밤새 기다렸어요.'); yield* K('라룩? (번역: 그래서 지금 몇 시야?)', 'n'); S.set(c2, 'shock'); yield* C('대답하지 마!!!', 'wow', 'big'); T2.s = '';
        },
        *'+×÷'(S) {
            yield* scene(S, 'lawn', 330); const { C, K, H, M } = voices(S), h = S.add('house', 6, { face: -1 }), c = S.add(heroId(S), -88), m = S.add('mini', -130, { z: 1 }), k = S.add('kiwi', 138, { face: -1, z: -1 }), T = tally(S); yield* S.fade(0);
            yield* C('화이트하우스, 맡겨 둔 간식 빼 줘!'); S.emote(h, '?'); yield* H('빼… 라고? 그게 뭐니? 나는 넣는 것만 배웠는데?', 'wow'); S.set(m, 'happy'); yield* M('그럼 더 넣자! 더하기! 곱하기!', 'happy');
            const put = function* (n) { for (let i = 0; i < n; i++) { const a = S.add('snack:' + i % 8, -118, { y: -30, z: 5, shadow: 0 }); a.fly = q => { q.x += (h.x - 14 - q.x) * 0.16; q.y += (-16 - q.y) * 0.12; if (Math.abs(q.x - h.x + 14) < 4) { S.del(q); Snd.play('pop'); } }; yield* S.wait(5); } }; S.set(h, 'cheer');
            T.s = '100 + 100 = 200'; yield* put(8); T.s = '200 × 2 = 400'; yield* put(10); T.s = '400 × 10 = 4000'; yield* put(12); yield* S.wait(24); S.set(h, 'hurt', { once: 1, shiver: 1 }); S.emote(h, 'sweat', 200); yield* H('그, 그만… 배가… 문이 안 닫혀…', 'sad');
            const d = S.add('mob:-', S.edge + 20, { mood: 'happy', z: 4 }); S.go(d, 66, 1.7); yield* S.until(() => d.to === undefined); yield* mobTalk(S, '-', '저기… 혹시 빼기가 필요하시면…'); S.shake(20); yield* H('에… 에에… 에에에…', 'blink'); S.set(c, 'shock'); S.emote(m, '!'); S.emote(k, '!'); yield* C('모두 엎드려!!!', 'wow', 'big');
            S.caption('에에에에취이이이!!!', 90); h.shiver = 0; S.set(h, 'cheer', { once: 0 }); S.flash(); S.shake(60); Snd.play('bigboom'); d.fly = a => { a.x += 6; a.y -= 3; }; S.go(m, -S.edge - 60, 4, 'run'); T.s = '4000 - 4000 = 0'; for (let i = 0; i < 70; i++) { S.bits.snack(h.x - 6, -60, i, (hash(i, 1) - 0.5) * 9, -4 - hash(i, 2) * 4); if (i % 6 === 0) Snd.play('boom'); if (i % 2) yield; } yield* S.wait(70); T.s = '';
            yield* scene(S, 'city', 320); const c2 = S.add(heroId(S), -84, { act: 'cheer' }), m2 = S.add('mini', -36, { act: 'happy' }), h2 = S.add('house', 106, { face: -1 }), k2 = S.add('kiwi', -152, { act: 'cheer', z: -1 }); S.caption('그날 밤, 온 동네에 간식 비가 내렸습니다', 190); yield* S.fade(0); for (let i = 0; i < 90; i++) { S.bits.snack((hash(i, 7) - 0.5) * S.W, -230, i, 0, 1.4 + hash(i, 6)); yield* S.wait(2); }
            yield* H('아이고, 시원하다! 이게 빼기구나!'); yield* M('빼기 대성공!', 'happy'); const d2 = S.add('mob:-', S.edge + 20, { mood: 'happy', z: 4 }); S.go(d2, 32, 1.8); yield* S.until(() => d2.to === undefined); yield* mobTalk(S, '-', '저… 저는 아직 아무것도 안 했는데요.'); for (const a of [c2, m2, h2]) S.emote(a, '...', 80); yield* S.wait(70);
        },
        *'-×÷'(S, o, A) {
            const { C, K, H, M } = voices(S), T = tally(S), { n, k, m } = A; T.s = '1 + 1 = ?'; S.set(m, 'happy'); S.emote(n, 'sweat', 120); yield* K('라룩! (번역: 창문!)', 'happy', 'big'); yield* M('땡!', 'happy'); Snd.play('wrong'); yield* H('일 더하기 일이면… 야근이란다.', 'blink'); S.emote(n, '?'); yield* M('…땡! 그건 어른들 답이잖아!', 'idle'); Snd.play('wrong');
            yield* C('알았다! 1 더하기 1은…', 'n', 'n'); S.flash(); Snd.play('bloom'); const x = n.x, y = n.k.endsWith('house') ? -46 : n.k.endsWith('kiwi') ? -14 : 0; S.del(n); if (n.k.endsWith('house')) S.add('house', x, { z: 0 }); if (n === k) S.add('kiwi', x - 20, { z: 0 });
            const g = S.add('shark', x + 6, { y, z: 3, act: 'cheer' }); g.air = 1; g.vy = -5; S.go(g, 12, 2.4, 'walk'); yield* S.until(() => g.to === undefined && !g.air); S.set(g, 'cheer'); T.s = '1 + 1 = 귀요미!'; for (let i = 0; i < 4; i++) { S.emote(g, 'heart', 40); S.bits.sparks(g.x, -60, 12, ['#FF9AC8', '#8CD8FF', '#FFE36B', '#FFFFFF'][i], 3); Snd.play('pick'); yield* S.wait(26); }
            yield* S.say('귀요미 크림이', '귀! 요! 미!', { eye: 'happy', mouth: 'big' }); S.emote(m, 'heart', 160); S.set(m, 'shy'); yield* S.wait(60); yield* M('저, 정답… 너무 귀여워서 도저히 못 이기겠어…', 'happy'); S.party = 1; S.set(m, 'happy'); yield* M('내가 졌다! 간식 다 가져가!', 'happy'); spill(S, m.x, -40, 30, 4); Snd.play('clear'); yield* S.wait(60); S.party = 0;
            const p = S.add('mob:+', S.edge + 20, { mood: 'happy', z: 4 }); S.go(p, m.x + 48, 1.6); yield* S.until(() => p.to === undefined); yield* mobTalk(S, '+', '저기… 정답은 2인데요.'); T.s = '1 + 1 = 2'; for (const a of [g, m, k]) S.emote(a, '...', 90); yield* S.wait(90); S.shake(20); yield* S.say('모두', '조용히 해!!!', { shark: 1 }); T.s = '1 + 1 = 귀요미!';
        },

        // ============================================================
        // 네 가지를 다 골랐지만 빠진 것이 있을 때
        // ============================================================
        *near(S, o) {
            yield* scene(S, 'cloud', 300); const { C, K, H, M } = voices(S), h = S.add('house', 66, { face: -1 }), c = S.add(heroId(S), -S.edge), k = S.add('kiwi', -S.edge - 70, { z: -1 }), m = S.add('mini', 128, { act: 'write', face: -1, z: 1 }), T = tally(S); S.caption('여기는… 진엔딩?!', 130); yield* S.fade(0); S.go(c, -84, 2); S.go(k, -146, 2); yield* S.until(() => k.to === undefined);
            yield* H('멈추거라! 이 문 너머는 진엔딩이란다. 아무나 못 들어가지!', 'angry'); S.emote(c, '?'); yield* C('화이트하우스, 거기서 뭐 해?', 'n', 'n'); yield* H('나는 화이트하우스가 아니라 문지기란다. …크흠. 입장권 검사!', 'wow');
            yield* C('더하기, 빼기, 곱하기, 나누기! 전부 풀고 왔지!', 'happy', 'big'); S.set(m, 'write'); yield* M('어디 보자… 더하기 있고, 빼기 있고, 나누기 있고… 어? 빠진 게 있는데?', 'write'); T.s = '빠진 것: ' + o.missing; Snd.play('wrong'); S.set(c, 'shock'); S.emote(c, '!'); yield* S.wait(60);
            yield* C('겨우 그것 때문에 못 들어가?!', 'wow', 'big'); yield* H('규칙은 규칙이란다. 대신 여기까지 왔으니, 문틈으로 살짝만 보여 주마.', 'happy'); T.s = ''; S.set(h, 'cheer'); Snd.play('bloom'); S.go(k, -20, 2.4, 'walk'); for (let i = 0; i < 50; i++) { if (i % 4 === 0) S.bits.sparks(h.x - 6, -14, 6, ['#FFE36B', '#FF9AC8', '#8CD8FF'][i / 4 % 3], 3); yield; }
            S.emote(k, '!'); yield* K('라루우욱!! (번역: 엄청 커!! 분홍색이야!! 머리를 말고 있어!!)', 'wow', 'big'); S.emote(c, '!'); yield* C('뭐야, 뭔데?! 나도 볼래!', 'wow', 'big'); S.go(c, -66, 2.2); S.jump(c, 5); yield* S.until(() => c.to === undefined && !c.air); yield* S.hop(c, 5); S.set(h, 'idle'); Snd.play('land'); S.shake(16); yield* H('여기까지!'); S.set(c, 'mad'); S.shake(30); yield* C('으아아아! 궁금해애애애!!', 'angry', 'big');
            S.set(m, 'happy'); yield* M(`다음에는 ${o.missing}까지 골라서 와! 그럼 진짜로 열어 줄게!`, 'happy');
        },

        // ============================================================
        // 진엔딩: 구구단 2~9단과 네 가지 셈을 전부 골랐을 때
        // ============================================================
        *true(S, o) {
            yield* lesson(S, '크림이의 번개 과외', [['1+1', '더하기부터! 1 더하기 1은?', '귀요미!', '귀여운 건 인정!'], ['9-3', '빼기! 9 빼기 3은?', '이 빼기는 싫어요!', '이가 아니라 3!!'], ['2×2', '곱하기! 이 이는?', '사이다!', '사이다는 빼고!!'], ['6÷2', '나누기! 여섯 개를 둘이 나누면?', '싸움 나요!', '세 개씩이지!!']], '+-×÷', '더하기, 빼기, 곱하기, 나누기… 전부 백 점이야!!');
            yield* scene(S, 'village', 330); const { C, K, H, M, Q } = voices(S), c = S.add(heroId(S), -40, { act: 'cheer' }), m = S.add('mini', 4, { act: 'happy', z: 1 }), k = S.add('kiwi', -140, { act: 'cheer', z: -1 }), T = tally(S); yield* S.fade(0); yield* S.wait(40);
            for (let i = 0; i < 3; i++) { Snd.play('land'); S.shake(14 + i * 8); S.emote(i === 1 ? m : c, ['?', '...', '!'][i], 34); yield* S.wait(36); } S.set(m, 'shy'); all([c, k], 'stand'); yield* M('이, 이 발소리는… 설마…', 'shy');
            let mood = 'n'; const q = S.add('mom', 112, { y: -260, z: 0, shadow: 44, nat: -1, img: a => momBot(a.at / 7, mood) }); q.air = 1; q.vy = 3; yield* S.until(() => !q.air); S.shake(40); Snd.play('bigboom'); S.bits.dust(q.x, 0, 16, 0.4); S.bits.dust(q.x, 0, 12, -1); S.set(c, 'shock'); S.emote(k, '!'); yield* S.wait(40);
            yield* Q('음하하하! 나는 우주에서 온… 가 아니라, 얘!! 숙제도 안 하고 어딜 간 거니!!'); m.face = -1; S.go(m, c.x - 34, 2, 'run'); yield* S.until(() => m.to === undefined); m.face = 1; yield* M('어, 엄마…', 'cry'); S.emote(k, '...', 80); yield* K('라룩. (번역: 이 집은 다 로봇을 입는구나.)', 'n');
            S.set(c, 'talk'); yield* C('잠깐만요! 꼬마 대마왕은 이제 다 배웠어요! 시험지 보세요!', 'happy', 'big'); S.set(c, 'stand'); const p = S.add('paper', 28, { y: -200, z: 6, shadow: 0, img: () => exam('+-×÷', 1) }); p.fly = a => { a.y += (-62 - a.y) * 0.1; }; yield* S.wait(60); S.emote(q, '!', 60); yield* S.wait(40);
            yield* Q('배, 백 점…? 우리 애가… 백 점?!'); mood = 'hurt'; q.shiver = 1; yield* S.say('엄마 대마왕', '너무 기뻐서… 로봇이… 로봇이이이!', { mood: 'hurt' }); for (let i = 0; i < 7; i++) { S.bits.boom(q.x + (hash(i, 1) - 0.5) * 70, -20 - hash(i, 2) * 90, 'fire', 0.7); Snd.play('boom'); S.shake(8); yield* S.wait(8); } S.flash(); Snd.play('bigboom'); S.shake(30); for (let i = 0; i < 5; i++) S.bits.boom(q.x + (i - 2) * 24, -46 - (i % 2) * 26, 'fire', 1.5); S.del(q); S.del(p);
            let act = 'shy'; const e = S.add('mom2', q.x, { face: -1, shadow: 11, nat: 1, z: 1, img: a => mom(a.mv ? 'run' : act, a.mv ? a.dist / 17.6 * 8 : a.at / 8) }); for (const a of [c, m, k, e]) S.emote(a, '...', 100); yield* S.wait(100); yield* C('…어머니도 작으시네요.', 'wow', 'n'); act = 'cry'; yield* Q('보, 보지 마세요! 키 커 보이려고 입은 거란 말이에요!', 'cry'); yield* K('라룩. (번역: 똑같네.)', 'blink');
            act = 'happy'; m.face = 1; yield* Q('우리 애를 가르쳐 줘서 고마워요! 우주 간식, 제가 전부 쏠게요!', 'happy'); S.party = 1; all([c, m, k], 'cheer'); Snd.play('clear'); for (let i = 0; i < 40; i++) { S.bits.snack((hash(i, 7) - 0.5) * S.W, -230, i, 0, 1.6 + hash(i, 6)); yield* S.wait(2); } S.party = 0; all([c, m, k], 'stand'); act = 'idle';
            // 네 가지 셈으로 마지막 문제를 푼다
            const s = Math.max(1, o.snacks), t = Math.max(200, (Math.floor(s / 100) + 1) * 100), big = t * 8, ate = big - 800; S.set(m, 'write'); yield* M(`마지막 문제는 내가 풀게! 되찾은 간식 ${s}개에 우주 간식을 더하면!`, 'write'); T.s = `${s} + ${t - s} = ${t}`; Snd.play('right'); yield* S.wait(60);
            act = 'happy'; yield* Q('에이, 그걸 누구 코에 붙이니? 곱하기 8!', 'happy'); T.s = `${t} × 8 = ${big}`; Snd.play('bloom'); spill(S, 60, -40, 36, 4); S.shake(16); yield* S.wait(60); act = 'idle';
            const h = S.add('house', S.edge + 30, { face: -1, z: -1 }); S.go(h, 146, 3, 'run'); yield* S.until(() => h.to === undefined); yield* burp(S, h); S.set(h, 'idle'); yield* H(`미안하구나. 하도 맛있어 보여서 ${ate}개만 맛봤단다.`, 'wow'); T.s = `${big} - ${ate} = 800`; Snd.play('wrong'); S.set(c, 'shock'); yield* C('그게 맛만 본 거야?!', 'wow', 'big');
            const G = ['1', '2', '3'].map((ch, i) => { const a = S.add('mob:' + ch, -S.edge - 20 - (2 - i) * 34, { z: i ? 1 : -1, mood: 'happy', face: 1 }); S.go(a, [-108, 0, 34][i], 5, 'run'); return a; }); yield* S.until(() => G.every(a => a.to === undefined)); yield* mobTalk(S, '1', '저기… 저희 셋이 먹을 것도 남아 있어요?'); S.set(m, 'happy'); yield* M('그럼! 우리는 여덟 명이니까, 800 나누기 8은…', 'happy'); T.s = '800 ÷ 8 = 100'; Snd.play('right'); S.party = 1; all([c, m, k, h], 'cheer'); act = 'happy'; yield* S.wait(70); yield* M('한 명에 백 개씩! 싸울 일이 하나도 없어!', 'happy'); yield* C('봤지? 더하고, 빼고, 곱하고, 나누면 못 푸는 문제가 없다니까!', 'happy', 'big'); S.party = 0;
            // 달나라 소풍
            yield* scene(S, 'moon', 300); const X = Math.min(1.12, (S.W - 14) / 408); S.add('mat', Math.round(8 * X), { z: -3, shadow: 0 }); const D = [0, 1, 3, 4, 7, 6].map((v, i) => S.add('snack:' + v, Math.round(8 * X) - 38 + i * 15, { y: 3 - (i % 2) * 3, z: 5, shadow: 0 })), L = [['kiwi', -160], [heroId(S), -102], ['mini', -70], ['house', 162]].map(([id, x]) => S.add(id, Math.round(x * X), { face: x > 0 ? -1 : 1, z: 1, act: id === 'mini' ? 'happy' : 'cheer' }));
            let act2 = 'happy'; S.add('mom3', Math.round(114 * X), { face: -1, shadow: 11, nat: 1, z: 1, img: a => mom(act2, a.at / 8) }); const Z = ['1', '2', '3'].map((ch, i) => S.add('mob:' + ch, Math.round((-36 + i * 48) * X), { z: 0, mood: 'happy', face: 1 })); bounce(S, Z); S.caption('그날 밤, 달나라 소풍', 150); yield* S.fade(0); yield* S.wait(90);
            yield* C('더하면 즐겁고, 빼면 가볍고, 곱하면 신나고, 나누면 맛있어!', 'happy', 'big'); yield* K('라룩. (번역: 먹으면 배부르고.)'); act2 = 'cry'; yield* Q('흑흑, 우리 애한테 친구가 생기다니… 화장지 있으세요?', 'cry'); yield* H('문 뒤에 있단다. 들어와서 쓰렴.');
            act2 = 'happy'; yield* M('크림아, 고마워! 내일은 분수를 훔치… 아니, 배우러 올게!', 'happy'); S.set(L[1], 'shock'); S.emote(L[1], '!'); yield* C('방금 훔친다고 했지?!', 'wow', 'big'); S.set(L[1], 'cheer'); for (const a of D) { a.base = a.y; a.air = 1; a.vy = -3; } Snd.play('bloom'); S.bits.sparks(0, -60, 24, '#FFE36B', 4); yield* S.wait(30);
        }
    };

    // ---------- 함께 쓰는 장면 ----------
    // 크림이 선생님. Q: [칠판, 문제, 엉뚱한 답, 핀잔]
    function* lesson(S, title, Q, signs, done) {
        yield* scene(S, 'classroom', 320); const { C, K, M } = voices(S), board = { s: '' }; S.back = (g, ox, oy) => { for (let i = 0; i < board.s.length; i++) GFX.spr(g, chalk(board.s[i]), ox - 40 + i * 40, oy - 104); };
        const T = S.add(heroId(S), -78, { act: 'teach' }), P = ['1', '2', '3'].map((ch, i) => S.add('mob:' + ch, S.W * 0.5 - 122 + i * 40, { z: -1, mood: 'happy' })), d = S.add('mini', 20, { act: 'write', face: -1, z: 1 }), k = S.add('kiwi', -150, { z: 0 }); S.add('desk', 4, { z: 2, shadow: 0 });
        S.caption(title, 130); yield* S.fade(0); yield* S.wait(60);
        for (let i = 0; i < Q.length; i++) { const [b, q, a, no] = Q[i]; board.s = b; Snd.play('key'); yield* C(q); yield* M(a, i ? 'happy' : 'idle'); S.set(T, 'mad'); S.shake(12); S.emote(P[i % 3], '!'); yield* C(no, 'angry', 'big'); S.set(T, 'teach'); }
        S.set(T, 'sad'); S.emote(k, '...', 70); yield* K('라룩. (번역: 듣다 보니 배고파졌어.)', 'blink');
        yield* S.fade(1, 16); board.s = ''; S.set(T, 'teach'); yield* S.wait(16); S.caption('그날 저녁, 두 번째 시험', 130); yield* S.fade(0, 16); yield* S.wait(40);
        const p = S.add('paper', 0, { y: -200, z: 6, shadow: 0, img: () => exam(signs, 1) }); p.fly = a => { a.y += (-96 - a.y) * 0.08; }; yield* S.wait(50); S.set(d, 'happy'); S.party = 1; Snd.play('clear'); bounce(S, P); yield* M(done, 'happy'); S.set(T, 'cheer'); yield* C('해냈구나! 정말 장하다!', 'happy', 'big'); S.party = 0;
    }
    function* burp(S, h) { S.set(h, 'cheer'); Snd.play('burp'); S.shake(22); S.caption('꺼어어어억~', 80); for (let i = 0; i < 16; i++) { S.bits.add({ k: 'dust', x: h.x - 18, y: -16, vx: -0.8 - hash(i, 1) * 1.6, vy: -0.3 - hash(i, 2) * 0.7, life: 40, r: 3 + hash(i, 3) * 3 }); yield* S.wait(2); } yield* S.wait(30); }
    // 덤: 한 문제도 틀리지 않았을 때 만점 케이크
    function* perfect(S) {
        yield* scene(S, 'cloud', 300); const { C, H, M } = voices(S), h = S.add('house', 122, { face: -1 }), c = S.add(heroId(S), -78, { act: 'stand' }), k = S.add('kiwi', -140, {}), m = S.add('mini', -40, { act: 'idle', z: 1 }); S.caption('한 문제도 안 틀린 크림이에게', 130); yield* S.fade(0); yield* S.wait(40);
        S.emote(h, 'sweat'); yield* H('자, 잠깐! 이것만은 정말 안 먹고 남겨 뒀단다!', 'wow');
        S.set(h, 'cheer'); const cake = S.add('cake', 78, { y: -10, z: 3, shadow: 0 }); cake.air = 1; cake.vy = -5; cake.fly = a => { if (a.air) a.x += (30 - a.x) * 0.05; }; Snd.play('pop'); yield* S.until(() => !cake.air); cake.x = Math.round(cake.x); S.shake(14); Snd.play('land'); S.bits.dust(cake.x, 0, 10, 0.2); S.set(h, 'idle');
        S.set(c, 'shock'); S.emote(c, 'heart', 80); yield* S.wait(40); yield* H('한 문제도 안 틀린 크림이의 만점 케이크! 이걸 지키느라 얼마나 힘들었는지 아니?');
        S.set(m, 'write'); yield* M('케이크 한 개를 우리가 다 같이 나누면… 자, 자를 때 조심해서!', 'write'); S.party = 1; all([c, k, m, h], 'cheer'); Snd.play('clear'); yield* C('화이트하우스, 최고야!', 'happy', 'big');
        S.banner('PERFECT!', '정답률 100%! 엄마 아빠도 정말 자랑스러워해요', { y: 30 }); Snd.play('clear'); yield* S.wait(80); S.hold = true; yield* S.until(() => !S.hold, 600); yield* S.fade(1); S.party = 0;
    }

    // o: { id, snacks, perfect, ride, missing }
    function* play(S, o) {
        if (o.perfect) S.more = () => perfect(S);                       // 엔딩을 건너뛰어도 만점 케이크는 보여 준다
        const A = yield* opening(S, o.id, o); yield* S.wait(6); yield* ACTS[o.id](S, o, A); yield* fin(S, o.id); S.more = null; if (o.perfect) yield* perfect(S);
    }
    // 앨범: 사진에 붙일 이름과 조건, 그리고 다시 볼 때 쓸 그때의 기록. 기록이 없으면(앨범이 생기기 전에 본 엔딩) 무난하게 채운다
    const HOW = id => id === 'true' ? '전부 고르기' : id === 'near' ? '거의 다 고르기' : id.length === 1 ? NAME[id] + '만 고르기' : id.length === 2 ? `${NAME[id[0]]}, ${NAME[id[1]]}` : `${NAME['+-×÷'.split('').find(c => !id.includes(c))]}만 빼고 전부`;
    const cards = seen => LIST.map(([id, name]) => ({ id, how: HOW(id), name: id === 'true' ? '제일 맛있는 답' : name, got: seen.includes(id), gold: id === 'true' }));
    const replay = (id, kept) => ({ snacks: 100, ride: 'house', shark: false, perfect: false, missing: '남은 구구단', ...kept, id });
    return { LIST, info, pick, label, play, cards, replay };
})();
Scenes.ending = Endings.play;
