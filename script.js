const eventPrices = {
    'Tech Conference': 1500,
    'Business Summit': 2000,
    'Music Festival': 1800,
    'Sports Championship': 2200,
    'Food Carnival': 1200,
};

const formatCurrency = (amount) => `₹${amount.toLocaleString('en-IN')}`;

const getSummaryRows = () => {
    const bookingSummary = document.querySelector('.booking-summary');
    if (!bookingSummary) return [];
    return Array.from(bookingSummary.querySelectorAll('.summary-row span:last-child'));
};

const updateBookingSummary = () => {
    const eventSelect = document.getElementById('eventSelect');
    const ticketCount = document.getElementById('ticketCount');
    if (!eventSelect || !ticketCount) return;

    const selectedEvent = eventSelect.value === 'Select Event' ? 'Tech Conference' : eventSelect.value;
    const tickets = Math.max(1, Number(ticketCount.value) || 1);
    const price = eventPrices[selectedEvent] || eventPrices['Tech Conference'];
    const total = price * tickets;

    const summaryCells = getSummaryRows();
    if (summaryCells.length >= 4) {
        summaryCells[0].textContent = selectedEvent;
        summaryCells[1].textContent = tickets;
        summaryCells[2].textContent = formatCurrency(price);
        summaryCells[3].textContent = formatCurrency(total);
    }
};

const handleFormSubmit = (event) => {
    event.preventDefault();
    updateBookingSummary();
    alert('Thank you for registering! Our team will contact you with the next steps.');
    event.target.reset();
    const eventSelect = document.getElementById('eventSelect');
    const ticketCount = document.getElementById('ticketCount');
    if (eventSelect) eventSelect.value = 'Tech Conference';
    if (ticketCount) ticketCount.value = 1;
    updateBookingSummary();
};

const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    alert('Thanks for subscribing! You will receive the latest event updates soon.');
    event.target.reset();
};

const handleHeroButtonClick = (event) => {
    const buttonText = event.currentTarget.textContent.trim().toLowerCase();

    if (buttonText.includes('book')) {
        document.querySelector('.register-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const eventSelect = document.getElementById('eventSelect');
        if (eventSelect) eventSelect.focus();
        alert('Booking started! Please choose your event and complete the registration form.');
        return;
    }

    if (buttonText.includes('explore')) {
        document.querySelector('#events')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        alert('Explore events section opened. Browse the upcoming events below.');
    }
};

const handleRegisterNowClick = (event) => {
    const card = event.currentTarget.closest('.event-card');
    if (!card) return;
    const heading = card.querySelector('.event-content h3');
    if (!heading) return;

    const eventName = heading.textContent.replace(/^[^a-zA-Z0-9]+/, '').trim();
    const eventSelect = document.getElementById('eventSelect');
    if (!eventSelect) return;

    eventSelect.value = Object.keys(eventPrices).includes(eventName) ? eventName : 'Tech Conference';
    updateBookingSummary();
    document.querySelector('.register-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const setActiveNavLink = () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    let currentSection = sections[0]?.id || '';

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom > 120) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${currentSection}`);
    });
};

const revealOnScroll = () => {
    const revealElements = document.querySelectorAll('.event-card, .service-card, .card, .register-container, .about, .hero');
    revealElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            element.classList.add('active');
        }
    });
};

const initPage = () => {
    const registrationForm = document.querySelector('.register-container form');
    const newsletterForm = document.querySelector('.newsletter');
    const heroButtons = document.querySelectorAll('.hero-btns button');
    const eventButtons = document.querySelectorAll('.event-card button');
    const eventSelect = document.getElementById('eventSelect');
    const ticketCount = document.getElementById('ticketCount');

    if (registrationForm) registrationForm.addEventListener('submit', handleFormSubmit);
    if (newsletterForm) newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    if (heroButtons.length) heroButtons.forEach((button) => button.addEventListener('click', handleHeroButtonClick));
    if (eventButtons.length) eventButtons.forEach((button) => button.addEventListener('click', handleRegisterNowClick));
    if (eventSelect) eventSelect.addEventListener('change', updateBookingSummary);
    if (ticketCount) ticketCount.addEventListener('input', updateBookingSummary);

    window.addEventListener('scroll', () => {
        setActiveNavLink();
        revealOnScroll();
    });

    updateBookingSummary();
    setActiveNavLink();
    revealOnScroll();
};

window.addEventListener('DOMContentLoaded', initPage);
