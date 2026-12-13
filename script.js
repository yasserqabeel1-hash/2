document.addEventListener("DOMContentLoaded", function(){


var phone = "2001030753781";


var pizzas = [
  {name:"مارجريتا", desc:"صوص طماطم، موتزاريلا، ريحان", price:110},
  {name:"بيبروني", desc:"بيبروني بقري وجبنة كتير", price:150},
  {name:"فراخ باربكيو", desc:"فراخ، بصل، صوص باربكيو", price:160},
  {name:"خضار", desc:"فلفل، زيتون، مشروم، طماطم", price:125}
];


var cart = {};


var send = document.getElementById("send");

pizzas.forEach(function(p){
  var row = document.createElement("div");
  row.className = "item";
  row.innerHTML = "<div><b>" + p.name + "</b><small>" + p.desc + "</small><b>" + p.price + " جنيه</b></div>";
  
  
  var btn = document.createElement("button");
  btn.textContent = "ضيف";
  btn.onclick = function(){
    cart[p.name] = (cart[p.name] || 0) + 1;
    btn.textContent = "ضيف (" + cart[p.name] + ")";
    update();
  };
  row.appendChild(btn); document.getElementById("menu").appendChild(row);
});



function update(){
  var total = 0, lines = [];
  pizzas.forEach(function(p){
    if(cart[p.name]){
      total += p.price * cart[p.name];
      lines.push(cart[p.name] + " × " + p.name);
    }
  });
  
  
  send.textContent = "اطلب على واتساب (" + total + " جنيه)";
  send.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent("عايز أطلب:\n" + lines.join("\n") + "\nالإجمالي: " + total + " جنيه");
}



send.onclick = function(e){
  if(send.getAttribute("href") === "#"){
    e.preventDefault();
   
    document.getElementById("menu").scrollIntoView({behavior:"smooth"});
      }
};
});