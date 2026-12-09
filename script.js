const dishes = [
 {id:1,name:"Classic Smash Burger",category:"Burgers",price:249,rating:"4.9",emoji:"🍔",desc:"Double patty · cheddar · house sauce",tag:"BESTSELLER",popular:10},
 {id:2,name:"Margherita Pizza",category:"Pizza",price:329,rating:"4.8",emoji:"🍕",desc:"San Marzano tomato · fresh basil",tag:"VEG FAVOURITE",popular:9},
 {id:3,name:"Creamy Truffle Pasta",category:"Asian",price:289,rating:"4.9",emoji:"🍝",desc:"Mushroom · parmesan · truffle oil",tag:"CHEF'S PICK",popular:8},
 {id:4,name:"Rainbow Buddha Bowl",category:"Healthy",price:219,rating:"4.7",emoji:"🥗",desc:"Avocado · quinoa · fresh greens",tag:"FRESH & LIGHT",popular:7},
 {id:5,name:"Paneer Tikka Bowl",category:"Indian",price:259,rating:"4.8",emoji:"🍛",desc:"Smoky paneer · jeera rice · raita",tag:"POPULAR",popular:8},
 {id:6,name:"Crispy Chicken Bao",category:"Asian",price:199,rating:"4.7",emoji:"🥟",desc:"Soft bao · crunchy chicken · slaw",tag:"MUST TRY",popular:6},
 {id:7,name:"Chocolate Lava Cake",category:"Desserts",price:149,rating:"4.9",emoji:"🍫",desc:"Warm centre · vanilla bean cream",tag:"SWEET TOOTH",popular:9},
 {id:8,name:"Loaded Peri Peri Fries",category:"Burgers",price:169,rating:"4.6",emoji:"🍟",desc:"Crispy fries · peri peri · cheese",tag:"SNACK TIME",popular:5},
 {id:9,name:"Farmhouse Pizza",category:"Pizza",price:369,rating:"4.8",emoji:"🍕",desc:"Bell peppers · olives · mozzarella",tag:"FAN FAVOURITE",popular:6},
 {id:10,name:"Mango Cheesecake",category:"Desserts",price:179,rating:"4.8",emoji:"🍰",desc:"Creamy cheesecake · mango compote",tag:"SEASONAL",popular:7},
 {id:11,name:"Dal Makhani & Naan",category:"Indian",price:239,rating:"4.9",emoji:"🫓",desc:"Slow-cooked dal · butter naan",tag:"COMFORT FOOD",popular:8},
 {id:12,name:"Avocado Toast",category:"Healthy",price:189,rating:"4.6",emoji:"🥑",desc:"Sourdough · smashed avocado · herbs",tag:"LIGHT BITE",popular:4}
];
let cart = JSON.parse(localStorage.getItem("craveCart") || "[]");
let orders = JSON.parse(localStorage.getItem("craveOrders") || "[]");
let currentFilter = "All";
let signupMode = false;
const $ = s => document.querySelector(s);
const money = n => "₹" + n.toLocaleString("en-IN");
function saveCart(){localStorage.setItem("craveCart",JSON.stringify(cart));}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
function go(page){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 const target=$("#"+page+"Page"); if(target) target.classList.add("active");
 document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===page));
 $(".desktop-nav").classList.remove("show");
 window.scrollTo({top:0,behavior:"smooth"});
 if(page==="orders")renderOrders();
 if(page==="checkout")renderCheckout();
}
const foodPhotos = {
  1:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
  2:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",
  3:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
  4:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  5:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85",
  6:"https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85",
  7:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
  8:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
  9:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85",
  10:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85",
  11:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
  12:"https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85"
};
function dishCard(d){return `<article class="food-card"><div class="food-photo"><img src="${foodPhotos[d.id]}" alt="${d.name}" loading="lazy"><span class="food-tag">${d.tag}</span></div><div class="food-info"><div class="food-title-row"><h3>${d.name}</h3><span class="food-rating">★ ${d.rating}</span></div><p>${d.desc}</p><div class="food-bottom"><span class="food-price">${money(d.price)}</span><button class="add-btn" data-add="${d.id}" aria-label="Add ${d.name} to cart">+</button></div></div></article>`;}
function renderFeatured(){$("#featuredGrid").innerHTML=dishes.slice(0,4).map(dishCard).join("");}
function renderMenu(){
 let q=$("#searchInput").value.toLowerCase(),sort=$("#sortSelect").value;
 let list=dishes.filter(d=>(currentFilter==="All"||d.category===currentFilter)&&(`${d.name} ${d.category} ${d.desc}`).toLowerCase().includes(q));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);else list.sort((a,b)=>b.popular-a.popular);
 $("#menuGrid").innerHTML=list.length?list.map(dishCard).join():'<div class="empty-state" style="grid-column:1/-1"><span>🔎</span><h3>No dishes found</h3><p>Try another search or category.</p></div>';
 document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter===currentFilter));
}
function addToCart(id){let item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();renderCart();toast("Added to your cart!");}
function changeQty(id,delta){let item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();renderCart();if($("#checkoutPage").classList.contains("active"))renderCheckout();}
function subtotal(){return cart.reduce((s,x)=>s+dishes.find(d=>d.id===x.id).price*x.qty,0);}
function renderCart(){
 $("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 $("#cartSubtotal").textContent=money(subtotal());$("#cartTotal").textContent=money(subtotal()+(cart.length?29:0));
 $("#cartItems").innerHTML=cart.length?cart.map(x=>{let d=dishes.find(d=>d.id===x.id);return `<div class="cart-row"><div class="cart-thumb">${d.emoji}</div><div><b>${d.name}</b><small>${money(d.price)} each</small><div class="quantity"><button data-qty="${d.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${d.id}" data-delta="1">+</button></div></div><b>${money(d.price*x.qty)}</b></div>`}).join(""):'<div class="empty-cart"><span>🛍️</span>Your cart is looking a little empty.<br>Add something delicious!</div>';
}
function openCart(){$("#cartDrawer").classList.add("open");$("#drawerBackdrop").classList.add("open");}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#drawerBackdrop").classList.remove("open");}
function renderCheckout(){
 if(!cart.length){toast("Your cart is empty.");go("menu");return;}
 $("#checkoutItems").innerHTML=cart.map(x=>{let d=dishes.find(d=>d.id===x.id);return `<div class="summary-item"><span>${d.name} × ${x.qty}</span><b>${money(d.price*x.qty)}</b></div>`}).join("");
 let sub=subtotal(),tax=Math.round(sub*.05);$("#checkoutSubtotal").textContent=money(sub);$("#checkoutTax").textContent=money(tax);$("#checkoutTotal").textContent=money(sub+29+tax);
 const user=JSON.parse(localStorage.getItem("craveUser")||"null");if(user){$("#deliveryName").value=user.name||"";}
}
function renderOrders(){
 $("#ordersList").innerHTML=orders.length?orders.map(o=>`<div class="order-card"><div><h3>Order ${o.id}</h3><p>${o.date} · ${o.items}</p><p style="margin-top:6px;color:#555;font-weight:700">${money(o.total)} · ${o.payment}</p></div><span class="order-status">${o.status}</span></div>`).join(""):'<div class="empty-state"><span>🍽️</span><h3>No orders yet</h3><p>Your next favourite meal is waiting to be discovered.</p><button class="btn btn-primary" data-page="menu">Explore the menu →</button></div>';
}
function showPaymentFields(){
 let method=document.querySelector('input[name="payment"]:checked')?.value||"UPI";
 $("#paymentFields").innerHTML=method==="UPI"?'<label>UPI ID<input id="upiId" placeholder="name@bank"></label>':method==="Card"?'<div class="two-fields"><label>Card number<input id="cardNumber" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456"></label><label>Name on card<input id="cardName" placeholder="Cardholder name"></label></div><div class="two-fields"><label>Expiry<input id="cardExpiry" placeholder="MM/YY" maxlength="5"></label><label>CVV<input id="cardCvv" inputmode="numeric" maxlength="4" placeholder="•••"></label></div>':'<p class="tiny-note">Have cash ready when your order arrives.</p>';
}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");if(nav){e.preventDefault();go(nav.dataset.page);}
 const add=e.target.closest("[data-add]");if(add)addToCart(Number(add.dataset.add));
 const qty=e.target.closest("[data-qty]");if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));
 const cat=e.target.closest("[data-category]");if(cat){currentFilter=cat.dataset.category;go("menu");renderMenu();}
 const filter=e.target.closest("[data-filter]");if(filter){currentFilter=filter.dataset.filter;renderMenu();}
});
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#checkoutButton").addEventListener("click",()=>{if(!cart.length){toast("Your cart is empty.");return;}closeCart();go("checkout");});
$("#searchInput").addEventListener("input",renderMenu);$("#sortSelect").addEventListener("change",renderMenu);
$("#menuToggle").addEventListener("click",()=>$(".desktop-nav").classList.toggle("show"));
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();let email=$("#loginEmail").value;let name=email.split("@")[0].replace(/[._-]/g," ");name=name.charAt(0).toUpperCase()+name.slice(1);localStorage.setItem("craveUser",JSON.stringify({name,email}));$("#accountButton").textContent=name.split(" ")[0];toast(signupMode?"Account created!":"Welcome back!");go("home");});
$("#demoLogin").addEventListener("click",()=>{localStorage.setItem("craveUser",JSON.stringify({name:"Foodie",email:"foodie@example.com"}));$("#accountButton").textContent="Foodie";toast("You're signed in as demo user.");go("home");});
$("#showSignup").addEventListener("click",()=>{signupMode=!signupMode;$("#authTitle").innerHTML=signupMode?'Create your <em>account.</em>':'Good to see <em>you.</em>';$("#authSubtitle").textContent=signupMode?"Join Crave and find your next favourite.":"Log in to continue your delicious journey.";$("#loginForm button[type=submit]").innerHTML=signupMode?"Create account →":"Log in →";$("#showSignup").textContent=signupMode?"Log in instead":"Create an account";$("#loginPassword").autocomplete=signupMode?"new-password":"current-password";});
document.querySelectorAll('input[name="payment"]').forEach(r=>r.addEventListener("change",showPaymentFields));
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length){toast("Your cart is empty.");go("menu");return;}
 const method=document.querySelector('input[name="payment"]:checked').value;
 if(method==="UPI"&&!$("#upiId").value.trim()){toast("Please enter your UPI ID.");$("#upiId").focus();return;}
 if(method==="Card"){let num=$("#cardNumber").value.replace(/\s/g,"");if(num.length<12||!$("#cardName").value.trim()||!$("#cardExpiry").value.trim()||$("#cardCvv").value.length<3){toast("Please complete the card details.");return;}}
 let sub=subtotal(),tax=Math.round(sub*.05),id="CRV"+Math.floor(100000+Math.random()*900000);
 let itemNames=cart.map(x=>`${dishes.find(d=>d.id===x.id).name} ×${x.qty}`).join(", ");
 orders.unshift({id,date:new Date().toLocaleString("en-IN"),items:itemNames,total:sub+29+tax,payment:method,status:method==="Cash on Delivery"?"Confirmed · Pay on delivery":"Confirmed"});
 localStorage.setItem("craveOrders",JSON.stringify(orders));cart=[];saveCart();renderCart();$("#orderNumber").textContent="#"+id;go("success");toast("Your order has been placed!");
});
const existingUser=JSON.parse(localStorage.getItem("craveUser")||"null");if(existingUser)$("#accountButton").textContent=(existingUser.name||"Account").split(" ")[0];
renderFeatured();renderMenu();renderCart();showPaymentFields();