// ============================================================
// quiz.js - 수학 문제 만들기 (구구단 2~9단, 더하기, 빼기, 곱하기 빈칸, 나누기)
//  문제: { text: 빈칸을 [ ]로 적은 식, answer, key: 오답 노트용 이름, full: 답까지 적은 식, tip: 틀렸을 때 도움말, ask: 묻는 말 }
// ============================================================
'use strict';

const Quiz = (() => {
    const DANS = [2, 3, 4, 5, 6, 7, 8, 9], OPS = ['add', 'sub', 'mul', 'div'];
    const OP_NAME = { add: '더하기', sub: '빼기', mul: '곱하기 빈칸', div: '나누기' }, OP_SIGN = { add: '+', sub: '-', mul: '×', div: '÷' };
    const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const one = L => L[Math.floor(Math.random() * L.length)];
    const pack = (text, answer, tip) => ({ text, answer, tip, key: text, full: text.replace('[]', String(answer)) });

    // 숫자를 읽었을 때 받침에 맞는 토씨: 2(이), 4(사), 5(오), 9(구)만 받침이 없다
    const josa = (n, a, b) => n + ([2, 4, 5, 9].includes(n % 10) ? b : a);
    // 7 × 8: 7씩 8번. 바로 앞 칸을 알려 줘서 이어 생각할 수 있게 한다
    const timesTip = (a, b) => b > 1 ? `${a} × ${b - 1} = ${a * (b - 1)}, 여기에 ${josa(a, '을', '를')} 더해요` : `어떤 수든 1을 곱하면 그대로예요`;
    const table = (a, b) => pack(`${a} × ${b} = []`, a * b, timesTip(a, b));
    // ---------- 더하기, 빼기, 나누기: 초등 3~4학년 ----------
    // 단계 1: 3학년 1학기 (스테이지 1~6), 2: 3학년 2학기 (7~13), 3: 4학년 (14~20)
    const level = stage => stage > 13 ? 3 : stage > 6 ? 2 : 1;
    const pick = (f, ok) => { let q = f(); for (let i = 0; i < 400 && !ok(...q); i++) q = f(); return q; };
    const digit = (n, i) => Math.floor(n / 10 ** i) % 10;
    // 받아올림과 받아내림이 몇 번 있는지
    const carries = (a, b) => { let c = 0, n = 0; for (let i = 0; i < 4; i++) { c = digit(a, i) + digit(b, i) + c > 9 ? 1 : 0; n += c; } return n; };
    const borrows = (a, b) => { let c = 0, n = 0; for (let i = 0; i < 4; i++) { c = digit(a, i) - digit(b, i) - c < 0 ? 1 : 0; n += c; } return n; };
    const head = n => { const k = 10 ** (String(n).length - 1); return n - n % k; };                 // 맨 앞자리만 남긴 수: 378 → 300
    // 큰 자리부터 두 번에 나눠 셈하는 도움말
    const twoStep = (a, b, sign, f) => b === head(b) ? `${a}에서 ${josa(b, '을', '를')} 한 번에 ${sign === '+' ? '더해요' : '빼요'}` : `${a} ${sign} ${head(b)} = ${f(a, head(b))}, 다시 ${sign} ${b - head(b)}`;
    const divTip = (a, b, q) => { const h = head(q); return q < 10 || h === q ? `${b} × ${q} = ${josa(a, '을', '를')} 거꾸로 생각해요` : `${b} × ${h} = ${b * h}, 남은 ${a - b * h}에는 ${josa(b, '이', '가')} ${q - h}번 들어가요`; };
    const divide = (b, q) => pack(`${b * q} ÷ ${b} = []`, q, divTip(b * q, b, q));
    // 나머지 묻기: 47 ÷ 6 = 7 … []
    const remain = (b, q) => { const r = rand(1, b - 1), a = b * q + r; return { ...pack(`${a} ÷ ${b} = ${q} … []`, r, `${b} × ${q} = ${b * q}, ${a} - ${josa(b * q, '이', '가')} 나머지예요`), ask: '나머지는?' }; };
    const MAKE = {
        add(_, lv) {
            const [a, b] = lv === 1 ? pick(() => [rand(100, 799), rand(100, 599)], (a, b) => a + b < 1000 && carries(a, b) < 2) : lv === 2 ? pick(() => [rand(150, 899), rand(150, 899)], (a, b) => carries(a, b) > 1) : pick(() => [rand(1000, 8999), rand(150, 999)], (a, b) => a + b < 10000 && carries(a, b) > 0);
            return pack(`${a} + ${b} = []`, a + b, twoStep(a, b, '+', (x, y) => x + y));
        },
        sub(_, lv) {
            const [a, b] = lv === 1 ? pick(() => [rand(200, 999), rand(100, 799)], (a, b) => a - b > 20 && borrows(a, b) < 2) : lv === 2 ? pick(() => [rand(300, 999), rand(100, 899)], (a, b) => a - b > 20 && borrows(a, b) > 1) : pick(() => [rand(1200, 9999), rand(150, 999)], (a, b) => a - b > 100 && borrows(a, b) > 0);
            return pack(`${a} - ${b} = []`, a - b, twoStep(a, b, '-', (x, y) => x - y));
        },
        mul(dans) { const a = dans.length ? one(dans) : rand(1, 9), b = rand(1, 9), first = Math.random() < 0.5; return first ? pack(`[] × ${b} = ${a * b}`, a, `${b}단에서 ${josa(a * b, '이', '가')} 나오는 곳을 찾아요`) : pack(`${a} × [] = ${a * b}`, b, `${a}단에서 ${josa(a * b, '이', '가')} 나오는 곳을 찾아요`); },
        div(_, lv) {
            const r = Math.random();
            if (lv === 1) return r < 0.6 ? divide(rand(2, 9), rand(3, 9)) : divide(...pick(() => [rand(2, 8), rand(10, 43)], (b, q) => b * q < 100 && b * (q % 10) < 10));                     // 구구단 나눗셈, 84 ÷ 4
            if (lv === 2) return r < 0.6 ? divide(...pick(() => [rand(2, 8), rand(12, 49)], (b, q) => b * q < 100 && b * (q % 10) > 9)) : remain(rand(3, 9), rand(3, 9));                     // 96 ÷ 4, 나머지
            return r < 0.45 ? divide(...pick(() => [rand(3, 9), rand(13, 160)], (b, q) => b * q > 99 && b * q < 1000 && q % 10 > 0)) : r < 0.75 ? divide(...pick(() => [rand(11, 25), rand(5, 39)], (b, q) => b * q > 99 && b * q < 1000 && b % 10 > 0)) : remain(rand(3, 9), rand(12, 40));   // 252 ÷ 6, 384 ÷ 24
        }
    };
    // 고른 것에서 골고루 낸다. 대마왕은 언제나 8단과 9단
    function make(set, boss, last, stage = 1) {
        const L = [...(set.dans.length ? ['dan'] : []), ...set.ops], lv = level(stage);
        let q; for (let i = 0; i < 12; i++) {
            const k = one(L); q = boss ? table(one([8, 9]), rand(1, 9)) : k === 'dan' ? table(one(set.dans), rand(1, 9)) : MAKE[k](set.dans, lv);
            if (q.key !== last) break;
        }
        return q;
    }
    // ---------- 고른 것의 경우의 수: 더하기, 빼기, 곱하기(구구단이나 빈칸), 나누기 ----------
    const full = set => set.dans.length === 8 && set.ops.length === 4;
    const kinds = set => OPS.filter(o => set.ops.includes(o) || (o === 'mul' && set.dans.length > 0));
    const missing = set => [DANS.filter(d => !set.dans.includes(d)).join(', ') + '단', ...OPS.filter(o => !set.ops.includes(o)).map(o => OP_NAME[o])].filter(t => t !== '단');
    function label(set) {
        const D = set.dans.slice().sort((a, b) => a - b), run = D.length > 2 && D[D.length - 1] - D[0] === D.length - 1;
        const d = !D.length ? '' : run ? `${D[0]}~${D[D.length - 1]}단` : D.length > 4 ? `구구단 ${D.length}개` : D.join(',') + '단';
        return [d, OPS.filter(o => set.ops.includes(o)).map(o => OP_SIGN[o]).join('')].filter(Boolean).join(' ');
    }
    const ok = set => !!set && (set.dans.length > 0 || set.ops.length > 0);
    return { DANS, OPS, OP_NAME, OP_SIGN, make, label, ok, josa, full, kinds, missing, level };
})();
