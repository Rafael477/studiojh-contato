const actions = {
  whatsapp: {
    type: "external",
    url: "https://wa.me/5521990893048",
  },
  localizacao: {
    type: "external",
    url: "https://maps.app.goo.gl/44NKdEEV4EdkbL4J6",
  },
  grafica: {
    type: "media",
    title: "Conheça nossa gráfica e Estúdio Fotográfico",
    description: "Serviços, loja física e soluções em um só lugar.",
    items: [
      {
        image: "assets/grafica.webp",
        fallback: "assets/grafica.jpeg",
        alt: "Arte com informações sobre a gráfica JH Fotografia e seus serviços.",
      },
    ],
  },
  catalogo: {
    type: "media",
    title: "Catálogo de produtos",
    description: "Produtos personalizados, pacotes fotográficos e opções de ensaio.",
    items: [
      {
        image: "assets/catalogo.webp",
        fallback: "assets/catalogo.jpeg",
        alt: "Catálogo de produtos personalizados da JH Fotografia.",
      },
      {
        image: "assets/catalogo1.webp",
        fallback: "assets/catalogo1.jpeg",
        alt: "Catálogo de pacotes fotográficos e álbuns da JH Fotografia.",
      },
      {
        image: "assets/catalogo2.webp",
        fallback: "assets/catalogo2.jpeg",
        alt: "Catálogo de ensaios fotográficos da JH Fotografia.",
      },
    ],
  },
};

const toast = document.querySelector(".toast");
const modal = document.querySelector(".media-modal");
const modalTitle = document.querySelector("#media-title");
const modalDescription = document.querySelector(".modal-description");
const modalImage = document.querySelector(".modal-media img");
const modalPrimary = document.querySelector(".modal-primary");
const modalCloseButtons = document.querySelectorAll(".modal-close, .modal-secondary");
const galleryPrev = document.querySelector(".gallery-prev");
const galleryNext = document.querySelector(".gallery-next");
const galleryCounter = document.querySelector(".gallery-counter");
let toastTimer;
let activeMediaItems = [];
let activeMediaIndex = 0;

function showToast(message) {
  if (!toast) return;

  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

function updateMediaView() {
  const item = activeMediaItems[activeMediaIndex];
  const hasMultipleItems = activeMediaItems.length > 1;

  if (!item || !modalImage || !modalPrimary) return;

  modalImage.src = item.image;
  modalImage.alt = item.alt;
  modalPrimary.href = item.fallback;

  if (galleryCounter) {
    galleryCounter.textContent = `${activeMediaIndex + 1} de ${activeMediaItems.length}`;
  }

  if (galleryPrev && galleryNext) {
    galleryPrev.hidden = !hasMultipleItems;
    galleryNext.hidden = !hasMultipleItems;
  }
}

function openMediaModal(action) {
  if (!modal || !modalTitle || !modalDescription || !modalImage || !modalPrimary) {
    const firstItem = action.items?.[0];
    window.open(firstItem?.fallback, "_blank", "noopener,noreferrer");
    return;
  }

  activeMediaItems = action.items ?? [];
  activeMediaIndex = 0;

  modalTitle.textContent = action.title;
  modalDescription.textContent = action.description;
  updateMediaView();

  if (typeof modal.showModal === "function") {
    modal.showModal();
    document.body.classList.add("modal-open");
    return;
  }

  window.open(activeMediaItems[0]?.fallback, "_blank", "noopener,noreferrer");
}

function closeMediaModal() {
  if (!modal?.open) return;
  modal.close();
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const actionName = button.getAttribute("data-action");
    const action = actionName ? actions[actionName] : null;

    if (!action) return;

    if (action.type === "media") {
      openMediaModal(action);
      return;
    }

    if (action.type === "external" && action.url) {
      window.open(action.url, "_blank", "noopener,noreferrer");
      return;
    }

    showToast(action.message);
  });
});

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeMediaModal);
});

galleryPrev?.addEventListener("click", () => {
  if (activeMediaItems.length <= 1) return;
  activeMediaIndex =
    (activeMediaIndex - 1 + activeMediaItems.length) % activeMediaItems.length;
  updateMediaView();
});

galleryNext?.addEventListener("click", () => {
  if (activeMediaItems.length <= 1) return;
  activeMediaIndex = (activeMediaIndex + 1) % activeMediaItems.length;
  updateMediaView();
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeMediaModal();
  }
});

modal?.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});

document.addEventListener("keydown", (event) => {
  if (!modal?.open || activeMediaItems.length <= 1) return;

  if (event.key === "ArrowLeft") {
    galleryPrev?.click();
  }

  if (event.key === "ArrowRight") {
    galleryNext?.click();
  }
});
