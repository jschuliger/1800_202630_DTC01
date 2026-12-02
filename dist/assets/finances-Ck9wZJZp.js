import{h as g,b as h,d as y,e as x,c as w}from"./firebaseConfig-CBRbET56.js";import"./app-hXQaE_0j.js";import"./side-navbar-ClUECaIb.js";import"./bootstrap.esm-DaEkWMWd.js";import{o as E}from"./authentication-B-awVUYD.js";/* empty css              */let a=null;E(function(o){o?(a=o,p(a.uid)):location.href="index.html"});let c=new Date;c.setDate(1);function v(o){if(!o.date)return!1;const[s,e]=o.date.split("-").map(Number);return s===c.getFullYear()&&e===c.getMonth()+1}document.getElementById("left-arrow")?.addEventListener("click",()=>{c.setMonth(c.getMonth()-1),a&&p(a.uid)});document.getElementById("right-arrow")?.addEventListener("click",()=>{c.setMonth(c.getMonth()+1),a&&p(a.uid)});async function u(o,s,e){return(await x(w(y,"users",o,s))).docs.map(r=>({id:r.id,type:e,...r.data()}))}async function p(o){const s=document.getElementById("transactions-list");s.innerHTML="<p>Loading...</p>";try{const[e,l]=await Promise.all([u(o,"expenses","expense"),u(o,"incomes","income")]),r=[...e,...l].filter(v).sort((t,i)=>{const n=t.date||"",d=i.date||"";if(d!==n)return d.localeCompare(n);const m=t.last_updated?.toMillis?.()||0;return(i.last_updated?.toMillis?.()||0)-m});if(r.length===0){s.innerHTML='<p class="text-muted text-center my-4">No transactions for this month.</p>';return}s.innerHTML=r.map(t=>{const i=t.type==="expense",n=i?"-":"+",d=i?"red":"green",m=i?"bg-danger-subtle":"bg-success-subtle",f=t.date||"No date";return`
              <div class="transaction-item ${m} d-flex justify-content-between" data-id="${t.id}" data-type="${t.type}" style="border-bottom: 1px solid #ccc; padding: 8px 20px; margin: 0px; cursor: pointer;">
                  <div>
                      <div class="d-flex align-items-center">
                          <p style="margin: 0 8px 0 0; font-size: 1.3rem; font-weight: bold;">${t.description||"Untitled"}</p>
                          <p style="margin: 0px; font-size: 1rem;">(${t.category||"Uncategorized"})</p>
                      </div>
                      <p style="margin: 0px">${f}</p>
                  </div>
                  <div class="align-items-center d-flex flex-nowrap" style="float: right; color: ${d}; font-weight: medium; font-size: 1.5rem;">
                      ${n}$${((t.amount??0)/100).toFixed(2)}
                      <a
                        class="edit-btn btn rounded-pill py-2 fw-semibold"
                        data-id="${t.id}"
                        data-type="${t.type}"
                        href="#"
                      >
                        <img
                          src="/svgs/edit-icon.svg"
                          alt="Edit"
                          width="25"
                          class="pb-1"
                        />
                      </a>
                                            <a
                        class="deleteBtn btn rounded-pill py-2 fw-semibold"
                        data-id="${t.id}"
                        data-type="${t.type}"
                        href="#"
                      >
                        <img
                          src="/svgs/delete-icon.svg"
                          alt="Delete"
                          width="25"
                          class="pb-1"
                        />
                      </a>
                  </div>
              </div>
          `}).join(""),s.querySelectorAll(".edit-btn").forEach(t=>{t.addEventListener("click",i=>{i.preventDefault();const n=t.dataset.id,d=t.dataset.type;d==="income"&&(window.location.href=`editIncome.html?id=${n}`),d==="expense"&&(window.location.href=`editExpense.html?id=${n}`)})})}catch(e){console.error("Error fetching transactions:",e),s.innerHTML="<p>Failed to load transactions.</p>"}s.querySelectorAll(".deleteBtn").forEach(e=>{e.addEventListener("click",async l=>{l.preventDefault(),l.stopPropagation();const r=e.dataset.id,t=e.dataset.type;if(confirm("Are you sure you want to delete this transaction?"))try{const n=t==="income"?"incomes":"expenses";await g(h(y,"users",a.uid,n,r)),p(a.uid)}catch(n){console.error("Error deleting transaction:",n),alert("Failed to delete transaction.")}})})}
