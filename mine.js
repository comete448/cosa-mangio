// Recettes de l'utilisateur : création, modification, photo, suppression.
// Chargé avant app.js pour que les recettes perso existent quand l'état est restauré.
// Stockées à part (clé MINE_KEY) car les photos sont lourdes : l'état principal reste léger.
const MINE_KEY='cosamangio.mine';
let MINE={recipes:[],ing:{}};
(function loadMine(){
  try{ const x=JSON.parse(localStorage.getItem(MINE_KEY)||'null'); if(x) MINE={recipes:x.recipes||[],ing:x.ing||{}}; }catch(e){}
  Object.assign(ING,MINE.ing);
  MINE.recipes.forEach(r=>{ if(!RMAP[r.id]){ R.push(r); RMAP[r.id]=r; } });
})();

const MTXT={
 it:{create:'＋ Crea la tua ricetta',newT:'Nuova ricetta',editT:'Modifica ricetta',name:'Nome della ricetta',namePh:'es. Lasagne della nonna',
   emoji:'Emoji',photo:'📷 Aggiungi una foto',photoChange:'📷 Cambia foto',photoDel:'Togli la foto',time:'Tempo (min)',cost:'€ a persona',
   persons:'Quantità per… persone',kind:'Tipo',auto:'Automatico',veg:'🌱 Vegetariana',ingr:'Ingredienti',ingPh:'Ingrediente',qty:'Qtà',
   addIng:'＋ Ingrediente',steps:'Come si fa',stepsPh:'Scrivi i passaggi…',save:'Salva',cancel:'Annulla',del:'🗑️ Elimina',
   delQ:'Eliminare questa ricetta?',saved:'Ricetta salvata ⭐',deleted:'Ricetta eliminata',needName:'Dai un nome alla ricetta',
   needIng:'Aggiungi almeno un ingrediente',full:'Memoria piena: prova una foto più piccola o elimina una ricetta',edit:'✏️ Modifica',
   mine:'⭐ Le mie ricette',badPhoto:'Impossibile leggere questa foto',newIng:'nuovo ingrediente'},
 fr:{create:'＋ Créer ma recette',newT:'Nouvelle recette',editT:'Modifier la recette',name:'Nom de la recette',namePh:'ex. Lasagnes de mamie',
   emoji:'Emoji',photo:'📷 Ajouter une photo',photoChange:'📷 Changer la photo',photoDel:'Retirer la photo',time:'Temps (min)',cost:'€ par personne',
   persons:'Quantités pour… personnes',kind:'Type',auto:'Automatique',veg:'🌱 Végétarienne',ingr:'Ingrédients',ingPh:'Ingrédient',qty:'Qté',
   addIng:'＋ Ingrédient',steps:'Comment faire',stepsPh:'Écris les étapes…',save:'Enregistrer',cancel:'Annuler',del:'🗑️ Supprimer',
   delQ:'Supprimer cette recette ?',saved:'Recette enregistrée ⭐',deleted:'Recette supprimée',needName:'Donne un nom à la recette',
   needIng:'Ajoute au moins un ingrédient',full:'Mémoire pleine : essaie une photo plus petite ou supprime une recette',edit:'✏️ Modifier',
   mine:'⭐ Mes recettes',badPhoto:'Impossible de lire cette photo',newIng:'nouvel ingrédient'}
};
const mt=k=>MTXT[S.lang][k];

function saveMine(){
  MINE.recipes=R.filter(r=>r.mine);
  const used=new Set(MINE.recipes.flatMap(r=>r.i.map(a=>a[0])));
  MINE.ing={}; Object.keys(ING).forEach(k=>{ if(k.startsWith('u_')&&used.has(k)) MINE.ing[k]=ING[k]; });
  try{ localStorage.setItem(MINE_KEY,JSON.stringify(MINE)); return true; }catch(e){ toast(mt('full')); return false; }
}

// Retrouve un ingrédient connu par son nom (italien ou français), sinon en crée un nouveau.
function ingKey(name){
  const n=norm(name).trim(); if(!n) return null;
  const k=Object.keys(ING).find(k=>norm(ING[k][0])===n||norm(ING[k][1])===n);
  if(k) return k;
  let key='u_'+n.replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,30);
  if(key==='u_') key='u_'+Date.now();
  const clean=name.trim().slice(0,40);
  ING[key]=[clean,clean,'🥄','other'];
  return key;
}

