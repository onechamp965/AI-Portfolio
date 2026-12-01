const input=document.querySelector('#specInput');
const count=document.querySelector('#charCount');
const results=document.querySelector('#results');
const empty=document.querySelector('#emptyState');
const exportButton=document.querySelector('#exportButton');
const toast=document.querySelector('#toast');
const STORAGE_KEY='spec-gap:draft:v1';
const sample=`# 프로필 사진 변경

사용자는 프로필 사진을 변경할 수 있다. 사진을 업로드하면 빠르게 저장하고 프로필 화면에 보여준다. 로그인한 사용자만 사용할 수 있고, 사진은 안전하게 보관한다. 저장이 실패하면 오류를 표시한다. 모바일에서도 잘 동작해야 한다.

프로필 사진은 최대 5MB까지 허용한다. 큰 사진은 업로드할 수 없다. 사용자는 업로드 후 사진을 삭제할 수 있다. 기본 프로필 사진은 삭제할 수 없다.`;
const lexicons=[
 {key:'ambiguous',title:'모호해서 기준이 필요한 표현',patterns:[/빠르게|간단히|쉽게|잘 동작|적절히|안전하게|최대한|필요한 경우|가능하면|편리하게|사용하기 쉽게|원활하게|즉시/g],severity:'medium',why:'측정 가능한 완료 기준이 없어 담당자마다 다르게 해석할 수 있습니다.',ask:'수치, 허용 범위, 또는 사용자가 확인할 수 있는 완료 조건을 정했나요?'},
 {key:'empty',title:'빈 상태와 첫 사용 흐름',patterns:[/목록|검색|결과|파일|사진|메시지|댓글|알림|저장/g],severity:'low',why:'기능의 핵심 대상은 언급되지만 데이터가 없을 때 화면과 행동이 정의되지 않았습니다.',ask:'첫 사용 또는 결과가 0개인 경우 안내 문구와 다음 행동이 정해져 있나요?',when:'empty'},
 {key:'failure',title:'오류 이후 복구 흐름',patterns:[/저장|업로드|요청|결제|전송|연결|삭제|변경|불러오|로그인/g],severity:'medium',why:'성공 흐름은 있지만 실패했을 때 재시도, 입력 보존, 복구 방법이 빠졌을 수 있습니다.',ask:'실패 시 사용자의 입력은 보존되나요? 재시도나 문의 경로가 있나요?',when:'failure'},
 {key:'permission',title:'권한과 소유 범위',patterns:[/사용자|프로필|계정|문서|게시물|파일|팀|관리자|작성자/g],severity:'medium',why:'누가 어떤 대상에 접근하거나 수정할 수 있는지 역할 범위가 불분명할 수 있습니다.',ask:'본인·다른 사용자·관리자 각각의 조회와 수정 권한이 정의됐나요?',when:'permission'},
 {key:'persistence',title:'저장과 상태 유지',patterns:[/저장|변경|수정|업로드|작성|선택|설정/g],severity:'low',why:'변경 후 새로고침, 재접속, 다른 기기에서 상태를 어떻게 유지하는지 확인이 필요합니다.',ask:'저장 시점, 지속 기간, 다른 화면에서 반영되는 기준을 정했나요?',when:'persistence'},
 {key:'limit',title:'입력 형식과 한도',patterns:[/업로드|입력|사진|파일|이름|검색어|메시지|댓글|주소/g],severity:'low',why:'입력 대상이 있지만 형식, 길이, 크기, 개수 제한 중 일부가 빠졌을 수 있습니다.',ask:'허용 형식과 최소·최대 길이 또는 크기, 초과 시 안내가 정해져 있나요?',when:'limit'},
 {key:'loading',title:'처리 중 상태와 중복 행동',patterns:[/저장|업로드|요청|검색|불러오|전송|결제/g],severity:'low',why:'비동기 작업 도중 사용자가 진행 상태를 알거나 중복 실행을 막을 수 있는지 확인이 필요합니다.',ask:'처리 중 표시, 버튼 잠금, 중복 요청 방지 기준이 있나요?',when:'loading'},
 {key:'accessibility',title:'접근성 기준',patterns:[/화면|버튼|선택|입력|색상|아이콘|이미지|모바일/g],severity:'low',why:'시각·키보드·보조 기술 환경에서 같은 작업을 수행할 조건이 빠져 있을 수 있습니다.',ask:'키보드 조작, 레이블, 대체 텍스트, 상태의 비색상 표현을 확인했나요?',when:'accessibility'}
];
const opposites=[
 [/로그인(?:이|을)?\s*(?:필요|해야|한 사용자만)/i,/로그인\s*없이/i,'로그인 필요 여부가 서로 다르게 쓰였습니다.'],
 [/삭제(?:할 수 있다|가능|한다)/i,/삭제(?:할 수 없다|불가|하지 않는다)/i,'삭제 가능 여부가 서로 다르게 쓰였습니다.'],
 [/필수(?:로| 항목| 입력)/i,/선택(?:으로| 항목| 입력)/i,'입력 필수 여부가 충돌할 수 있습니다.'],
 [/공개(?:한다|로| 가능)/i,/비공개(?:한다|로| 유지)/i,'공개 범위가 서로 다르게 쓰였습니다.'],
 [/자동(?:으로)? 저장/i,/저장하지 않|수동 저장/i,'저장 방식에 상충하는 표현이 있습니다.'],
 [/최대\s*\d+\s*(?:mb|gb|개|자|회)/i,/제한(?:이)?\s*없/i,'입력 제한 기준이 서로 다를 수 있습니다.']
];
let lastFindings=[];
function linesOf(text){return text.split(/\r?\n/).map((text,i)=>({text:text.trim(),line:i+1})).filter(x=>x.text&&!/^#{1,6}\s/.test(x.text)&&!/^[-*]\s*$/.test(x.text))}
function hasAny(text,terms){return terms.some(term=>text.includes(term))}
function makeFinding(title,severity,why,ask,evidence,line){return{title,severity,why,ask,evidence,line}}
function excerpt(text,patterns){const sentences=text.split(/(?<=[.!?。！？])\s+/);for(const sentence of sentences){if(patterns.some(p=>{p.lastIndex=0;return p.test(sentence)}))return sentence.trim()}return text.length>150?`${text.slice(0,147)}…`:text}
function analyze(text){
 const lines=linesOf(text);const findings=[];const plain=lines.map(x=>x.text).join(' ');
 if(lines.length<2)findings.push(makeFinding('사용자와 목표가 구체적인가요?','medium','문서가 짧아 누가 어떤 상황에서 무엇을 하려는지 파악하기 어렵습니다.','사용자, 시작 조건, 기대 결과를 한 문장씩 적었나요?',lines[0]?.text||'입력된 문장 없음',lines[0]?.line||1));
 const matchedAmbiguous=[];
 for(const item of lexicons){
   if(item.when==='empty'&&hasAny(plain,['없을 때','0개','비어 있','첫 사용','빈 상태','결과 없음','아무것도 없']))continue;
   if(item.when==='failure'&&hasAny(plain,['실패하면','오류가 발생','오류 시','실패 시','재시도','오류를 표시']))continue;
   if(item.when==='permission'&&hasAny(plain,['권한','본인만','소유자','작성자만','관리자만','접근할 수']))continue;
   if(item.when==='persistence'&&hasAny(plain,['새로고침','재접속','유지한다','브라우저에 저장','저장 후','저장하면']))continue;
   if(item.when==='limit'&&hasAny(plain,['최대','최소','제한','mb','gb','자까지','개까지','형식']))continue;
   if(item.when==='loading'&&hasAny(plain,['처리 중','진행 상태','중복 요청','버튼을 비활성','로딩']))continue;
   if(item.when==='accessibility'&&hasAny(plain,['키보드','스크린 리더','대체 텍스트','접근성','레이블','명도 대비']))continue;
   let candidate;
   for(const row of lines){if(item.patterns.some(p=>{p.lastIndex=0;return p.test(row.text)})){candidate=row;break}}
   if(!candidate)continue;
   if(item.key==='ambiguous'){for(const row of lines){const hits=row.text.match(item.patterns[0]);if(hits)matchedAmbiguous.push({row,term:hits[0]})}continue}
   findings.push(makeFinding(item.title,item.severity,item.why,item.ask,excerpt(candidate.text,item.patterns),candidate.line));
 }
 for(const hit of matchedAmbiguous.slice(0,3))findings.push(makeFinding(`기준이 모호한 표현: “${hit.term}”`,'medium','이 표현만으로는 결과를 객관적으로 확인하기 어렵습니다.','무엇이 충족되면 완료인지 숫자나 관찰 가능한 결과로 바꿔 적을 수 있나요?',excerpt(hit.row.text,[new RegExp(hit.term)]),hit.row.line));
 for(const [a,b,message] of opposites){const left=lines.find(x=>a.test(x.text));const right=lines.find(x=>b.test(x.text));if(left&&right&&left.line!==right.line)findings.push(makeFinding('문장 간 충돌 확인','high',message,'두 문장 중 어떤 정책이 맞는지 정하고 문서 전체에 같은 기준을 적용했나요?',`${left.text} ↔ ${right.text}`,`${left.line}, ${right.line}행`))}
 const termCount=(plain.match(/(?:기능|사용자|화면|시스템|서비스|데이터|요청|관리자|앱|웹)/g)||[]).length;
 if(termCount&& !hasAny(plain,['수용 기준','완료 조건','성공 기준','기대 결과','표시한다','보여준다','저장한다','이동한다']))findings.push(makeFinding('검증 가능한 완료 조건','medium','기능 의도는 있지만 완료 여부를 확인할 관찰 가능한 결과가 부족할 수 있습니다.','정상 흐름에서 시스템이 보여주거나 저장해야 할 결과를 명시했나요?',lines[0]?.text||'문서 전체',lines[0]?.line||1));
 const unique=[];const seen=new Set();for(const f of findings){const k=f.title+'|'+f.line;if(!seen.has(k)){unique.push(f);seen.add(k)}}
 return unique.sort((a,b)=>({high:0,medium:1,low:2}[a.severity]-({high:0,medium:1,low:2}[b.severity]))||a.line-b.line).slice(0,12);
}
function escapeHtml(value){return value.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function show(){count.textContent=`${input.value.length.toLocaleString('ko-KR')} / 16,000자`;try{localStorage.setItem(STORAGE_KEY,input.value)}catch{}}
function render(){const text=input.value.trim();if(!text){notify('검토할 요구사항을 입력해 주세요.');input.focus();return}lastFindings=analyze(text);empty.hidden=true;results.hidden=false;exportButton.disabled=false;
 if(!lastFindings.length){results.innerHTML='<div class="all-clear"><b>현재 규칙에서 눈에 띄는 검토 패턴을 찾지 못했습니다.</b><small>누락이 없다는 뜻은 아닙니다. 실제 사용자 흐름과 예외 상황을 별도로 확인해 주세요.</small></div>';return}
 const sections={high:'먼저 결정할 내용',medium:'구체화할 질문',low:'확인하면 좋은 조건'};const groups=['high','medium','low'].map(sev=>{const rows=lastFindings.filter(x=>x.severity===sev);if(!rows.length)return'';return `<div class="group-title">${sections[sev].toUpperCase()} · ${String(rows.length).padStart(2,'0')}</div>${rows.map(f=>`<article class="finding"><div class="finding-top"><strong class="finding-title">${escapeHtml(f.title)}</strong><span class="badge ${sev}">${sev==='high'?'DECIDE':sev==='medium'?'CLARIFY':'CHECK'}</span></div><p>${escapeHtml(f.why)}</p><div class="evidence">“${escapeHtml(f.evidence)}”<small>${typeof f.line==='number'?`${f.line}행`:`${f.line}`}</small></div><div class="finding-question">↳ ${escapeHtml(f.ask)}</div></article>`).join('')}`}).join('');
 results.innerHTML=`<div class="summary"><span class="summary-number">${String(lastFindings.length).padStart(2,'0')}</span><div class="summary-copy"><strong>확인할 질문을 찾았습니다</strong><p>심각도는 우선순위 제안입니다. 원문과 제품 맥락을 확인하세요.</p></div></div>${groups}`;
}
function markdown(){let out='# 요구사항 검토 메모\n\n> 규칙 기반 초안입니다. 누락이 없다는 보장이 아니며 담당자 확인이 필요합니다.\n\n## 검토 대상\n\n'+input.value.trim()+'\n\n## 확인 항목\n';if(!lastFindings.length)return out+'\n현재 규칙에서 검토 패턴을 찾지 못했습니다.\n';for(const f of lastFindings)out+=`\n### [${f.severity.toUpperCase()}] ${f.title}\n- 근거 (${typeof f.line==='number'?`${f.line}행`:f.line}): “${f.evidence}”\n- 확인 이유: ${f.why}\n- 질문: ${f.ask}\n`;return out}
function notify(text){toast.textContent=text;toast.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove('show'),2200)}
input.addEventListener('input',show);
document.querySelector('#analyzeButton').addEventListener('click',render);
document.querySelector('#sampleButton').addEventListener('click',()=>{input.value=sample;show();render()});
document.querySelector('#clearButton').addEventListener('click',()=>{input.value='';try{localStorage.removeItem(STORAGE_KEY)}catch{}lastFindings=[];show();empty.hidden=false;results.hidden=true;exportButton.disabled=true;input.focus()});
exportButton.addEventListener('click',async()=>{const text=markdown();try{await navigator.clipboard.writeText(text);notify('검토 메모를 복사했어요.')}catch{const blob=new Blob([text],{type:'text/markdown;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='spec-gap-review.md';a.click();URL.revokeObjectURL(a.href);notify('Markdown 파일로 저장했어요.')}});
try{input.value=localStorage.getItem(STORAGE_KEY)||''}catch{}show();
