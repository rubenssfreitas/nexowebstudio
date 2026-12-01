document.getElementById("year")?.append(String(new Date().getFullYear()));
document.querySelectorAll(".navbar-nav .nav-link").forEach(link=>{
  link.addEventListener("click",()=>{
    const menu=document.getElementById("mainMenu");
    const instance=bootstrap.Collapse.getInstance(menu);
    if(instance) instance.hide();
  });
});
document.querySelectorAll("[data-filter]").forEach(button=>{
  button.addEventListener("click",()=>{
    const filter=button.dataset.filter;
    document.querySelectorAll("[data-category]").forEach(card=>{
      card.hidden = filter!=="all" && card.dataset.category!==filter;
    });
    document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("btn-nexo",b===button));
  });
});