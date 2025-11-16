let t=document.getElementById("bookmarkInput"),e=document.getElementById("addBookmarkBtn"),a=document.getElementById("bookmarkList"),n=[];function l(t){a.innerHTML=t.map((t,e)=>`<li class="bookmark" data-idx="${e}">
            <a target="_blank" href="${t}">${t}</a>
            <button type="button" class="delete">\u{412}\u{438}\u{434}\u{430}\u{43B}\u{438}\u{442}\u{438}</button>
        </li>`).join("")}e.addEventListener("click",()=>{let e=t.value.trim();e&&(n.push(e),t.value="",l(n))}),a.addEventListener("click",t=>{if(t.target.classList.contains("delete")){let e=t.target.closest("li").dataset.idx;n.splice(e,1),l(n)}});
//# sourceMappingURL=les-json.45a89001.js.map
