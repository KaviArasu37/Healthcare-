// The API runs on http://localhost:5000.
// - When the Express server itself serves the page (port 5000) we use the same origin.
// - When the page is opened with Live Server (any other port) or directly from disk (file://)
//   we point at the backend on http://localhost:5000.
const API_BASE = (() => {
    if (window.location.protocol === 'file:') return 'http://localhost:5000';
    if (window.location.port && window.location.port !== '5000') return 'http://localhost:5000';
    return '';
})();

const API_FALLBACK_BASE = 'http://localhost:5000';

// Calls the API and retries against the fallback base on a network failure
// (e.g. the page is served from a port the backend does not know about).
async function apiRequest(path, options = {}) {
    const bases = [...new Set([API_BASE, API_FALLBACK_BASE])];
    let lastError;
    for (const base of bases) {
        try {
            const res = await fetch(base + path, options);
            const text = await res.text();
            let data = null;
            if (text) {
                try {
                    data = JSON.parse(text);
                } catch (parseErr) {
                    throw new Error('The server sent an unexpected response. Make sure the backend is running on http://localhost:5000.');
                }
            }
            return { res, data: data || {} };
        } catch (err) {
            lastError = err;
        }
    }
    throw lastError || new Error('Unable to reach the server.');
}

// Parses a yyyy-mm-dd date input as local time so the chosen day is not shifted.
function parseLocalDate(value) {
    if (!value) return null;
    const d = new Date(value + 'T00:00:00');
    return isNaN(d.getTime()) ? null : d;
}

function formatDate(value) {
    const d = parseLocalDate(value);
    return d ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—';
}

// ---- Auto demo booking ---------------------------------------------------
// Open the page with ?auto=1 and it will fill the form and submit it by itself.
// Set ALWAYS_AUTO_BOOK to true to do that on every page load.
const ALWAYS_AUTO_BOOK = false;

function isAutoBookEnabled() {
    if (ALWAYS_AUTO_BOOK) return true;
    return new URLSearchParams(window.location.search).get('auto') === '1';
}

function tomorrowISO() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
}

function autoBookAppointment() {
    const doctor = doctors[0];
    if (!doctor) return;

    const values = {
        patientName: 'Demo Patient',
        patientAge: '30',
        patientGender: 'Male',
        patientPhone: '9876543210',
        patientEmail: 'demo.patient@example.com',
        doctorSelect: doctor._id,
        timeSlot: '10:00 AM',
        symptoms: 'Automatically submitted demo appointment.'
    };

    Object.entries(values).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    const dateEl = document.getElementById('appointmentDate');
    if (dateEl) {
        dateEl.value = tomorrowISO();
        dateEl.dispatchEvent(new Event('change', { bubbles: true }));
    }

    updateSummary();
    document.getElementById('appointmentForm').requestSubmit();
}

const fallbackDoctors = [
    { _id: '1', name: 'Dr. Saravana', specialization: 'Cardiologist', experience: 10, hospital: 'City Heart Hospital', fee: 700, availableDays: ['Monday', 'Wednesday', 'Friday'], rating: 4.8, image: '❤️' },
    { _id: '2', name: 'Dr. Johnny', specialization: 'Dentist', experience: 8, hospital: 'Smile Care Dental Clinic', fee: 500, availableDays: ['Tuesday', 'Thursday', 'Saturday'], rating: 4.6, image: '🦷' },
    { _id: '3', name: 'Dr. Emily willy', specialization: 'Orthopedic', experience: 12, hospital: 'Bone & Joint Center', fee: 800, availableDays: ['Monday', 'Tuesday', 'Thursday'], rating: 4.9, image: '🦴' },
    { _id: '4', name: 'Dr. Mahenran', specialization: 'Neurologist', experience: 15, hospital: 'Brain Care Institute', fee: 1200, availableDays: ['Wednesday', 'Thursday', 'Friday'], rating: 4.7, image: '🧠' },
    { _id: '5', name: 'Dr. Limia', specialization: 'Pediatrician', experience: 9, hospital: 'Kids Health Clinic', fee: 600, availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], rating: 4.9, image: '👶' },
    { _id: '6', name: 'Dr. Robert Kim', specialization: 'Cardiologist', experience: 14, hospital: 'City Heart Hospital', fee: 900, availableDays: ['Tuesday', 'Thursday', 'Saturday'], rating: 4.5, image: '❤️' },
    { _id: '7', name: 'Dr. bargaw', specialization: 'Dentist', experience: 6, hospital: 'Smile Care Dental Clinic', fee: 450, availableDays: ['Monday', 'Wednesday', 'Friday'], rating: 4.4, image: '🦷' },
    { _id: '8', name: 'Dr. Dhoni', specialization: 'Orthopedic', experience: 11, hospital: 'Sports Injury Center', fee: 750, availableDays: ['Monday', 'Wednesday', 'Saturday'], rating: 4.6, image: '🦴' }
];

