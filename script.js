// Criar pontinhos de luz
function createDots() {
  const container = document.getElementById('dotsBg');
  if(!container) return;
  for(let i = 0; i < 120; i++) {
    const dot = document.createElement('div');
    dot.className = 'light-dot';
    if(i % 3 === 0) dot.classList.add('light-dot-slow');
    if(i % 5 === 0) dot.classList.add('light-dot-fast');
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.animationDelay = Math.random() * 15 + 's';
    dot.style.width = (1 + Math.random() * 3) + 'px';
    dot.style.height = dot.style.width;
    container.appendChild(dot);
  }
}

// Dados dos benefícios
const benefitsData = [
  { icon: "fas fa-certificate", title: "Certificação Reconhecida", desc: "Receba certificados de conclusão ao final de cada curso, comprovando suas competências e fortalecendo seu currículo profissional." },
  { icon: "fas fa-laptop-house", title: "Ensino Presencial e Online", desc: "Escolha a modalidade que melhor se adapta à sua rotina. Estude presencialmente em nossas unidades ou acompanhe as aulas de forma online com a mesma qualidade de ensino." },
  { icon: "fas fa-book-open", title: "Material Didático Exclusivo", desc: "Tenha acesso a apostilas digitais, exercícios práticos, projetos guiados e conteúdos complementares desenvolvidos pela equipe da CodeAcademy." },
  { icon: "fas fa-file-excel", title: "Pacote Office Incluso", desc: "Aprenda a utilizar ferramentas essenciais do mercado de trabalho, incluindo Word, Excel, PowerPoint e outras aplicações fundamentais para o ambiente corporativo." },
  { icon: "fas fa-medal", title: "Instituição de Referência", desc: "A CodeAcademy é reconhecida por sua metodologia focada no aluno, combinando tecnologia, acompanhamento personalizado e formação prática para o mercado de trabalho." },
  { icon: "fas fa-chalkboard-user", title: "Professores Especializados", desc: "Aprenda com profissionais que possuem experiência real em desenvolvimento de software, tecnologia e inovação." },
  { icon: "fas fa-briefcase", title: "Projetos para Portfólio", desc: "Desenvolva aplicações e projetos reais durante os cursos para construir um portfólio profissional desde o início da formação." },
  { icon: "fas fa-chart-line", title: "Preparação para o Mercado", desc: "Além do conteúdo técnico, os alunos recebem orientações sobre carreira, currículo, entrevistas e oportunidades na área de tecnologia." }
];

// Carrossel de benefícios
let currentBenefitIndex = 0;
let benefitsPerView = 3;

function updateBenefitsPerView() {
  const width = window.innerWidth;
  if (width < 768) benefitsPerView = 1;
  else if (width < 1000) benefitsPerView = 2;
  else benefitsPerView = 3;
}

function buildBenefitsCarousel() {
  const track = document.getElementById('benefitsTrack');
  const dotsContainer = document.getElementById('benefitsDots');
  if(!track) return;
  
  track.innerHTML = '';
  benefitsData.forEach(b => {
    const card = document.createElement('div');
    card.className = 'benefit-card';
    card.innerHTML = `<div class="benefit-icon"><i class="${b.icon}"></i></div><h4>${b.title}</h4><p>${b.desc}</p>`;
    track.appendChild(card);
  });
  
  updateBenefitsPerView();
  updateCarousel();
}

function updateCarousel() {
  const track = document.getElementById('benefitsTrack');
  const dotsContainer = document.getElementById('benefitsDots');
  if(!track) return;
  
  const totalSlides = benefitsData.length;
  const maxIndex = Math.max(0, totalSlides - benefitsPerView);
  if (currentBenefitIndex > maxIndex) currentBenefitIndex = maxIndex;
  if (currentBenefitIndex < 0) currentBenefitIndex = 0;
  
  const cardWidth = track.children[0]?.offsetWidth || 300;
  const gap = 28;
  const offset = currentBenefitIndex * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;
  
  // Atualizar dots
  const totalDots = Math.ceil(totalSlides / benefitsPerView);
  dotsContainer.innerHTML = '';
  for(let i = 0; i < totalDots; i++) {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot';
    if(i === Math.floor(currentBenefitIndex / benefitsPerView)) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentBenefitIndex = i * benefitsPerView;
      updateCarousel();
    });
    dotsContainer.appendChild(dot);
  }
}

function nextBenefit() {
  const totalSlides = benefitsData.length;
  const maxIndex = Math.max(0, totalSlides - benefitsPerView);
  if (currentBenefitIndex + benefitsPerView < totalSlides) {
    currentBenefitIndex += benefitsPerView;
  } else {
    currentBenefitIndex = 0;
  }
  updateCarousel();
}

