// ============================================================
// ЗАМЕНИ НА СВОЙ URL ИЗ GOOGLE APPS SCRIPT
// ============================================================
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyof-R6BY-BWUlkQbZM6s3qhTHDIDR15_nLSslQbvtksh8lwJpYSrsqiMoV00CtHaAw/exec";

// ============================================================
// ЭЛЛИС: 50 ПУНКТОВ
// ============================================================
const ellisItems = [
  "Иметь дело с некоторыми людьми может быть неприятно, но это никогда не бывает ужасно.",
  "Когда я в чем-то ошибаюсь, то часто говорю себе: «Мне не следовало этого делать».",
  "Люди, несомненно, должны жить по законам.",
  "Не существует ничего такого, чего я «не выношу».",
  "Если меня игнорируют или я чувствую себя неуклюжим на вечеринке, то у меня понижается чувство собственной ценности.",
  "Некоторые ситуации в жизни действительно совершенно ужасны.",
  "В некоторых вопросах я определенно должен быть более компетентным.",
  "Моим родителям следовало бы быть более сдержанными в требованиях, предъявляемых ко мне.",
  "Существуют вещи, которые я не могу вынести.",
  "Мое чувство «собственной ценности» не повышается, даже если у меня есть действительно большие успехи в учебе или работе.",
  "Некоторые дети ведут себя действительно ужасно.",
  "Я не должен был совершать несколько очевидных ошибок в моей жизни.",
  "Если мои друзья пообещали сделать для меня что-то очень важное, они не обязаны выполнять своих обещаний.",
  "Я не могу иметь дело с моими друзьями или моими детьми, если они ведут себя глупо, дико или неправильно в той или иной ситуации.",
  "Если оценивать людей по тому, что они делают, то их можно разделить на «хороших» и «плохих».",
  "Бывают такие периоды в жизни, когда случаются действительно совершенно ужасные вещи.",
  "В жизни нет ничего такого, что я действительно обязан делать.",
  "Дети должны, в конце концов, научиться выполнять свои обязанности.",
  "Иногда я просто не в состоянии вынести мои низкие достижения в учебе и на работе.",
  "Даже когда я делаю серьезные ошибки и причиняю боль окружающим, мое самоуважение не меняется.",
  "Это было бы ужасно, если бы я не смог добиться расположения людей, которых я люблю.",
  "Мне бы хотелось лучше учиться или работать, однако нет никаких оснований считать, что я должен добиваться этого, во что бы то ни стало.",
  "Я убежден, что люди определенно не должны плохо себя вести в общественных местах.",
  "Я просто не выношу сильного давления на меня или стресса.",
  "Одобрение или неодобрение моих друзей или членов моей семьи не влияет на то, как я оцениваю самого себя.",
  "Было бы жалко, но не ужасно, если бы кто-то из членов моей семьи имел бы серьезные проблемы со здоровьем.",
  "Если я принял решение сделать что-то, я обязательно должен сделать это очень хорошо.",
  "В общем, я нормально отношусь к тому, что подростки ведут себя иначе, чем взрослые, например, поздно просыпаются по утрам или разбрасывают книжки или одежду на полу в своей комнате.",
  "Я не выношу некоторых вещей, которые делают мои друзья или члены моей семьи.",
  "Тот, кто постоянно грешит или приносит зло окружающим,— плохой человек.",
  "Было бы ужасно, если бы кто-то из тех, кого я люблю, заболел психическим заболеванием и оказался бы в психиатрической больнице.",
  "Я должен быть абсолютно уверен, что все идет хорошо в наиболее важных сферах моей жизни.",
  "Если для меня это важно, мои друзья должны стремиться сделать все, о чем я их попрошу.",
  "Я легко переношу неприятные ситуации, в которые попадаю, так же как неприятное общение со знакомыми.",
  "От того, как меня оценивают окружающие (друзья, начальники, учителя, преподаватели), зависит, как я оцениваю самого себя.",
  "Это ужасно, когда мои друзья ведут себя плохо и неправильно в общественных местах.",
  "Я точно не должен делать некоторые ошибки, которые я продолжаю делать.",
  "Я не считаю, что члены моей семьи должны действовать именно так, как мне хочется.",
  "Это совершенно невыносимо, когда все идет не так, как мне хочется.",
  "Я часто оцениваю себя по своим успехам на работе и в учебе или же по своим социальным достижениям.",
  "Это будет ужасно, если я потерплю полный крах в работе или учебе.",
  "Я как человек не должен быть лучше, чем я есть на самом деле.",
  "Определенно существуют некоторые вещи, которые окружающие люди не должны делать.",
  "Иногда (на работе или в учебе) люди совершают поступки, которых я совершенно не выношу.",
  "Если у меня возникают серьезные эмоциональные проблемы или я нарушаю законы, мое чувство собственной ценности понижается.",
  "Даже очень плохие, отвратительные ситуации, в которых человек терпит неудачу, лишается денег или работы, не являются ужасными.",
  "Есть несколько существенных причин, почему я не должен делать ошибок в школе или на работе.",
  "Несомненно, что члены моей семьи должны лучше обо мне заботиться, чем они это иногда делают.",
  "Даже если мои друзья ведут себя иначе, чем я от них ожидаю, я продолжаю относиться к ним с пониманием и принятием.",
  "Важно учить детей тому, чтобы они были «хорошими мальчиками» и «хорошими девочками»: прилежно учились в школе и зарабатывали одобрение своих родителей."
];