// Photo réduite (720 px max, JPEG) pour tenir dans le stockage du navigateur
function shrinkPhoto(file){
  return new Promise((ok,ko)=>{
    const url=URL.createObjectURL(file), img=new Image();
    img.onload=()=>{
      const max=720, sc=Math.min(1,max/Math.max(img.width,img.height));
      const c=document.createElement('canvas'); c.width=Math.round(img.width*sc); c.height=Math.round(img.height*sc);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg',.72));
    };
    img.onerror=()=>{URL.revokeObjectURL(url);ko()};
    img.src=url;
  });
}

let edImg=null;
function ingRow(name='',q='',u='g'){
  return `<div class="ed-ing"><input class="ed-iname" list="ingList" placeholder="${mt('ingPh')}" value="${esc(name)}" maxlength="40" autocomplete="off">
    <input class="ed-iq" type="number" inputmode="decimal" min="0" step="any" placeholder="${mt('qty')}" value="${q}">
    <select class="ed-iu">${['g','ml','pz'].map(x=>`<option ${x===u?'selected':''}>${x}</option>`).join('')}</select>
    <button type="button" class="ed-x" data-m="delIng" aria-label="✕">✕</button></div>`;
}
function photoBox(){
  return edImg?`<div class="ed-photo has"><img src="${edImg}" alt=""><div class="ed-pbtns"><label class="btn sec">${mt('photoChange')}<input type="file" accept="image/*" id="edFile" hidden></label><button type="button" class="btn sec" data-m="delPhoto">${mt('photoDel')}</button></div></div>`
    :`<label class="ed-photo">${mt('photo')}<input type="file" accept="image/*" id="edFile" hidden></label>`;
}
function openEditor(id){
  const r=id?RMAP[id]:null, p=r?(r.p||1):S.persons;
  edImg=r?r.img||null:null;
  document.querySelectorAll('.sheet').forEach(s=>s.remove());
  const s=document.createElement('div'); s.className='sheet editor';
  const kinds=KINDS.filter(k=>k!=='all');
  const num=(n)=>Math.round(n*100)/100;
  s.innerHTML=`<div><div class="sh-head"><div class="grab"></div><h3>${r?mt('editT'):mt('newT')}</h3></div>
   <form id="edForm" data-id="${r?r.id:''}" novalidate>
    <div id="edPhoto">${photoBox()}</div>
    <div class="ed-row"><label class="ed-f ed-emo"><span>${mt('emoji')}</span><input id="edE" value="${esc(r?r.e:'🍽️')}" maxlength="8"></label>
      <label class="ed-f"><span>${mt('name')}</span><input id="edN" required maxlength="60" placeholder="${mt('namePh')}" value="${esc(r?r.n[L()]:'')}"></label></div>
    <div class="ed-row"><label class="ed-f"><span>${mt('time')}</span><input id="edT" type="number" inputmode="numeric" min="1" value="${r?r.t:30}"></label>
      <label class="ed-f"><span>${mt('cost')}</span><input id="edC" type="number" inputmode="decimal" min="0" step="0.5" value="${r?r.c:3}"></label>
      <label class="ed-f"><span>${mt('persons')}</span><input id="edP" type="number" inputmode="numeric" min="1" max="20" value="${p}"></label></div>
    <div class="ed-row"><label class="ed-f"><span>${mt('kind')}</span><select id="edK"><option value="">${mt('auto')}</option>${kinds.map(k=>`<option value="${k}" ${r&&r.kx===k?'selected':''}>${t('k'+k[0].toUpperCase()+k.slice(1))}</option>`).join('')}</select></label>
      <label class="ed-check"><input type="checkbox" id="edV" ${r&&r.v?'checked':''}> ${mt('veg')}</label></div>
    <h4>${mt('ingr')}</h4>
    <div id="edIngs">${r?r.i.map(([k,q,u])=>ingRow(ING[k][L()],num(q*p),u)).join(''):ingRow()+ingRow()+ingRow()}</div>
    <button type="button" class="btn sec ed-add" data-m="addIng">${mt('addIng')}</button>
    <datalist id="ingList">${Object.keys(ING).map(k=>`<option value="${esc(ING[k][L()])}">`).join('')}</datalist>
    <h4>${mt('steps')}</h4>
    <textarea id="edS" rows="5" maxlength="3000" placeholder="${mt('stepsPh')}">${esc(r?r.s[L()]:'')}</textarea>
    <button class="btn" type="submit" style="width:100%;margin-top:14px">${mt('save')}</button>
    <div class="row2">${r?`<button type="button" class="btn sec" data-m="del" data-v="${r.id}">${mt('del')}</button>`:''}<button type="button" class="btn sec" data-m="cancel">${mt('cancel')}</button></div>
   </form></div>`;
  $('#app').appendChild(s);
  sheetDrag(s);
  if(!r) setTimeout(()=>{const n=$('#edN'); if(n) n.focus();},300);
}

