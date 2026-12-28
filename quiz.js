// ============================================================
// quiz.js - 수학 문제 만들기 (구구단 2~9단, 더하기, 빼기, 곱하기 빈칸, 나누기)
//  문제: { text: 빈칸을 [ ]로 적은 식, answer, key: 오답 노트용 이름, full: 답까지 적은 식, tip: 틀렸을 때 도움말 }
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
    const MAKE = {
        add() { const a = rand(1, 50), b = rand(1, 50), t = b - b % 10; return pack(`${a} + ${b} = []`, a + b, t && b % 10 ? `${a} + ${t} = ${a + t}, 다시 + ${b % 10}` : '십의 자리와 일의 자리를 따로 더해요'); },
        sub() { const a = rand(20, 69), b = rand(1, a), t = b - b % 10; return pack(`${a} - ${b} = []`, a - b, t && b % 10 ? `${a} - ${t} = ${a - t}, 다시 - ${b % 10}` : '거꾸로 더해서 확인해 봐요'); },
        mul(dans) { const a = dans.length ? one(dans) : rand(1, 9), b = rand(1, 9), first = Math.random() < 0.5; return first ? pack(`[] × ${b} = ${a * b}`, a, `${b}단에서 ${josa(a * b, '이', '가')} 나오는 곳을 찾아요`) : pack(`${a} × [] = ${a * b}`, b, `${a}단에서 ${josa(a * b, '이', '가')} 나오는 곳을 찾아요`); },
        div() { const b = rand(1, 9), q = rand(1, 9); return pack(`${b * q} ÷ ${b} = []`, q, `${b} × ${q} = ${josa(b * q, '을', '를')} 거꾸로 생각해요`); }
    };
    // 연산을 골랐으면 그 연산에서, 구구단만 골랐으면 구구단에서 낸다. 대마왕은 언제나 8단과 9단
    function make(set, boss, last) {
        let q; for (let i = 0; i < 12; i++) {
            if (boss) q = table(one([8, 9]), rand(1, 9));
            else if (set.ops.length) q = MAKE[one(set.ops)](set.dans);
            else q = table(one(set.dans), rand(1, 9));
            if (q.key !== last) break;
        }
        return q;
    }
    function label(set) {
        const D = set.dans.slice().sort((a, b) => a - b), run = D.length > 2 && D[D.length - 1] - D[0] === D.length - 1;
        const d = !D.length ? '' : run ? `${D[0]}~${D[D.length - 1]}단` : D.length > 4 ? `구구단 ${D.length}개` : D.join(',') + '단';
        return [d, OPS.filter(o => set.ops.includes(o)).map(o => OP_SIGN[o]).join('')].filter(Boolean).join(' ');
    }
    const ok = set => !!set && (set.dans.length > 0 || set.ops.length > 0);
    return { DANS, OPS, OP_NAME, OP_SIGN, make, label, ok, josa };
})();