// ============================================================
// COMPACT: 23 ПУНКТА
// ============================================================
const compactItems = [
  "Я могу определить действительно важные для меня в жизни вещи и следовать им.",
  "Одна из моих главных целей — это избежать болезненных переживаний.",
  "Я проделываю важные дела в спешке, не уделяя им должного внимания.",
  "Я стараюсь всё время чем-то заниматься, чтобы не позволить болезненным эмоциям и чувствам приблизиться ко мне.",
  "Я проживаю жизнь так, как мне хочется.",
  "Я настолько захвачен своими переживаниями, что не могу делать то, что мне действительно нужно.",
  "Я принимаю решения, основываясь на том, что для меня действительно важно, даже если это приводит к стрессу.",
  "Я говорю себе, что некоторых мыслей у меня быть не должно.",
  "Мне кажется трудным находиться в настоящем и фокусироваться на «здесь и сейчас».",
  "Я веду себя в соответствии со своими ценностями.",
  "Я изо всех сил стараюсь избегать ситуаций, которые могут вызвать неприятные ощущения, мысли и чувства.",
  "Даже делая по-настоящему важные дела, я замечаю, что не фокусируюсь на них полностью.",
  "Я готов полностью испытать любые возникающие у меня мысли, чувства и ощущения, не пытаясь их изменить или защититься от них.",
  "Я беру на себя важные для меня дела, даже когда мне действительно трудно их выполнять.",
  "Я очень стараюсь сдержать неприятные чувства.",
  "Я выполняю задания автоматически, особо не вникая в них.",
  "Я могу следовать своим долгосрочным планам, даже когда прогресс идёт медленно.",
  "Даже когда дело для меня по-настоящему важно, я скорее всего не возьмусь за него, если есть шанс, что оно принесёт огорчения.",
  "Кажется, я работаю «на автомате», без особого осознания того, что я делаю.",
  "Мысли — это просто мысли, они не являются руководством к действию.",
  "Я веду себя согласно своим ценностям.",
  "Я могу принимать мысли и чувства такими, какие они есть, не пытаясь их контролировать или избегать.",
  "Я могу продолжать делать дело, если оно действительно важно для меня."
];

// ============================================================
// БАРЬЕРЫ: 8 УТВЕРЖДЕНИЙ
// ============================================================
const barrierItems = [
  "Я боюсь, что обо мне плохо подумают, если я пойду к психологу.",
  "Я не уверен(а), что вузовский психолог сохранит конфиденциальность.",
  "Я не знаю, как правильно описать то, что меня беспокоит.",
  "Мне кажется, что мои проблемы недостаточно серьёзны для психолога.",
  "Я не верю, что психолог может реально помочь.",
  "Я боюсь, что меня заставят говорить о том, о чём я не хочу.",
  "Мне стыдно говорить о своих проблемах незнакомому человеку.",
  "Я не знаю, как записаться на консультацию и куда идти."
];

