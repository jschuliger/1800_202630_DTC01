import{e as g,c as h,d as y}from"./firebaseConfig-B-rrvqmZ.js";import"./app-CqjmViM4.js";import"./side-navbar-DvG5lyna.js";import"./style-B_8c6ooa.js";import{o as x}from"./authentication-B9KpTRMG.js";let a=null;x(function(e){e?(a=e,p(a.uid)):location.href="index.html"});let r=new Date;r.setDate(1);function E(e){if(!e.date)return!1;const[n,i]=e.date.split("-").map(Number);return n===r.getFullYear()&&i===r.getMonth()+1}document.getElementById("left-arrow")?.addEventListener("click",()=>{r.setMonth(r.getMonth()-1),a&&p(a.uid)});document.getElementById("right-arrow")?.addEventListener("click",()=>{r.setMonth(r.getMonth()+1),a&&p(a.uid)});async function u(e,n,i){return(await g(h(y,"users",e,n))).docs.map(c=>({id:c.id,type:i,...c.data()}))}async function p(e){const n=document.getElementById("transactions-list");n.innerHTML="<p>Loading...</p>";try{const[i,m]=await Promise.all([u(e,"expenses","expense"),u(e,"incomes","income")]),c=[...i,...m].filter(E).sort((t,o)=>{const s=t.date||"",d=o.date||"";if(d!==s)return d.localeCompare(s);const l=t.last_updated?.toMillis?.()||0;return(o.last_updated?.toMillis?.()||0)-l});if(c.length===0){n.innerHTML='<p class="text-muted text-center my-4">No transactions for this month.</p>';return}n.innerHTML=c.map(t=>{const o=t.type==="expense",s=o?"-":"+",d=o?"red":"green",l=o?"bg-danger-subtle":"bg-success-subtle",f=t.date||"No date";return`
              <div class="transaction-item ${l} d-flex justify-content-between" data-id="${t.id}" data-type="${t.type}" style="border-bottom: 1px solid #ccc; padding: 8px 20px; margin: 0px; cursor: pointer;">
                  <div>
                      <div class="d-flex">
                          <p style="margin: 0 8px 0 0; font-size: 1.3rem; font-weight: bold;">${t.description||"Untitled"}</p>
                          <p style="margin: 0px; font-size: 1.3rem;">(${t.category||"Uncategorized"})</p>
                      </div>
                      <p style="margin: 0px">${f}</p>
                  </div>
                  <div class="align-items-center d-flex flex-nowrap" style="float: right; color: ${d}; font-weight: medium; font-size: 1.5rem;">
                      ${s}$${((t.amount??0)/100).toFixed(2)}
                  </div>
              </div>
          `}).join(""),n.querySelectorAll(".transaction-item").forEach(t=>{t.addEventListener("click",()=>{const o=t.dataset.id,s=t.dataset.type;s==="income"&&(window.location.href=`editIncome.html?id=${o}`),s==="expense"&&(window.location.href=`editExpense.html?id=${o}`)})})}catch(i){console.error("Error fetching transactions:",i),n.innerHTML="<p>Failed to load transactions.</p>"}}
