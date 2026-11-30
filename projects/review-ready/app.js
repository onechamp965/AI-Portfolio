const categories={"동작 확인":["정상 흐름과 경계값을 확인했나요?","실패·재시도 흐름이 정의됐나요?","기존 동작과의 호환성을 살폈나요?"],"안전성":["입력값 검증과 권한 확인이 있나요?","민감한 값이나 오류 정보가 노출되지 않나요?"],"유지보수":["이름과 책임이 분명한가요?","테스트 또는 재현 절차가 있나요?","문서와 관찰 가능성을 갱신했나요?"]};
const $=s=>document.querySelector(s);
const checks=Object.entries(categories).flatMap(([group,items])=>items.map(text=>({group,text})));
let saved;try{saved=JSON.parse(localStorage.getItem('review-ready-v1')||'{}')}catch{saved={}}
$('#title').value=saved.title||'';$('#diff').value=saved.diff||'';$('#notes').value=saved.notes||'';
const list=$('#checks');
for(const c of checks){const label=document.createElement('label');label.className='check';const box=document.createElement('input');box.type='checkbox';box.checked=!!saved.checked?.[c.text];box.addEventListener('change',refresh);const span=document.createElement('span');const small=document.createElement('small');small.textContent=c.group;span.append(small,document.createTextNode(c.text));label.append(box,span);list.append(label)}
function refresh(){const checked=Object.fromEntries([...list.querySelectorAll('input')].map((x,i)=>[checks[i].text,x.checked]));$('#progress').textContent=`${Object.values(checked).filter(Boolean).length}/${checks.length}`;try{localStorage.setItem('review-ready-v1',JSON.stringify({title:$('#title').value,diff:$('#diff').value,notes:$('#notes').value,checked}))}catch{$('#progress').title='저장 공간을 사용할 수 없습니다.'}}
document.querySelectorAll('textarea,input:not([type=checkbox])').forEach(x=>x.addEventListener('input',refresh));
$('#sample').onclick=()=>{$('#title').value='세션 만료 후 보호된 화면 접근 차단';$('#diff').value=`auth/session.ts — 만료 토큰 재사용 시 401 처리\nrouter/guard.ts — 보호된 경로 진입 전 세션 확인` ;$('#notes').value=`세션이 만료된 상태에서 저장된 URL로 재진입하는 경우를 확인해 주실 수 있나요?\n현재 가드가 실패하면 로그인 화면으로 이동하고, 원래 경로는 유지하도록 제안합니다.`;refresh()};
$('#clear').onclick=()=>{if(!confirm('현재 초안과 체크 상태를 지울까요?'))return;$('#title').value='';$('#diff').value='';$('#notes').value='';list.querySelectorAll('input').forEach(x=>x.checked=false);refresh()};
const output=()=>`# ${$('#title').value||'코드 리뷰'}\n\n## 변경 내용\n${$('#diff').value||'(메모 없음)'}\n\n## 리뷰 코멘트\n${$('#notes').value||'(코멘트 없음)'}`;
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(output());$('#copy').textContent='복사 완료 ✓';setTimeout(()=>$('#copy').textContent='리뷰 복사',1800)}catch{$('#notes').focus();alert('클립보드 권한이 없어 코멘트 영역에서 직접 복사해주세요.')}};
$('#download').onclick=()=>{const url=URL.createObjectURL(new Blob([output()],{type:'text/markdown'}));const a=document.createElement('a');a.href=url;a.download='review-notes.md';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
refresh();