function prevBenefit() {
  if (currentBenefitIndex - benefitsPerView >= 0) {
    currentBenefitIndex -= benefitsPerView;
  } else {
    const totalSlides = benefitsData.length;
    const maxIndex = Math.max(0, totalSlides - benefitsPerView);
    currentBenefitIndex = maxIndex;
  }
  updateCarousel();
}

// Botão Voltar ao Topo
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
  
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initCursor() {
  const light = document.getElementById('cursorLight'), dot = document.getElementById('cursorDot');
  document.addEventListener('mousemove', (e) => { 
    light.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`; 
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`; 
  });
}

function startAnimatedCounters() {
  const counters = [
    { element: document.getElementById('alunosCounter'), target: 5000 },
    { element: document.getElementById('satisfacaoCounter'), target: 95 },
    { element: document.getElementById('projetosCounter'), target: 300 },
    { element: document.getElementById('anosCounter'), target: 8 }
  ];
  counters.forEach(counter => {
    if (!counter.element) return;
    let current = 0;
    const duration = 4000;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = counter.target / steps;
    const updateCounter = () => {
      current += increment;
      if (current < counter.target) {
        counter.element.innerText = Math.floor(current);
        setTimeout(updateCounter, stepTime);
      } else { counter.element.innerText = counter.target; }
    };
    updateCounter();
  });
}

const cursosData = [
  { name: "Desenvolvimento Web Full Stack", desc: "HTML, CSS, React, Node.js, MongoDB. Torne-se um profissional completo.", fullDesc: "Curso completo para quem deseja dominar o desenvolvimento web moderno. Você aprenderá front-end com React, back-end com Node.js e banco de dados MongoDB. Ao final, estará apto a construir aplicações completas do zero. Inclui projetos práticos e mentoria individual.", icon: "fab fa-react", details: "Duração: 8 meses | Projetos: 5 projetos reais | Certificado: Sim" },
  { name: "Python para Iniciantes", desc: "Lógica de programação, automação, análise de dados e primeiros passos.", fullDesc: "O curso ideal para quem nunca programou. Aprenda lógica de programação, estruturas de dados, automação de tarefas e introdução à análise de dados com Python.", icon: "fab fa-python", details: "Duração: 4 meses | Projetos: 3 projetos práticos | Certificado: Sim" },
  { name: "Desenvolvimento Mobile", desc: "React Native, Flutter e Kotlin. Crie apps para Android e iOS.", fullDesc: "Desenvolva aplicativos mobile profissionais utilizando as principais tecnologias do mercado: React Native, Flutter e Kotlin.", icon: "fas fa-mobile-alt", details: "Duração: 6 meses | Projetos: 4 apps completos | Certificado: Sim" },
  { name: "Banco de Dados e SQL", desc: "Modelagem, consultas avançadas, MySQL, PostgreSQL e otimização.", fullDesc: "Aprenda desde modelagem de dados até consultas complexas, otimização e administração de bancos de dados relacionais como MySQL e PostgreSQL.", icon: "fas fa-database", details: "Duração: 5 meses | Projetos: 2 projetos de modelagem | Certificado: Sim" },
  { name: "Inteligência Artificial e Automação", desc: "Machine Learning, redes neurais e automação de processos com Python.", fullDesc: "Explore o mundo da IA: machine learning, redes neurais, processamento de dados e automação inteligente de processos utilizando Python.", icon: "fas fa-robot", details: "Duração: 7 meses | Projetos: 3 projetos de IA | Certificado: Sim" }
];

function buildVerticalCourses() {
  const container = document.getElementById('coursesArch');
  if(!container) return;
  cursosData.forEach((c) => {
    let card = document.createElement('div'); card.className = 'vertical-card';
    card.innerHTML = `<div class="card-front"><div class="card-icon"><i class="${c.icon}"></i></div><h3>${c.name}</h3><p>${c.desc}</p><button class="btn-sabermais"><i class="fas fa-info-circle"></i> Saber mais</button></div><div class="card-hover-content"><i class="fas fa-info-circle" style="font-size: 2rem; color: #FFC107; margin-bottom: 1rem;"></i><div class="hover-description"><strong>${c.name}</strong><br>${c.fullDesc.substring(0, 100)}...</div><div class="hover-details"><i class="fas fa-clock"></i> ${c.details}</div></div>`;
    const btn = card.querySelector('.btn-sabermais');
    btn.addEventListener('click', (e) => { e.stopPropagation(); openModal(c.name, c.fullDesc); });
    container.appendChild(card);
  });
}

let currentCourse = "", selectedPeriod = "Manhã";

function openModal(name, desc) { 
  currentCourse = name; 
  document.getElementById('modalTitle').innerText = name; 
  document.getElementById('modalFullDesc').innerHTML = `<i class="fas fa-graduation-cap" style="color:#FFC107; margin-right:8px;"></i> ${desc}`;
  document.getElementById('courseModal').classList.add('active'); 
  updatePeriodUI(); 
}

