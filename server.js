const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({limit:"100kb"}));
app.use(express.static(path.join(__dirname,"public")));

let state = {
  running:false, lapCount:3, followRequired:true,
  giftRules:{Rose:{boost:1}, "TikTok Universe":{boost:10}, "Motor Boost":{boost:5}},
  players:[], events:[]
};
const log = (type, data={}) => {
  state.events.unshift({id:Date.now()+Math.random(),time:new Date().toISOString(),type,...data});
  state.events=state.events.slice(0,100);
};
app.get("/api/health",(req,res)=>res.json({ok:true,service:"Motor Racing Event Bridge",uptime:process.uptime()}));
app.get("/api/state",(req,res)=>res.json(state));
app.post("/api/config",(req,res)=>{
  const {lapCount,followRequired,giftRules}=req.body||{};
  if(lapCount!==undefined) state.lapCount=Math.max(1,Math.min(20,Number(lapCount)||3));
  if(followRequired!==undefined) state.followRequired=!!followRequired;
  if(giftRules && typeof giftRules==="object") state.giftRules=giftRules;
  log("config_updated"); res.json({ok:true,state});
});
app.post("/api/follow",(req,res)=>{
  const name=String(req.body.name||"Guest").trim().slice(0,40);
  let p=state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
  if(!p){p={name,followed:true,boost:0,joined:false};state.players.push(p);} else p.followed=true;
  log("follow",{name});res.json({ok:true,player:p});
});
app.post("/api/join",(req,res)=>{
  const name=String(req.body.name||"Guest").trim().slice(0,40);
  let p=state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
  if(!p)p={name,followed:false,boost:0,joined:false};
  if(state.followRequired&&!p.followed)return res.status(403).json({ok:false,error:"Follow terlebih dahulu"});
  p.joined=true;if(!state.players.includes(p))state.players.push(p);
  log("join",{name});res.json({ok:true,player:p});
});
app.post("/api/gift",(req,res)=>{
  const name=String(req.body.name||"Guest").trim().slice(0,40);
  const gift=String(req.body.gift||"Rose").trim().slice(0,60);
  const rule=state.giftRules[gift];
  if(!rule)return res.status(400).json({ok:false,error:"Gift belum dikonfigurasi"});
  let p=state.players.find(x=>x.name.toLowerCase()===name.toLowerCase());
  if(!p)return res.status(404).json({ok:false,error:"Pemain belum bergabung"});
  if(state.followRequired&&!p.followed)return res.status(403).json({ok:false,error:"Follow terlebih dahulu"});
  p.boost+=Number(rule.boost)||1;log("gift",{name,gift,boost:rule.boost});
  res.json({ok:true,player:p});
});
app.post("/api/race",(req,res)=>{
  state.running=!!req.body.running;log(state.running?"race_started":"race_stopped");
  res.json({ok:true,running:state.running});
});
app.post("/api/reset",(req,res)=>{
  state.running=false;state.players=[];log("race_reset");res.json({ok:true});
});
const port=process.env.PORT||3000;
app.listen(port,"0.0.0.0",()=>console.log(`Motor Racing Hub running on ${port}`));
