document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-toggle]').forEach(btn=>btn.addEventListener('click',()=>{
    const input=document.getElementById(btn.dataset.toggle);
    if(input){input.type=input.type==='password'?'text':'password';btn.textContent=input.type==='password'?'Show':'Hide';}
  }));
  document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{
    e.preventDefault(); alert('Form berhasil diperiksa. Ini masih demo tampilan, belum terhubung ke database.'); 
  }));
  const search=document.getElementById('menuSearch');
  const filters=[...document.querySelectorAll('[data-filter]')];
  let active='all';
  function filterMenu(){
    const term=(search?.value||'').toLowerCase();
    document.querySelectorAll('.menu-item').forEach(item=>{
      const matchesCategory=active==='all'||item.dataset.category===active;
      const matchesText=item.textContent.toLowerCase().includes(term);
      item.hidden=!(matchesCategory&&matchesText);
    });
  }
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');active=btn.dataset.filter;filterMenu();
  }));
  search?.addEventListener('input',filterMenu);
  let count=0,total=0;
  document.querySelectorAll('.add-cart').forEach(btn=>btn.addEventListener('click',()=>{
    const priceText=btn.parentElement.querySelector('strong').textContent.replace(/[^\d]/g,'');
    count++;total+=Number(priceText);
    const countEl=document.getElementById('cartCount'),totalEl=document.getElementById('cartTotal');
    if(countEl)countEl.textContent=count;if(totalEl)totalEl.textContent=total.toLocaleString('id-ID');
    btn.textContent='Added ✓';setTimeout(()=>btn.textContent='+ Add',900);
  }));
  let quantity=1;const q=document.getElementById('quantity'),detailTotal=document.getElementById('detailTotal'),detailAdd=document.getElementById('detailAdd');
  function updateQuantity(){if(q)q.textContent=quantity;if(detailTotal)detailTotal.textContent='Rp '+(12000*quantity).toLocaleString('id-ID');if(detailAdd)detailAdd.textContent=`Add to Basket (${quantity})`;}
  document.getElementById('minus')?.addEventListener('click',()=>{quantity=Math.max(1,quantity-1);updateQuantity();});
  document.getElementById('plus')?.addEventListener('click',()=>{quantity=Math.min(20,quantity+1);updateQuantity();});
  detailAdd?.addEventListener('click',()=>alert(`${quantity} Croissant au Beurre ditambahkan. Fitur keranjang masih berupa demo.`));
});