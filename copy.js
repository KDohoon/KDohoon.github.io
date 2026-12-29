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
