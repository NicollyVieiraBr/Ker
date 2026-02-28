// =======================
// MODELO DE DADOS
// =======================

// Médicos
let medicos = [
    { id: 1, nome: "Dra. Ana", especialidade: "Clínica Geral", pacientes: [1,2] }
];

// Pacientes
let pacientes = [
    { id: 1, nome: "Lucas", idade: 28, medicamentos: [], humor: [] },
    { id: 2, nome: "Maria", idade: 35, medicamentos: [], humor: [] }
];

// Funções de negócio

function addMedication(patientId, nome, hora) {
    const paciente = pacientes.find(p => p.id === patientId);
    if(paciente) paciente.medicamentos.push({ nome, hora, tomado: false });
}

function markMedicationTaken(patientId, medIndex) {
    const paciente = pacientes.find(p => p.id === patientId);
    if(paciente) paciente.medicamentos[medIndex].tomado = true;
}

function addMood(patientId, nivel, nota) {
    const paciente = pacientes.find(p => p.id === patientId);
    if(paciente) paciente.humor.push({ data: new Date().toLocaleDateString(), nivel, nota });
}