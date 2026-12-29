const all = selector => [...document.querySelectorAll(selector)]
const labels = all('[data-en]')
labels.forEach(el => el.dataset.ru = el.textContent)
const buttons = all('#options button')
const series = [
  ['Геймдизайн','Game design',21,33,38],
  ['Разработка','Programming',37,55,63],
  ['Арт и анимация','Art & animation',16,23,30],
  ['Звук и эффекты','Sound & VFX',7,14,17],
  ['Тестирование','Testing',22,31,36]
]
let scope = 2
const toggle = document.querySelector('#lang')
function draw(){
  const en = document.documentElement.lang === 'en'
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===scope)))
  const total = series.reduce((sum,row)=>sum+row[scope+2],0)
  document.querySelector('#total').textContent = [7,11,13][scope]+(en?' features · ':' функций · ')+total+(en?' person-hours':' чел.-ч')
  document.querySelector('#chart').innerHTML = series.map(row=>{
    const v = row[scope+2]
    return '<div class="bar">'+row[Number(en)]+'<i style="width:'+100*v/63+'%"></i><b>'+v+'</b></div>'
  }).join('')
}
function language(lang){
  document.documentElement.lang=lang
  all('.cv').forEach(link => { link.href='Bulat-PM-'+lang+'.pdf' })
  labels.forEach(el=>el.textContent=el.dataset[lang])
  toggle.textContent=lang==='ru'?'EN':'RU'
  toggle.setAttribute('aria-label',lang==='ru'?'Switch to English':'Переключить на русский')
  document.title=(lang==='ru'?'Булат':'Bulat')+' — Junior Project Manager'
  draw()
}
buttons.forEach((b,i)=>b.onclick=()=>{scope=i;draw()})
toggle.onclick=()=>{
  const lang=toggle.textContent.toLowerCase()
  language(lang)
  try{localStorage.setItem('lang',lang)}catch{}
}
let lang = new URLSearchParams(location.search).get('lang')
try{lang=lang||localStorage.getItem('lang')}catch{}
language(lang==='en'?'en':'ru')

const viewer=document.createElement('dialog')
viewer.innerHTML='<img alt=""><div><button>←</button><span aria-live="polite"></span><button>→</button><button>×</button></div>'
document.body.append(viewer)
const controls=viewer.querySelectorAll('button')
let images=[],current=0
function slide(index){
  current=(index+images.length)%images.length
  const src=images[current]
  viewer.querySelector('img').src=src.src
  viewer.querySelector('img').alt=src.alt
  viewer.querySelector('span').textContent=(current+1)+' / '+images.length
}
controls[0].onclick=()=>slide(current-1)
controls[1].onclick=()=>slide(current+1)
controls[2].onclick=()=>viewer.close()
viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')slide(current+1)
  if(e.key==='ArrowLeft')slide(current-1)
}
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
all('.shots').forEach(group=>{
  group.querySelectorAll('button').forEach((button,i)=>{
    button.onclick=()=>{
      images=[...group.querySelectorAll('img')]
      const en=document.documentElement.lang==='en'
      controls.forEach((b,j)=>{
        b.hidden=j<2 && images.length===1
        b.setAttribute('aria-label',(en?['Previous','Next','Close']:['Назад','Вперёд','Закрыть'])[j])
      })
      slide(i)
      viewer.showModal()
    }
  })
})

const phases = all('#quiz .phase')
const steps = all('#quiz .steps button')
steps.forEach((button, index) => {
  button.onclick = () => {
    phases.forEach((phase, i) => {
      phase.hidden = i !== index
      steps[i].setAttribute('aria-pressed', String(i === index))
    })
  }
})
