
const PATIENT_API = "/api/patients";
const DOCTOR_API = "/api/doctors";
const APPOINTMENT_API = "/api/appointments";

// Navigation
function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(section => {
        section.hidden = true;
    });

    document.getElementById(sectionId).hidden = false;

    document.querySelectorAll("nav button").forEach(button => {
        button.classList.toggle(
            "active",
            button.getAttribute("onclick")?.includes(sectionId)
        );
    });

    if (sectionId === "dashboard") loadDashboard();
    if (sectionId === "patients") loadPatients();
    if (sectionId === "doctors") loadDoctors();
    if (sectionId === "appointments") loadAppointments();
}

// Login
document.getElementById("loginForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const status = document.getElementById("loginStatus");
    status.textContent = "Signing in...";

    try {
        const response = await fetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            credentials: "same-origin",
            body: new URLSearchParams({
                username: document.getElementById("username").value,
                password: document.getElementById("password").value
            })
        });

        if (response.ok) {
            document.getElementById("loginSection").hidden = true;
            document.getElementById("appContent").hidden = false;
            document.getElementById("password").value = "";

            showSection("dashboard");
            loadPatients();
            loadDoctors();
            loadAppointments();
        } else {
            status.textContent = "Invalid username or password.";
        }
    } catch (error) {
        status.textContent = "Unable to connect. Try again.";
        console.error(error);
    }
});

// Logout
async function logout() {
    try {
        const response = await fetch("/logout", {
            method: "POST",
            credentials: "same-origin"
        });

        if (response.ok || response.redirected) {
            location.reload();
        } else {
            alert("Unable to logout. Please try again.");
        }
    } catch (error) {
        alert("Logout failed.");
    }
}

// Dashboard
async function loadDashboard() {
    try {
        const responses = await Promise.all([
            fetch(PATIENT_API, { credentials: "same-origin" }),
            fetch(DOCTOR_API, { credentials: "same-origin" }),
            fetch(APPOINTMENT_API, { credentials: "same-origin" })
        ]);

        if (!responses.every(response => response.ok)) return;

        const [patients, doctors, appointments] =
            await Promise.all(responses.map(response => response.json()));

        document.getElementById("patientCount").textContent = patients.length;
        document.getElementById("doctorCount").textContent = doctors.length;
        document.getElementById("appointmentCount").textContent = appointments.length;
    } catch (error) {
        console.error("Dashboard error:", error);
    }
}

// Display records
function displayRecords(containerId, records, fields, apiUrl) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    if (!records.length) {
        container.innerHTML = "<p>No records available yet.</p>";
        return;
    }

    const wrapper = document.createElement("div");
    wrapper.style.overflowX = "auto";

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    fields.forEach(field => {
        const th = document.createElement("th");
        th.textContent = field.label;
        headerRow.appendChild(th);
    });

    const actionHeader = document.createElement("th");
    actionHeader.textContent = "Action";
    headerRow.appendChild(actionHeader);

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    records.forEach(record => {
        const row = document.createElement("tr");

        fields.forEach(field => {
            const cell = document.createElement("td");
            cell.textContent = record[field.key] ?? "-";

            if (field.key === "status") {
                cell.style.color = "#087f8c";
                cell.style.fontWeight = "700";
            }

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "danger-btn";
        deleteButton.onclick = () => deleteRecord(apiUrl, record.id);

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    wrapper.appendChild(table);
    container.appendChild(wrapper);
}

// Load patients
async function loadPatients() {
    try {
        const response = await fetch(PATIENT_API, {
            credentials: "same-origin"
        });

        if (!response.ok) {
            document.getElementById("patientList").textContent = "Please log in first.";
            return;
        }

        const patients = await response.json();

        displayRecords("patientList", patients, [
            { key: "name", label: "Patient Name" },
            { key: "email", label: "Email" },
            { key: "phone", label: "Phone" },
            { key: "age", label: "Age" }
        ], PATIENT_API);

        loadDashboard();
    } catch (error) {
        console.error(error);
    }
}

// Add patient
document.getElementById("patientForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const patient = {
        name: document.getElementById("pName").value,
        email: document.getElementById("pEmail").value,
        phone: document.getElementById("pPhone").value,
        age: Number(document.getElementById("pAge").value)
    };

    try {
        const response = await fetch(PATIENT_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(patient)
        });

        if (response.ok) {
            alert("Patient added successfully!");
            this.reset();
            loadPatients();
        } else {
            alert("Unable to add patient.");
        }
    } catch (error) {
        alert("Server connection failed.");
    }
});

// Load doctors
async function loadDoctors() {
    try {
        const response = await fetch(DOCTOR_API, {
            credentials: "same-origin"
        });

        if (!response.ok) {
            document.getElementById("doctorList").textContent = "Please log in first.";
            return;
        }

        const doctors = await response.json();

        displayRecords("doctorList", doctors, [
            { key: "name", label: "Doctor Name" },
            { key: "specialization", label: "Specialization" },
            { key: "email", label: "Email" },
            { key: "phone", label: "Phone" }
        ], DOCTOR_API);

        loadDashboard();
    } catch (error) {
        console.error(error);
    }
}

// Add doctor
document.getElementById("doctorForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const doctor = {
        name: document.getElementById("dName").value,
        specialization: document.getElementById("dSpecialization").value,
        email: document.getElementById("dEmail").value,
        phone: document.getElementById("dPhone").value
    };

    try {
        const response = await fetch(DOCTOR_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(doctor)
        });

        if (response.ok) {
            alert("Doctor added successfully!");
            this.reset();
            loadDoctors();
        } else {
            alert("Unable to add doctor.");
        }
    } catch (error) {
        alert("Server connection failed.");
    }
});

// Load appointments
async function loadAppointments() {
    try {
        const response = await fetch(APPOINTMENT_API, {
            credentials: "same-origin"
        });

        if (!response.ok) {
            document.getElementById("appointmentList").textContent = "Please log in first.";
            return;
        }

        const appointments = await response.json();

        displayRecords("appointmentList", appointments, [
            { key: "patientName", label: "Patient" },
            { key: "doctorName", label: "Doctor" },
            { key: "appointmentDate", label: "Date" },
            { key: "reason", label: "Reason" },
            { key: "status", label: "Status" }
        ], APPOINTMENT_API);

        loadDashboard();
    } catch (error) {
        console.error(error);
    }
}

// Add appointment
document.getElementById("appointmentForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const appointment = {
        patientName: document.getElementById("aPatient").value,
        doctorName: document.getElementById("aDoctor").value,
        appointmentDate: document.getElementById("aDate").value,
        reason: document.getElementById("aReason").value
    };

    try {
        const response = await fetch(APPOINTMENT_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(appointment)
        });

        if (response.ok) {
            alert("Appointment booked successfully!");
            this.reset();
            loadAppointments();
        } else {
            alert("Unable to book appointment.");
        }
    } catch (error) {
        alert("Server connection failed.");
    }
});

// Delete record
async function deleteRecord(apiUrl, id) {
    if (!confirm("Are you sure you want to delete this record?")) return;

    try {
        const response = await fetch(`${apiUrl}/${id}`, {
            method: "DELETE",
            credentials: "same-origin"
        });

        if (response.ok) {
            alert("Record deleted successfully!");

            if (apiUrl === PATIENT_API) loadPatients();
            if (apiUrl === DOCTOR_API) loadDoctors();
            if (apiUrl === APPOINTMENT_API) loadAppointments();
        } else {
            alert("Unable to delete record.");
        }
    } catch (error) {
        alert("Server connection failed.");
    }
}
