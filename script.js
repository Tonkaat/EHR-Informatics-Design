// Patient data - JSON database
const patientsData = {
    "elizabeth": {
        "id": "ERA-2024-001",
        "name": "Elizabeth Rose Arden",
        "age": 33,
        "address": "Roxas Avenue, Davao City",
        "status": "Single",
        "birthdate": "05/03/1990",
        "nationality": "Filipino",
        "sex": "Female",
        "religion": "Roman Catholic",
        "room": "2010",
        "education": "College Graduate",
        "physician": "Dr. Escobe Papah",
        "occupation": "JO",
        "avatar": "img/pa-1.png",
        "patientStatus": "active",
        "medicalHistory": {
            "chiefComplaint": "Vaginal Bleeding, Abdominal Pain",
            "presentIllness": "11 months prior to admission, patient had scheduled pap smear done which revealed an endocervical polyp and was advised for an operation. Patient did not comply to referral. 2 months prior to admission, patient developed vaginal spotting for a week.",
            "pastHistory": "Prior admission due to fracture on the right arm back in 2017.",
            "childhoodIllness": "Chickenpox",
            "immunization": "Hepa B, BCG, MMR, Pneumococcal, Flu",
            "familyHistory": "(+) Hypertension, (+) Smoking, (+) Drinking"
        },
        "medication": [
            {
                "dateOrder": "5-25-23",
                "medication": "Mefenamic Acid 500 mg/cap PO q8 RTC x 24 hrs then decrease to PRN",
                "dateTime": "4pm",
                "may25": "CH",
                "may26": "",
                "may27": ""
            },
            {
                "dateOrder": "5-25-23",
                "medication": "Mefenamic Acid 500 mg/cap PO q8 RTC x 24 hrs then decrease to PRN",
                "dateTime": "12am",
                "may25": "CH",
                "may26": "",
                "may27": ""
            },
            {
                "dateOrder": "5-25-23",
                "medication": "Mefenamic Acid 500 mg/cap PO q8 RTC x 24 hrs then decrease to PRN",
                "dateTime": "8am",
                "may25": "CH",
                "may26": "",
                "may27": ""
            },
            {
                "dateOrder": "5-26-23",
                "medication": "Omeprazole 40mg/cap PO OD x3 doses 1 2 3",
                "dateTime": "6pm",
                "may25": "CH",
                "may26": "CH",
                "may27": ""
            }
        ],
        "intakeOutput": [
            {
                "date": "05-25-2023",
                "shift": "3-11",
                "intake": {
                    "poOral": "750ml",
                    "iv": "",
                    "total": "750ml"
                },
                "output": {
                    "urine": "650ml",
                    "stool": "",
                    "other": "",
                    "total": "650ml"
                }
            },
            {
                "date": "05-25-2023",
                "shift": "11-7",
                "intake": {
                    "poOral": "250ml",
                    "iv": "-",
                    "total": "250ml"
                },
                "output": {
                    "urine": "350ml",
                    "stool": "-",
                    "other": "-",
                    "total": "350ml"
                }
            },
            {
                "date": "05-26-2023",
                "shift": "7-3",
                "intake": {
                    "poOral": "1000ml",
                    "iv": "1000ml",
                    "total": "2000ml"
                },
                "output": {
                    "urine": "1800ml",
                    "stool": "-",
                    "other": "-",
                    "total": "1800ml"
                }
            },
            {
                "date": "05-26-2023",
                "shift": "3-11",
                "intake": {
                    "poOral": "725ml",
                    "iv": "1000ml",
                    "total": "1725ml"
                },
                "output": {
                    "urine": "1500ml",
                    "stool": "-",
                    "other": "-",
                    "total": "1500ml"
                }
            }
        ]
    },

    "john": {
        "id": "JDS-2024-002",
        "name": "John Michael Santos",
        "age": 45,
        "address": "Matina District, Davao City",
        "status": "Married",
        "birthdate": "12/15/1978",
        "nationality": "Filipino",
        "sex": "Male",
        "religion": "Roman Catholic",
        "room": "2011",
        "education": "High School Graduate",
        "physician": "Dr. Maria Rodriguez",
        "occupation": "Construction Worker",
        "avatar": null,
        "patientStatus": "active",
        "medicalHistory": {
            "chiefComplaint": "Chest Pain, Difficulty Breathing",
            "presentIllness": "Patient complained of chest pain radiating to left arm, associated with shortness of breath and diaphoresis. Symptoms started 3 hours prior to admission during heavy lifting at work site.",
            "pastHistory": "Hypertension for 5 years, currently on medication. No previous hospitalizations.",
            "childhoodIllness": "Measles, Mumps",
            "immunization": "Complete childhood immunizations, Tetanus booster 2 years ago",
            "familyHistory": "(+) Hypertension, (+) Diabetes Mellitus, (+) Heart Disease"
        }
    },
    "maria": {
        "id": "MLC-2024-003",
        "name": "Maria Luz Cruz",
        "age": 28,
        "address": "Buhangin, Davao City",
        "status": "Single",
        "birthdate": "08/22/1995",
        "nationality": "Filipino",
        "sex": "Female",
        "religion": "Protestant",
        "room": "2012",
        "education": "College Graduate",
        "physician": "Dr. Robert Chen",
        "occupation": "Teacher",
        "avatar": null,
        "patientStatus": "discharged",
        "medicalHistory": {
            "chiefComplaint": "Severe Headache, Fever",
            "presentIllness": "Patient developed severe headache and high-grade fever 2 days prior to admission. Associated with nausea and vomiting. No recent travel history or sick contacts.",
            "pastHistory": "No previous hospitalizations. Occasional migraine headaches managed with OTC medications.",
            "childhoodIllness": "Chickenpox, Common cold",
            "immunization": "Up to date with all immunizations including COVID-19 vaccines",
            "familyHistory": "(+) Migraine, No known hereditary diseases"
        }
    }
};

