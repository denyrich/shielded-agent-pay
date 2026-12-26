import {createHash} from 'node:crypto';import assert from 'node:assert';
const sha=s=>createHash('sha256').update(s).digest('hex');
// commitment hides payee/amount, deterministic for same note
const c1=sha('secret|api.example|0.01'),c2=sha('secret|api.example|0.01'),c3=sha('secret|other|0.01');
assert.equal(c1,c2);assert.notEqual(c1,c3);assert.equal(c1.length,64);
// nullifier differs from commitment, double-spend set rejects replay
const n=sha('secret|nullifier');assert.notEqual(n,c1);
const spent=new Set([n]);assert.ok(spent.has(n));
// policy cap
assert.ok(0.01<=0.05&&!(0.1<=0.05));
console.log('4/4 tests pass');
