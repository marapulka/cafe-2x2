// script.js
document.addEventListener('DOMContentLoaded', function() {
    const fullMenuItems = [
        { name: "Эспрессо", price: 220, desc: "Классический, насыщенный." },
        { name: "Двойной эспрессо", price: 280, desc: "Удвоенная бодрость." },
        { name: "Американо", price: 250, desc: "Мягкий, сбалансированный." },
        { name: "Капучино", price: 290, desc: "Нежный с воздушной пеной." },
        { name: "Латте", price: 320, desc: "Шелковистый, сливочный." },
        { name: "Флэт уайт", price: 340, desc: "Плотный, молочно-кофейный." },
        { name: "Раф", price: 350, desc: "Сливочный с ванилью." },
        { name: "Моккачино", price: 360, desc: "Кофе с шоколадом." },
        { name: "Глясе", price: 340, desc: "С мороженым." },
        { name: "Чай чёрный", price: 150, desc: "Цейлонский, ароматный." },
        { name: "Чай зелёный", price: 150, desc: "С жасмином." },
        { name: "Ягодный морс", price: 220, desc: "Домашний, освежающий." },
        { name: "Круассан", price: 180, desc: "Хрустящий, слоёный." },
        { name: "Круассан с шоколадом", price: 210, desc: "Нежная начинка." },
        { name: "Синнабон", price: 250, desc: "Коричная улитка с глазурью." },
        { name: "Чизкейк", price: 310, desc: "Нежнейший с ягодами." },
        { name: "Медовик", price: 270, desc: "Классический, медовый." },
        { name: "Тирамису", price: 350, desc: "Кофейный десерт." },
        { name: "Брауни", price: 240, desc: "Шоколадный с орехом." },
        { name: "Сэндвич с курицей", price: 390, desc: "Цезарь, сочный." },
        { name: "Сэндвич с лососем", price: 450, desc: "Сливочный сыр, огурец." },
        { name: "Цезарь с курицей", price: 420, desc: "Салат, пармезан, сухарики." },
        { name: "Греческий салат", price: 380, desc: "Фета, оливки, овощи." },
        { name: "Судак на гриле", price: 540, desc: "Овощи-гриль, соус." },
        { name: "Картофель фри", price: 190, desc: "Хрустящий, с солью." },
        { name: "Сырная тарелка", price: 490, desc: "Три вида сыра, орехи, мёд." }
    ];

    const fullMenuContainer = document.getElementById('fullMenuList');
    function renderFullMenu() {
        if (!fullMenuContainer) return;
        fullMenuContainer.innerHTML = '';
        fullMenuItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'full-menu-item';
            div.innerHTML = `
                <h4>${escapeHtml(item.name)}</h4>
                <p>${escapeHtml(item.desc)}</p>
                <div class="full-menu-price">${item.price} ₽</div>
                <button class="full-menu-btn" data-name="${escapeHtml(item.name)}" data-price="${item.price}">В корзину</button>
            `;
            fullMenuContainer.appendChild(div);
        });
        document.querySelectorAll('.full-menu-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const name = btn.getAttribute('data-name');
                const price = parseInt(btn.getAttribute('data-price'));
                addToCart(name, price);
            });
        });
    }
    function escapeHtml(str) { return str.replace(/[&<>]/g, function(m){ if(m==='&') return '&amp;'; if(m==='<') return '&lt;'; if(m==='>') return '&gt;'; return m;}); }

    let cart = [];
    function saveCart() { localStorage.setItem('cafeCart', JSON.stringify(cart)); updateCartUI(); }
    function loadCart() { const saved = localStorage.getItem('cafeCart'); cart = saved ? JSON.parse(saved) : []; updateCartUI(); }
    function updateCartUI() {
        const countSpan = document.getElementById('cartCount');
        const totalItems = cart.reduce((s,i) => s + i.quantity, 0);
        countSpan.textContent = totalItems;
        if(document.getElementById('cartModal').style.display === 'flex') renderCartModal();
    }
    function renderCartModal() {
        const list = document.getElementById('cartItemsList');
        const totalSpan = document.getElementById('cartTotalPrice');
        if(!list) return;
        if(cart.length===0) { list.innerHTML = '<li style="text-align:center; padding:20px;">Корзина пуста.</li>'; totalSpan.textContent='0 ₽'; return; }
        let total=0;
        let html='';
        cart.forEach((item,idx)=>{
            const itemTotal = item.price*item.quantity;
            total+=itemTotal;
            html+=`<li class="cart-item"><div><div class="cart-item-title">${escapeHtml(item.name)}</div><div class="cart-item-price">${item.price} ₽</div></div><div class="cart-item-quantity"><button class="qty-btn decr" data-idx="${idx}">−</button><span>${item.quantity}</span><button class="qty-btn incr" data-idx="${idx}">+</button></div><div>${itemTotal} ₽</div><button class="cart-item-remove" data-idx="${idx}"><i class="fas fa-trash-alt"></i></button></li>`;
        });
        list.innerHTML=html;
        totalSpan.textContent=total+' ₽';
        document.querySelectorAll('.decr').forEach(btn=>btn.addEventListener('click',(e)=>{let i=parseInt(btn.dataset.idx); if(cart[i]){if(cart[i].quantity>1) cart[i].quantity--; else cart.splice(i,1); saveCart(); renderCartModal();}}));
        document.querySelectorAll('.incr').forEach(btn=>btn.addEventListener('click',(e)=>{let i=parseInt(btn.dataset.idx); if(cart[i]){cart[i].quantity++; saveCart(); renderCartModal();}}));
        document.querySelectorAll('.cart-item-remove').forEach(btn=>btn.addEventListener('click',(e)=>{let i=parseInt(btn.dataset.idx); cart.splice(i,1); saveCart(); renderCartModal();}));
    }
    function addToCart(name,price){
        const existing = cart.find(i=>i.name===name);
        if(existing) existing.quantity++;
        else cart.push({ id: Date.now()+Math.random(), name, price, quantity:1 });
        saveCart();
        const toast = document.createElement('div');
        toast.textContent = `✓ ${name} добавлен в корзину`;
        toast.style.cssText = 'position:fixed; bottom:20px; left:50%; transform:translateX(-50%); background:#2f241b; color:#fef3e8; padding:10px 20px; border-radius:40px; z-index:1001; font-weight:500;';
        document.body.appendChild(toast);
        setTimeout(()=>toast.remove(),1600);
    }

    document.querySelectorAll('.menu-card .order-btn').forEach(btn=>{
        btn.addEventListener('click',(e)=>{
            const card = btn.closest('.menu-card');
            const name = card.getAttribute('data-name');
            const price = parseInt(card.getAttribute('data-price'));
            addToCart(name,price);
        });
    });

    const cartModal = document.getElementById('cartModal');
    document.getElementById('cartIcon').addEventListener('click',()=>{ renderCartModal(); cartModal.style.display='flex'; });
    document.getElementById('closeCartBtn').addEventListener('click',()=>cartModal.style.display='none');
    document.getElementById('clearCartBtn').addEventListener('click',()=>{ if(confirm('Очистить корзину?')){ cart=[]; saveCart(); renderCartModal(); } });
    
    document.getElementById('checkoutBtn').addEventListener('click',()=>{
        const phone = document.getElementById('customerPhone').value.trim();
        if(cart.length === 0) {
            alert('Корзина пуста. Добавьте товары для оформления.');
            return;
        }
        if(!phone) {
            alert('Пожалуйста, укажите номер телефона для связи с менеджером.');
            return;
        }
        let orderDetails = cart.map(item => `${item.name} x${item.quantity} = ${item.price*item.quantity}₽`).join('\n');
        const total = cart.reduce((sum,i)=> sum + i.price*i.quantity, 0);
        alert(`Заказ принят! Менеджер свяжется с вами по номеру ${phone}.\nСостав заказа:\n${orderDetails}\nИтого: ${total}₽`);
        cart = [];
        saveCart();
        document.getElementById('customerPhone').value = '';
        cartModal.style.display = 'none';
    });

    const fullMenuModal = document.getElementById('fullMenuModal');
    const fullMenuBtn = document.getElementById('fullMenuBtn');
    fullMenuBtn.addEventListener('click',()=>{ renderFullMenu(); fullMenuModal.style.display='flex'; });
    document.getElementById('closeFullMenuBtn').addEventListener('click',()=>fullMenuModal.style.display='none');
    window.addEventListener('click',(e)=>{ if(e.target===fullMenuModal) fullMenuModal.style.display='none'; if(e.target===cartModal) cartModal.style.display='none'; });

    document.querySelectorAll('a[data-scroll]').forEach(link=>{
        link.addEventListener('click',function(e){
            const href=this.getAttribute('href');
            if(href && href.startsWith('#')){
                const id=href.substring(1);
                const el=document.getElementById(id);
                if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
            }
        });
    });
    document.getElementById('cafeForm').addEventListener('submit',(e)=>{
        e.preventDefault();
        const name=document.getElementById('name').value.trim();
        const email=document.getElementById('email').value.trim();
        const msg=document.getElementById('message').value.trim();
        if(name && email && msg){ alert(`Спасибо, ${name}! Мы ответим на ${email}`); e.target.reset(); }
        else alert('Заполните все поля');
    });
    loadCart();
    const cards=document.querySelectorAll('.menu-card');
    const obs=new IntersectionObserver(entries=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.style.opacity='1'; e.target.style.transform='translateY(0px)'; } });},{threshold:0.1});
    cards.forEach(c=>{ c.style.opacity='0'; c.style.transform='translateY(18px)'; c.style.transition='0.4s'; obs.observe(c); });
});