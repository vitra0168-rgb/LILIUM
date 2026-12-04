import {test} from 'node:test';
import assert from 'node:assert/strict';
import {addDays,jal,monthDays,weekStart,generate,score,minutes} from '../core.mjs';
test('تقویم شمسی: مرز سال، هفته و ماه',()=>{assert.deepEqual(jal('2025-03-21'),{month:1,day:1,year:1404});assert.equal(weekStart('2025-03-21'),'2025-03-15');assert.equal(addDays('2025-03-21',1),'2025-03-22');assert.equal(monthDays('2025-03-21').filter(d=>d.current).length,31);assert.equal(monthDays('2025-03-21').length%7,0)});
const cfg={wake:'07:00',sleep:'22:30',lunch:'13:00',dinner:'19:30',length:50,pause:10,subjects:'یک، دو'};
test('پیشنهاد بیداری تا خواب پیوسته است و هر سومین پارت تست دارد',()=>{const s=generate(cfg);assert.equal(s[0].start,cfg.wake);assert.equal(s.at(-1).end,cfg.sleep);s.forEach((x,i)=>{assert.ok(minutes(x.end)>minutes(x.start));if(i)assert.equal(s[i-1].end,x.start)});s.filter(x=>x.activity).forEach((x,i)=>{assert.equal(x.activity,(i+1)%3?'مطالعه':'تست');assert.equal(x.subject,i%2?'دو':'یک')});assert.throws(()=>generate({...cfg,dinner:'22:20'}));assert.throws(()=>generate({...cfg,subjects:' ،'}))});
test('درصد آزمون با ضریب پیش‌فرض یک‌سوم و بدون نمره منفی',()=>{assert.ok(Math.abs(score(2,1,4,1/3)-41.6666666667)<1e-6);assert.equal(score(0,1,1,1),-100);assert.equal(score(2,1,4,0),50);assert.equal(score(0,0,0,0),0)});