let doctors = [...fallbackDoctors];

async function fetchDoctors() {
    try {
        const { data } = await apiRequest('/api/doctors');
        doctors = (data.doctors && data.doctors.length) ? data.doctors : fallbackDoctors;
    } catch (err) {
        console.error('Failed to load doctors, using built-in list:', err);
        doctors = fallbackDoctors;
    }
    showDoctors(doctors);
    populateDoctorSelect();
}

function showDoctors(list) {
    const grid = document.getElementById('doctorsGrid');
    if (!grid) return;
    const arr = list || doctors;
    if (!arr.length) {
        grid.innerHTML = '<div class="no-doctors"><div class="icon">🔍</div><h3>No Doctors Found</h3><p>Try adjusting your search or filter criteria.</p></div>';
        return;
    }
    grid.innerHTML = arr.map(d =>
        `<div class="doctor-card">
            <div class="doctor-card-image">${d.image}</div>
            <div class="doctor-card-body">
                <h3>${d.name}</h3>
                <div class="doctor-specialty">${d.specialization}</div>
                <div class="doctor-details">
                    <div class="doctor-detail"><span>🏥</span><span>${d.hospital}</span></div>
                    <div class="doctor-detail"><span>📅</span><span>${d.experience} Years Experience</span></div>
                </div>
                <div class="doctor-rating">
                    <span class="stars">${'⭐'.repeat(Math.round(d.rating))}</span>
                    <span class="rating-value">(${d.rating})</span>
                </div>
                <div class="doctor-fee">₹${d.fee}</div>
                <button class="btn btn-primary" onclick="document.getElementById('doctorSelect').value='${d._id}';document.getElementById('doctorSelect').dispatchEvent(new Event('change'));document.getElementById('appointment').scrollIntoView({behavior:'smooth'})">Book Appointment</button>
            </div>
        </div>`
    ).join('');
}

async function filterDoctors() {
    const params = new URLSearchParams();
    const filter = document.getElementById('specializationFilter').value;
    const search = document.getElementById('doctorSearch').value.toLowerCase().trim();
    if (filter) params.set('specialization', filter);
    if (search) params.set('search', search);
    try {
        const { data } = await apiRequest('/api/doctors?' + params.toString());
        showDoctors((data.doctors && data.doctors.length) ? data.doctors : doctors);
    } catch (err) {
        console.error('Filter failed, filtering local list:', err);
        let filtered = doctors;
        if (filter) filtered = filtered.filter(d => d.specialization.toLowerCase() === filter.toLowerCase());
        if (search) filtered = filtered.filter(d => d.name.toLowerCase().includes(search));
        showDoctors(filtered);
    }
}

function populateDoctorSelect() {
    const sel = document.getElementById('doctorSelect');
    if (!sel) return;
    sel.innerHTML = '<option value="">-- Select Doctor --</option>' +
        doctors.map(d => `<option value="${d._id}">${d.name} - ${d.specialization}</option>`).join('');
}

function populateTimeSlots() {
    const slot = document.getElementById('timeSlot');
    if (!slot) return;
    const slots = ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'];
    slot.innerHTML = '<option value="">-- Select Time Slot --</option>' + slots.map(s => `<option value="${s}">${s}</option>`).join('');
}

function updateSummary() {
    const el = document.getElementById('summaryContent');
    if (!el) return;
    const dId = document.getElementById('doctorSelect').value;
    const doctor = dId ? doctors.find(x => x._id === dId) : null;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('timeSlot').value;
    const patient = document.getElementById('patientName').value;
    if (!doctor && !date && !time && !patient) {
        el.innerHTML = '<div class="summary-empty"><div class="icon">📋</div><p>Fill in the form details to see the appointment summary here.</p></div>';
        return;
    }
    const fmtDate = formatDate(date);
    el.innerHTML =
        `<div class="summary-item"><span class="summary-label">Doctor</span><span class="summary-value">${doctor ? doctor.name : '—'}</span></div>
        <div class="summary-item"><span class="summary-label">Specialization</span><span class="summary-value">${doctor ? doctor.specialization : '—'}</span></div>
        <div class="summary-item"><span class="summary-label">Date</span><span class="summary-value">${fmtDate}</span></div>
        <div class="summary-item"><span class="summary-label">Time</span><span class="summary-value">${time || '—'}</span></div>
        <div class="summary-item"><span class="summary-label">Patient</span><span class="summary-value">${patient || '—'}</span></div>
        <div class="summary-item"><span class="summary-label">Fee</span><span class="summary-value" style="color:var(--primary);font-size:1.1rem">₹${doctor ? doctor.fee : '—'}</span></div>`;
}

