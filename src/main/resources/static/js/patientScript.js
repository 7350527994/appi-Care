// Patient data
let patientsData = []; // Will hold transformed data

fetch("http://localhost:8080/api/patient/all")
    .then(res => res.json())
    .then(data => {
        patientsData = data.map(patient => ({
            id: patient.id || patient._id,
            name: `${patient.firstName || ''} ${patient.lastName || ''}`,
            age: calculateAge(patient.dateOfBirth),
            gender: patient.gender || '',
            phone: patient.phone || '',
            email: patient.email || '',
            status: patient.healthStatus || '',
            lastVisit: patient.lastVisit || '',
            doctor: patient.assignedDoctor || '',
            bloodType: patient.bloodType || '',
            allergies: patient.allergies || '',
            condition: patient.medicalHistory || ''
        }));

        // Initialize after data is ready
        filteredPatients = [...patientsData];
        currentPage = 1;
        renderPatients();
        setupEventListeners();
    })
    .catch(err => console.error(err));
        
/*const patientsDataBK = [
            {
                id: 'P001247', name: 'John Smith', age: 45, gender: 'Male',
                phone: '+1 (555) 123-4567', email: 'john.smith@email.com',
                status: 'healthy', lastVisit: '2025-01-15', doctor: 'Dr. Johnson',
                bloodType: 'O+', allergies: 'None', condition: 'Routine Checkup'
            },
            {
                id: 'P001248', name: 'Sarah Wilson', age: 32, gender: 'Female',
                phone: '+1 (555) 987-6543', email: 'sarah.wilson@email.com',
                status: 'attention', lastVisit: '2025-01-12', doctor: 'Dr. Brown',
                bloodType: 'A+', allergies: 'Penicillin', condition: 'Hypertension'
            },
            {
                id: 'P001249', name: 'Michael Davis', age: 67, gender: 'Male',
                phone: '+1 (555) 456-7890', email: 'michael.davis@email.com',
                status: 'critical', lastVisit: '2025-01-18', doctor: 'Dr. Martinez',
                bloodType: 'B-', allergies: 'Shellfish', condition: 'Diabetes Type 2'
            },
            {
                id: 'P001250', name: 'Emily Johnson', age: 28, gender: 'Female',
                phone: '+1 (555) 321-6547', email: 'emily.johnson@email.com',
                status: 'healthy', lastVisit: '2025-01-10', doctor: 'Dr. Smith',
                bloodType: 'AB+', allergies: 'None', condition: 'Pregnancy Care'
            },
            {
                id: 'P001251', name: 'Robert Brown', age: 54, gender: 'Male',
                phone: '+1 (555) 789-0123', email: 'robert.brown@email.com',
                status: 'attention', lastVisit: '2025-01-08', doctor: 'Dr. Wilson',
                bloodType: 'O-', allergies: 'Latex', condition: 'High Cholesterol'
            },
            {
                id: 'P001252', name: 'Lisa Anderson', age: 41, gender: 'Female',
                phone: '+1 (555) 654-3210', email: 'lisa.anderson@email.com',
                status: 'healthy', lastVisit: '2025-01-14', doctor: 'Dr. Davis',
                bloodType: 'A-', allergies: 'None', condition: 'Annual Physical'
            }
        ];*/

        let filteredPatients = [...patientsData];
        let currentPage = 1;

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            renderPatients();
            setupEventListeners();
        });

        function setupEventListeners() {
            document.getElementById('searchInput').addEventListener('input', handleSearch);
            document.getElementById('statusFilter').addEventListener('change', applyFilters);
            document.getElementById('genderFilter').addEventListener('change', applyFilters);
            document.getElementById('ageFilter').addEventListener('change', applyFilters);
            document.getElementById('sortBy').addEventListener('change', applySorting);
        }

        function renderPatients() {
            const tableBody = document.getElementById('patientsTableBody');
            tableBody.innerHTML = '';

            filteredPatients.forEach(patient => {
                const row = createPatientRow(patient);
                tableBody.appendChild(row);
            });
        }

        function createPatientRow(patient) {
            const row = document.createElement('tr');
            const initials = patient.name.split(' ').map(n => n[0]).join('');
            const statusText = patient.status.charAt(0).toUpperCase() + patient.status.slice(1);

            row.innerHTML = `
                <td>
                    <div class="patient-name-cell">
                        <div class="table-avatar">${initials}</div>
                        <div>
                            <div class="patient-name">${patient.name}</div>
                            <div class="patient-id-small">${patient.id}</div>
                        </div>
                    </div>
                </td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.phone}</td>
                <td><span class="status-badge ${patient.status}">${statusText}</span></td>
                <td>${formatDate(patient.lastVisit)}</td>
                <td>${patient.doctor}</td>
                <td>
                    <div class="table-actions">
                        <button class="action-icon view" onclick="viewPatientDetails('${patient.id}')" title="View">👁</button>
                        <button class="action-icon edit" onclick="editPatient('${patient.id}')" title="Edit">✏</button>
                        <button class="action-icon delete" onclick="deletePatient('${patient.id}')" title="Delete">🗑</button>
                    </div>
                </td>
            `;
            return row;
        }

        // ADD PATIENT FUNCTIONS
        function addNewPatient() {
            const modal = document.getElementById('addPatientModal');
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        function closeAddPatientModal() {
            const modal = document.getElementById('addPatientModal');
            modal.classList.remove('show');
            document.body.style.overflow = 'auto'; // Restore scrolling
            
            // Clear any messages
            document.getElementById('successMessage').style.display = 'none';
            document.getElementById('errorMessage').style.display = 'none';
        }

        function clearForm() {
            if (confirm('Are you sure you want to clear all form data?')) {
                document.getElementById('addPatientForm').reset();
                
                // Reset field styles
                const inputs = document.querySelectorAll('.form-input, .form-select, .form-textarea');
                inputs.forEach(input => {
                    input.style.borderColor = '#e2e8f0';
                });

                // Hide messages
                document.getElementById('successMessage').style.display = 'none';
                document.getElementById('errorMessage').style.display = 'none';
            }
        }

        async function savePatient() {
            const form = document.getElementById('addPatientForm');
            const saveButton = document.querySelector('.btn-primary');
            const saveButtonText = document.getElementById('saveButtonText');
            const saveSpinner = document.getElementById('saveSpinner');
            const successMessage = document.getElementById('successMessage');
            const errorMessage = document.getElementById('errorMessage');

            // Hide previous messages
            successMessage.style.display = 'none';
            errorMessage.style.display = 'none';

            // Basic form validation
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ef4444';
                } else {
                    field.style.borderColor = '#e2e8f0';
                }
            });

            if (!isValid) {
                errorMessage.style.display = 'flex';
                return;
            }

            // Show loading state
            saveButtonText.style.display = 'none';
            saveSpinner.style.display = 'block';
            saveButton.disabled = true;

            // Collect form data
            const patientData = {
                firstName: document.getElementById('firstName').value,
                middleName: document.getElementById('middleName').value,
                lastName: document.getElementById('lastName').value,
                dateOfBirth: document.getElementById('dateOfBirth').value,
                gender: document.querySelector('input[name="gender"]:checked')?.value,
                bloodType: document.getElementById('bloodType').value,
                maritalStatus: document.getElementById('maritalStatus').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                zipCode: document.getElementById('zipCode').value,
                emergencyName: document.getElementById('emergencyName').value,
                emergencyRelation: document.getElementById('emergencyRelation').value,
                emergencyPhone: document.getElementById('emergencyPhone').value,
                assignedDoctor: document.getElementById('assignedDoctor').value,
                insuranceProvider: document.getElementById('insuranceProvider').value,
                insuranceNumber: document.getElementById('insuranceNumber').value,
                allergies: document.getElementById('allergies').value,
                medications: document.getElementById('medications').value,
                medicalHistory: document.getElementById('medicalHistory').value,
                visitReason: document.getElementById('visitReason').value,
                additionalNotes: document.getElementById('additionalNotes').value,
                middleName: document.getElementById('middleName').value,
                nationality: document.getElementById('nationality').value,
                occupation: document.getElementById('occupation').value,
                govIdType: document.getElementById('govIdType').value,
                govIdNo: document.getElementById('govIdNo').value,
                height: document.getElementById('height').value,
                weight: document.getElementById('weight').value,
                healthStatus: document.getElementById('healthStatus').value,
                pastAppointmentDate: document.getElementById('pastAppointmentDate').value,
                visitedDoctor: document.getElementById('visitedDoctor').value,
                comments: document.getElementById('comments').value,
                apppointmentDate: document.getElementById('apppointmentDate').value,
                curComments: document.getElementById('curComments').value,
                age: calculateAge(document.getElementById('dateOfBirth').value),
                patientId: document.getElementById('patientIdHidden').value
            };

            // Simulate API call
            try {
                if (patientData.patientId !== ''){
                    const response = await fetch(`http://localhost:8080/api/patient/update/${patientData.patientId}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(patientData)
                    });
                    if (response.ok) {
                        const data =  await response.json();
                        popup.success(data.message, {
                            onConfirm: () => {
                                window.location.href = '/patient'; // Redirect after OK is clicked
                            }
                        });
                    } else {
                        alert("Save failed.");
                    }
                }
                else{
                    // Call your backend signup API
                    const response = await fetch("http://localhost:8080/api/patient/save", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(patientData)
                    });

                    if (response.ok) {
                        const data =  await response.json();
                        //console.log("Saved user:", data);
                        //alert(data.message);
                        popup.success(data.message, {
                            onConfirm: () => {
                                window.location.href = '/patient'; // Redirect after OK is clicked
                            }
                        });
                    } else {
                        alert("Save failed.");
                    }
                }
            } 
            catch (error) {
                console.error("Error:", error);
                alert("Error occured.");
            }
        }

        // Function to calculate age from DOB
        function calculateAge(dob) {
            if (!dob) return null;
            const birthDate = new Date(dob);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            return age;
        }

        // Phone number formatting
        function formatPhoneNumber(value) {
            const phoneNumber = value.replace(/\D/g, '');
            const phoneLength = phoneNumber.length;
            
            if (phoneLength < 4) return phoneNumber;
            if (phoneLength < 7) return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
            return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
        }

        document.addEventListener('DOMContentLoaded', function() {
            // Phone number formatting for both phone fields
            const phoneField = document.getElementById('phone');
            const emergencyPhoneField = document.getElementById('emergencyPhone');
            
            if (phoneField) {
                phoneField.addEventListener('input', function() {
                    this.value = formatPhoneNumber(this.value);
                });
            }
            
            if (emergencyPhoneField) {
                emergencyPhoneField.addEventListener('input', function() {
                    this.value = formatPhoneNumber(this.value);
                });
            }

            // Calculate age from date of birth
            /*const dobField = document.getElementById('dateOfBirth');
            if (dobField) {
                dobField.addEventListener('change', function() {
                    const birthDate = new Date(this.value);
                    const today = new Date();
                    let age = today.getFullYear() - birthDate.getFullYear();
                    const monthDiff = today.getMonth() - birthDate.getMonth();
                    
                    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                        age--;
                    }
                    
                    console.log('Patient age:', age);
                });
            }*/
        });

        // EXISTING FUNCTIONS (kept for compatibility)
        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        }

        function handleSearch() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            filteredPatients = patientsData.filter(patient => 
                patient.name.toLowerCase().includes(searchTerm) ||
                patient.id.toLowerCase().includes(searchTerm) ||
                patient.phone.toLowerCase().includes(searchTerm) ||
                patient.email.toLowerCase().includes(searchTerm)
            );
            renderPatients();
        }

        function applyFilters() {
            const statusFilter = document.getElementById('statusFilter').value;
            const genderFilter = document.getElementById('genderFilter').value;
            const ageFilter = document.getElementById('ageFilter').value;
            
            filteredPatients = patientsData.filter(patient => {
                const statusMatch = !statusFilter || patient.status === statusFilter;
                const genderMatch = !genderFilter || patient.gender.toLowerCase() === genderFilter;
                
                let ageMatch = true;
                if (ageFilter) {
                    const age = patient.age;
                    switch(ageFilter) {
                        case '0-18': ageMatch = age <= 18; break;
                        case '19-35': ageMatch = age >= 19 && age <= 35; break;
                        case '36-60': ageMatch = age >= 36 && age <= 60; break;
                        case '60+': ageMatch = age > 60; break;
                    }
                }
                
                return statusMatch && genderMatch && ageMatch;
            });
            renderPatients();
        }

        function applySorting() {
            const sortBy = document.getElementById('sortBy').value;
            
            filteredPatients.sort((a, b) => {
                switch(sortBy) {
                    case 'name': return a.name.localeCompare(b.name);
                    case 'age': return a.age - b.age;
                    case 'lastVisit': return new Date(b.lastVisit) - new Date(a.lastVisit);
                    default: return a.name.localeCompare(b.name);
                }
            });
            renderPatients();
        }

        function viewPatientDetails(patientId) {
            const patient = patientsData.find(p => p.id === patientId);
            if (patient) {
                document.getElementById('modalName').textContent = patient.name;
                document.getElementById('modalId').textContent = `Patient ID: ${patient.id}`;
                document.getElementById('modalStatus').textContent = patient.status.charAt(0).toUpperCase() + patient.status.slice(1);
                document.getElementById('modalStatus').className = `status-badge ${patient.status}`;
                document.getElementById('modalAvatar').textContent = patient.name.split(' ').map(n => n[0]).join('');
                
                document.getElementById('patientModal').classList.add('show');
            }
        }

        function closePatientModal() {
            document.getElementById('patientModal').classList.remove('show');
        }

        function editPatient(patientId) {
            //document.getElementById('modalTitle').innerText = "Edit Patient";

            // Fetch patient data from backend
            fetch(`http://localhost:8080/api/patient/${patientId}`)
                .then(res => res.json())
                .then(patient => {
                    fillPatientForm(patient);
                    document.getElementById("patientIdHidden").value = patientId;
                    document.getElementById('addPatientModal').classList.add('show');
                    document.body.style.overflow = 'hidden';
                });

            const modal = document.getElementById('addPatientModal');
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        function fillPatientForm(patient) {
            // Hidden field for ID
            document.getElementById('patientIdHidden').value = patient.id;

            // Personal Information
            document.getElementById('firstName').value = patient.firstName || '';
            document.getElementById('middleName').value = patient.middleName || '';
            document.getElementById('lastName').value = patient.lastName || '';
            document.getElementById('dateOfBirth').value = patient.dateOfBirth || '';
            if(patient.gender) {
                const genderInput = document.querySelector(`input[name="gender"][value="${patient.gender}"]`);
                if(genderInput) genderInput.checked = true;
            }
            document.getElementById('bloodType').value = patient.bloodType || '';
            document.getElementById('maritalStatus').value = patient.maritalStatus || '';
            document.getElementById('nationality').value = patient.nationality || '';
            document.getElementById('occupation').value = patient.occupation || '';
            document.getElementById('govIdType').value = patient.govIdType || '';
            document.getElementById('govIdNo').value = patient.govIdNo || '';

            // Contact Information
            document.getElementById('phone').value = patient.phone || '';
            document.getElementById('email').value = patient.email || '';
            document.getElementById('address').value = patient.address || '';
            document.getElementById('city').value = patient.city || '';
            document.getElementById('state').value = patient.state || '';
            document.getElementById('zipCode').value = patient.zipCode || '';

            // Emergency Contact
            document.getElementById('emergencyName').value = patient.emergencyName || '';
            document.getElementById('emergencyRelation').value = patient.emergencyRelation || '';
            document.getElementById('emergencyPhone').value = patient.emergencyPhone || '';

            // Medical Information
            document.getElementById('height').value = patient.height || '';
            document.getElementById('weight').value = patient.weight || '';
            document.getElementById('healthStatus').value = patient.healthStatus || '';
            document.getElementById('insuranceProvider').value = patient.insuranceProvider || '';
            document.getElementById('insuranceNumber').value = patient.insuranceNumber || '';
            document.getElementById('allergies').value = patient.allergies || '';
            document.getElementById('medications').value = patient.medications || '';
            document.getElementById('medicalHistory').value = patient.medicalHistory || '';

            // Past Appointment
            document.getElementById('visitedDoctor').value = patient.visitedDoctor || '';
            document.getElementById('comments').value = patient.comments || '';
            document.getElementById('apppointmentDate').value = patient.apppointmentDate || '';
            document.getElementById('assignedDoctor').value = patient.assignedDoctor || '';
            document.getElementById('curComments').value = patient.curComments || '';

            // Additional Information
            document.getElementById('visitReason').value = patient.visitReason || '';
            document.getElementById('additionalNotes').value = patient.additionalNotes || '';
        }



        function deletePatient(patientId) {
            popup.confirm('Are you sure you want to delete this patient?', () => {
                fetch(`http://localhost:8080/api/patient/delete/${patientId}`, {
                method: "DELETE"
            })
            .then(async response => {
                const data = await response.json(); // parse JSON
                console.log(data);
                console.log(response);
                if (response.ok) {
                    //alert(response.message);
                    //popup.success(data.message);
                    popup.success(data.message, {
                        onConfirm: () => {
                            // Remove deleted patient from local array
                            patientsData = patientsData.filter(p => p.id !== patientId);
                            filteredPatients = filteredPatients.filter(p => p.id !== patientId);

                            // Re-render table
                            renderPatients();
                        }
                    });
                } else {
                    popup.error("Deletion failed!");
                }
            })
            .catch(error => {
                console.error("Error:", error);
                popup.error("An error occurred while deleting patient.");
            });      
            });
        }

        function changePage(direction) {
            console.log('Change page:', direction);
        }

        function goToPage(page) {
            console.log('Go to page:', page);
        }

        function importData() {
            console.log('Import data');
        }

        function exportData() {
                // Backend URL for Excel export
                const url = "http://localhost:8080/api/patient/export/excel";

                // Create temporary link element
                const link = document.createElement("a");
                link.href = url;
                link.download = "patients.xlsx"; // filename for download
                document.body.appendChild(link);

                // Trigger click
                link.click();

                // Clean up
                document.body.removeChild(link);
        }

        function openProfile() {
            console.log('Open profile');
        }

        function logout() {
            if (confirm('Are you sure you want to logout?')) {
                console.log('Logout');
            }
        }

        function goToDashboard() {
            console.log('Go to dashboard');
        }