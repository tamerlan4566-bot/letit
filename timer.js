export class FocusTimer{
  constructor({onTick,onFinish,onState}){this.onTick=onTick;this.onFinish=onFinish;this.onState=onState;this.interval=null;this.state=null;document.addEventListener('visibilitychange',()=>{if(!document.hidden)this.tick()})}
  start(habitId,minutes){this.state={habitId,startedAt:Date.now(),endAt:Date.now()+minutes*60000,totalMs:minutes*60000};this.persist();this.run()}
  restore(state){if(!state?.timer)return;this.state=state.timer;if(this.state.endAt<=Date.now()){this.finish(true);return}this.run()}
  run(){clearInterval(this.interval);this.onState?.(true,this.state);this.tick();this.interval=setInterval(()=>this.tick(),250)}
  tick(){if(!this.state)return;const remaining=Math.max(0,this.state.endAt-Date.now());this.onTick?.(remaining,this.state.totalMs);if(remaining===0)this.finish(true)}
  stop(){if(!this.state)return;const minutes=Math.max(0,Math.floor((Date.now()-this.state.startedAt)/60000));this.finish(false,minutes)}
  finish(completed,minutes){const old=this.state;if(!old)return;clearInterval(this.interval);this.interval=null;this.state=null;this.persist(null);this.onState?.(false,old);this.onFinish?.({habitId:old.habitId,minutes:completed?Math.round(old.totalMs/60000):minutes,completed})}
  persist(timer=this.state){this.onState?.(Boolean(timer),timer,{persistOnly:true})}
  destroy(){clearInterval(this.interval)}
}