function validateForm() {
    let valid = true;
    const checks = [
        { id: 'patientName', err: 'nameError', test: v => v.trim() !== '', msg: 'Please enter patient name.' },
        { id: 'patientAge', err: 'ageError', test: v => { const a = parseInt(v); return !isNaN(a) && a >= 1 && a <= 120; }, msg: 'Age must be between 1 and 120.' },
        { id: 'patientGender', err: 'genderError', test: v => v !== '', msg: 'Please select gender.' },
        { id: 'patientPhone', err: 'phoneError', test: v => /^\d{10}$/.test(v.replace(/\s/g, '')), msg: 'Phone must be exactly 10 digits.' },
        { id: 'patientEmail', err: 'emailError', test: v => v.includes('@') && v.includes('.'), msg: 'Please enter a valid email address.' },
        { id: 'doctorSelect', err: 'doctorError', test: v => v !== '', msg: 'Please select a doctor.' },
        { id: 'appointmentDate', err: 'dateError', test: v => v !== '', msg: 'Please select a date.' },
        { id: 'timeSlot', err: 'timeError', test: v => v !== '', msg: 'Please select a time slot.' },
        { id: 'symptoms', err: 'symptomsError', test: v => v.trim() !== '', msg: 'Please describe symptoms.' }
    ];
    checks.forEach(c => {
        const inp = document.getElementById(c.id);
        const err = document.getElementById(c.err);
        if (!inp || !err) return;
        if (c.test(inp.value)) {
            inp.classList.remove('error');
            err.classList.remove('visible');
        } else {
            inp.classList.add('error');
            err.textContent = c.msg;
            err.classList.add('visible');
            valid = false;
        }
    });
    if (valid) {
        const dateInp = document.getElementById('appointmentDate');
        const dateErr = document.getElementById('dateError');
        if (dateInp && dateErr && dateInp.value) {
            const sel = parseLocalDate(dateInp.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (!sel || sel <= today) {
                dateInp.classList.add('error');
                dateErr.textContent = 'Please choose a future date.';
                dateErr.classList.add('visible');
                valid = false;
            }
        }
    }
    return valid;
}

function clearForm() {
    const form = document.getElementById('appointmentForm');
    if (form) form.reset();
    document.querySelectorAll('.error').forEach(e => e.classList.remove('error'));
    document.querySelectorAll('.error-message').forEach(e => { e.classList.remove('visible'); e.textContent = ''; });
    document.getElementById('timeSlot').innerHTML = '<option value="">-- Select Doctor First --</option>';
    updateSummary();
}

function showNotification(info) {
    const ov = document.getElementById('notificationOverlay');
    if (!ov) return;
    hideError();
    document.getElementById('notifPatientName').textContent = info.patient || '—';
    document.getElementById('notifDoctorName').textContent = info.doctor || '—';
    document.getElementById('notifDate').textContent = info.date || '—';
    document.getElementById('notifTime').textContent = info.time || '—';
    const idEl = document.getElementById('notifAppointmentId');
    if (idEl) idEl.textContent = info.id || '—';
    ov.classList.add('show');
}

function hideNotification() {
    const ov = document.getElementById('notificationOverlay');
    if (ov) ov.classList.remove('show');
}

function showError(message, hint) {
    const ov = document.getElementById('errorOverlay');
    if (!ov) {
        alert(message);
        return;
    }
    hideNotification();
    document.getElementById('errorMessage').textContent = message;
    const hintEl = document.getElementById('errorHint');
    if (hintEl) {
        hintEl.textContent = hint || 'Please check that the backend server is running on http://localhost:5000, then try again.';
    }
    ov.classList.add('show');
}

function hideError() {
    const ov = document.getElementById('errorOverlay');
    if (ov) ov.classList.remove('show');
}

async function bookAppointment(e) {
    e.preventDefault();
    if (!validateForm()) return;

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ Booking...';
    }

    const dId = document.getElementById('doctorSelect').value;
    const doctor = doctors.find(x => x._id === dId);
    const payload = {
        patientName: document.getElementById('patientName').value.trim(),
        patientAge: document.getElementById('patientAge').value,
        patientGender: document.getElementById('patientGender').value,
        patientPhone: document.getElementById('patientPhone').value.replace(/\s/g, ''),
        patientEmail: document.getElementById('patientEmail').value.trim(),
        doctorId: dId,
        appointmentDate: document.getElementById('appointmentDate').value,
        timeSlot: document.getElementById('timeSlot').value,
        symptoms: document.getElementById('symptoms').value.trim()
    };

    try {
        const { data } = await apiRequest('/api/appointments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!data.success) throw new Error(data.message || 'The server rejected the appointment.');

        const appointment = data.appointment || {};
        showNotification({
            id: appointment._id || '—',
            patient: payload.patientName,
            doctor: appointment.doctorName || (doctor ? doctor.name : '—'),
            date: formatDate(payload.appointmentDate),
            time: payload.timeSlot
        });
        clearForm();
    } catch (err) {
        console.error('Appointment booking failed:', err);
        const message = (err && err.message) ? err.message : 'Something went wrong.';
        const isNetworkError = err instanceof TypeError || /failed to fetch|networkerror|load failed|reach the server/i.test(message);
        if (isNetworkError) {
            showError(
                'Could not connect to the booking server.',
                'Start the backend by running "npm start" in the backend folder (or in the project root), then submit the form again.'
            );
        } else {
            showError(message, 'Please review the form details and try again.');
        }
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    }
}

async function submitContact(e) {
    e.preventDefault();
    const payload = {
        name: document.getElementById('contactName').value.trim(),
        email: document.getElementById('contactEmail').value.trim(),
        subject: document.getElementById('contactSubject').value.trim(),
        message: document.getElementById('contactMessage').value.trim()
    };
    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
        alert('Please fill in all contact fields.');
        return;
    }
    try {
        const { data } = await apiRequest('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!data.success) throw new Error(data.message || 'The server rejected the message.');
        alert('Message sent successfully! We will get back to you soon.');
        e.target.reset();
    } catch (err) {
        console.error('Contact form failed:', err);
        const message = (err && err.message) ? err.message : 'Something went wrong.';
        const isNetworkError = err instanceof TypeError || /failed to fetch|networkerror|load failed|reach the server/i.test(message);
        alert(isNetworkError
            ? 'Could not connect to the server. Please start the backend (npm start) and try again.'
            : 'Failed to send message: ' + message);
    }
}

function animateNumbers() {
    document.querySelectorAll('.stat-item h3').forEach(el => {
        const target = parseInt(el.textContent.replace(/[+,K]/g, ''));
        let current = 0;
        const steps = 60;
        const inc = target / steps;
        let i = 0;
        const timer = setInterval(() => {
            i++;
            current = Math.round(inc * i);
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current + (el.textContent.includes('+') ? '+' : '');
        }, 2000 / steps);
    });
}

document.addEventListener('DOMContentLoaded', async function () {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }));
    }

    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + path.replace('.html', '') || (path === 'index.html' && a.getAttribute('href') === '#home')));

    const statsObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { animateNumbers(); statsObserver.disconnect(); } });
    }, { threshold: 0.5 });
    const statsSection = document.querySelector('.stats');
    if (statsSection) statsObserver.observe(statsSection);

    populateTimeSlots();
    updateSummary();

    document.getElementById('doctorSearch').addEventListener('input', filterDoctors);
    document.getElementById('specializationFilter').addEventListener('change', filterDoctors);
    document.getElementById('doctorSelect').addEventListener('change', function () {
        if (this.value) populateTimeSlots();
        else document.getElementById('timeSlot').innerHTML = '<option value="">-- Select Doctor First --</option>';
        updateSummary();
    });
    document.getElementById('appointmentDate').addEventListener('change', updateSummary);
    ['patientName', 'patientAge', 'patientGender', 'patientPhone', 'patientEmail', 'timeSlot', 'symptoms'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.addEventListener('input', updateSummary); el.addEventListener('change', updateSummary); }
    });
    document.getElementById('appointmentForm').addEventListener('submit', bookAppointment);

    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) contactForm.addEventListener('submit', submitContact);

    document.getElementById('notificationOverlay').addEventListener('click', function (e) { if (e.target === this) hideNotification(); });
    document.getElementById('errorOverlay').addEventListener('click', function (e) { if (e.target === this) hideError(); });

    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    await fetchDoctors();
    if (isAutoBookEnabled()) autoBookAppointment();
});
