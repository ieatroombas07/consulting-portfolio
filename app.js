// All case content is in portfolio.js. Each link points at one slide.
const $ = selector => document.querySelector(selector);
const cases = [...portfolio.cases].sort((a, b) => a.date.localeCompare(b.date));
const two = n => String(n).padStart(2, "0");
const file = (item, n) => "slides/" + item.id + "/" + n + "." + (item.format || "webp");
const link = (item, n) => "#slides/" + item.id + "/" + n;
const dates = new Intl.DateTimeFormat("en-US", {year:"numeric", month:"short", day:"numeric", timeZone:"UTC"});

document.title = portfolio.name + " | Consulting portfolio";
document.querySelectorAll(".name").forEach(node => node.textContent = portfolio.name);
$("#intro").textContent = portfolio.intro;
$("#bio").textContent = portfolio.bio;
$("#count").textContent = two(cases.length);
$("#open-about").onclick = () => $("#about").showModal();
$("#to-progress").onclick = () => $("#about").close();
document.querySelectorAll(".contacts").forEach(node => {
  const add = (text, url) => {
    const a = document.createElement("a");
    a.textContent = text;
    a.href = url;
    node.append(a);
  };
  if (/^https:\/\//i.test(portfolio.linkedin)) add("LinkedIn ↗", portfolio.linkedin);
  if (portfolio.email) add("Email", "mailto:" + portfolio.email);
});

function card(item) {
  const el = $("#card").content.firstElementChild.cloneNode(true);
  const label = "Case " + two(cases.indexOf(item) + 1);
  el.querySelector(".meta span").textContent = label;
  el.querySelector("time").dateTime = item.date;
  el.querySelector("time").textContent = dates.format(new Date(item.date));
  el.querySelector("h3").textContent = item.title;
  el.querySelector(".summary").textContent = item.summary;
  el.querySelector(".total span").textContent = item.slides.length + (item.slides.length === 1 ? " slide" : " slides");
  const poster = el.querySelector(".poster");
  if (["city","peaks","record"].includes(item.cover)) poster.classList.add(item.cover);
  else poster.style.backgroundImage = 'url("' + file(item, item.cover === "custom" ? "cover" : 1) + '")';
  el.querySelectorAll("a").forEach(a => a.href = link(item, 1));
  el.querySelector(".action").setAttribute("aria-label", "View slides for " + item.title);
  return el;
}

function drawCases() {
  const ordered = $("#order").value === "old" ? cases : [...cases].reverse();
  $("#gallery").replaceChildren(...ordered.map(card));
}
drawCases();
$("#order").onchange = drawCases;
const views = document.querySelectorAll(".views button");
views.forEach((button, i) => button.onclick = () => {
  $("#gallery").classList.toggle("list", i === 1);
  views.forEach(b => b.setAttribute("aria-pressed", b === button));
});

cases.forEach((item, i) => {
  const el = $("#step").content.firstElementChild.cloneNode(true);
  el.querySelector(".label").textContent = "Case " + two(i + 1);
  el.querySelector(".step-case p").textContent = item.title;
  el.querySelector("h3").textContent = item.skill;
  el.querySelector(".reflection").textContent = item.reflection;
  if (item.role) {
    el.querySelector(".role").textContent = "My contribution — " + item.role;
    el.querySelector(".role").hidden = false;
  }
  el.querySelector("a").href = link(item, item.highlight);
  el.querySelector("a span").textContent = "See slide " + item.highlight;
  el.querySelector("a").setAttribute("aria-label", "See slide " + item.highlight + " of " + item.title);
  $("#milestones").append(el);
});

// The browser Back button closes the reader. Changing slides keeps a single history entry.
const reader = $("#reader");
const image = $("#slide");
let current, page, origin, trigger;
let startTouch, notice;
const slideLink = /^#slides\/([a-z0-9-]+)\/(\d+)$/;
document.addEventListener("click", event => {
  const a = event.target.closest("a");
  if (!a || !slideLink.test(a.hash) || event.defaultPrevented || event.button ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  trigger = a.closest("article").querySelector(".action");
  origin = location.href;
  history.pushState({reader:true}, "", a.hash);
  route();
});

function route() {
  const match = location.hash.match(slideLink);
  const found = match && cases.find(c => c.id === match[1]);
  if (!found) {
    if (reader.open) {
      if (document.fullscreenElement) document.exitFullscreen();
      reader.close();
      trigger?.focus({preventScroll:true});
    }
    return;
  }
  current = found;
  $("#reader-title").textContent = current.title;
  $("#credit").textContent = current.team + (current.selection ? " · Selected slides" : "");
  if (!reader.open) reader.showModal();
  show(Number(match[2]));
}

function show(n) {
  const count = current.slides.length;
  page = Math.max(1, Math.min(n, count));
  history.replaceState(history.state, "", link(current, page));
  $("#previous").disabled = page === 1;
  $("#next").disabled = page === count;
  $("#counter").textContent = page + " / " + count;
  $("#caption").textContent = current.slides[page - 1];
  $("#caption").scrollTop = 0;
  image.alt = current.title + ", slide " + page + " of " + count;
  $("#error").hidden = true;
  image.hidden = false;
  image.classList.add("loading");
  image.onload = () => image.classList.remove("loading");
  image.onerror = () => {
    image.classList.remove("loading");
    image.hidden = true;
    $("#error").hidden = false;
  };
  image.src = file(current, page);
  if (page < count) new Image().src = file(current, page + 1);
}

function exit() {
  if (origin && history.state?.reader) history.back();
  else {
    history.replaceState(null, "", "#cases");
    route();
    $("#cases").scrollIntoView();
  }
}
$("#exit").onclick = exit;
reader.oncancel = e => { e.preventDefault(); exit(); };
$("#previous").onclick = () => show(page - 1);
$("#next").onclick = () => show(page + 1);
reader.onkeydown = e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const keys = {ArrowLeft:page-1,ArrowRight:page+1,Home:1,End:current.slides.length};
  if (Object.hasOwn(keys, e.key)) { e.preventDefault(); show(keys[e.key]); }
};
$("#stage").ontouchstart = e => { startTouch = e.touches.length === 1 ? e.touches[0] : null; };
$("#stage").ontouchend = e => {
  if (!startTouch || window.visualViewport?.scale > 1) return;
  const dx = startTouch.clientX - e.changedTouches[0].clientX;
  const dy = startTouch.clientY - e.changedTouches[0].clientY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(page + Math.sign(dx));
};
const full = $("#fullscreen");
full.hidden = !document.fullscreenEnabled;
full.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { full.hidden = true; }
};
document.onfullscreenchange = () => {
  const active = Boolean(document.fullscreenElement);
  full.querySelector("use").setAttribute("href", active ? "#shrink" : "#expand");
  full.title = active ? "Exit full screen" : "Full screen";
  full.setAttribute("aria-label", full.title);
};
$("#copy").hidden = !/^https?:$/.test(location.protocol);
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    $("#toast").textContent = "Slide link copied";
    clearTimeout(notice);
    notice = setTimeout(() => $("#toast").textContent = "", 1800);
  } catch { window.prompt("Copy this slide link", location.href); }
};
window.addEventListener("hashchange", route);
route();
