import { profile } from './data/profile.js';
import { projects } from './data/projects.js';
import '../styles.css';

const byId = (id) => document.getElementById(id);
const node = (tag, className, value) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value !== undefined) element.textContent = value;
  return element;
};

function renderProfile() {
  byId('hero-title').textContent = profile.title;
  byId('hero-summary').textContent = profile.summary;
  byId('profile-description').textContent = profile.description;
  const facts = byId('profile-facts');
  [
    ['UBICACIÓN', profile.location],
    ['IDIOMAS', profile.languages.join(' · ')]
  ].forEach(([label, value]) => {
    const card = node('div', 'fact-card');
    card.append(node('span', '', label), node('b', '', value));
    facts.append(card);
  });
  const experience = byId('experience-list');
  profile.experience.forEach((item) => {
    const entry = node('article', 'timeline-item');
    entry.append(node('span', 'timeline-date', item.period), node('h3', '', item.role), node('span', 'timeline-org', item.organization), node('p', '', item.description));
    experience.append(entry);
  });
  const education = node('article', 'education-card');
  education.append(node('h3', '', profile.education.degree), node('p', '', `${profile.education.institution} · ${profile.education.period} · ${profile.education.detail}`));
  byId('education-card').append(education);
  profile.recognition.forEach((item) => byId('recognition-list').append(node('div', 'recognition-item', item)));
}

function renderProjects() {
  const grid = byId('project-grid');
  projects.forEach((project) => {
    const card = node(project.url ? 'a' : 'article', 'project-card');
    if (project.url) {
      card.setAttribute('href', project.url);
      card.setAttribute('target', '_blank');
      card.setAttribute('rel', 'noopener noreferrer');
      card.setAttribute('aria-label', `Abrir demo de ${project.title} en una nueva pestaña`);
    }

    const preview = node('div', `project-preview${project.preview ? '' : ' project-preview-unavailable'}`);
    if (project.preview) {
      const image = node('img', 'project-preview-image');
      image.src = project.preview;
      image.alt = `Captura de pantalla de ${project.title}`;
      image.loading = 'lazy';
      image.decoding = 'async';
      preview.append(image);
    } else {
      preview.append(node('span', 'project-preview-fallback', 'Vista previa no disponible'));
    }

    const content = node('div', 'project-card-content');
    const meta = node('div', 'project-meta');
    meta.append(node('span', 'project-index', project.number), node('span', 'project-state', project.status));
    content.append(meta, node('h3', '', project.title), node('p', '', project.description));

    const action = node('span', 'project-card-action', 'Abrir proyecto');
    action.append(node('span', 'project-arrow'));
    content.append(action);
    card.append(preview, content);
    grid.append(card);
  });
}

function renderSkills() {
  const grid = byId('skills-grid');
  profile.skills.forEach((group) => {
    const card = node('section', 'skill-card');
    card.append(node('h3', '', group.category));
    const badges = node('div', 'badge-list');
    group.items.forEach((skill) => badges.append(node('span', 'badge', skill)));
    card.append(badges);
    grid.append(card);
  });
}

function initContactForm() {
  const form = byId('contact-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = byId('form-status');
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.length < 2 || !emailPattern.test(email) || message.length < 10) {
      status.textContent = 'Revisa el nombre, el correo y el mensaje antes de continuar.';
      status.classList.add('is-error');
      return;
    }
    status.textContent = 'El mensaje es válido. El formulario todavía no está conectado a un servicio de envío.';
    status.classList.remove('is-error');
  });
}

function initThemeToggle() {
  const toggle = byId('theme-toggle');
  const root = document.documentElement;
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme) {
    root.setAttribute('data-theme', storedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    root.setAttribute('data-theme', 'light');
  } else {
    root.setAttribute('data-theme', 'dark');
  }

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

renderProfile();
renderProjects();
renderSkills();
initContactForm();
initThemeToggle();
