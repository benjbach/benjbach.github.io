(() => {
  const tagButtons = document.querySelectorAll("[data-publication-tag-filter]");
  const yearGroups = document.querySelectorAll("[data-publication-year]");
  const publicationsTitle = document.querySelector("#publications-title");
  if (!tagButtons.length || !yearGroups.length) return;

  let selectedTag = "all";

  const updatePublicationVisibility = () => {
    yearGroups.forEach((group) => {
      const yearHeading = group.querySelector("h2");
      if (yearHeading) yearHeading.hidden = selectedTag !== "all";

      let visiblePublications = 0;
      group.querySelectorAll(".pubWrapper[data-publication-tags]").forEach((publication) => {
        const tags = (publication.dataset.publicationTags || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean);
        publication.hidden = selectedTag !== "all" && !tags.includes(selectedTag);
        if (!publication.hidden) visiblePublications += 1;
      });
      group.hidden = visiblePublications === 0;
    });
  };

  tagButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedTag = button.dataset.publicationTagFilter;
      if (publicationsTitle) {
        publicationsTitle.textContent = selectedTag === "all"
          ? "Publications"
          : `Publications: ${selectedTag.replace(/\b\w/g, (letter) => letter.toUpperCase())}`;
      }
      tagButtons.forEach((tagButton) => {
        tagButton.setAttribute("aria-pressed", String(tagButton === button));
      });
      updatePublicationVisibility();
    });
  });
})();
