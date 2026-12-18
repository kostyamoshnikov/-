import {build} from 'rolldown'
for(const [input,name] of [['home.tsx','portfolio'],['archive.ts','archive']]){
 await build({input,platform:'browser',transform:{jsx:{runtime:'automatic'},define:{'process.env.NODE_ENV':'"production"'}},output:{file:'../'+name+'.js',format:'es',minify:true}})
}
