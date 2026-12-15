// Keep the releases page usable when GitHub is unavailable or JavaScript is off.
async function updateDownload() {
  const response = await fetch("https://api.github.com/repos/drymek/android-keyboard/releases?per_page=100");
  if (!response.ok) return;
  const releases = await response.json();
  for (const release of releases) {
    if (release.draft || release.prerelease || !release.tag_name.startsWith("futo-pl-")) continue;
    const apk = release.assets.find(asset => asset.name === "FUTO-PL.apk")
      ?? release.assets.find(asset => asset.name.endsWith(".apk"));
    if (!apk) continue;
    document.querySelectorAll("[data-apk]").forEach(link => { link.href = apk.browser_download_url; });
    const version = release.tag_name.slice("futo-pl-".length);
    document.querySelector("#version").textContent =
      "Wersja " + version + " · " + Math.round(apk.size / 1e6) + " MB · Android 7+ (ARM64)";
    return;
  }
}
updateDownload().catch(() => { /* The static links open GitHub Releases. */ });

function revealLinkedDetails() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener("hashchange", revealLinkedDetails);
document.querySelector('a[href="#model"]').addEventListener("click", () => {
  document.getElementById("model").open = true;
});
revealLinkedDetails();
