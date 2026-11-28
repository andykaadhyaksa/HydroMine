  // ── 4. Uji kecocokan: Chi-Kuadrat dan Smirnov-Kolmogorov ───────────────────
  // Konvensi sama dengan tabel uji kecocokan Hydrosan (menu Distribusi Frekuensi) dan sheet "Uji Kecocokan".
  const SNI = !std, DN = d.key;
  const sortedX = X.slice().sort((a, b) => a - b);
  const stG = raFDStats(sortedX);
  const Fapp = sortedX.map(x => { let p = NaN; try { raGofSoft = true; p = raDistCDF(x, stG, DN); } catch (e) {} finally { raGofSoft = false; } return isFinite(p) ? p : null; });
  const kV = SNI ? 5 : Math.max(4, Math.round(1 + 3.322 * Math.log10(n)));
  const mV = isP3 ? 3 : 2, dkV = Math.max(1, kV - mV - 1);
  const Xr = `${hxA(r0, 3, 1)}:${hxA(r1, 3, 1)}`, nA2 = hxA(P.n, vC, 1);
  // parameter tambahan fungsi peluang
  const fpKeys = [];
  if (isLN && SNI) fpKeys.push('sg', 'mu');
  if (isG && !SNI) fpKeys.push('loc', 'scl');
  if (isP3 && SNI) fpKeys.push('b', 'a', 'c');
  if (isP3 && !SNI) fpKeys.push('al');
  let q4 = tr;
  sh.sec(q4, '4.  Uji kecocokan distribusi — Chi-Kuadrat (χ²) dan Smirnov-Kolmogorov', lastC); q4++;
  const sub = (row, t) => { sh.c(row, 1, t, { b: 1, fc: HXC.navy, sz: 9.5 }); sh.m(row, 1, lastC); };
  const prm2 = (row, label, formula, val, nf, nt, st_) => {
    sh.c(row, 1, label, HX.lab).c(row, 2, '', HX.lab).c(row, 3, '', HX.lab); sh.m(row, 1, 3);
    if (formula) sh.f(row, 4, formula, val, st_ || HX.tn(nf)); else sh.c(row, 4, val, HX.inp(nf));
    sh.c(row, 5, nt || '', { sz: 9, fc: HXC.gray, bd: 'all' }); for (let c = 6; c <= 8; c++) sh.c(row, c, '', { bd: 'all' }); sh.m(row, 5, 8);
  };
  // posisi baris
  const rSub1 = q4, rFp0 = q4 + 1, rFpN = rFp0 + Math.max(fpKeys.length, 1) - 1;
  const rSub2 = rFpN + 2, rK = rSub2 + 1, rM = rK + 1, rDk = rM + 1, rClsH = rDk + 2, c0 = rClsH + 1, cEnd = c0 + kV - 1, rChi = cEnd + 1;
  const rHit = rChi + 2, rCr = rHit + 1, rAtt = rCr + 1, rRes = rAtt + 1;
  const rSub3 = rRes + 2, rKsH = rSub3 + 1, a0 = rKsH + 1, aEnd = a0 + n - 1, rDm = aEnd + 1;
  const rD1 = rDm + 2, rD2 = rD1 + 1, rD3 = rD2 + 1, rD4 = rD3 + 1, rD5 = rD4 + 1;
  const rSub4 = rD5 + 2, rFin = rSub4 + 1;
  const Fc = `${hxA(a0, 4, 1)}:${hxA(aEnd, 4, 1)}`;   // kolom F(x)
  const FP = k => hxA(rFp0 + fpKeys.indexOf(k), 4, 1);
  const lgA = a => `ABS(${a})<0.000001`;
  // 4.1 parameter F(x)
  sub(rSub1, '4.1  Fungsi peluang kumulatif F(x) yang diuji');
  const bP = Math.abs(stG.cs) < 1e-6 ? 0 : 4 / stG.cs ** 2;
  const csUse = isP3 ? (d.log ? stG.logCs : stG.cs) : 0;
  const bV = Math.abs(csUse) < 1e-6 ? 0 : 4 / csUse ** 2, aV = bV ? (d.log ? stG.logStdSample : stG.std) / Math.sqrt(bV) : 0, cV = bV ? (d.log ? stG.logMean : stG.mean) - aV * bV : 0;
  const sgV = Math.sqrt(Math.log(1 + (stG.std / stG.mean) ** 2)), muV = Math.log(stG.mean) - sgV * sgV / 2;
  let YnG = 0, SnG = 1; if (isG && !SNI) { const t = gumbelYnSn(n); YnG = t[0]; SnG = t[1]; }
  const fdesc = isNor ? 'F(x) = Φ[(X − X̄) / S]' : isLN ? (SNI ? 'F(x) = Φ[(ln X − μ) / σ], μ dan σ dari momen X (konvensi tabel uji SNI)' : 'F(x) = Φ[(log X − log X̄) / S log X]')
    : isG ? (SNI ? 'F(x) = exp{−exp[−(K + 0,45) / 0,7797]},  K = (X − X̄) / S' : 'F(x) = exp{−exp[−(X − lokasi) / skala]}')
    : (SNI ? 'F(x) = P(Gamma(b); (X − c) / a), Gamma berorientasi positif (tanpa tanda γ)' : 'F(x) = fungsi gamma tak-lengkap menurut Cs (dengan tanda γ), α = 4 / Cs²') + (d.log ? ';  X diganti log X' : '');
  if (!fpKeys.length) { sh.c(rFp0, 1, fdesc, { sz: 9, fc: HXC.gray, bd: 'all' }); for (let c = 2; c <= lastC; c++) sh.c(rFp0, c, '', { bd: 'all' }); sh.m(rFp0, 1, lastC); }
  else {
    const defs = {
      sg: ['σ Log-Normal (momen X)', `SQRT(LN(1+(STDEV(${Xr})/AVERAGE(${Xr}))^2))`, sgV, NF.d5, 'σ = √ln(1 + Cv²), Cv = S / X̄ pada data X'],
      mu: ['μ Log-Normal (momen X)', `LN(AVERAGE(${Xr}))-${FP('sg')}^2/2`, muV, NF.d5, 'μ = ln X̄ − σ² / 2'],
      loc: ['Parameter lokasi Gumbel', `${mean}-${hxA(P.yn, vC, 1)}/${hxA(P.sn, vC, 1)}*${sd}`, stG.mean - YnG / SnG * stG.std, NF.d4, 'X̄ − (Yn / Sn)·S'],
      scl: ['Parameter skala Gumbel', `${sd}/${hxA(P.sn, vC, 1)}`, stG.std / SnG, NF.d4, 'S / Sn'],
      b: ['Parameter bentuk b', `IF(${lgA(csA)},0,4/${csA}^2)`, bV, NF.d4, 'b = 4 / Cs²'],
      a: ['Parameter skala a', `IF(${FP('b')}=0,0,${sd}/SQRT(${FP('b')}))`, aV, NF.d5, 'a = S / √b'],
      c: ['Parameter lokasi c', `IF(${FP('b')}=0,0,${mean}-${FP('a')}*${FP('b')})`, cV, NF.d5, 'c = rata-rata − a·b'],
      al: ['Parameter bentuk α', `IF(${lgA(csA)},0,4/${csA}^2)`, bV, NF.d4, 'α = 4 / Cs²']
    };
    fpKeys.forEach((k, i) => { const q = defs[k]; prm2(rFp0 + i, q[0], q[1], q[2], q[3], q[4]); });
  }
  // rumus F(x)
  const Fx = xr => {
    const xs = d.log ? `LOG10(${xr})` : xr;
    let f;
    if (isNor) f = `NORMSDIST((${xr}-${mean})/${sd})`;
    else if (isLN) f = SNI ? `IF(${xr}<=0,0,NORMSDIST((LN(${xr})-${FP('mu')})/${FP('sg')}))` : `IF(${xr}<=0,0,NORMSDIST((${xs}-${mean})/${sd}))`;
    else if (isG) f = SNI ? `EXP(-EXP(-(((${xr}-${mean})/${sd}+0.45)/0.7797)))` : `EXP(-EXP(-(${xr}-${FP('loc')})/${FP('scl')}))`;
    else if (SNI) f = `IF(${lgA(csA)},NORMSDIST((${xs}-${mean})/${sd}),IF((${xs}-${FP('c')})/${FP('a')}<=0,0,GAMMADIST((${xs}-${FP('c')})/${FP('a')},${FP('b')},1,TRUE)))`;
    else { const al = FP('al'), z = `((${xs}-${mean})/${sd})`; f = `IF(${lgA(csA)},NORMSDIST(${z}),IF(${csA}>0,IF(${al}+${z}*SQRT(${al})<=0,0,GAMMADIST(${al}+${z}*SQRT(${al}),${al},1,TRUE)),IF(${al}-${z}*SQRT(${al})<=0,1,1-GAMMADIST(${al}-${z}*SQRT(${al}),${al},1,TRUE))))`; }
    return d.log && !isLN ? `IF(${xr}<=0,0,${f})` : f;
  };
  // 4.2 Chi-kuadrat
  sub(rSub2, '4.2  Uji Chi-Kuadrat (kelas peluang-sama)');
  prm2(rK, 'Jumlah kelas  (k)', SNI ? null : `MAX(4,ROUND(1+3.322*LOG10(${nA2}),0))`, kV, NF.i, SNI ? 'k = 5 (SNI 2415:2026)' : 'Sturges: k = 1 + 3,322·log n, minimal 4');
  prm2(rM, 'Jumlah parameter  (m)', null, mV, NF.i, 'm = 2 (Normal, Log-Normal, Gumbel);  m = 3 (Pearson III, Log-Pearson III)');
  prm2(rDk, 'Derajat kebebasan  (Dk)', `MAX(1,${hxA(rK, 4, 1)}-${hxA(rM, 4, 1)}-1)`, dkV, NF.i, 'Dk = k − m − 1');
  ['Kelas', 'P bawah', 'P atas', 'Ei = n / k', 'Oi', '(Oi − Ei)² / Ei'].forEach((t, i) => sh.c(rClsH, 1 + i, t, HX.th)); sh.c(rClsH, 7, '', HX.th).c(rClsH, 8, '', HX.th); sh.m(rClsH, 6, 8); sh.h(rClsH, 30);
  const kA = hxA(rK, 4, 1);
  let chiSum = 0;
  for (let j = 1; j <= kV; j++) {
    const rr = c0 + j - 1, last = j === kV;
    const cnt = Fapp.filter(F => F !== null && Math.min(kV - 1, Math.max(0, Math.floor(F * kV))) === j - 1).length;
    const cc = (n / kV - cnt) ** 2 / (n / kV); chiSum += cc;
    sh.c(rr, 1, j, HX.tdc);
    sh.f(rr, 2, `(${hxA(rr, 1)}-1)/${kA}`, (j - 1) / kV, HX.tn(NF.d3)); sh.f(rr, 3, `${hxA(rr, 1)}/${kA}`, j / kV, HX.tn(NF.d3));
    sh.f(rr, 4, `${nA2}/${kA}`, n / kV, HX.tn(NF.d3));
    sh.f(rr, 5, last ? `COUNTIFS(${Fc},">="&${hxA(rr, 2)})` : `COUNTIFS(${Fc},">="&${hxA(rr, 2)},${Fc},"<"&${hxA(rr, 3)})`, cnt, HX.tn(NF.i));
    sh.f(rr, 6, `(${hxA(rr, 4)}-${hxA(rr, 5)})^2/${hxA(rr, 4)}`, cc, HX.tn(NF.d4)); sh.c(rr, 7, '', HX.td).c(rr, 8, '', HX.td); sh.m(rr, 6, 8);
  }
  sh.c(rChi, 1, 'Jumlah', HX.totl).c(rChi, 2, '', HX.totl).c(rChi, 3, '', HX.totl).m(rChi, 1, 3);
  sh.f(rChi, 4, `SUM(${hxA(c0, 4)}:${hxA(cEnd, 4)})`, n, HX.tot(NF.d3)); sh.f(rChi, 5, `SUM(${hxA(c0, 5)}:${hxA(cEnd, 5)})`, n, HX.tot(NF.i));
  sh.f(rChi, 6, `SUM(${hxA(c0, 6)}:${hxA(cEnd, 6)})`, chiSum, HX.tot(NF.d4)); sh.c(rChi, 7, '', HX.totl).c(rChi, 8, '', HX.totl); sh.m(rChi, 6, 8);
  const crit = +chiSquareCritical(dkV, 0.05).toFixed(3), chH = hxR('Lampiran', L.chi.hdr, 3, L.chi.hdr, 6), chD = hxR('Lampiran', L.chi.r1, 2, L.chi.r2, 2), chT = hxR('Lampiran', L.chi.r1, 3, L.chi.r2, 6);
  prm2(rHit, 'χ² hitung', hxA(rChi, 6, 1), chiSum, NF.d3, 'Σ (Oi − Ei)² / Ei', HX.key(NF.d3));
  prm2(rCr, 'χ² kritis  (α = 5 %)', `IF(${hxA(rDk, 4, 1)}<=30,INDEX(${chT},MATCH(${hxA(rDk, 4, 1)},${chD},0),MATCH(0.05,${chH},0)),CHIINV(0.05,${hxA(rDk, 4, 1)}))`, crit, NF.d3, 'Tabel L-5 Lampiran, menurut Dk');
  prm2(rAtt, 'Attained α', `CHIDIST(${hxA(rHit, 4, 1)},${hxA(rDk, 4, 1)})`, _incGammaPQ(dkV / 2, chiSum / 2)[1], '0.00%', 'Peluang terlampaui nilai χ² hitung', HX.tn('0.00%'));
  const okChi = chiSum <= crit;
  prm2(rRes, 'Kesimpulan χ²', `IF(${hxA(rHit, 4, 1)}<=${hxA(rCr, 4, 1)},"Diterima","Ditolak")`, okChi ? 'Diterima' : 'Ditolak', null, 'Diterima bila χ² hitung ≤ χ² kritis', { b: 1, bd: 'all', h: 'center', bg: HXC.head, fc: HXC.navy });
  // 4.3 Smirnov-Kolmogorov
  sub(rSub3, '4.3  Uji Smirnov-Kolmogorov');
  ['No', 'X terurut (mm)', 'P empiris  m / (n + 1)', 'P teoritis  F(x)', '| P empiris − F(x) |'].forEach((t, i) => sh.c(rKsH, 1 + i, t, HX.th)); for (let c = 6; c <= 8; c++) sh.c(rKsH, c, '', HX.th); sh.m(rKsH, 5, 8); sh.h(rKsH, 32);
  const xcache = []; let dmax = 0;
  for (let i = 0; i < n; i++) {
    const rr = a0 + i, pe = (i + 1) / (n + 1), F = Fapp[i];
    sh.c(rr, 1, i + 1, HX.tdc);
    sh.f(rr, 2, `SMALL(${Xr},${hxA(rr, 1)})`, sortedX[i], HX.tn(NF.d2));
    sh.f(rr, 3, `${hxA(rr, 1)}/(${nA2}+1)`, pe, HX.tn(NF.d4));
    sh.f(rr, 4, `IFERROR(${Fx(hxA(rr, 2))},"")`, F === null ? '' : F, HX.tn(NF.d4));
    const dd = F === null ? '' : Math.abs(pe - F); if (dd !== '' && dd > dmax) dmax = dd;
    sh.f(rr, 5, `IF(${hxA(rr, 4)}="","",ABS(${hxA(rr, 3)}-${hxA(rr, 4)}))`, dd, HX.tn(NF.d4)); sh.c(rr, 6, '', HX.td).c(rr, 7, '', HX.td).c(rr, 8, '', HX.td); sh.m(rr, 5, 8);
  }
  const hasF = Fapp.some(v => v !== null);
  sh.c(rDm, 1, 'D maks', HX.totl).c(rDm, 2, '', HX.totl).c(rDm, 3, '', HX.totl).c(rDm, 4, '', HX.totl).m(rDm, 1, 4);
  sh.f(rDm, 5, `IF(COUNT(${hxA(a0, 5, 1)}:${hxA(aEnd, 5, 1)})=0,"",MAX(${hxA(a0, 5, 1)}:${hxA(aEnd, 5, 1)}))`, hasF ? dmax : '', HX.tot(NF.d4)); sh.c(rDm, 6, '', HX.totl).c(rDm, 7, '', HX.totl).c(rDm, 8, '', HX.totl); sh.m(rDm, 5, 8);
  const DmA = hxA(rDm, 5, 1);
  const kc = a => SNI ? ksCriticalSNI(n, a) : ksCritical(n, a);
  const iRowV = Math.min(Math.max([5, 10, 15, 20, 25, 30, 35, 40, 45, 50].filter(v => v <= n).length, 1), 9);
  prm2(rD1, 'Jumlah data  (n)', nA2, n, NF.i, 'Banyak data', HX.tn(NF.i));
  const lamF = `(SQRT(${nA2})+0.12+0.11/SQRT(${nA2}))*${DmA}`;
  const kcF = a => hxKsCritF(a, nA2, `MIN(IFERROR(MATCH(${nA2},${hxR('Lampiran', L.ks.r1, 2, L.ks.r2, 2)},1),1),9)`, L, SNI);
  prm2(rD2, 'D kritis  (α = 5 %)', kcF(0.05), kc(0.05), NF.d4, SNI ? 'Tabel L-6 Lampiran (SNI), interpolasi menurut n' : 'Tabel L-7 Lampiran (Massey), n ≤ 50', HX.tn(NF.d4));
  prm2(rD3, 'D kritis  (α = 1 %  /  10 %)', null, '', NF.d4, '', null);
  // dua nilai pada satu baris: sel D = 1 %, sel E-H = 10 %
  sh.c(rD3, 1, 'D kritis  α = 1 %', HX.lab); sh.c(rD3, 2, '', HX.lab).c(rD3, 3, '', HX.lab); sh.m(rD3, 1, 3);
  sh.f(rD3, 4, kcF(0.01), kc(0.01), HX.tn(NF.d4)); sh.c(rD3, 5, 'Tabel L-6 / Stephens menurut metode', { sz: 9, fc: HXC.gray, bd: 'all' }); for (let c = 6; c <= 8; c++) sh.c(rD3, c, '', { bd: 'all' }); sh.m(rD3, 5, 8);
  sh.c(rD4, 1, 'D kritis  α = 10 %', HX.lab); sh.c(rD4, 2, '', HX.lab).c(rD4, 3, '', HX.lab); sh.m(rD4, 1, 3);
  sh.f(rD4, 4, kcF(0.10), kc(0.10), HX.tn(NF.d4)); sh.c(rD4, 5, '', { bd: 'all' }); for (let c = 6; c <= 8; c++) sh.c(rD4, c, '', { bd: 'all' }); sh.m(rD4, 5, 8);
  const okKs = hasF && dmax <= kc(0.05);
  sh.c(rD5, 1, 'Kesimpulan Smirnov-Kolmogorov', HX.lab); sh.c(rD5, 2, '', HX.lab).c(rD5, 3, '', HX.lab); sh.m(rD5, 1, 3);
  sh.f(rD5, 4, `IF(${DmA}="","—",IF(${DmA}<=${hxA(rD2, 4, 1)},"Diterima","Ditolak"))`, !hasF ? '—' : okKs ? 'Diterima' : 'Ditolak', { b: 1, bd: 'all', h: 'center', bg: HXC.head, fc: HXC.navy });
  sh.c(rD5, 5, 'Diterima bila D maks ≤ D kritis (α = 5 %)', { sz: 9, fc: HXC.gray, bd: 'all' }); for (let c = 6; c <= 8; c++) sh.c(rD5, c, '', { bd: 'all' }); sh.m(rD5, 5, 8);
  // 4.4 kesimpulan gabungan
  sub(rSub4, '4.4  Kesimpulan uji kecocokan (α = 5 %)');
  const bothOk = okChi && okKs;
  sh.c(rFin, 1, 'Kecocokan distribusi', HX.lab); sh.c(rFin, 2, '', HX.lab).c(rFin, 3, '', HX.lab); sh.m(rFin, 1, 3);
  sh.f(rFin, 4, `IF(AND(${hxA(rRes, 4, 1)}="Diterima",${hxA(rD5, 4, 1)}="Diterima"),"Diterima","Ditolak")`, bothOk ? 'Diterima' : 'Ditolak', { b: 1, bd: 'all', h: 'center', bg: HXC.warn, fc: HXC.navy });
  sh.c(rFin, 5, 'Diterima bila lolos kedua uji (χ² dan Smirnov-Kolmogorov)', { sz: 9, fc: HXC.gray, bd: 'all' }); for (let c = 6; c <= 8; c++) sh.c(rFin, c, '', { bd: 'all' }); sh.m(rFin, 5, 8);
  return {
    sheet: sh, info: { d, xtCol: colXT, xtRows, xtVal, k: hxA(rK, 4), dk: hxA(rDk, 4), chi: hxA(rHit, 4), crit: hxA(rCr, 4), res: hxA(rRes, 4), chiV: chiSum, critV: crit, kV, dkV, ok: okChi, stat: st, gUse,
      att: hxA(rAtt, 4), attV: _incGammaPQ(dkV / 2, chiSum / 2)[1], dm: hxA(rDm, 5), dmV: hasF ? dmax : '', dcr: hxA(rD2, 4), dcrV: kc(0.05), ksRes: hxA(rD5, 4), ksOk: okKs, ksHas: hasF, fin: hxA(rFin, 4), finOk: bothOk }
  };
}