// ============================================================
// ШКАЛЫ
// ============================================================
const ellisScale = [
  { value: "0", label: "Полностью не согласен" },
  { value: "1", label: "Не уверен" },
  { value: "2", label: "Полностью согласен" }
];

const compactScale = [
  { value: "0", label: "0" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
  { value: "6", label: "6" }
];

const barrierScale = [
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" }
];

// ============================================================
// ГЕНЕРАЦИЯ RADIO
// ============================================================
function renderScale(containerId, items, prefix, scale) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = "";
  items.forEach((text, index) => {
    const name = `${prefix}_${index + 1}`;
    html += `<div class="question" data-name="${name}">`;
    html += `<p>${index + 1}. ${text}</p>`;
    html += `<div class="scale" role="radiogroup" aria-label="Вопрос ${index + 1}">`;
    scale.forEach(item => {
      html += `<label><input type="radio" name="${name}" value="${item.value}"> ${item.label}</label>`;
    });
    html += `</div></div>`;
  });

  container.innerHTML = html;
}

renderScale("ellis-container", ellisItems, "ellis", ellisScale);
renderScale("compact-container", compactItems, "compact", compactScale);
renderScale("barriers-container", barrierItems, "barrier", barrierScale);

// ============================================================
// ПОЯВЛЕНИЕ СЕКЦИЙ
// ============================================================
const sections = document.querySelectorAll('[data-section]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.01, rootMargin: '0px 0px 0px 0px' });

sections.forEach(section => observer.observe(section));
setTimeout(() => {
  document.querySelectorAll('[data-section]').forEach(s => s.classList.add('is-visible'));
}, 1800);
window.addEventListener('load', () => {
  document.querySelectorAll('[data-section]').forEach(s => {
    const rect = s.getBoundingClientRect();
    if (rect.top < window.innerHeight) s.classList.add('is-visible');
  });
});

// ============================================================
// ПОГРУЖЕНИЕ: ГРАДИЕНТ + ЗЕЛЬЕ + ПАРАЛЛАКС
// ============================================================
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Цвета для градиента (небо -> поверхность -> глубина -> дно)
const colors = [
  { pos: 0.0,  color: [232, 244, 248] }, // #E8F4F8 — небо
  { pos: 0.3,  color: [200, 230, 235] }, // поверхность
  { pos: 0.6,  color: [120, 170, 180] }, // под водой
  { pos: 0.85, color: [60, 100, 110] },  // глубина
  { pos: 1.0,  color: [26, 58, 58] }     // #1A3A3A — дно
];

function lerp(a, b, t) { return a + (b - a) * t; }
function getBgColor(progress) {
  for (let i = 0; i < colors.length - 1; i++) {
    const c1 = colors[i], c2 = colors[i + 1];
    if (progress >= c1.pos && progress <= c2.pos) {
      const t = (progress - c1.pos) / (c2.pos - c1.pos);
      const r = Math.round(lerp(c1.color[0], c2.color[0], t));
      const g = Math.round(lerp(c1.color[1], c2.color[1], t));
      const b = Math.round(lerp(c1.color[2], c2.color[2], t));
      return `rgb(${r}, ${g}, ${b})`;
    }
  }
  return `rgb(26, 58, 58)`;
}

// Параллакс и градиент
const layers = document.querySelectorAll('.layer');
let ticking = false;

function updateScrollEffects() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;

  // 1. Зелье
  const fill = document.getElementById('potionFill');
  if (fill) fill.style.height = (progress * 100) + '%';

  // 2. Фон
  if (!prefersReducedMotion) {
    document.documentElement.style.setProperty('--bg-dynamic', getBgColor(progress));
  }

  // 3. Параллакс слоёв
  if (!prefersReducedMotion) {
    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.speed) || 0.1;
      const offset = scrollTop * speed;
      layer.style.transform = `translateY(${offset}px)`;
    });
  }

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateScrollEffects);
    ticking = true;
  }
}, { passive: true });

// Инициализация при загрузке
window.addEventListener('load', updateScrollEffects);

