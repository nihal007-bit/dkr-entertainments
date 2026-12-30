import './style.css';
import './brand.css';
import './results.css';
import './icons.css';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const menuToggle = $('.menu-toggle');
const mobileNav = $('#mobile-nav');
function closeMenu() {
  mobileNav.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  mobileNav.hidden = expanded;
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
});
$$('a', mobileNav).forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!mobileNav.hidden && !event.target.closest('.site-header')) closeMenu();
});
matchMedia('(min-width: 601px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

const projectData = {
  bm: { title: 'Kerala craftsmanship', category: 'BRAND STORYTELLING', image: 'kerala-craftsmanship-artisan', description: 'A closer look at the people, craft, and character behind Kerala craftsmanship. A visual story rooted in Kerala’s rich tradition of making.' },
  chai: { title: 'Lifestyle storytelling', category: 'LIFESTYLE CONTENT', image: 'chai-chapters', description: 'A little warmth. A little character. A visual chapter for Lifestyle storytelling, bringing the brand’s world into the everyday scroll.' },
  auto: { title: 'Automotive storytelling', category: 'AUTOMOTIVE CONTENT', image: 'auto-marvel', description: 'Putting the automotive experience in focus. A selection of our visual work for Automotive storytelling, created with an eye for detail and a feel for the brand.' },
  gokleen: { title: 'Service brand', category: 'BRAND CONTENT', image: 'gokleen', description: 'Everyday services deserve a compelling story. A selection from our creative work with Service brand, bringing the brand into sharper focus.' },
  ddrc: { title: 'Healthcare storytelling', category: 'BRAND STORYTELLING', image: 'ddrc-agilus', description: 'Clear communication, with people at its heart. A selection from our brand content for Healthcare storytelling.' }
};

$$('.filter').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  $$('.filter').forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  let count = 0;
  $$('.project-card').forEach(card => {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.hidden = !visible;
    if (visible) {
      count++;
      card.classList.add('visible');
    }
  });
  $('.project-grid').classList.toggle('filtered', filter !== 'all');
  $('.work-count').textContent = `SHOWING ${String(count).padStart(2, '0')} ${count === 1 ? 'PROJECT' : 'PROJECTS'}`;
}));

let dialogOpener;
function openDialog(dialog, opener) {
  closeMenu();
  dialogOpener = opener || document.activeElement;
  dialog.showModal();
  document.body.classList.add('modal-open');
}
$$('dialog').forEach(dialog => {
  $('.dialog-close', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (dialogOpener?.isConnected) dialogOpener.focus({ preventScroll: true });
  });
  $$('[data-close-dialog]', dialog).forEach(link => link.addEventListener('click', () => dialog.close()));
});

