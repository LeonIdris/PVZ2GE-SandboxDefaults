function sandboxDefaults(ctx,level,settings){
 const flags={_freePlant:true,_noCDPlant:true,_freePF:true,_skySunDrop:false}
 if(!settings||!Object.keys(flags).every(k=>typeof settings[k]==='boolean'))return
 let previous=null,definition=null
 function check(){
  const game=level.sandBoxModeOn&&level.component
  if(!game){previous=definition=null;return}
  if(previous===game&&definition===game.levelDefinition)return
  previous=game;definition=game.levelDefinition
  Object.assign(settings,flags)
  const panel=settings.cp
  if(panel?.node?.isValid&&panel.node.activeInHierarchy)panel.onEnable()
 }
 ctx.runtime.setInterval(check,100,{label:'sandbox-entry-defaults'})
 check()
}
let level,settings
export default {
 startup(ctx){
  level=settings=null
  try{
   level=ctx.engine.getSystemModule('chunks:///_virtual/levelController.ts')?.LevelPlay
   settings=ctx.engine.getSystemModule('chunks:///_virtual/SandBoxLevelSettingWindow.ts')?.SandBoxLevelSettingWindow
  }catch(err){ctx.log.warn(String(err))}
 },
 setup(ctx){
  if(!level||!settings){ctx.log.warn('沙盒设置模块不可用');return}
  try{sandboxDefaults(ctx,level,settings)}catch(err){ctx.log.warn(String(err))}
 }
}
