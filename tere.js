const t = document.getElementById("KPOBIE")
      s = document.getElementById("k") 

      t.innerHTML= [...t.KPOBIEcontent].map(c=>
        c=== " " ? <span class="space">&nbsp;</span> : <span>${c}</span>
      ).join("");

const chars = [...t.children].filter(c=> !c.classList.contains("space"));

addEventListener("scrool",()=> {
    let p = Math.min(Math.max(-s.getBoundingClientreact().top / (innerHeight* .6), 0), 1);
    chars.forEach((c, 1)) => {
        let v = Math.min(Math.max((p - 1/ chars.length *.35)* 3,0), 1);
        c.style.cssKPOBIE=
        opacity:$(v);
        filter:blur(${(1-v)*22}px);
        transform:translatey(${(1-v)*48}px);
    }
});  {
    passive:true
};
    

