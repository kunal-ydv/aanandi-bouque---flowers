var fmt=function(n){return "₹"+n.toLocaleString("en-IN")};
var $=function(i){return document.getElementById(i)};
var P=[
 {id:1,b:"Best Seller",n:"Rose",d:"",p:50,bg:"#fbd5e3",t:["Anniversary", "Birthday", "Wedding", "Gift"]},
 {id:2,n:"Sunflower",d:"",p:70,bg:"#fdeab8",t:["Birthday", "Gift"]},
 {id:3,n:"Lily",d:"",p:80,bg:"#f6e4ea",t:["Wedding", "Festival"]},
 {id:4,n:"Tulip",d:"",p:60,bg:"#fbdfe9",t:["Anniversary", "Gift"]},
 {id:5,n:"Carnation",d:"",p:45,bg:"#fbdfe9",t:["Festival", "Gift"]},
 {id:6,n:"Chrysanthemum",d:"",p:40,bg:"#f6e4ea",t:["Festival", "Wedding"]},
 {id:7,n:"Orchid",d:"",p:90,bg:"#f2dcf0",t:["Wedding", "Anniversary", "Festival"]},
 {id:8,n:"Dahlia",d:"",p:65,bg:"#fbd5e3",t:["Festival", "Birthday"]},
 {id:9,n:"Gerbera",d:"",p:55,bg:"#fbdfe9",t:["Birthday", "Gift"]},
 {id:10,n:"Baby’s Breath",d:"",p:35,bg:"#f6e4ea",t:["Wedding", "Gift"]},
 {id:11,n:"Stargazer Lily",d:"",p:85,bg:"#fbd5e3",t:["Anniversary", "Festival"]},
 {id:12,n:"Iris",d:"",p:70,bg:"#eadff6",t:["Gift", "Birthday"]},
 {id:13,g:"b",b:"Best Seller",n:"Red Roses Bouquet",d:"",p:499,bg:"#f7e6ea",t:["Anniversary", "Birthday", "Gift"]},
 {id:14,g:"b",n:"Pink Paradise",d:"",p:549,bg:"#f7e6ea",t:["Birthday", "Gift", "Anniversary"]},
 {id:15,g:"b",n:"Sunshine Bloom",d:"",p:599,bg:"#f7e6ea",t:["Birthday", "Gift"]},
 {id:16,g:"b",n:"Lily Grace",d:"",p:649,bg:"#f7e6ea",t:["Wedding", "Festival"]},
 {id:17,g:"b",n:"Soulmate Bouquet",d:"",p:699,bg:"#f7e6ea",t:["Anniversary", "Wedding"]},
 {id:18,g:"b",n:"Mixed Dreams",d:"",p:599,bg:"#f7e6ea",t:["Birthday", "Festival", "Gift"]},
 {id:19,g:"b",n:"Tulip Elegance",d:"",p:749,bg:"#f7e6ea",t:["Anniversary", "Gift"]},
 {id:20,g:"b",n:"Orchid Charm",d:"",p:799,bg:"#f7e6ea",t:["Wedding", "Festival", "Anniversary"]}
];
var CATS=[["Birthday","Birthday Flowers","#d93a7b"],["Anniversary","Anniversary Flowers","#b8324f"],["Wedding","Wedding Flowers","#8a63c7"],["Festival","Festival Flowers","#e08a1e"],["Gift","Gift Bouquets","#2e8b57"]];
var PH={
 "Rose": "../images/flowers/rose.jpg",
 "Sunflower": "../images/flowers/sunflower.jpg",
 "Lily": "../images/flowers/lily.jpg",
 "Tulip": "../images/flowers/tulip.jpg",
 "Carnation": "../images/flowers/carnation.jpg",
 "Chrysanthemum": "../images/flowers/chrysanthemum.jpg",
 "Orchid": "../images/flowers/orchid.jpg",
 "Dahlia": "../images/flowers/dahlia.jpg",
 "Gerbera": "../images/flowers/gerbera.jpg",
 "Baby’s Breath": "../images/flowers/babys-breath.jpg",
 "Stargazer Lily": "../images/flowers/stargazer-lily.jpg",
 "Iris": "../images/flowers/iris.jpg",
 "Red Roses Bouquet": "../images/bouquets/red-roses-bouquet.jpg",
 "Pink Paradise": "../images/bouquets/pink-paradise.jpg",
 "Sunshine Bloom": "../images/bouquets/sunshine-bloom.jpg",
 "Lily Grace": "../images/bouquets/lily-grace.jpg",
 "Soulmate Bouquet": "../images/bouquets/soulmate-bouquet.jpg",
 "Mixed Dreams": "../images/bouquets/mixed-dreams.jpg",
 "Tulip Elegance": "../images/bouquets/tulip-elegance.jpg",
 "Orchid Charm": "../images/bouquets/orchid-charm.jpg"
};var cart={},cat="All",q="",maxP=800,sort="",coupon=0,ship="std";
function chips(){var h='<button class="chip'+(cat==="All"?' on':'')+'" data-c="All">All</button>';CATS.forEach(function(c){h+='<button class="chip'+(cat===c[0]?' on':'')+'" data-c="'+c[0]+'">'+c[1]+'</button>'});$("chips").innerHTML=h}
function list(){
  var h="",n=0,h2="",n2=0;P.sort(function(a,b){return sort==="lo"?a.p-b.p:sort==="hi"?b.p-a.p:a.id-b.id});
  P.forEach(function(f){
    if(cat!=="All"&&f.t.indexOf(cat)<0)return;if(f.p>maxP)return;
    if(q&&(f.n+" "+f.d).toLowerCase().indexOf(q)<0)return;
    if(f.g==="b")n2++;else n++;
    var svg=PH[f.n]?'<img src="'+PH[f.n]+'" alt="'+f.n+'">':'<span class="ph">'+f.n+'</span>';
    var card='<article class="card"><div class="art" style="background:'+f.bg+(f.g==="b"?';height:290px':'')+'">'+(f.b?'<span class="badge">'+f.b+'</span>':'')+svg+'</div><div class="cb"><h3>'+f.n+'</h3><p>'+f.d+'</p><div class="row"><span class="price">'+fmt(f.p)+(f.g==="b"?'':' <small style="font-weight:500;color:var(--mute)">/ piece</small>')+'</span><button class="add" data-id="'+f.id+'">Add to Cart</button></div></div></article>';if(f.g==="b")h2+=card;else h+=card;
  });
  $("grid").innerHTML=h;$("none").hidden=n>0;$("grid2").innerHTML=h2;$("none2").hidden=n2>0;chips();
}
function render(){
  var h="",t=0,n=0;
  P.forEach(function(f){var k=cart[f.id];if(!k)return;t+=k*f.p;n+=k;
    h+='<div class="item"><span>'+f.n+'<br><small>'+fmt(f.p)+' each</small></span><span class="q"><button data-m="'+f.id+'" aria-label="Less">−</button>'+k+'<button data-a="'+f.id+'" aria-label="More">+</button></span><b>'+fmt(k*f.p)+'</b></div>'});
  $("items").innerHTML=h||'<p class="empty">Your cart is empty. Add flowers above.</p>';
  var dl=!t?0:(t>2999?0:60),ds=Math.round(t*coupon);$("sub").textContent=fmt(t);$("dl").textContent=dl?fmt(dl):"Free";$("ds").textContent="−"+fmt(ds);$("total").textContent=fmt(t+dl-ds);$("count").textContent=n;
}
document.addEventListener("click",function(e){
  var t=e.target,g=function(a){return t.getAttribute&&t.getAttribute(a)};
  if(g("data-id")){cart[g("data-id")]=(cart[g("data-id")]||0)+1;render();t.textContent="Added ✓";setTimeout(function(){t.textContent="Add to Cart"},900)}
  else if(g("data-a")){cart[g("data-a")]++;render()}
  else if(g("data-m")){var i=g("data-m");if(--cart[i]<=0)delete cart[i];render()}
  else if(g("data-c")){cat=g("data-c");list();$("flowers").scrollIntoView()}
  else if(t.closest&&t.closest(".cat")){cat=t.closest(".cat").getAttribute("data-k");list();$("flowers").scrollIntoView()}
});
$("search").addEventListener("input",function(e){q=e.target.value.trim().toLowerCase();list()});
$("sort").onchange=function(e){sort=e.target.value;list()};
$("price").oninput=function(e){maxP=+e.target.value;$("pv").textContent=fmt(maxP);list()};
$("capply").onclick=function(){if($("cp").value.trim().toUpperCase()==="AANANDI#147"){coupon=.2;$("cmsg").textContent="Coupon applied: 20% off"}else{coupon=0;$("cmsg").textContent="Invalid coupon code"}render()};
$("ship").onchange=function(e){ship=e.target.value;render()};
$("clr").onclick=function(){cart={};render()};
$("nb").onclick=function(){var v=$("ne").value.trim();if(v.indexOf("@")<1){$("nm").textContent="Please enter a valid email address.";return}mail("Newsletter signup","Please add this email to your offers list: "+v);$("nm").textContent="Thanks! Your email app will open. Please press Send to subscribe."};