// Section content data - Updated to handle medication, intake-output, and patient-history specially
const sectionContent = {
    "patient-history": {
        title: "Patient History Records",
        content: "Comprehensive medical history including past illnesses, surgeries, medications, and family medical history. This section provides healthcare providers with essential background information for accurate diagnosis and treatment planning.",
        type: "medical-history"
    },
    "intake-output": {
        title: "Intake and Output Monitoring",
        content: "Detailed tracking of fluid intake and output measurements. This includes all oral, intravenous, and tube feedings as input, and urine output, drainage, and other fluid losses as output. Critical for monitoring patient hydration status and kidney function.",
        type: "table"
    },
    "medication": {
        title: "Medication Management",
        content: "Complete medication administration record including current prescriptions, dosages, administration times, and patient responses. Tracks medication adherence, side effects, and drug interactions to ensure safe and effective treatment.",
        type: "table"
    },
    "doctors-order": {
        title: "Doctor's Orders",
        content: "All physician orders including medications, diagnostic tests, treatments, diet restrictions, and activity levels. This section ensures proper communication between healthcare team members and accurate implementation of medical care plans.",
        type: "text"
    },
    "nurses-notes": {
        title: "Nurses Notes",
        content: "Detailed nursing observations and assessments including vital signs, patient responses to treatments, behavioral changes, and care interventions. Provides continuous monitoring documentation and communication between nursing shifts.",
        type: "text"
    },
    "lab-tests": {
        title: "Laboratory Test Results",
        content: "Complete laboratory and diagnostic test results including blood work, urine analysis, imaging studies, and other diagnostic procedures. Results are organized chronologically with reference ranges for easy interpretation.",
        type: "text"
    },
    "health-teachings": {
        title: "Health Education Materials",
        content: "Patient education resources and teaching materials covering disease management, medication instructions, lifestyle modifications, and preventive care measures. Supports patient understanding and self-care capabilities.",
        type: "text"
    }
};

// DOM Elements
const sidebar = document.getElementById('sidebar');
const contentArea = document.querySelector('.content-area');
const contentTitle = document.getElementById('content-title');
const patientsGrid = document.getElementById('patientsGrid');
const searchInput = document.getElementById('searchInput');
const navLinks = document.querySelectorAll('.nav-link');

// Sections
const dashboardSection = document.getElementById('dashboard-section');
const patientDetailsSection = document.getElementById('patient-details');
const otherSections = document.getElementById('other-sections');

// Current state
let currentView = 'dashboard';
let currentPatient = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    addTableStyles();
});

function addTableStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border-radius: 8px;
            overflow: hidden;
        }
        
        .data-table th,
        .data-table td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #e0e0e0;
        }
        
        .data-table th {
            background: linear-gradient(135deg,var(--primary), var(--secondary) 100%);
            color: white;
            font-weight: 600;
            text-transform: uppercase;
            font-size: 0.85rem;
            letter-spacing: 0.5px;
        }
        
        .data-table tbody tr {
            transition: all 0.3s ease;
        }
        
        .data-table tbody tr:hover {
            background-color: #f8f9ff;
            transform: translateY(-1px);
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .data-table tbody tr:nth-child(even) {
            background-color: #fafafa;
        }
        
        .data-table tbody tr:nth-child(even):hover {
            background-color: #f0f0ff;
        }
        
        .medication-name {
            font-weight: 600;
            color: #333;
            max-width: 300px;
            word-wrap: break-word;
        }
        
        .status-given {
            background-color: #e8f5e8;
            color: #2d5a2d;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 0.8rem;
            font-weight: 600;
            text-align: center;
        }
        
        .status-pending {
            background-color: #fff3cd;
            color: #856404;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 0.8rem;
            font-weight: 600;
            text-align: center;
        }
        
        .total-row {
            background-color: #f0f8ff !important;
            font-weight: 600;
            color: #2c5aa0;
        }
        
        .intake-value,
        .output-value {
            font-weight: 600;
            color: #333;
        }
        
        .shift-badge {
            background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
            color: white;
            padding: 4px 10px;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        
        .table-container {
            background: white;
            border-radius: 12px;
            padding: 20px;
            margin: 20px 0;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        
        .table-header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #e0e0e0;
        }
        
        .table-header i {
            font-size: 1.5rem;
            color: var(--primary);
            margin-right: 12px;
        }
        
        .table-header h3 {
            margin: 0;
            color: #333;
            font-size: 1.4rem;
        }

        .medical-history-container {
            background: white;
            border-radius: 12px;
            padding: 20px;
            margin: 20px 0;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .history-item {
            background: #f8f9ff;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            border-left: 4px solid var(--primary);
        }

        .history-label {
            font-weight: 600;
            color: #333;
            font-size: 1.1rem;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
        }

        .history-label i {
            margin-right: 8px;
            color: var(--primary);
        }

        .history-value {
            color: #555;
            line-height: 1.6;
            font-size: 0.95rem;
        }
        
        @media (max-width: 768px) {
            .data-table {
                font-size: 0.9rem;
            }
            
            .data-table th,
            .data-table td {
                padding: 8px 10px;
            }
            
            .medication-name {
                max-width: 200px;
            }
        }
    `;
    document.head.appendChild(style);
}

function initializeApp() {
    renderPatientCards();
    setupEventListeners();
    showDashboard();
}

function renderPatientCards() {
    patientsGrid.innerHTML = '';
    
    for (const [patientId, patient] of Object.entries(patientsData)) {
        const patientCard = createPatientCard(patientId, patient);
        patientsGrid.appendChild(patientCard);
    }
}

function createPatientCard(patientId, patient) {
    const card = document.createElement('div');
    card.className = 'patient-card';
    card.dataset.patient = patientId;
    
    const avatarContent = patient.avatar ? 
        `<img src="${patient.avatar}" alt="${patient.name}">` : 
        `<div class="patient-avatar placeholder">${getInitials(patient.name)}</div>`;
    
    const statusClass = patient.patientStatus === 'active' ? 'status-active' : 'status-discharged';
    const statusText = patient.patientStatus === 'active' ? 'Active' : 'Discharged';
    
    card.innerHTML = `
        <div class="patient-avatar">
            ${avatarContent}
        </div>
        <div class="patient-name">${patient.name}</div>
    `;
    
    card.addEventListener('click', () => showPatientDetails(patientId));
    
    return card;
}

function getInitials(name) {
    return name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
}

function setupEventListeners() {
    // Navigation event listeners
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
}

function handleNavClick(e) {
    e.preventDefault();
    const section = e.target.closest('.nav-link').dataset.section;
    
    if (section === 'back-to-dashboard') {
        showDashboard();
    } else if (section === 'profile') {
        showPatientProfile();
    } else {
        showOtherSection(section);
    }
    
    // Update active nav link
    navLinks.forEach(link => link.classList.remove('active'));
    e.target.closest('.nav-link').classList.add('active');
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const patientCards = document.querySelectorAll('.patient-card');
    
    patientCards.forEach(card => {
        const patientName = card.querySelector('.patient-name').textContent.toLowerCase();
        const patientId = card.dataset.patient.toLowerCase();
        
        if (patientName.includes(searchTerm) || patientId.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function showDashboard() {
    currentView = 'dashboard';
    currentPatient = null;
    
    // Hide sidebar with animation
    sidebar.classList.remove('show');
    contentArea.classList.remove('with-sidebar');
    
    // Update content
    contentTitle.textContent = 'Patient Dashboard';
    
    // Show dashboard section
    hideAllSections();
    dashboardSection.classList.add('active');
    
    // Clear search
    searchInput.value = '';
    handleSearch({ target: { value: '' } });
}

function showPatientDetails(patientId) {
    currentView = 'patient-details';
    currentPatient = patientId;
    
    // Show sidebar with animation
    setTimeout(() => {
        sidebar.classList.add('show');
        contentArea.classList.add('with-sidebar');
    }, 100);
    
    // Update content
    const patient = patientsData[patientId];
    contentTitle.textContent = `Patient Details - ${patient.name}`;
    
    // Show patient details section
    hideAllSections();
    patientDetailsSection.classList.add('active');
    
    // Populate patient details (now without medical history)
    populatePatientProfile(patient);
    
    // Set profile as active nav
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelector('[data-section="profile"]').classList.add('active');
}

function showPatientProfile() {
    if (!currentPatient) return;
    
    hideAllSections();
    patientDetailsSection.classList.add('active');
    
    const patient = patientsData[currentPatient];
    contentTitle.textContent = `Patient Profile - ${patient.name}`;
}

function showOtherSection(sectionName) {
    if (!currentPatient) return;
    
    hideAllSections();
    otherSections.classList.add('active');
    
    const patient = patientsData[currentPatient];
    const section = sectionContent[sectionName];
    
    contentTitle.textContent = `${section.title} - ${patient.name}`;
    
    document.getElementById('section-title').textContent = section.title;
    
    // Handle different section types
    if (section.type === 'table') {
        if (sectionName === 'medication') {
            renderMedicationTable(patient);
        } else if (sectionName === 'intake-output') {
            renderIntakeOutputTable(patient);
        }
    } else if (section.type === 'medical-history') {
        renderMedicalHistory(patient);
    } else {
        document.getElementById('section-content').innerHTML = `<p>${section.content}</p>`;
    }
}

function renderMedicalHistory(patient) {
    if (!patient.medicalHistory) {
        document.getElementById('section-content').innerHTML = `
            <div class="medical-history-container">
                <div class="table-header">
                    <i class="fas fa-file-medical-alt"></i>
                    <h3>Patient Medical History</h3>
                </div>
                <p>No medical history records available for this patient.</p>
            </div>
        `;
        return;
    }

    const history = patient.medicalHistory;
    
    const historyHTML = `            
            <div class="history-item">
                <div class="history-label">
                    <i class="fas fa-exclamation-triangle"></i>
                    Chief Complaint
                </div>
                <div class="history-value">${history.chiefComplaint}</div>
            </div>
            
            <div class="history-item">
                <div class="history-label">
                    <i class="fas fa-clipboard-list"></i>
                    History of Present Illness
                </div>
                <div class="history-value">${history.presentIllness}</div>
            </div>
            
            <div class="history-item">
                <div class="history-label">
                    <i class="fas fa-history"></i>
                    Past Medical History
                </div>
                <div class="history-value">${history.pastHistory}</div>
            </div>
            
            <div class="history-item">
                <div class="history-label">
                    <i class="fas fa-child"></i>
                    Childhood Illnesses
                </div>
                <div class="history-value">${history.childhoodIllness}</div>
            </div>
            
            <div class="history-item">
                <div class="history-label">
                    <i class="fas fa-syringe"></i>
                    Immunization History
                </div>
                <div class="history-value">${history.immunization}</div>
            </div>
            
            <div class="history-item">
                <div class="history-label">
                    <i class="fas fa-users"></i>
                    Family History
                </div>
                <div class="history-value">${history.familyHistory}</div>
            </div>
    `;

    document.getElementById('section-content').innerHTML = historyHTML;
}

function renderMedicationTable(patient) {
    if (!patient.medication || patient.medication.length === 0) {
        document.getElementById('section-content').innerHTML = `
            <div class="table-container">
                <div class="table-header">
                    <i class="fas fa-pills"></i>
                    <h3>Medication Administration Record</h3>
                </div>
                <p>No medication records available for this patient.</p>
            </div>
        `;
        return;
    }

    const tableHTML = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Date Ordered</th>
                        <th>Medication</th>
                        <th>Time</th>
                        <th>May 25</th>
                        <th>May 26</th>
                        <th>May 27</th>
                    </tr>
                </thead>
                <tbody>
                    ${patient.medication.map(med => `
                        <tr>
                            <td>${med.dateOrder}</td>
                            <td class="medication-name">${med.medication}</td>
                            <td>${med.dateTime}</td>
                            <td>${med.may25 ? `<span class="status-given">${med.may25}</span>` : '<span class="status-pending">-</span>'}</td>
                            <td>${med.may26 ? `<span class="status-given">${med.may26}</span>` : '<span class="status-pending">-</span>'}</td>
                            <td>${med.may27 ? `<span class="status-given">${med.may27}</span>` : '<span class="status-pending">-</span>'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table> 
    `;

    document.getElementById('section-content').innerHTML = tableHTML;
}

function renderIntakeOutputTable(patient) {
    if (!patient.intakeOutput || patient.intakeOutput.length === 0) {
        document.getElementById('section-content').innerHTML = `
            <div class="table-container">
                <div class="table-header">
                    <i class="fas fa-clipboard-list"></i>
                    <h3>Intake and Output Record</h3>
                </div>
                <p>No intake and output records available for this patient.</p>
            </div>
        `;
        return;
    }

    const tableHTML = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th colspan="5">Intake</th>
                        <th colspan="4">Output</th>
                    </tr>
                    <tr>
                        <th>Date</th>
                        <th>Shift</th>
                        <th>PO/Oral</th>
                        <th>IV</th>
                        <th>Total</th>
                        <th>Urine</th>
                        <th>Stool</th>
                        <th>Other</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${patient.intakeOutput.map(record => `
                        <tr>
                            <td>${record.date}</td>
                            <td><span class="shift-badge">${record.shift}</span></td>
                            <td class="intake-value">${record.intake.poOral || '-'}</td>
                            <td class="intake-value">${record.intake.iv || '-'}</td>
                            <td class="intake-value total-row">${record.intake.total}</td>
                            <td class="output-value">${record.output.urine || '-'}</td>
                            <td class="output-value">${record.output.stool || '-'}</td>
                            <td class="output-value">${record.output.other || '-'}</td>
                            <td class="output-value total-row">${record.output.total}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div style="margin-top: 20px; padding: 15px; background-color: #f8f9ff; border-radius: 8px; border-left: 4px solid var(--primary);">
                <h4 style="margin: 0 0 10px 0; color: #333;">Summary</h4>
                <p style="margin: 5px 0; color: #666;"><strong>Total Intake:</strong> ${calculateTotalIntake(patient.intakeOutput)}ml</p>
                <p style="margin: 5px 0; color: #666;"><strong>Total Output:</strong> ${calculateTotalOutput(patient.intakeOutput)}ml</p>
                <p style="margin: 5px 0; color: #666;"><strong>Balance:</strong> ${calculateBalance(patient.intakeOutput)}ml</p>
            </div>
    `;

    document.getElementById('section-content').innerHTML = tableHTML;
}

function calculateTotalIntake(intakeOutputData) {
    return intakeOutputData.reduce((total, record) => {
        const intakeValue = parseInt(record.intake.total.replace('ml', '')) || 0;
        return total + intakeValue;
    }, 0);
}

function calculateTotalOutput(intakeOutputData) {
    return intakeOutputData.reduce((total, record) => {
        const outputValue = parseInt(record.output.total.replace('ml', '')) || 0;
        return total + outputValue;
    }, 0);
}

function calculateBalance(intakeOutputData) {
    const totalIntake = calculateTotalIntake(intakeOutputData);
    const totalOutput = calculateTotalOutput(intakeOutputData);
    return totalIntake - totalOutput;
}

function hideAllSections() {
    dashboardSection.classList.remove('active');
    patientDetailsSection.classList.remove('active');
    otherSections.classList.remove('active');
}


function populatePatientProfile(patient) {
    // Populate profile grid
    const profileGrid = document.getElementById('profileGrid');
    profileGrid.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Full Name</div>
            <div class="detail-value">${patient.name}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Age</div>
            <div class="detail-value">${patient.age} years old</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Sex</div>
            <div class="detail-value">${patient.sex}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Birth Date</div>
            <div class="detail-value">${patient.birthdate}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Civil Status</div>
            <div class="detail-value">${patient.status}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Nationality</div>
            <div class="detail-value">${patient.nationality}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Religion</div>
            <div class="detail-value">${patient.religion}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Education Level</div>
            <div class="detail-value">${patient.education}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Occupation</div>
            <div class="detail-value">${patient.occupation}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Room Number</div>
            <div class="detail-value">${patient.room}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Attending Physician</div>
            <div class="detail-value">${patient.physician}</div>
        </div>
        <div class="detail-item full-width">
            <div class="detail-label">Address</div>
            <div class="detail-value">${patient.address}</div>
        </div>
    `;
    
}

// Smooth scrolling for better UX
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Handle responsive behavior
function handleResize() {
    if (window.innerWidth <= 768) {
        // Mobile behavior
        if (currentView === 'dashboard') {
            sidebar.classList.remove('show');
        }
    }
}

// Add resize event listener
window.addEventListener('resize', handleResize);

// Add some nice loading effects
function showLoading() {
    document.body.classList.add('loading');
}

function hideLoading() {
    document.body.classList.remove('loading');
}

// Initialize loading state
showLoading();
setTimeout(hideLoading, 1000);