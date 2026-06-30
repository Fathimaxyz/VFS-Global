// 1. Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden');
    menuBtn.setAttribute('aria-expanded', !isOpen);
  });

  // Close menu when a link inside it is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 2. FAQ accordion (In Services page)
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = !answer.classList.contains('hidden');

    // Close all
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden'));
    document.querySelectorAll('.faq-question').forEach(b => b.setAttribute('aria-expanded', 'false'));

    // Open this one (if it was closed)
    if (!isOpen) {
      answer.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// // 3. Scroll-fade animation (progressive enhancement)
// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('visible');
//     }
//   });
// }, { threshold: 0.1 });

// document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// home page track application
function trackApplication() {
  const input = document.getElementById('track-input');
  const result = document.getElementById('track-result');
  const value = input.value.trim();

  // Validate input
  if (!value) {
    result.className = 'block';
    result.innerHTML = `
      <div class="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-left">
        <i data-lucide="alert-circle" class="w-5 h-5 text-red-500 shrink-0"></i>
        <p class="text-sm text-red-700">Please enter a reference number to continue.</p>
      </div>`;
    lucide.createIcons();
    return;
  }

  // Show loading state
  result.className = 'block';
  result.innerHTML = `
    <div class="flex items-center justify-center gap-3 p-4 text-gray-500 text-sm">
      <div class="w-4 h-4 border-2 border-navy border-t-transparent rounded-full animate-spin"></div>
      Checking status...
    </div>`;

  // Simulate API response after 1.5s
  setTimeout(() => {
    result.innerHTML = `
      <div class="border border-gray-200 rounded-xl overflow-hidden text-left">

        <!-- Status header -->
        <div class="bg-navy px-5 py-4 flex items-center justify-between">
          <div>
            <p class="text-white/60 text-xs mb-1">Reference number</p>
            <p class="text-white font-medium text-sm">${value.toUpperCase()}</p>
          </div>
          <span class="bg-amber-400 text-amber-900 text-xs font-medium px-3 py-1 rounded-full">
            In review
          </span>
        </div>

        <!-- Progress steps -->
        <div class="p-5">
          <div class="flex items-start gap-0">

            <!-- Step 1: Submitted -->
            <div class="flex flex-col items-center flex-1">
              <div class="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center mb-1">
                <i data-lucide="check" class="w-3.5 h-3.5 text-white"></i>
              </div>
              <div class="text-[11px] font-medium text-green-600 text-center">Submitted</div>
            </div>

            <!-- Connector -->
            <div class="h-0.5 bg-green-400 flex-1 mt-3.5"></div>

            <!-- Step 2: Under review (current) -->
            <div class="flex flex-col items-center flex-1">
              <div class="w-7 h-7 rounded-full bg-amber-400 flex items-center justify-center mb-1 ring-4 ring-amber-100">
                <i data-lucide="clock" class="w-3.5 h-3.5 text-amber-800"></i>
              </div>
              <div class="text-[11px] font-medium text-amber-600 text-center">Under review</div>
            </div>

            <!-- Connector -->
            <div class="h-0.5 bg-gray-200 flex-1 mt-3.5"></div>

            <!-- Step 3: Decision -->
            <div class="flex flex-col items-center flex-1">
              <div class="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center mb-1">
                <i data-lucide="file-check" class="w-3.5 h-3.5 text-gray-400"></i>
              </div>
              <div class="text-[11px] text-gray-400 text-center">Decision</div>
            </div>

            <!-- Connector -->
            <div class="h-0.5 bg-gray-200 flex-1 mt-3.5"></div>

            <!-- Step 4: Passport ready -->
            <div class="flex flex-col items-center flex-1">
              <div class="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center mb-1">
                <i data-lucide="package" class="w-3.5 h-3.5 text-gray-400"></i>
              </div>
              <div class="text-[11px] text-gray-400 text-center">Passport ready</div>
            </div>

          </div>

          <!-- Detail note -->
          <p class="text-xs text-gray-500 mt-5 text-center">
            Your application is with the embassy. Expected decision by 
            <strong class="text-gray-700">15 July 2025</strong>.
          </p>
        </div>

      </div>`;

    lucide.createIcons();
  }, 1500);
}

// Allow pressing Enter in the track input
document.getElementById('track-input')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') trackApplication();
});

// Simple center finder for the homepage
function findCenters() {
  const input = document.getElementById('center-search');
  const result = document.getElementById('center-results');
  const value = input?.value.trim();

  if (!value) {
    result.className = 'mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-left';
    result.innerHTML = `
      <div class="flex items-start gap-3">
        <i data-lucide="alert-circle" class="mt-0.5 h-5 w-5 text-red-500"></i>
        <p class="text-sm text-red-700">Please enter a city, country, or postcode to find a nearby center.</p>
      </div>`;
    lucide.createIcons();
    return;
  }

  const query = value.toLowerCase();
  let title = 'Nearby center found';
  let details = 'We can help you plan your visit and confirm the best location for your appointment.';

  if (query.includes('dubai')) {
    title = 'Dubai Service Center';
    details = 'This location offers visa submission, document review, biometric appointments, and premium support.';
  } else if (query.includes('london')) {
    title = 'London Visa Centre';
    details = 'This center is well suited for appointment booking, document checks, and applicant guidance.';
  } else if (query.includes('toronto')) {
    title = 'Toronto Application Hub';
    details = 'This location supports fast-track assistance, application review, and secure document handling.';
  }

  result.className = 'mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-left';
  result.innerHTML = `
    <div class="flex items-start gap-3">
      <div class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-accent shadow-sm">
        <i data-lucide="map-pin" class="h-4 w-4"></i>
      </div>
      <div>
        <p class="text-sm font-semibold text-gray-900">Showing results for "${value}"</p>
        <p class="mt-1 text-sm text-gray-600"><span class="font-medium text-gray-900">${title}</span> — ${details}</p>
      </div>
    </div>`;

  lucide.createIcons();
}

document.getElementById('center-search')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') findCenters();
});