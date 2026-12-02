(() => {
'use strict';
const root=document.getElementById('portfolio-direction');
const state={report:'0920',sensor:'04',language:document.documentElement.lang};
    const eventTimes=['09:19:33','09:19:43','09:19:53','09:20:03','09:20:12','09:20:22','09:20:32','09:20:42','09:20:52','09:21:02','09:21:12','09:21:22','09:21:32'];
    const eventSeconds=[0,10,20,30,39,49,59,69,79,89,99,109,119];
    const sensorData={
      '01':{name:'TP2',ko:'압축기 압력',en:'Compressor pressure',unit:'bar',range:[-.02,-.01],domain:[-.025,-.005],ticks:[-.025,-.02,-.015,-.01,-.005],values:[-.014,-.012,-.012,-.014,-.012,-.012,-.012,-.012,-.01,-.012,-.012,-.012,-.012],medians:[-.014,-.014,-.014,-.014,-.014,-.014,-.014,-.014,-.014,-.014,-.012,-.012,-.012]},
      '02':{name:'Motor_current',ko:'모터 전류',en:'Motor current',unit:'A',range:[.04,3.945],domain:[-.5,4.5],ticks:[0,1,2,3,4],values:[3.825,3.8125,3.78,3.7925,3.7575,3.7475,3.7675,3.79,3.77,3.7525,3.7725,3.7325,3.69],medians:[3.8225,3.8225,3.8225,3.8225,3.8175,3.8175,3.8175,3.8175,3.8175,3.8175,3.8175,3.8175,3.8175]},
      '03':{name:'Oil_temperature',ko:'오일 온도',en:'Oil temperature',unit:'°C',range:[51.2,70.575],domain:[45,75],ticks:[45,55,65,75],values:[70.15,69.6,69.35,69.05,68.95,68.75,68.425,68.2,67.85,67.625,67.325,67.1,67.05],medians:[69.4875,69.4875,69.4875,69.4875,67.75,67.75,67.75,67.75,67.75,67.75,66.65,66.65,66.65]},
      '04':{name:'DV_pressure',ko:'건조탑 공기 배출 시 압력 강하',en:'Dryer exhaust pressure drop',unit:'bar',range:[-.028,-.02],domain:[-.030,-.016],ticks:[-.028,-.024,-.020,-.016],values:[-.02,-.02,-.02,-.02,-.018,-.018,-.02,-.02,-.02,-.02,-.02,-.022,-.018],medians:[-.024,-.024,-.024,-.024,-.024,-.024,-.024,-.024,-.024,-.024,-.024,-.024,-.024]}
    };
    const metroReports={'0920':{time:'09:20',score:84.24,count:3,last:'09:19:53',window:'08:50–09:20',seconds:20},'0950':{time:'09:50',score:64.69,count:13,last:'09:49:57',window:'09:20–09:50',seconds:119}};
    const formatValue=v=>String(Number(v.toFixed(4)));
    const isOutside=(v,s)=>v<s.range[0]-1e-9||v>s.range[1]+1e-9;
    function renderMetro(){
      const r=metroReports[state.report], en=state.language==='en', later=state.report==='0950';
      const selected=sensorData[state.sensor]?state.sensor:'04';
      root.querySelectorAll('[data-report]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.report===state.report)));
      root.querySelector('#p-report-label').textContent=r.time+' REPORT';
      root.querySelector('#p-duration-value').innerHTML=later?(en?'1<span>m</span> 59<span>s</span>':'1<span>분</span> 59<span>초</span>'):(en?'20<span>sec</span>':'20<span>초</span>');
      root.querySelector('#m-event-state').textContent=later?(en?'Ended below 80':'80점 미만으로 종료'):(en?'Ongoing at last observation':'마지막 관측까지 지속');
      root.querySelector('#m-event-window').textContent='09:19:33 — '+eventTimes[r.count-1];
      root.querySelector('#m-observed-count').textContent=en?r.count+' sensor observations':'센서 관측 '+r.count+'건';
      root.querySelector('#m-raw-score').textContent=r.score.toFixed(2);
      root.querySelector('#m-adjusted-score').textContent=r.score.toFixed(2);
      root.querySelector('#m-report-window').textContent=r.window;
      root.querySelector('#m-latest-time').textContent=r.last;
      root.querySelector('#m-duration-explainer').innerHTML=later?(en?'Visible in this report: <b>1m 32s</b> (09:20:00–09:21:32). Including the earlier segment, cumulative duration is <b>1m 59s</b>.':'이 보고서 안에 표시되는 구간은 <b>1분 32초</b> (09:20:00–09:21:32). 이전부터 이어진 구간을 포함하면 누적 <b>1분 59초</b>입니다.'):(en?'At 09:20, three observations through 09:19:53 establish <b>20 seconds</b> of persistence.':'09:20 보고서는 09:19:53까지의 관측 3건으로 <b>20초</b> 지속을 확인했습니다.');
      root.querySelector('#p-sensor-caption').textContent=en?r.time+' report · Selected event observations through '+eventTimes[r.count-1]:r.time+' 보고서 기준 · 선택한 이벤트의 '+eventTimes[r.count-1]+'까지 관측';
      root.querySelectorAll('[data-sensor]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sensor===selected)));
      Object.entries(sensorData).forEach(([id,s])=>{
        const count=s.values.slice(0,r.count).filter(v=>isOutside(v,s)).length;
        root.querySelector('#m-reading-'+id).textContent=formatValue(s.values[r.count-1]);
        const label=root.querySelector('#m-outlier-'+id);
        label.textContent=en?count+'/'+r.count+' outside range':'기준 이탈 '+count+'/'+r.count+'건';
        label.classList.toggle('m-has-outlier',count>0);
      });
      const s=sensorData[selected],count=s.values.slice(0,r.count).filter(v=>isOutside(v,s)).length;
      root.querySelector('#m-chart-title').textContent=s.name+' · '+s.unit;
      root.querySelector('#m-chart-range').textContent=(en?'Reference range ':'기준 범위 ')+formatValue(s.range[0])+' ~ '+formatValue(s.range[1])+' '+s.unit+' · COMP/DV 1/0';
      const result=root.querySelector('#m-chart-result');
      result.classList.toggle('m-has-outlier',count>0);
      result.textContent=count?(en?'3 of 13 observations exceed the reference upper bound by 0.002 bar. These are evidence to investigate, not a confirmed fault.':'13건 중 3건이 기준 상한을 0.002 bar 초과했습니다. 추가 조사할 센서 근거이며 고장 원인 확정은 아닙니다.'):(en?'All '+r.count+' observations are within the fixed reference range.':'확인된 '+r.count+'건 모두 고정 기준 범위 안에 있습니다.');
      root.querySelector('#m-values-body').innerHTML=s.values.slice(0,r.count).map((v,i)=>'<tr><td>'+eventTimes[i]+'</td><td>'+formatValue(v)+'</td><td>'+formatValue(s.medians[i])+'</td><td class="'+(isOutside(v,s)?'m-outlier-cell':'')+'">'+(isOutside(v,s)?(en?'Above range':'상한 초과'):(en?'In range':'범위 안'))+'</td></tr>').join('');
      drawEvidence();
    }
    function drawEvidence(){
      if(!document.getElementById('p-metro'))return;
      const plot=root.querySelector('#m-chart-plot'), r=metroReports[state.report], s=sensorData[state.sensor]||sensorData['04'], en=state.language==='en';
      const w=Math.max(180,Math.floor(plot.clientWidth||650)),h=224,left=52,right=14,top=15,bottom=37,pw=w-left-right,ph=h-top-bottom;
      const x=t=>left+pw*t/119,y=v=>top+ph*(s.domain[1]-v)/(s.domain[1]-s.domain[0]);
      const points=values=>values.slice(0,r.count).map((v,i)=>x(eventSeconds[i]).toFixed(2)+','+y(v).toFixed(2)).join(' ');
      let out='<svg class="m-chart-svg" xmlns="http://www.w3.org/2000/svg" width="100%" height="224" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+s.name+', '+r.time+', '+r.count+(en?' observations':'건 관측')+'"><title>'+s.name+' · '+r.time+'</title>';
      out+='<rect x="'+left+'" y="'+y(s.range[1])+'" width="'+pw+'" height="'+(y(s.range[0])-y(s.range[1]))+'" fill="var(--m-band)" pointer-events="none"/>';
      s.ticks.forEach(v=>{out+='<line x1="'+left+'" x2="'+(w-right)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="var(--p-line)" stroke-width="1" pointer-events="none"/><text x="'+(left-8)+'" y="'+(y(v)+4)+'" text-anchor="end" fill="currentColor" font-size="12">'+formatValue(v)+'</text>';});
      if(r.count===3){
        const cut=x(20),labelX=cut+(w-right-cut)/2;
        out+='<rect x="'+cut+'" y="'+top+'" width="'+(w-right-cut)+'" height="'+ph+'" fill="var(--p-paper)" opacity=".77" pointer-events="none"/><line x1="'+cut+'" x2="'+cut+'" y1="'+top+'" y2="'+(top+ph)+'" stroke="var(--p-muted)" stroke-width="1" stroke-dasharray="3 4"/><text x="'+labelX+'" y="'+(top+ph/2-5)+'" text-anchor="middle" fill="currentColor" font-size="12">'+(en?'Not yet observed':'이 보고서에서')+'</text><text x="'+labelX+'" y="'+(top+ph/2+14)+'" text-anchor="middle" fill="currentColor" font-size="12">'+(en?'in this report':'아직 관측되지 않은 구간')+'</text>';
      }
      out+='<polyline points="'+points(s.medians)+'" fill="none" stroke="var(--m-purple)" stroke-width="1.7" stroke-dasharray="5 4" pointer-events="none"/><polyline points="'+points(s.values)+'" fill="none" stroke="var(--m-teal)" stroke-width="2.2" pointer-events="none"/>';
      s.values.slice(0,r.count).forEach((v,i)=>{
        const outside=isOutside(v,s),label=eventTimes[i]+' · '+formatValue(v)+' '+s.unit+' · '+(en?'Median ':'중앙값 ')+formatValue(s.medians[i])+(outside?(en?' · Above reference range':' · 기준 상한 초과'):'');
        out+='<circle cx="'+x(eventSeconds[i])+'" cy="'+y(v)+'" r="'+(outside?5:3.5)+'" fill="'+(outside?'var(--m-red)':'var(--m-teal)')+'" data-tooltip="'+label+'"><title>'+label+'</title></circle>';
      });
      const ticks=w<430?[0,119]:[0,59,119];
      ticks.forEach(t=>{const label=t===0?'09:19:33':t===59?'09:20:32':'09:21:32';out+='<text x="'+x(t)+'" y="'+(h-12)+'" text-anchor="'+(t===0?'start':t===119?'end':'middle')+'" fill="currentColor" font-size="12">'+label+'</text>';});
      out+='</svg>';plot.innerHTML=out;
    }

root.addEventListener('click', event => {
  const button=event.target.closest('button');
  if(!button)return;
  if(button.dataset.report && metroReports[button.dataset.report])state.report=button.dataset.report;
  else if(button.dataset.sensor && sensorData[button.dataset.sensor])state.sensor=button.dataset.sensor;
  else return;
  renderMetro();
});
document.addEventListener('portfolio:language', event => {state.language=event.detail;renderMetro();});
if(typeof ResizeObserver!=='undefined'){
  let lastWidth=0;
  new ResizeObserver(entries=>{const width=entries[0].contentRect.width;if(width>0&&width!==lastWidth){lastWidth=width;drawEvidence();}}).observe(root.querySelector('#m-chart-plot'));
}
renderMetro();
})();