function updatePeriodUI() { 
  document.querySelectorAll('.period-option').forEach(opt=>{ 
    if(opt.dataset.period === selectedPeriod) opt.classList.add('selected'); 
    else opt.classList.remove('selected'); 
  }); 
}

document.querySelectorAll('.period-option').forEach(opt=>{ 
  opt.addEventListener('click',()=>{ 
    selectedPeriod = opt.dataset.period; 
    updatePeriodUI(); 
  }); 
});

document.getElementById('confirmWhatsappModal')?.addEventListener('click',()=>{ 
  document.getElementById('courseModal').classList.remove('active');
  document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('courseModal')?.addEventListener('click',(e)=>{ 
  if(e.target===document.getElementById('courseModal')) 
    document.getElementById('courseModal').classList.remove('active'); 
});

function buildInfiniteTestimonials() {
  const dep = [
    { nome:"Mariana Costa", text:"A CodeAcademy transformou minha carreira!", img:"https://randomuser.me/api/portraits/women/68.jpg", stars:"★★★★★" },
    { nome:"Lucas Almeida", text:"Respeitaram meu ritmo e hoje sou desenvolvedor full stack.", img:"https://randomuser.me/api/portraits/men/32.jpg", stars:"★★★★★" },
    { nome:"Fernanda Rocha", text:"Metodologia única, professores atenciosos.", img:"https://randomuser.me/api/portraits/women/44.jpg", stars:"★★★★★" },
    { nome:"Pedro Henrique", text:"Aprendi mais em 6 meses do que em 2 anos de faculdade.", img:"https://randomuser.me/api/portraits/men/75.jpg", stars:"★★★★★" },
    { nome:"Camila Santos", text:"Ambiente acolhedor e projetos práticos incríveis.", img:"https://randomuser.me/api/portraits/women/90.jpg", stars:"★★★★★" }
  ];
  const track = document.getElementById('infiniteTrack');
  if(!track) return;
  [...dep, ...dep].forEach(t=>{ 
    let card = document.createElement('div'); 
    card.className = 'testi-card'; 
    card.innerHTML = `<div style="display:flex; gap:1rem; align-items:center; margin-bottom:1rem;"><img src="${t.img}" style="width:50px;height:50px;border-radius:50%;border:2px solid #FFC107"><div><strong>${t.nome}</strong><div style="color:#FFC107; font-size:0.9rem;">${t.stars}</div></div></div><p>"${t.text}"</p>`; 
    track.appendChild(card); 
  });
}

function animateOnScroll() { 
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting&&e.target.classList.add('active')),{threshold:0.1});
  reveals.forEach(r=>observer.observe(r));
}

// Inicialização
setTimeout(() => {
  document.getElementById('preloader').classList.add('hide');
  setTimeout(() => {
    document.getElementById('preloader').style.display = 'none';
    document.querySelector('.site-wrapper').style.display = 'block';
    createDots();
    initCursor(); 
    startAnimatedCounters(); 
    buildVerticalCourses(); 
    buildInfiniteTestimonials(); 
    buildBenefitsCarousel();
    animateOnScroll();
    initBackToTop();
    
    // Eventos do carrossel
    document.getElementById('benefitsPrev')?.addEventListener('click', prevBenefit);
    document.getElementById('benefitsNext')?.addEventListener('click', nextBenefit);
    window.addEventListener('resize', () => {
      updateBenefitsPerView();
      updateCarousel();
    });
  }, 600);
}, 3000);

// Eventos dos botões
document.getElementById('scrollCursosBtn')?.addEventListener('click',()=>document.getElementById('cursos').scrollIntoView({behavior:'smooth'}));
document.getElementById('scrollContatoBtn')?.addEventListener('click',()=>document.getElementById('contato').scrollIntoView({behavior:'smooth'}));

// Modal de agradecimento
const thankYouModal = document.getElementById('thankyouModal');
document.getElementById('sendMsgBtn')?.addEventListener('click',()=>{ 
  const name = document.getElementById('formName')?.value;
  if(name) { 
    thankYouModal.classList.add('active'); 
    document.getElementById('formName').value = ''; 
    document.getElementById('formEmail').value = ''; 
    document.getElementById('formMsg').value = ''; 
    setTimeout(() => thankYouModal.classList.remove('active'), 4000); 
  } 
  else alert('Por favor, preencha seu nome antes de enviar.');
});

document.getElementById('closeThankyouBtn')?.addEventListener('click', () => thankYouModal.classList.remove('active'));
thankYouModal?.addEventListener('click', (e) => { 
  if(e.target === thankYouModal) thankYouModal.classList.remove('active'); 
});