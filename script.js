// ======= Usuários =======
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = null;

// ======= Pacientes =======
function getCurrentPatients() {
  if(!currentUser) return [];
  return JSON.parse(localStorage.getItem('patients_'+currentUser)) || [];
}
function saveCurrentPatients(patients){
  localStorage.setItem('patients_'+currentUser, JSON.stringify(patients));
}

// ======= Login / Registro =======
const loginBtn = document.getElementById("login-btn");
const registerBtn = document.getElementById("register-btn");
const authMsg = document.getElementById("auth-msg");
const authContainer = document.getElementById("auth-container");
const systemContainer = document.getElementById("system-container");

loginBtn.addEventListener("click", ()=>{
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const user = users.find(u=>u.username===username && u.password===password);
  if(user){
    currentUser = username;
    authContainer.style.display="none";
    systemContainer.style.display="block";
    renderPatientSelect();
  } else {
    authMsg.innerText="Usuário ou senha incorretos";
  }
});

registerBtn.addEventListener("click", ()=>{
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  if(users.find(u=>u.username===username)){
    authMsg.innerText="Usuário já existe";
    return;
  }
  users.push({username,password});
  localStorage.setItem('users', JSON.stringify(users));
  authMsg.style.color="green";
  authMsg.innerText="Registrado com sucesso!";
});

// ======= Logout =======
function logout(){
  currentUser = null;
  authContainer.style.display="block";
  systemContainer.style.display="none";
  document.getElementById("username").value="";
  document.getElementById("password").value="";
}

// ======= Pacientes =======
let currentPatientId = null;

function addPatient() {
  const name = prompt("Nome do paciente:");
  if(!name) return;
  const patients = getCurrentPatients();
  const id = Date.now();
  patients.push({id, nome:name, medicamentos:[], humor:[]});
  saveCurrentPatients(patients);
  renderPatientSelect();
  currentPatientId = id;
  renderMedications();
  renderMood();
}

function renderPatientSelect(){
  const select = document.getElementById('user-select');
  const patients = getCurrentPatients();
  select.innerHTML = '';
  patients.forEach(p=>{
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.nome;
    select.appendChild(opt);
  });
  select.onchange = ()=>{
    currentPatientId = parseInt(select.value);
    renderMedications();
    renderMood();
    updateChart();
  };
}

// ======= Medicamentos =======
document.getElementById('med-form').addEventListener('submit', function(e){
  e.preventDefault();
  const nome = this.elements[0].value;
  const hora = this.elements[1].value;
  const patients = getCurrentPatients();
  const patient = patients.find(p=>p.id===currentPatientId);
  patient.medicamentos.push({nome,hora,tomado:false});
  saveCurrentPatients(patients);
  renderMedications();
  this.reset();
});

function renderMedications(){
  const medList = document.getElementById('med-list');
  medList.innerHTML = '';
  if(!currentPatientId) return;
  const patients = getCurrentPatients();
  const patient = patients.find(p=>p.id===currentPatientId);
  patient.medicamentos.forEach((med,index)=>{
    const li = document.createElement('li');
    li.className="list-group-item";
    li.innerHTML = `${med.nome} - ${med.hora} 
      <button class="btn btn-sm btn-success" onclick="markMedicationTaken(${index})">
      ${med.tomado?"Tomado":"Marcar"}</button>`;
    medList.appendChild(li);
  });
};

function markMedicationTaken(index){
  const patients = getCurrentPatients();
  const patient = patients.find(p=>p.id===currentPatientId);
  patient.medicamentos[index].tomado=true;
  saveCurrentPatients(patients);
  renderMedications();
}

// ======= Humor =======
document.getElementById('mood-form').addEventListener('submit', function(e){
  e.preventDefault();
  const nivel = this.elements[0].value;
  const nota = this.elements[1].value;
  const patients = getCurrentPatients();
  const patient = patients.find(p=>p.id===currentPatientId);
  patient.humor.push({data:new Date().toLocaleDateString(), nivel, nota});
  saveCurrentPatients(patients);
  renderMood();
  updateChart();
  this.reset();
});

function renderMood(){
  const moodList = document.getElementById('mood-list');
  moodList.innerHTML = '';
  if(!currentPatientId) return;
  const patients = getCurrentPatients();
  const patient = patients.find(p=>p.id===currentPatientId);
  patient.humor.forEach(entry=>{
    const li = document.createElement('li');
    li.className="list-group-item";
    li.innerText = `${entry.data} - Humor: ${entry.nivel} - Nota: ${entry.nota}`;
    moodList.appendChild(li);
  });
}

// ======= Gráfico de humor =======
let chart = new Chart(document.getElementById('moodChart'), {
  type:'line',
  data:{labels:[], datasets:[{label:'Humor', data:[], borderColor:'#4caf7f', tension:0.3}]},
  options:{responsive:true, scales:{y:{min:0,max:5}}}
});

function updateChart(){
  if(!currentPatientId) return;
  const patients = getCurrentPatients();
  const patient = patients.find(p=>p.id===currentPatientId);
  chart.data.labels = patient.humor.map(h=>h.data);
  chart.data.datasets[0].data = patient.humor.map(h=>h.nivel);
  chart.update();
}