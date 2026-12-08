const books=[
{id:1,title:"Introduction to Algorithms",author:"Thomas H. Cormen",category:"Computer Science",code:"CS-104",shelf:"Block A · Shelf 03",copies:3,available:2,color:"#d9e7d0",ink:"#254c3e",cover:"ALGORITHMS",sub:"A comprehensive introduction"},
{id:2,title:"Clean Code",author:"Robert C. Martin",category:"Computer Science",code:"CS-218",shelf:"Block A · Shelf 05",copies:2,available:0,color:"#e8d9bd",ink:"#55442d",cover:"CLEAN CODE",sub:"A handbook of agile software"},
{id:3,title:"Engineering Mathematics",author:"B. S. Grewal",category:"Mathematics",code:"MA-011",shelf:"Block B · Shelf 01",copies:5,available:3,color:"#d8e2ef",ink:"#2d4868",cover:"ENGINEERING MATHEMATICS",sub:"Higher engineering mathematics"},
{id:4,title:"Concepts of Physics",author:"H. C. Verma",category:"Engineering",code:"PH-032",shelf:"Block B · Shelf 04",copies:4,available:1,color:"#ead8d0",ink:"#653c34",cover:"CONCEPTS OF PHYSICS",sub:"Volume one"},
{id:5,title:"The C Programming Language",author:"Brian W. Kernighan",category:"Computer Science",code:"CS-076",shelf:"Block A · Shelf 02",copies:3,available:2,color:"#d9e7e3",ink:"#285348",cover:"THE C",sub:"Programming language"},
{id:6,title:"Electronic Devices and Circuits",author:"S. Salivahanan",category:"Engineering",code:"EC-124",shelf:"Block C · Shelf 02",copies:2,available:1,color:"#e4dfef",ink:"#50456b",cover:"ELECTRONIC DEVICES",sub:"And circuit theory"},
{id:7,title:"The Design of Everyday Things",author:"Don Norman",category:"General",code:"GN-009",shelf:"Block D · Shelf 01",copies:2,available:2,color:"#e8dfc8",ink:"#5b4a2d",cover:"THE DESIGN",sub:"Of everyday things"},
{id:8,title:"Discrete Mathematics",author:"Kenneth H. Rosen",category:"Mathematics",code:"MA-026",shelf:"Block B · Shelf 03",copies:3,available:0,color:"#d7e3e8",ink:"#314c5a",cover:"DISCRETE MATH",sub:"And its applications"}
];
const grid=document.getElementById('bookGrid'),search=document.getElementById('searchInput'),availability=document.getElementById('availabilityFilter');
let category='All',query='',selectedSeat=null;
const saved=new Set(JSON.parse(localStorage.getItem('smartlib-saved')||'[]'));
function cover(b){return `<div class="cover" style="background:${b.color};color:${b.ink}"><span>${b.cover}</span><small>${b.sub}</small></div>`}
function render(){let list=books.filter(b=>(category==='All'||b.category===category)&&(!query||[b.title,b.author,b.category,b.code].join(' ').toLowerCase().includes(query))&&(availability.value==='all'||(availability.value==='available'?b.available>0:b.available===0)));
grid.innerHTML=list.map(b=>`<article class="book-card">${cover(b)}<div class="category">${b.category} · ${b.code}</div><h3>${b.title}</h3><p class="author">${b.author}</p><div class="card-foot"><span class="status ${b.available===0?'borrowed':''}">${b.available===0?'All copies borrowed':b.available+' available'}</span><button class="details-btn" data-id="${b.id}">Details ↗</button></div></article>`).join('');
document.getElementById('resultCount').textContent=`Showing ${list.length} ${list.length===1?'book':'books'}`;document.getElementById('emptyState').classList.toggle('hidden',list.length>0);
grid.querySelectorAll('[data-id]').forEach(btn=>btn.addEventListener('click',()=>showBook(+btn.dataset.id)));
}
function updateSaved(){document.getElementById('savedCount').textContent=saved.size;localStorage.setItem('smartlib-saved',JSON.stringify([...saved]));}
function toast(msg){let t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function showBook(id){let b=books.find(x=>x.id===id);document.getElementById('modalContent').innerHTML=`<div class="modal-book">${cover(b)}<div><div class="category">${b.category} · ${b.code}</div><h2 id="modalTitle">${b.title}</h2><p>by ${b.author}</p><div class="modal-meta"><b>Availability:</b> ${b.available} of ${b.copies} copies available<br><b>Location:</b> ${b.shelf}<br><b>Record type:</b> Physical book</div><button class="save-btn" id="saveBook">${saved.has(id)?'♥ Saved to your list':'♡ Save this book'}</button></div></div><p style="margin-top:22px">This is a sample catalogue record for the SmartLib prototype. Availability and shelf information are illustrative, not connected to a real library inventory.</p>`;
document.getElementById('bookModal').classList.remove('hidden');document.getElementById('saveBook').onclick=()=>{saved.has(id)?saved.delete(id):saved.add(id);updateSaved();document.getElementById('saveBook').textContent=saved.has(id)?'♥ Saved to your list':'♡ Save this book';toast(saved.has(id)?'Book saved':'Removed from saved books')};}
document.getElementById('modalClose').onclick=()=>document.getElementById('bookModal').classList.add('hidden');
document.getElementById('bookModal').addEventListener('click',e=>{if(e.target.id==='bookModal')e.currentTarget.classList.add('hidden')});
search.addEventListener('input',()=>{query=search.value.trim().toLowerCase();render()});
document.getElementById('searchButton').onclick=()=>{query=search.value.trim().toLowerCase();render();document.querySelector('.catalog-section').scrollIntoView({behavior:'smooth'})};
document.querySelectorAll('[data-query]').forEach(b=>b.onclick=()=>{search.value=b.dataset.query;query=b.dataset.query;render();document.querySelector('.catalog-section').scrollIntoView({behavior:'smooth'})});
document.querySelectorAll('[data-category]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-category]').forEach(x=>x.classList.remove('active'));b.classList.add('active');category=b.dataset.category;render()});
availability.onchange=render;
document.getElementById('clearFilters').onclick=()=>{search.value='';query='';category='All';availability.value='all';document.querySelectorAll('[data-category]').forEach(x=>x.classList.toggle('active',x.dataset.category==='All'));render()};
document.getElementById('viewAll').onclick=()=>{document.getElementById('clearFilters').click();document.querySelector('.catalog-section').scrollIntoView({behavior:'smooth'})};
document.getElementById('savedShortcut').onclick=()=>{let names=books.filter(b=>saved.has(b.id)).map(b=>b.title);toast(names.length?`Saved: ${names.join(', ')}`:'No saved books yet')};

// Demonstration seat map: six open and six occupied seats.
const seatMap=document.getElementById('seatMap');const occupied=new Set([1,3,6,8,10,11]);
for(let i=0;i<12;i++){let s=document.createElement('button');s.className='seat '+(occupied.has(i)?'occupied':'available');s.setAttribute('aria-label',occupied.has(i)?`Seat ${i+1}, occupied`:`Seat ${i+1}, available`);s.title=s.getAttribute('aria-label');s.dataset.seat=i+1;if(!occupied.has(i))s.onclick=()=>{seatMap.querySelectorAll('.seat').forEach(x=>x.classList.remove('selected'));s.classList.add('selected');selectedSeat=i+1;document.getElementById('seatMessage').textContent=`Seat ${selectedSeat} selected for preview. No reservation has been made.`;document.getElementById('seatAction').innerHTML=`Preview seat ${selectedSeat} <span>→</span>`};seatMap.appendChild(s)}
document.getElementById('seatAction').onclick=()=>toast(selectedSeat?`Seat ${selectedSeat} selected in demo only`:'Choose an available green seat first');
updateSaved();render();