const projectOrder = Object.keys(projectData);
let currentProjectIndex = 0;
$('#detail-title').setAttribute('aria-live', 'polite');
function renderProject(index) {
  currentProjectIndex = (index + projectOrder.length) % projectOrder.length;
  const project = projectData[projectOrder[currentProjectIndex]];
  $('#detail-title').textContent = project.title;
  $('#detail-category').textContent = project.category;
  $('#detail-description').textContent = project.description;
  $('#detail-image').src = `/images/${project.image}.webp`;
  $('#detail-image').alt = `${project.title} project by DKR Entertainments`;
  $('#project-count').textContent = `${String(currentProjectIndex + 1).padStart(2, '0')} / ${String(projectOrder.length).padStart(2, '0')}`;
}
$$('[data-project]').forEach(button => button.addEventListener('click', () => {
  renderProject(projectOrder.indexOf(button.dataset.project));
  const dialog = $('#project-dialog');
  dialog.setAttribute('aria-labelledby', 'detail-title');
  openDialog(dialog, button);
}));
$('#project-prev').addEventListener('click', () => renderProject(currentProjectIndex - 1));
$('#project-next').addEventListener('click', () => renderProject(currentProjectIndex + 1));
$('#project-dialog').addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    renderProject(currentProjectIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

const video = $('#brand-video');
const reelDialog = $('#reel-dialog');
$('[data-open-reel]').addEventListener('click', event => {
  openDialog(reelDialog, event.currentTarget);
  video.load();
  video.play().catch(() => { /* Native controls let the visitor start playback. */ });
});
reelDialog.addEventListener('close', () => video.pause());
video.addEventListener('error', () => { $('.video-fallback').hidden = false; });
$('source', video).addEventListener('error', () => { $('.video-fallback').hidden = false; });

const testimonials = [
  { quote: 'Their team stands out for its exceptional communication, professionalism, and respect. They treated us as a valued partner from day one.', name: 'Rijoe Joseph', role: 'Head of Operations & Sales', initials: 'RJ' },
  { quote: 'Their creative strategies and commitment to understanding our brand helped us connect with our audience more meaningfully and effectively.', name: 'Milan', role: 'Marketing Manager', initials: 'M' },
  { quote: 'They have a clear talent for creating engaging Reels that effectively demonstrate our product’s value. This has certainly strengthened our online brand presence.', name: 'Athul', role: 'Owner', initials: 'A' }
];
let quoteIndex = 0;
const quoteSection = $('.testimonial-section');
const quotePanel = $('.quote-panel');
const quoteSlides = $('#quote-slides');
const quotePlayback = $('#quote-playback');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const firstQuoteSlide = $('.quote-slide', quoteSlides);
testimonials.slice(1).forEach((quote, index) => {
  const slide = firstQuoteSlide.cloneNode(true);
  $('blockquote', slide).textContent = quote.quote;
  $('.quote-person strong', slide).textContent = quote.name;
  $('.quote-person div > span', slide).textContent = quote.role;
  $('.avatar', slide).textContent = quote.initials;
  $$('[id]', slide).forEach(element => element.removeAttribute('id'));
  slide.classList.remove('is-active');
  slide.setAttribute('aria-label', `${index + 2} of ${testimonials.length}`);
  slide.setAttribute('aria-hidden', 'true');
  slide.inert = true;
  quoteSlides.append(slide);
});
const reviewSlides = $$('.quote-slide', quoteSlides);
let quoteTimer;
let reviewsPlaying = !reducedMotion.matches;
let reviewsInView = false;
let reviewsHovered = false;
let reviewsFocused = false;

function scheduleQuote() {
  clearTimeout(quoteTimer);
  if (reviewsPlaying && reviewsInView && !reviewsHovered && !reviewsFocused && !document.hidden) {
    quoteTimer = setTimeout(() => showQuote(1), 6500);
  }
}
function updatePlayback() {
  quotePlayback.setAttribute('aria-label', reviewsPlaying ? 'Pause automatic reviews' : 'Play automatic reviews');
  $('span', quotePlayback).textContent = reviewsPlaying ? 'Pause' : 'Play';
  $('path', quotePlayback).setAttribute('d', reviewsPlaying ? 'M9 6v12M15 6v12' : 'm9 5 10 7-10 7Z');
  scheduleQuote();
}
function showQuote(step, manual = false) {
  quoteSlides.setAttribute('aria-live', manual ? 'polite' : 'off');
  quoteIndex = (quoteIndex + step + testimonials.length) % testimonials.length;
  reviewSlides.forEach((slide, index) => {
    const active = index === quoteIndex;
    slide.classList.toggle('is-active', active);
    slide.setAttribute('aria-hidden', String(!active));
    slide.inert = !active;
  });
  scheduleQuote();
}
$('#quote-prev').addEventListener('click', () => showQuote(-1, true));
$('#quote-next').addEventListener('click', () => showQuote(1, true));
quotePlayback.addEventListener('click', () => {
  reviewsPlaying = !reviewsPlaying;
  if (reviewsPlaying) reviewsFocused = false;
  updatePlayback();
});
quotePanel.addEventListener('mouseenter', () => { reviewsHovered = true; scheduleQuote(); });
quotePanel.addEventListener('mouseleave', () => { reviewsHovered = false; scheduleQuote(); });
quoteSection.addEventListener('focusin', () => { reviewsFocused = true; scheduleQuote(); });
quoteSection.addEventListener('focusout', event => {
  if (!quoteSection.contains(event.relatedTarget)) { reviewsFocused = false; scheduleQuote(); }
});
document.addEventListener('visibilitychange', scheduleQuote);
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) reviewsPlaying = false;
  updatePlayback();
});
if ('IntersectionObserver' in window) {
  const reviewObserver = new IntersectionObserver(([entry]) => {
    reviewsInView = entry.isIntersecting;
    scheduleQuote();
  }, { threshold: 0.2 });
  reviewObserver.observe(quotePanel);
} else {
  reviewsInView = true;
}
updatePlayback();

const form = $('#enquiry-form');
const serviceError = $('#service-error');
let enquiryText = '';
form.addEventListener('change', () => {
  if ($('input[name="services"]:checked', form)) {
    serviceError.hidden = true;
    $('fieldset', form).removeAttribute('aria-describedby');
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const services = data.getAll('services');
  if (!services.length) {
    serviceError.hidden = false;
    $('fieldset', form).setAttribute('aria-describedby', 'service-error');
    $('input[name="services"]', form).focus();
    return;
  }
  const name = String(data.get('name')).trim();
  const company = String(data.get('company')).trim();
  const email = String(data.get('email')).trim();
  const phone = String(data.get('phone')).trim();
  const message = String(data.get('message')).trim();
  if (!name || !message) {
    const emptyField = !name ? $('input[name="name"]', form) : $('textarea', form);
    emptyField.setCustomValidity('Please add a little detail here.');
    emptyField.reportValidity();
    emptyField.addEventListener('input', () => emptyField.setCustomValidity(''), { once: true });
    return;
  }
  enquiryText = [
    'Hi DKR, let’s create something great!', '',
    `Name: ${name}`, `Email: ${email}`,
    ...(company ? [`Brand / company: ${company}`] : []),
    ...(phone ? [`Phone: ${phone}`] : []),
    `Interested in: ${services.join(', ')}`, '',
    'About the project:', message
  ].join('\n');
  $('#enquiry-preview').textContent = enquiryText;
  const subject = `Project enquiry — ${company || name}`;
  $('#email-enquiry').href = `mailto:info@dkrentertainments.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText)}`;
  $('#whatsapp-enquiry').href = `https://wa.me/916238319478?text=${encodeURIComponent(enquiryText)}`;
  $('#copy-status').textContent = '';
  openDialog($('#enquiry-dialog'), $('.form-submit'));
});
$('#copy-brief').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(enquiryText);
    $('#copy-status').textContent = 'Copied. Paste your brief into your preferred messaging app.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents($('#enquiry-preview'));
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copy-status').textContent = 'Your brief is selected. Use your device’s copy command.';
  }
});
$('#privacy-button').addEventListener('click', event => openDialog($('#privacy-dialog'), event.currentTarget));
$('#year').textContent = String(new Date().getFullYear());

// Content remains visible when JavaScript or animation support is unavailable.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  $$('.section-heading, .project-card, .about-image, .about-copy, .process-grid article, .testimonial-heading, .quote-panel').forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}
