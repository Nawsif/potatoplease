(() => {
  const url = "https://bio.zaddy.space/";
  Module.potatoCredit = () => {
    const tab = window.open("about:blank", "_blank");
    if (tab) { tab.opener = null; tab.location.replace(url); return; }
    document.getElementById("potato-credit-link")?.remove();
    const a = document.createElement("a");
    a.id = "potato-credit-link"; a.href = url; a.target = "_blank";
    a.rel="noopener noreferrer"; a.textContent="PORT BY ZADDY ↗";
    a.style.cssText="position:fixed;z-index:30;bottom:18px;right:18px;padding:10px 14px;background:#efe0bd;border:2px solid #88362b;color:#2a2118;font:700 13px system-ui;";
    a.addEventListener("click",()=>setTimeout(()=>a.remove(),500),{once:true});
    document.body.appendChild(a);
  };
})();