function submitEditor(form){
  const name=$('#edN').value.trim();
  if(!name){ toast(mt('needName')); $('#edN').focus(); return; }
  const p=Math.max(1,parseInt($('#edP').value)||1);
  const rows=[...form.querySelectorAll('.ed-ing')].map(row=>({
    n:row.querySelector('.ed-iname').value.trim(), q:parseFloat(row.querySelector('.ed-iq').value), u:row.querySelector('.ed-iu').value
  })).filter(x=>x.n);
  if(!rows.length){ toast(mt('needIng')); return; }
  const seen=new Set(), i=[];
  rows.forEach(x=>{ const k=ingKey(x.n); if(!k||seen.has(k)) return; seen.add(k);
    i.push([k, x.q>0?x.q/p:(x.u==='pz'?1:50)/p, x.u]); });
  const steps=$('#edS').value.trim();
  const id=+form.dataset.id||Math.max(100000,...R.map(r=>r.id))+1;
  const old=RMAP[id];
  const r={id, mine:1, p, e:($('#edE').value.trim()||'🍽️'), n:[name,name],
    t:Math.max(1,parseInt($('#edT').value)||30), c:Math.max(0,parseFloat($('#edC').value)||0),
    v:$('#edV').checked?1:0, kx:$('#edK').value||'', i, s:[steps,steps]};
  if(edImg) r.img=edImg;
  r.k=r.kx||kindOf(r);
  if(old){ R[R.indexOf(old)]=r; } else R.push(r);
  RMAP[id]=r;
  if(!saveMine()) return;
  // Les quantités de la liste suivent la recette modifiée ; un ingrédient retiré quitte la liste
  if(S.menu.includes(id)){ removeFromMenu(id); addToMenu(r); save(); }
  closeSheet(form.closest('.sheet'));
  S.tab='recipes'; animNext=!old; render(); toast(mt('saved'));
  confetti({count:40,power:10,spread:Math.PI});
}

function deleteMine(id){
  if(!confirm(mt('delQ'))) return;
  const r=RMAP[id]; if(!r) return;
  R.splice(R.indexOf(r),1); delete RMAP[id];
  removeFromMenu(id); S.skipped=S.skipped.filter(x=>x!==id);
  if(S.last&&S.last.id===id) S.last=null;
  saveMine(); save();
  document.querySelectorAll('.sheet').forEach(s=>closeSheet(s));
  render(); toast(mt('deleted'));
}

document.addEventListener('click',e=>{
  const b=e.target.closest('#app [data-m]'); if(!b) return;
  const a=b.dataset.m;
  if(a==='new') openEditor(null);
  else if(a==='edit') openEditor(+b.dataset.v);
  else if(a==='addIng'){ $('#edIngs').insertAdjacentHTML('beforeend',ingRow()); const l=$('#edIngs').lastElementChild.querySelector('input'); l.focus(); }
  else if(a==='delIng'){ const row=b.closest('.ed-ing'); if($('#edIngs').children.length>1) row.remove(); else row.querySelectorAll('input').forEach(x=>x.value=''); }
  else if(a==='delPhoto'){ edImg=null; $('#edPhoto').innerHTML=photoBox(); }
  else if(a==='cancel') closeSheet(b.closest('.sheet'));
  else if(a==='del') deleteMine(+b.dataset.v);
  else if(a==='mineOnly'){ S.mineOnly=!S.mineOnly; save(); render(); }
});
document.addEventListener('change',async e=>{
  if(e.target.id!=='edFile'||!e.target.files[0]) return;
  try{ edImg=await shrinkPhoto(e.target.files[0]); $('#edPhoto').innerHTML=photoBox(); }
  catch(err){ toast(mt('badPhoto')); }
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='edForm') return;
  e.preventDefault(); submitEditor(e.target);
});
