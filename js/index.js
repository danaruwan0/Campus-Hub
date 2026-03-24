// ---------- MOCK PAPERS DATABASE (rich dataset) ----------
  const papersData = [
    { id: 1, title: "Advanced Web Development (HDIT 3101)", description: "Full-stack frameworks, security & modern APIs. Past paper 2024.", faculty: "IT", year: "2024", type: "PDF", subjectKeywords: "web, react, node" },
    { id: 2, title: "Database Management Systems (BAIT 2102)", description: "SQL, normalization, transaction management. Exam 2023.", faculty: "IT", year: "2023", type: "PDF", subjectKeywords: "sql, dbms, normalization" },
    { id: 3, title: "Strategic Management (MGT 401)", description: "Corporate strategy & business policy analysis. 2024 paper.", faculty: "Business", year: "2024", type: "PDF", subjectKeywords: "strategy, management, leadership" },
    { id: 4, title: "Marketing Analytics (MKT 303)", description: "Data-driven marketing, consumer insights. 2023 midterm.", faculty: "Business", year: "2023", type: "PDF", subjectKeywords: "marketing, analytics, data" },
    { id: 5, title: "Software Engineering Principles (SE 220)", description: "Agile, UML, SDLC models. 2024 final exam.", faculty: "Engineering", year: "2024", type: "PDF", subjectKeywords: "agile, uml, software process" },
    { id: 6, title: "Civil Engineering Materials (CIV 102)", description: "Concrete, steel, material testing. 2022 paper.", faculty: "Engineering", year: "2022", type: "PDF", subjectKeywords: "concrete, materials, testing" },
    { id: 7, title: "Human Resource Management (HRM 201)", description: "Recruitment, performance appraisal. 2024.", faculty: "Business", year: "2024", type: "PDF", subjectKeywords: "hr, recruitment, appraisal" },
    { id: 8, title: "Cybersecurity Essentials (IT 450)", description: "Network security, cryptography, risk assessment. 2023 paper.", faculty: "IT", year: "2023", type: "PDF", subjectKeywords: "security, cryptography, network" },
    { id: 9, title: "Machine Learning Fundamentals (IT 480)", description: "Regression, classification, neural networks basics.", faculty: "IT", year: "2024", type: "PDF", subjectKeywords: "ml, ai, regression" },
    { id: 10, title: "Financial Accounting (ACC 101)", description: "Balance sheets, income statements, IFRS.", faculty: "Business", year: "2023", type: "PDF", subjectKeywords: "accounting, finance, statements" },
    { id: 11, title: "Thermodynamics (MEC 210)", description: "Laws of thermodynamics, cycles, entropy.", faculty: "Engineering", year: "2024", type: "PDF", subjectKeywords: "thermo, heat, cycles" },
    { id: 12, title: "Cloud Computing Architecture (IT 470)", description: "AWS, Azure, serverless & deployment strategies.", faculty: "IT", year: "2024", type: "PDF", subjectKeywords: "cloud, aws, deployment" }
  ];

  // DOM elements
  const papersGrid = document.getElementById("papersGridContainer");
  const searchInput = document.getElementById("searchInput");
  const filterBtns = document.querySelectorAll(".filter-btn");
  let activeFaculty = "all";
  let searchTerm = "";

  // Helper: render cards based on filters
  function renderPapers() {
    let filtered = papersData.filter(paper => {
      // faculty filter
      if (activeFaculty !== "all" && paper.faculty !== activeFaculty) return false;
      // search term (title, description, subjectKeywords)
      if (searchTerm.trim() !== "") {
        const term = searchTerm.trim().toLowerCase();
        return paper.title.toLowerCase().includes(term) ||
               paper.description.toLowerCase().includes(term) ||
               paper.subjectKeywords.toLowerCase().includes(term);
      }
      return true;
    });

    if (filtered.length === 0) {
      papersGrid.innerHTML = `<div class="empty-message">
        <i class="fa-regular fa-folder-open" style="font-size: 3rem; color: #facc15;"></i>
        <h3 style="margin-top: 1rem;">No papers found</h3>
        <p>Try adjusting your search or faculty filter ✨</p>
      </div>`;
      return;
    }

    papersGrid.innerHTML = filtered.map(paper => `
      <div class="paper-card" data-faculty="${paper.faculty}">
        <div class="card-header">
          <span class="faculty-badge"><i class="fa-regular fa-building"></i> ${paper.faculty}</span>
          <span class="year-badge"><i class="fa-regular fa-calendar"></i> ${paper.year}</span>
        </div>
        <div class="paper-title">${escapeHtml(paper.title)}</div>
        <div class="paper-desc">${escapeHtml(paper.description)}</div>
        <div class="card-footer">
          <button class="download-btn" data-paper-id="${paper.id}" data-paper-title="${escapeHtml(paper.title)}">
            <i class="fa-solid fa-download"></i> Download PDF
          </button>
          <span class="file-type"><i class="fa-regular fa-file-pdf"></i> ${paper.type}</span>
        </div>
      </div>
    `).join('');

    // attach download event listeners to each button
    document.querySelectorAll('.download-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const paperTitle = btn.getAttribute('data-paper-title');
        // simulate download (in real world would trigger file)
        showToast(`📥 Download started: ${paperTitle}`);
        // simulate file download link
        const link = document.createElement('a');
        link.href = "#";
        link.download = `${paperTitle.replace(/[^a-z0-9]/gi, '_')}.pdf`;
        link.click();
      });
    });
  }

  // simple XSS escape
  function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
      if(m === '&') return '&amp;';
      if(m === '<') return '&lt;';
      if(m === '>') return '&gt;';
      return m;
    }).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function(c) {
      return c;
    });
  }

  // toast notification system for better UX
  function showToast(message) {
    let toast = document.getElementById('customToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'customToast';
      toast.style.position = 'fixed';
      toast.style.bottom = '30px';
      toast.style.left = '50%';
      toast.style.transform = 'translateX(-50%)';
      toast.style.backgroundColor = '#111827';
      toast.style.color = '#facc15';
      toast.style.padding = '12px 24px';
      toast.style.borderRadius = '60px';
      toast.style.fontWeight = '600';
      toast.style.fontSize = '0.9rem';
      toast.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.5)';
      toast.style.backdropFilter = 'blur(12px)';
      toast.style.border = '1px solid #facc15';
      toast.style.zIndex = '9999';
      toast.style.fontFamily = "'Inter', sans-serif";
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa-regular fa-circle-check"></i> ${message}`;
    toast.style.opacity = '1';
    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => { if(toast) toast.style.display = 'none'; }, 300);
      toast.style.display = 'flex';
    }, 2200);
    toast.style.display = 'flex';
    toast.style.opacity = '1';
  }

  // event listeners for filters & search
  function initFilters() {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFaculty = btn.getAttribute('data-filter');
        renderPapers();
      });
    });

    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderPapers();
    });
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggleBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    // close menu when clicking a link (nice touch)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // Smooth anchor scroll for nav
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === "#" || targetId === "") return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Additional interactive: show welcome toast on load
  window.addEventListener('DOMContentLoaded', () => {
    renderPapers();
    initFilters();
    setTimeout(() => {
      showToast("✨ Welcome! Browse and download past papers freely.");
    }, 800);
  });