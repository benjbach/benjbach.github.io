(() => {
  const tagButtons = document.querySelectorAll("[data-publication-tag-filter]");
  const projectButtons = document.querySelectorAll("[data-publication-project-filter]");
  const yearGroups = document.querySelectorAll("[data-publication-year]");
  const publicationsTitle = document.querySelector("#publications-title");
  if (!tagButtons.length || !yearGroups.length) return;

  let selectedTags = [];

  const updateTitle = (label = "") => {
    if (!publicationsTitle) return;
    publicationsTitle.textContent = label ? `Publications: ${label}` : "Publications";
  };

  const updateTagButtons = () => {
    tagButtons.forEach((button) => {
      const tag = button.dataset.publicationTagFilter;
      const pressed = tag === "all" ? selectedTags.length === 0 : selectedTags.includes(tag);
      button.setAttribute("aria-pressed", String(pressed));
    });
  };

  const updatePublicationVisibility = () => {
    yearGroups.forEach((group) => {
      const yearHeading = group.querySelector(".publication-year-heading");
      if (yearHeading) yearHeading.hidden = selectedTags.length > 0;

      let visiblePublications = 0;
      group.querySelectorAll(".pubWrapper[data-publication-tags]").forEach((publication) => {
        const tags = (publication.dataset.publicationTags || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean);
        publication.hidden = selectedTags.length > 0 && !tags.some((tag) => selectedTags.includes(tag));
        if (!publication.hidden) visiblePublications += 1;
      });
      group.hidden = visiblePublications === 0;
    });
  };

  tagButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedTag = button.dataset.publicationTagFilter;
      selectedTags = selectedTag === "all" ? [] : [selectedTag];
      const tagLabel = selectedTag.replace(/\b\w/g, (letter) => letter.toUpperCase());
      updateTitle(selectedTag === "all" ? "" : tagLabel);
      updateTagButtons();
      updatePublicationVisibility();
    });
  });

  projectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedTags = (button.dataset.publicationProjectFilter || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);
      updateTitle(selectedTags.length ? button.dataset.projectTitle : "");
      updateTagButtons();
      updatePublicationVisibility();
    });
  });
})();
