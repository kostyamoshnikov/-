import {useEffect,useState} from 'react'
import {hydrateRoot} from 'react-dom/client'
import PortfolioView from './PortfolioView'
import {sync} from './sync'
import type {Portfolio} from './model'
const seed=JSON.parse(document.getElementById('portfolio-data')!.textContent!)
const put=(key:string,value:string)=>document.querySelector<HTMLMetaElement>('meta['+(key==='description'?'name':'property')+'="'+key+'"]')?.setAttribute('content',value)
function Home(){
 const [content,update]=useState<Portfolio>(seed.data)
 useEffect(()=>sync(data=>{
  const seo=data.seo!
  document.title=seo.title
  put('description',seo.description)
  put('og:title',seo.socialTitle)
  put('og:description',seo.socialDescription)
  put('og:image',new URL(data.photos[0].src,location.href).href)
  update(old=>{
   const {seo,press,...portfolio}=data
   const normalize=(d:Portfolio)=>JSON.stringify({...d,photos:d.photos.map(p=>({...p,src:p.src.replace(/^\./,"")}))})
   const {seo:beforeSeo,press:beforePress,...prev}=old
   return normalize(prev)===normalize(portfolio)?old:data
  })
 }),[])
 return <PortfolioView data={content} now={seed.now} mirror key={content===seed.data?'seed':'current'}/>
}
hydrateRoot(document.getElementById('portfolio-root')!,<Home/>)
