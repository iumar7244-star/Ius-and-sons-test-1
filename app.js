const KEY='schoolJoinSchools';

function getSchools(){return JSON.parse(localStorage.getItem(KEY)||'[]')}
function saveSchools(s){localStorage.setItem(KEY,JSON.stringify(s))}
function show(id){
  document.querySelectorAll('main section').forEach(s=>s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  if(id==='admin') renderAdmin();
}
function registerSchool(){
  const name=rName.value.trim(), email=rEmail.value.trim(), phone=rPhone.value.trim(), password=rPassword.value;
  if(!name||!email||!password){registerMsg.textContent='School name, email and password are required.';return}
  const schools=getSchools();
  if(schools.some(s=>s.email.toLowerCase()===email.toLowerCase())){registerMsg.textContent='That email is already registered.';return}
  const id='SCH-'+String(1001+schools.length).padStart(4,'0');
  schools.push({id,name,email,phone,password,students:0,teachers:0,date:new Date().toLocaleDateString()});
  saveSchools(schools);
  registerMsg.textContent='Registered successfully. Your School ID is '+id;
  rName.value=rEmail.value=rPhone.value=rPassword.value='';
}
function loginSchool(){
  const id=lId.value.trim(), password=lPassword.value;
  const school=getSchools().find(s=>s.id===id && s.password===password);
  if(!school){loginMsg.textContent='Invalid School ID or password.';return}
  dashName.textContent=school.name;
  dashId.textContent=school.id;
  studentCount.textContent=school.students;
  teacherCount.textContent=school.teachers;
  loginMsg.textContent='';
  show('dashboard');
}
function renderAdmin(){
  const schools=getSchools();
  document.getElementById('schools').innerHTML=schools.length?schools.map(s=>`
    <div class="school"><b>${escapeHtml(s.name)}</b><br>
    ID: ${escapeHtml(s.id)}<br>Email: ${escapeHtml(s.email)}<br>
    Registered: ${escapeHtml(s.date)}</div>`).join(''):'<p>No schools registered yet.</p>';
}
function escapeHtml(x){return x.replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
show('home');
