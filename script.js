// Paciente atual
let currentPatientId = pacientes[0].id;

// Popula select de usuários
const userSelect = document.getElementById("user-select");
pacientes.forEach(p => {
    const option = document.createElement("option");
    option.value = p.id;
    option.innerText = p.nome;
    userSelect.appendChild(option);
});

// Trocar paciente
userSelect.addEventListener("change", function(){
    currentPatientId = parseInt(this.value);
    renderMedications();
    renderMood();
});

// Adicionar medicamento
document.getElementById("med-form").addEventListener("submit", function(e){
    e.preventDefault();
    let medName = this.elements[0].value;
    let medTime = this.elements[1].value;

    addMedication(currentPatientId, medName, medTime);
    renderMedications();
    this.reset();
});

function renderMedications(){
    const medList = document.getElementById("med-list");
    medList.innerHTML = "";
    const paciente = pacientes.find(p => p.id === currentPatientId);

    paciente.medicamentos.forEach((med, index) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `${med.nome} - ${med.hora} 
            <button class="btn btn-sm btn-success" onclick="markMedicationTaken(${index})">
                ${med.tomado ? "Tomado" : "Marcar como Tomado"}
            </button>`;
        medList.appendChild(li);
    });
}

function markMedicationTaken(index){
    markMedicationTaken(currentPatientId, index);
    renderMedications();
}

// Adicionar humor
document.getElementById("mood-form").addEventListener("submit", function(e){
    e.preventDefault();
    let nivel = this.elements[0].value;
    let nota = this.elements[1].value;

    addMood(currentPatientId, nivel, nota);
    renderMood();
    this.reset();
});

function renderMood(){
    const moodList = document.getElementById("mood-list");
    moodList.innerHTML = "";
    const paciente = pacientes.find(p => p.id === currentPatientId);

    paciente.humor.forEach(entry => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerText = `${entry.data} - Humor: ${entry.nivel} - Nota: ${entry.nota}`;
        moodList.appendChild(li);
    });
}

// Médico
function renderPatientOverview(){
    const overview = document.getElementById("patient-overview");
    overview.innerHTML = "";

    medicos[0].pacientes.forEach(patientId => {
        const patient = pacientes.find(p => p.id === patientId);
        const div = document.createElement("div");
        div.className = "card mb-2 p-2";

        div.innerHTML = `<h5>${patient.nome} (ID: ${patient.id})</h5>
                         <p>Medicamentos: ${patient.medicamentos.length}</p>
                         <p>Humor registrado: ${patient.humor.length}</p>`;
        overview.appendChild(div);
    });
}

// Render inicial
renderMedications();
renderMood();
renderPatientOverview();