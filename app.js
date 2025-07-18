const ui=document.getElementById('ui'); const out=document.getElementById('out');
ui.innerHTML='<input id="score" type="number" value="87" /><button id="grade">Grade</button>';
function run(){const s=Number(document.getElementById('score').value||0);let g='F';if(s>=90)g='A';else if(s>=80)g='B';else if(s>=70)g='C';else if(s>=60)g='D';out.textContent=`Score: ${s}\nGrade: ${g}\nPassed: ${s>=60}`;}
ui.onclick=e=>{if(e.target.id==='grade')run()};run();