// ============================================================
// СБОР И ОТПРАВКА
// ============================================================
function collectFormData() {
  const form = document.getElementById("surveyForm");
  const formData = new FormData(form);
  const data = {};

  for (const [key, value] of formData.entries()) {
    if (data[key]) {
      if (Array.isArray(data[key])) {
        data[key].push(value);
      } else {
        data[key] = [data[key], value];
      }
    } else {
      data[key] = value;
    }
  }

  data.timestamp = new Date().toISOString();
  return data;
}

const surveyForm = document.getElementById("surveyForm");

const requiredRadioGroups = [
  ...ellisItems.map((_, i) => `ellis_${i + 1}`),
  ...compactItems.map((_, i) => `compact_${i + 1}`),
  ...barrierItems.map((_, i) => `barrier_${i + 1}`)
];

const requiredFields = [
  "open_response",
  ...Array.from({ length: 15 }, (_, i) => `sentence_${i + 1}`),
  ...Array.from({ length: 6 }, (_, i) => `expect_${i + 1}`),
  "gender",
  "age",
  "course",
  "direction",
  "prev_experience",
  "consent"
];

function clearErrors() {
  surveyForm.querySelectorAll(".field-error").forEach(el => el.classList.remove("field-error"));
  surveyForm.querySelectorAll(".error-message").forEach(el => el.remove());
  surveyForm.querySelectorAll(".question.has-error").forEach(el => el.classList.remove("has-error"));
}

function showError(message) {
  const box = document.createElement("div");
  box.className = "error-message";
  box.textContent = message;
  box.style.cssText = `
    margin-top: 16px;
    padding: 12px 16px;
    background: #FBEAEA;
    border: 1px solid #E5B4B4;
    border-radius: 8px;
    color: #8A3A3A;
    font-size: 0.875rem;
  `;
  surveyForm.querySelector(".submit").before(box);
}

function validateForm() {
  clearErrors();
  const errors = [];
  let firstInvalid = null;

  for (const name of requiredRadioGroups) {
    const checked = surveyForm.querySelector(`input[name="${name}"]:checked`);
    if (!checked) {
      errors.push(name);
      const question = surveyForm.querySelector(`.question[data-name="${name}"]`);
      if (question) {
        question.classList.add("has-error");
        if (!firstInvalid) firstInvalid = question;
      }
    }
  }

  for (const name of requiredFields) {
    const el = surveyForm.querySelector(`[name="${name}"]`);
    if (!el) continue;

    if (el.type === "checkbox") {
      if (!el.checked) {
        errors.push(name);
        const wrapper = el.closest(".check") || el;
        wrapper.classList.add("field-error");
        if (!firstInvalid) firstInvalid = wrapper;
      }
      continue;
    }

    const value = (el.value || "").trim();
    if (!value) {
      errors.push(name);
      el.classList.add("field-error");
      if (!firstInvalid) firstInvalid = el;
    }
  }

  const emailEl = surveyForm.querySelector('[name="email"]');
  if (emailEl && emailEl.value.trim() !== "") {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(emailEl.value.trim())) {
      errors.push("email");
      emailEl.classList.add("field-error");
      if (!firstInvalid) firstInvalid = emailEl;
    }
  }

  return { valid: errors.length === 0, errors, firstInvalid };
}

surveyForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const { valid, errors, firstInvalid } = validateForm();

  if (!valid) {
    showError(`Пожалуйста, заполните все обязательные поля. Пропущено: ${errors.length}.`);
    if (firstInvalid) {
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      const radio = firstInvalid.querySelector?.('input[type="radio"]');
      if (radio) radio.focus({ preventScroll: true });
      else firstInvalid.focus?.({ preventScroll: true });
    }
    return;
  }

  const data = collectFormData();
  const submitBtn = e.target.querySelector(".submit");
  const originalHTML = submitBtn.innerHTML;

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Отправляем…</span>';

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data).toString(),
    });

    submitBtn.innerHTML = '<span>Спасибо</span><span class="submit-arrow">✓</span>';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }, 4000);
  } catch (error) {
    alert("Не удалось отправить данные. Проверьте соединение и попробуйте снова.");
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHTML;
    console.error(error);
  }
});
