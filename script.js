document.getElementById("year").textContent = new Date().getFullYear();

const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

const copyInvite = document.getElementById("copyInvite");
const feedback = document.getElementById("feedback");
const inviteUrl = "https://discord.gg/8ayT7EDaS";

copyInvite.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(inviteUrl);
    feedback.textContent = "Invite copied";
  } catch {
    feedback.textContent = inviteUrl;
  }
});

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((el) => observer.observe(el));