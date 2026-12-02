(() => {
  'use strict';
  const root = document.getElementById('portfolio-direction');
  if (!root) return;
  const technologies = {
    harness: { name: 'Harness Syslog', href: '/projects/harness-syslog/#harness',
      ko: '로그 조회·매뉴얼 검색·보고서 검증을 연결합니다. 동일 오류 3회와 전후 로그 18건을 매뉴얼 근거로 추적했습니다.',
      en: 'Connect log queries, manual retrieval, and report validation. Three occurrences and 18 context logs are traceable to manual evidence.' },
    kd: { name: 'Bearing KD', href: '/projects/bearing-kd/#distillation',
      ko: '교사 출력으로 학생 분류 헤드를 학습합니다. v3 베어링 분리 정확도 64.6%이며, 미검출 베어링과 비교 실험의 한계도 공개합니다.',
      en: 'Train the student classification head from teacher outputs. The v3 bearing holdout reached 64.6%; missed bearings and comparison limits are documented.' },
    lora: { name: 'Bearing KD', href: '/projects/bearing-kd/#lora',
      ko: '교사 MOMENT Base의 q·v에 LoRA를 적용했습니다. 학습 문제를 수정한 뒤 B 행렬 24/24개의 갱신을 확인했습니다.',
      en: 'Apply LoRA to the teacher MOMENT Base q/v modules. After fixing a training issue, all 24 B matrices were confirmed to update.' },
    onnx: { name: 'Bearing KD', href: '/projects/bearing-kd/#onnx',
      ko: 'ONNX 변환 후 Mac–Pi 예측 56/56 일치와 Raspberry Pi 5의 311 ms/윈도우 실행을 확인했습니다.',
      en: 'After ONNX export, verified 56/56 matching Mac–Pi predictions and 311 ms per window on Raspberry Pi 5.' },
    timeseries: { name: 'MetroPT-3', href: '/projects/metropt-3/',
      ko: 'CNN 이상점수·COMP 보정·지속시간을 보고서로 연결합니다. 같은 이벤트의 20초·1분 59초 기록과 네 센서 근거를 비교합니다.',
      en: 'Connect CNN scores, COMP adjustment, and event duration to reports. Compare the same event at 20 seconds and 1m 59s, with four sensor traces.' },
    rl: { name: 'MetaDrive', href: '/projects/metadrive/#evaluation',
      ko: 'SAC 학습과 시나리오 기반 앙상블을 평가했습니다. 4맵 × 5시드 × 5회 조건의 성공률 79%를 맵별 결과와 함께 확인합니다.',
      en: 'Evaluate SAC training and scenario-based ensembles. Inspect the 79% success rate across four maps × five seeds × five episodes, with results by map.' }
  };
  let language = 'ko';
  let selectedTechnology = 'harness';
  const storedKorean = new WeakMap();
  const requestedLanguage = new URLSearchParams(location.search).get('lang');
  if (requestedLanguage === 'ko' || requestedLanguage === 'en') language = requestedLanguage;
  else {
    try { if (localStorage.getItem('portfolio-language') === 'en') language = 'en'; } catch (_) { /* Storage is optional. */ }
  }

  function renderTechnology() {
    const copy = document.getElementById('p-skill-copy');
    const open = document.getElementById('p-skill-open');
    if (!copy || !open) return;
    const technology = technologies[selectedTechnology];
    const name = document.createElement('b');
    name.textContent = technology.name;
    copy.replaceChildren(name, document.createTextNode(' · ' + technology[language]));
    open.href = technology.href;
    root.querySelectorAll('[data-tech]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.tech === selectedTechnology));
    });
  }

  function applyLanguage(next, persist = false) {
    language = next;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-en]').forEach(element => {
      if (!storedKorean.has(element)) storedKorean.set(element, element.innerHTML);
      element.innerHTML = language === 'en' ? element.dataset.en : storedKorean.get(element);
    });
    root.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
    if (persist) {
      try { localStorage.setItem('portfolio-language', language); } catch (_) { /* Browsing still works without storage. */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      history.replaceState(null, '', url);
    }
    renderTechnology();
    document.dispatchEvent(new CustomEvent('portfolio:language', { detail: language }));
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.language === 'ko' || button.dataset.language === 'en') applyLanguage(button.dataset.language, true);
    else if (technologies[button.dataset.tech]) {
      selectedTechnology = button.dataset.tech;
      renderTechnology();
    }
  });
  applyLanguage(language);
})();
