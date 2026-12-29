// BibTeX 복사 버튼
for (const box of document.querySelectorAll(".bib")) {
  const button = box.querySelector("button");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector("pre").textContent);
      button.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(box.querySelector("pre")); // 복사가 막힌 브라우저에서는 글을 선택해 둡니다
      button.textContent = "Selected";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 2000);
  });
}

// 발표 영상: 누르면 그 자리에서 재생합니다
for (const link of document.querySelectorAll("a[data-video]")) {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return; // 새 탭으로 열 때는 그대로 둡니다
    event.preventDefault();
    const box = document.createElement("div"), frame = document.createElement("iframe");
    box.className = "video";
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
    frame.title = "CLAPS talk";
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    box.append(frame);
    link.replaceWith(box);
  });
}