$("cartb").onclick=function(){$("order").scrollIntoView();$("links").classList.remove("open")};
$("burger").onclick=function(){$("links").classList.toggle("open")};
$("links").addEventListener("click",function(e){if(e.target.tagName==="A")$("links").classList.remove("open")});
var MAIL="kunalyadavkunalyadav38@gmail.com";
function mail(sub,body){var u="mailto:"+MAIL+"?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);window.open(u,"_blank");return u}
function done(el,msg,u){el.textContent=msg+" ";var l=document.createElement("a");l.href=u;l.target="_blank";l.rel="noopener";l.style.textDecoration="underline";l.textContent="Email app did not open? Tap here.";el.appendChild(l);el.className="ok show"}
$("place").onclick=function(){
  var n=$("cn").value.trim(),m=$("cm").value.trim(),ad=$("ca").value.trim(),e=$("oerr");
  if(!Object.keys(cart).length){e.textContent="Add at least one flower to your cart.";return}
  if(!n||m.replace(/\D/g,"").length<10||!ad){e.textContent="Enter your name, a 10-digit mobile number and delivery address.";return}
  e.textContent="";
  var lines=[];P.forEach(function(f){if(cart[f.id])lines.push(f.n+" x "+cart[f.id]+" = "+fmt(cart[f.id]*f.p))});
  var body="New order\n\nName: "+n+"\nMobile: "+m+"\nAddress: "+ad+"\n\nItems:\n"+lines.join("\n")+"\n\nSubtotal: "+$("sub").textContent+"\nDelivery: "+$("dl").textContent+"\nDiscount: "+$("ds").textContent+"\nTotal: "+$("total").textContent;
  var u=mail("New order from "+n,body);
  done($("ook"),"Thank you, "+n+". Your email app will open with your order. Please press Send to place it.",u);cart={};render();
};
$("send").onclick=function(){
  var n=$("xn").value.trim(),em=$("xe").value.trim(),ph=$("xp").value.trim(),m=$("xm").value.trim(),e=$("xerr");
  if(!n||em.indexOf("@")<1||!m){e.textContent="Enter your name, a valid email and a message.";return}
  e.textContent="";
  var u=mail("Message from "+n,"Name: "+n+"\nEmail: "+em+"\nPhone: "+ph+"\n\n"+m);
  done($("xok"),"Thanks "+n+". Your email app will open. Please press Send to deliver your message.",u);
};
var pe=["","","",""],ph="";for(var i=0;i<9;i++)ph+='<span class="pet" style="left:'+(i*11+3)+'%;animation-duration:'+(9+i%4*3)+'s;animation-delay:-'+(i*2)+'s">'+pe[i%4]+'</span>';
$("petals").innerHTML=ph;
try{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});document.querySelectorAll(".rv").forEach(function(el){io.observe(el)})}catch(err){document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")})}
try{var so=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;so.unobserve(x.target);x.target.querySelectorAll("[data-n]").forEach(function(el){var end=+el.getAttribute("data-n"),s=0,st=Math.ceil(end/50),iv=setInterval(function(){s=Math.min(end,s+st);el.textContent=s.toLocaleString("en-IN");if(s>=end)clearInterval(iv)},30)})})},{threshold:.3});so.observe(document.querySelector(".stats"))}catch(err){}
$("hia").src=PH["Pink Paradise"];$("hib").src=PH["Red Roses Bouquet"];
list();render();
