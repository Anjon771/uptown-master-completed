// The words behind each window. Change them here. The picture names are files in the img folder.
const WINDOWS = [
  {
    "name": "Bake",
    "text": "Bake one thing you have never baked. Eat the ugly ones first.",
    "img": ""
  },
  {
    "name": "Tree",
    "text": "Put the tree up today. Crooked is fine.",
    "img": "tree"
  },
  {
    "name": "Call",
    "text": "Call somebody who lives far away. No reason needed.",
    "img": ""
  },
  {
    "name": "Bell",
    "text": "Hang a bell on the door, so everyone comes in loudly.",
    "img": "bell"
  },
  {
    "name": "Snow",
    "text": "Snow globe day. Shake it, then sit still until it settles.",
    "img": "globe"
  },
  {
    "name": "Walk",
    "text": "Go for a walk after dark and look at other people's windows.",
    "img": ""
  },
  {
    "name": "Cane",
    "text": "Candy canes. One for the tree, one for you.",
    "img": "cane"
  },
  {
    "name": "Soup",
    "text": "Make too much soup. Take the extra next door.",
    "img": ""
  },
  {
    "name": "Card",
    "text": "Write one card by hand. Terrible handwriting counts double.",
    "img": ""
  },
  {
    "name": "Ball",
    "text": "Bring out the oldest decoration you own and tell its story.",
    "img": "ball"
  },
  {
    "name": "Sing",
    "text": "Sing in the kitchen. The kitchen has the best echo.",
    "img": ""
  },
  {
    "name": "Angel",
    "text": "Say thank you to somebody who thinks nobody noticed.",
    "img": "angel"
  },
  {
    "name": "Film",
    "text": "Same film as last year. Everyone knows the words.",
    "img": ""
  },
  {
    "name": "Share",
    "text": "Give away one thing you like, not one you want to get rid of.",
    "img": "share"
  },
  {
    "name": "Socks",
    "text": "Warm socks for everyone, all day. That's the whole plan.",
    "img": ""
  },
  {
    "name": "Sweets",
    "text": "Fill a jar with sweets and leave it where guests sit.",
    "img": "canes"
  },
  {
    "name": "Photo",
    "text": "Take the bad family photo. In ten years it will be the good one.",
    "img": ""
  },
  {
    "name": "Wrap",
    "text": "Wrapping day. Hide the scissors from nobody. You will need them.",
    "img": "box"
  },
  {
    "name": "Birds",
    "text": "Put some seeds out. The birds have had a long week.",
    "img": ""
  },
  {
    "name": "Coat",
    "text": "Give a warm coat you no longer wear to somebody who will.",
    "img": ""
  },
  {
    "name": "Pass",
    "text": "Bring a present to someone who isn't expecting one.",
    "img": "pass"
  },
  {
    "name": "Early",
    "text": "Go to bed early. Tomorrow will be busy.",
    "img": ""
  },
  {
    "name": "Table",
    "text": "Lay one extra place at the table. Someone always turns up.",
    "img": ""
  },
  {
    "name": "Gift",
    "text": "The last window. Write the tag and it's done.",
    "img": "santa"
  }
];
const $ = (id) => document.getElementById(id), wins = [...document.querySelectorAll(".win")], KEY = "windows-open";
let open = new Set(), at = 0, was;
try { open = new Set(JSON.parse(localStorage.getItem(KEY)) ?? []); } catch {}
const day = new Date().getMonth() === 11 ? new Date().getDate() : 0;
if (day && day < 25) wins[day - 1].classList.add("today");

const show = () => {
  wins.forEach((b, i) => { const on = open.has(i); b.classList.toggle("on", on); b.setAttribute("aria-expanded", on); b.setAttribute("aria-label", on ? `Window ${i + 1}: ${WINDOWS[i].name}` : `Open window ${i + 1}`); });
  const n = 24 - open.size; $("left").textContent = n === 24 ? "" : n ? `${n} still dark.` : "Every window is lit.";
  try { localStorage.setItem(KEY, JSON.stringify([...open])); } catch {}
};
const read = (i) => {
  at = i; open.add(i); show();
  const w = WINDOWS[i], last = i === 23;
  $("ct").textContent = w.name; $("cp").textContent = w.text; $("card").classList.toggle("word", !w.img);
  if (w.img) $("ci").src = `img/${w.img}.webp`;
  $("tag").hidden = !last; $("nx").hidden = open.size === 24;
};
$("wall").onclick = (e) => { const b = e.target.closest(".win"); if (!b) return; was = b; const first = !b.classList.contains("on"); read(+b.dataset.i); setTimeout(() => { if (!$("card").open) $("card").showModal(); }, first ? 650 : 0); };
$("nx").onclick = () => { let i = at; do i = (i + 1) % 24; while (open.has(i) && open.size < 24); was = wins[i]; read(i); };
$("cl").onclick = () => $("card").close();
$("card").onclick = (e) => { if (e.target === $("card")) $("card").close(); };
$("card").onclose = () => was?.focus();
const tag = () => ($("tagp").textContent = `To ${$("to").value.trim() || "Grandma"}, from ${$("fr").value.trim() || "me"}`);
$("tag").oninput = tag; $("tag").onsubmit = (e) => e.preventDefault(); tag();
$("shut").onclick = () => { open.clear(); show(); scrollTo({ top: 0, behavior: "smooth" }); };
show();
