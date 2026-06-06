const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded body (for form submissions)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ─── Doctors Data ────────────────────────────────────────────────────────────
const doctors = [
  {
    id: 1,
    name: 'Dr. Ayesha Khan',
    specialty: 'General Physician',
    fee: 'Rs. 1,000',
    schedule: 'Mon–Sat · 9:00 am – 1:00 pm',
    education: 'MBBS – University of Health Sciences',
    experience: '10 Years Experience',
    avatar: 'https://ui-avatars.com/api/?name=Ayesha+Khan&background=1a5c38&color=fff&size=200&bold=true&rounded=true'
  },
  {
    id: 2,
    name: 'Dr. Imran Ahmed',
    specialty: 'Cardiologist',
    fee: 'Rs. 2,500',
    schedule: 'Mon–Fri · 6:00 pm – 9:00 pm',
    education: 'MBBS, FCPS (Cardiology)',
    experience: '15 Years Experience',
    avatar: 'https://ui-avatars.com/api/?name=Imran+Ahmed&background=1a5c38&color=fff&size=200&bold=true&rounded=true'
  },
  {
    id: 3,
    name: 'Dr. Sara Malik',
    specialty: 'Gynecologist',
    fee: 'Rs. 1,500',
    schedule: 'Tue, Thu, Sat · 10:00 am – 1:00 pm',
    education: 'MBBS, FCPS (Gynecology)',
    experience: '12 Years Experience',
    avatar: 'https://ui-avatars.com/api/?name=Sara+Malik&background=1a5c38&color=fff&size=200&bold=true&rounded=true'
  },
  {
    id: 4,
    name: 'Dr. Khalid Hussain',
    specialty: 'Orthopedic Surgeon',
    fee: 'Rs. 2,000',
    schedule: 'Mon, Wed, Fri · 5:00 pm – 8:00 pm',
    education: 'MBBS, FCPS (Orthopedics)',
    experience: '18 Years Experience',
    avatar: 'https://ui-avatars.com/api/?name=Khalid+Hussain&background=1a5c38&color=fff&size=200&bold=true&rounded=true'
  },
  {
    id: 5,
    name: 'Dr. Fatima Zahra',
    specialty: 'Pediatrician',
    fee: 'Rs. 1,200',
    schedule: 'Mon–Sat · 9:00 am – 12:00 pm',
    education: 'MBBS, DCH, FCPS (Pediatrics)',
    experience: '8 Years Experience',
    avatar: 'https://ui-avatars.com/api/?name=Fatima+Zahra&background=1a5c38&color=fff&size=200&bold=true&rounded=true'
  },
  {
    id: 6,
    name: 'Dr. Usman Ali',
    specialty: 'Dermatologist',
    fee: 'Rs. 1,500',
    schedule: 'Mon–Fri · 4:00 pm – 7:00 pm',
    education: 'MBBS, FCPS (Dermatology)',
    experience: '9 Years Experience',
    avatar: 'https://ui-avatars.com/api/?name=Usman+Ali&background=1a5c38&color=fff&size=200&bold=true&rounded=true'
  }
];

// ─── Services Data ────────────────────────────────────────────────────────────
const services = [
  {
    title: 'Emergency Care',
    description: '24/7 emergency services with state-of-the-art trauma units and rapid response teams.',
    icon: 'bi-hospital',
    color: 'danger'
  },
  {
    title: 'OPD Services',
    description: 'Comprehensive outpatient department with specialist consultations across all major disciplines.',
    icon: 'bi-person-badge',
    color: 'primary'
  },
  {
    title: 'Laboratory',
    description: 'Advanced diagnostic laboratory with latest equipment for accurate and timely test results.',
    icon: 'bi-capsule',
    color: 'warning'
  },
  {
    title: 'Radiology',
    description: 'Full-service radiology including X-Ray, Ultrasound, CT Scan, and MRI facilities.',
    icon: 'bi-activity',
    color: 'info'
  },
  {
    title: 'Pharmacy',
    description: '24-hour in-house pharmacy stocked with all essential and specialist medications.',
    icon: 'bi-bag-plus',
    color: 'success'
  },
  {
    title: 'ICU / CCU',
    description: 'Modern Intensive Care and Coronary Care Units with round-the-clock specialist monitoring.',
    icon: 'bi-heart-pulse',
    color: 'danger'
  },
  {
    title: 'Maternity Ward',
    description: 'Dedicated maternity services including antenatal, delivery, and postnatal care.',
    icon: 'bi-gender-female',
    color: 'pink'
  },
  {
    title: 'Surgery',
    description: 'Advanced surgical suites for general, laparoscopic, orthopedic, and cardiac procedures.',
    icon: 'bi-scissors',
    color: 'secondary'
  }
];

// ─── Routes ───────────────────────────────────────────────────────────────────

// GET /
app.get('/', (req, res) => {
  res.render('index', {
    title: 'Home',
    activePage: 'home',
    doctors: doctors.slice(0, 3),
    services: services.slice(0, 4)
  });
});

// GET /about
app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us',
    activePage: 'about'
  });
});

// GET /doctors
app.get('/doctors', (req, res) => {
  res.render('doctors', {
    title: 'Our Doctors',
    activePage: 'doctors',
    doctors: doctors
  });
});

// GET /services
app.get('/services', (req, res) => {
  res.render('services', {
    title: 'Our Services',
    activePage: 'services',
    services: services
  });
});

// GET /appointment
app.get('/appointment', (req, res) => {
  res.render('appointment', {
    title: 'Book Appointment',
    activePage: 'appointment',
    doctors: doctors,
    success: false,
    formData: {}
  });
});

// POST /appointment
app.post('/appointment', (req, res) => {
  const { name, phone, doctor, date, time, message } = req.body;
  res.render('appointment', {
    title: 'Book Appointment',
    activePage: 'appointment',
    doctors: doctors,
    success: true,
    formData: { name, phone, doctor, date, time, message }
  });
});

// GET /contact
app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us',
    activePage: 'contact'
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).render('404', {
    title: '404 – Page Not Found',
    activePage: ''
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅  National Hospital Faisalabad running at http://localhost:${PORT}`);
});
