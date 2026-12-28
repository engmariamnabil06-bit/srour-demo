document.querySelectorAll('[data-check]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var name=btn.dataset.check, right=btn.dataset.right;
    var picked=document.querySelector('input[name="'+name+'"]:checked');
    var box=document.getElementById('res-'+name);
    if(!picked){box.textContent='اختار إجابة الأول.';box.style.color='#5B6B85';return;}
    document.querySelectorAll('input[name="'+name+'"]').forEach(function(i){
      var lab=i.closest('.opt'); lab.classList.remove('right','wrong');
      if(i.value===right) lab.classList.add('right');
      if(i.checked && i.value!==right) lab.classList.add('wrong');
    });
    if(picked.value===right){box.textContent='صح. '+btn.dataset.hint;box.style.color='#1E9E63';}
    else{box.textContent='مش صح. '+btn.dataset.hint;box.style.color='#D94A4A';}
  });
});

var next=document.getElementById('nextStep');
if(next){
  var steps=document.querySelectorAll('.wb-step');
  var i=1;
  next.addEventListener('click',function(){
    if(i<steps.length){steps[i].classList.add('show');i++;
      if(i===steps.length){next.textContent='خلصت الخطوات';next.disabled=true;next.style.opacity=.5;
        document.getElementById('wbAnswer').classList.add('show');}
    }
  });
}
