
// Homepage-only welcome pop-up and a custom Bengali dish recommendation function.
function suggestBengaliDish(){
  const preference=document.getElementById('preference').value;
  const heat=document.getElementById('heat').value;
  const visitor=document.getElementById('visitor').value.trim();
  const menu={
    spicy:{mild:'Bhuna Khichuri',medium:'Beef Bhuna',hot:'Kacchi Biryani'},
    savoury:{mild:'Shorshe Ilish',medium:'Chicken Roast',hot:'Beef Tehari'},
    sweet:{mild:'Mishti Doi',medium:'Chomchom',hot:'Narkel Naru'}
  };
  const dish=menu[preference][heat];
  const greeting=visitor?`, ${visitor}`:'';
  const result=document.getElementById('dishResult');
  result.textContent=`Your Bengali dish match${greeting} is ${dish}! Visit our food pages to learn more.`;
  result.style.display='block';
}
window.addEventListener('DOMContentLoaded',()=>{
  if(document.body.dataset.home==='true'){
    setTimeout(()=>alert('Welcome to Taste of Bengal! Come explore the flavours and traditions of Bangladesh.'),300);
  }
});
