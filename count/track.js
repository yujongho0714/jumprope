/* © 2026 유종호 (용인대 정도 태권도 2관). 줄넘기 세기 — 무비 앱 RopeJudge.java 의 Track 과 같은 계산
   어깨 · 골반 · 두 발목이 같이 떴다 내려와야 1개, 3번 이어서 뛰면 인정(앞의 것 포함) */
export class Track {
  constructor(){ this.jumps=0; this.miss=0; this.since=0; this.up=false; this.active=false; this.missed=false; this.scale=0; this.lo=null; this.hi=null; this.lastJump=-1e9; this.lastSeen=-1e9; this.tUp=0; this.tHi=0; this.wait=[]; this.jumpT=[]; }
  /* p = [어깨, 골반, 왼발목, 오른발목] 높이(위쪽이 작음) 또는 null */
  feed(t,p){
    if(!p){ if(t-this.lastSeen>300){ this.lo=this.hi=null; this.up=false; } }
    else {
      this.lastSeen=t; const len=(p[2]+p[3])/2-p[0];
      this.scale=this.scale<=0?len:this.scale*.95+len*.05;
      const s=Math.max(1,this.scale), v=[0,p[0]/s,p[1]/s,p[2]/s,p[3]/s]; v[0]=(v[1]+v[2]+(v[3]+v[4])/2)/3;
      if(!this.lo){ this.lo=this.hi=v; this.tHi=t; this.up=false; }
      else if(!this.up){ if(v[0]>this.lo[0]) this.lo=v; else if(this.lo[0]-v[0]>.03){ this.up=true; this.hi=v; this.tUp=this.tHi=t; } }
      else if(v[0]<this.hi[0]){ this.hi=v; this.tHi=t; }
      else if(v[0]-this.hi[0]>.03){
        this.up=false; const a=this.lo,h=this.hi, all=a[1]-h[1]>.02&&a[2]-h[2]>.02&&a[3]-h[3]>.015&&a[4]-h[4]>.015;
        this.lo=v; if(all&&t-this.tUp<800) this.hop(this.tHi);
      }
    }
    if(this.active&&t-this.lastJump>900){ this.miss++; this.since=0; this.missed=true; this.active=false; this.wait=[]; }
  }
  hop(t){
    if(t-this.lastJump<150) return;
    if(t-this.lastJump>900) this.wait=[];
    this.lastJump=t;
    if(this.active){ this.jumps++; this.since++; this.jumpT.push(t); return; }
    this.wait.push(t);
    if(this.wait.length>=3){ this.active=true; this.jumps+=this.wait.length; this.since+=this.wait.length; this.jumpT.push(...this.wait); this.wait=[]; }
  }
  finish(){ if(this.missed&&this.since===0&&this.miss>0) this.miss--; this.active=false; }
}
