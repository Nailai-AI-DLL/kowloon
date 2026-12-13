import{$ as e,C as t,D as n,E as r,G as i,I as a,Kt as o,L as s,M as c,N as l,Q as u,Qt as d,S as f,Sn as p,U as m,V as h,W as g,a as _,bn as v,c as ee,en as te,h as ne,i as re,in as ie,it as ae,k as oe,mn as se,nn as ce,nt as le,o as y,on as ue,r as de,rt as fe,tn as b,tt as pe,u as me,un as he,vn as ge,x as _e,yn as x}from"./geometry-BiRC3bxE.js";import{t as ve}from"./webgl-dzy-USGc.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var S={oldAsk:{kind:`story`,duration:3.038,lines:[`後生仔，你搵邊個呀？`,`Young man, who are you looking for?`,`小伙子，你找谁啊？`,`お兄さん、誰をお探し？`,`총각, 누구 찾아?`]},oldTwo:{kind:`story`,duration:2.879,lines:[`你哋兩個一齊嚟㗎？`,`Did you two come together?`,`你们俩一起来的？`,`あんたたち、二人で来たのかい？`,`둘이 같이 왔어?`]},oldWait:{kind:`story`,duration:3.273,lines:[`等埋佢先，佢就上到嚟喇。`,`Wait for him. He’s almost up the stairs.`,`等等他，他就快上来了。`,`待っておあげよ。もうすぐ上がってくるから。`,`기다려 줘. 이제 곧 올라올 테니까.`]},oldSkip:{kind:`story`,duration:3.087,lines:[`點解唔幫佢閂水喉呀？`,`Why didn’t you turn off the tap for him?`,`怎么没帮他关水龙头啊？`,`どうしてあの人の蛇口、閉めてあげなかったの？`,`왜 그 사람 수도꼭지 좀 안 잠가 줬어?`]},mimic:{kind:`story`,duration:2.11,lines:[`我喺你後面呀。`,`I’m right behind you.`,`我就在你后面啊。`,`すぐ後ろにいるよ。`,`나 네 바로 뒤에 있어.`]},looseChange:{kind:`mutter`,duration:3.313,lines:[`一蚊，兩蚊，三蚊，又唔夠嘅？`,`One dollar, two, three… Still short?`,`一块，两块，三块……怎么又不够？`,`１ドル、２ドル、３ドル…また足りないの？`,`1달러, 2달러, 3달러… 또 모자라네?`]},whereKeys:{kind:`mutter`,duration:3.136,lines:[`條鎖匙呢？頭先仲喺度㗎。`,`Where’s the key? It was right here.`,`钥匙呢？刚才还在这儿啊。`,`鍵は？ さっきまでここにあったのに。`,`열쇠가 어딨지? 아까 여기 있었는데.`]},countSteps:{kind:`mutter`,duration:2.291,lines:[`十級，十一級，十二級。`,`Ten steps, eleven, twelve…`,`十级，十一级，十二级……`,`十段、十一段、十二段…`,`열 계단, 열한 계단, 열두 계단…`]},steam:{kind:`mutter`,duration:1.873,lines:[`煲滾先，煲滾先。`,`Let it boil first. Let it boil…`,`先烧开，先烧开……`,`沸かしてから、沸かしてから…`,`먼저 끓여야지. 먼저 끓여야지…`]},anotherPair:{kind:`mutter`,duration:2.788,lines:[`點解多咗對鞋嘅？`,`Why’s there an extra pair of shoes?`,`怎么多了一双鞋？`,`どうして靴が一足多いの？`,`신발이 왜 한 켤레 더 있지?`]},wrongFlat:{kind:`rage`,duration:2.311,lines:[`喂喂喂，你又拍錯門呀！`,`Hey, hey, hey! Wrong door again!`,`喂喂喂，你又敲错门了！`,`おいおいおい！ またドアを間違えてるぞ！`,`야, 야, 야! 또 남의 집 문을 두드리잖아!`]},shutIt:{kind:`rage`,duration:2.232,lines:[`嘈乜鬼呀！收聲啦！`,`What’s that bloody racket? Shut up!`,`吵什么吵！闭嘴！`,`うるせえな！ 黙れ！`,`뭘 그렇게 떠들어! 닥쳐!`]},stopTiles:{kind:`rage`,duration:2.936,lines:[`仲打？輸晒成份糧喇！`,`Still playing? You’ve lost your whole pay!`,`还打？工资都输光了！`,`まだ打つの？ 給料全部すったくせに！`,`또 마작이야? 월급을 다 날려 놓고!`]},stopDragging:{kind:`rage`,duration:2.24,lines:[`叫咗你唔好拖櫈呀！`,`I told you to stop dragging that chair!`,`都说了别拖椅子！`,`椅子を引きずるなって言っただろ！`,`의자 끌지 말랬잖아!`]},openGate:{kind:`rage`,duration:2.308,lines:[`開門呀！我叫你開門呀！`,`Open up! I said open the door!`,`开门！我叫你开门！`,`開けろ！ ドアを開けろって！`,`문 열어! 문 열라고!`]},fan:{kind:`talk`,duration:2.403,lines:[`開大啲把風扇啦。`,`Turn the fan up a bit.`,`把风扇开大点。`,`扇風機、もう少し強くして。`,`선풍기 좀 더 세게 틀어 줘.`]},dinner:{kind:`talk`,duration:3.207,lines:[`食飯喇！幫手擺碗筷呀！`,`Dinner’s ready! Help me set the table!`,`吃饭了！帮忙摆碗筷！`,`ご飯よ！ お茶碗とお箸を並べて！`,`밥 먹자! 그릇이랑 젓가락 좀 놔 줘!`]},mahjong:{kind:`talk`,duration:2.476,lines:[`碰！哈哈，你又出呢隻？`,`Pung! Ha, you played that one again?`,`碰！哈，你又打这张？`,`ポン！ あはは、またそれ切るの？`,`퐁! 하하, 또 그 패를 버려?`]},phone:{kind:`talk`,duration:3.28,lines:[`喂？聽唔聽到呀？喂？`,`Hello? Can you hear me? Hello?`,`喂？听得见吗？喂？`,`もしもし？ 聞こえる？ もしもし？`,`여보세요? 들려요? 여보세요?`]},washing:{kind:`talk`,duration:2.377,lines:[`落雨喇，收衫呀！`,`It’s raining! Bring the washing in!`,`下雨了，收衣服啊！`,`雨よ！ 洗濯物、取り込んで！`,`비 온다! 빨래 걷어!`]},laughHigh:{kind:`laugh`,duration:2.115,lines:[`［尖聲嘻笑］`,`[A shrill giggle]`,`［尖细的笑声］`,`［甲高い笑い声］`,`[새된 웃음소리]`]},laughLow:{kind:`laugh`,duration:3.007,lines:[`［低聲怪笑］`,`[A low chuckle]`,`［低沉的笑声］`,`［低い含み笑い］`,`[낮게 웃는 소리]`]},laughLittle:{kind:`laugh`,duration:2.606,lines:[`［竊笑聲］`,`[Stifled giggles]`,`［窃笑声］`,`［忍び笑い］`,`[낄낄거리는 소리]`]},knockHell:{kind:`knock`,duration:1.631,lines:[`拍乜撚嘢門呀！`,`Why the fuck are you banging on my door?!`,`你他妈敲什么门！`,`何ドア叩いてんだ、クソが！`,`씨발, 왜 남의 집 문을 두드려!`]},knockGetLost:{kind:`knock`,duration:2.516,lines:[`喂！咪再拍喇！躝開啦！`,`Oi! Stop knocking! Get lost!`,`喂！别再敲了！滚开！`,`おい！ もう叩くな！ 失せろ！`,`야! 그만 두드려! 꺼져!`]},knockSleep:{kind:`knock`,duration:2.331,lines:[`搞乜鬼呀，唔使瞓呀？`,`What the hell? Can’t a man get some sleep?`,`搞什么鬼，还让不让人睡了？`,`何だよ！ こっちは寝たいんだよ！`,`뭐 하는 짓이야? 잠 좀 자자!`]},knockBaby:{kind:`knock`,duration:2.796,lines:[`咪拍啦！個仔啱啱瞓着咋！`,`Stop knocking! My boy just fell asleep!`,`别敲了！我儿子才刚睡着！`,`叩かないでよ！ やっと息子が寝たのに！`,`그만 두드려! 우리 애 이제 겨우 잠들었단 말이야!`]},knockMad:{kind:`knock`,duration:2.056,lines:[`你黐線㗎？拍咩門呀！`,`Are you mad? Why are you pounding on my door?!`,`你疯了？敲什么门啊！`,`どうかしてるの？ 何でドアを叩くのよ！`,`미쳤어? 왜 문을 두드리고 난리야!`]},knockGo:{kind:`knock`,duration:2.472,lines:[`話咗唔開門呀！走啦！`,`I said I’m not opening up! Go away!`,`说了不开门！快走！`,`開けないって言ったでしょ！ 帰って！`,`안 열어 준댔잖아! 저리 가!`]},soup:{kind:`talk`,duration:1.828,lines:[`飲埋碗湯先啦。`,`Finish your soup first.`,`先把这碗汤喝完吧。`,`スープ、先に飲んじゃいな。`,`국부터 마저 먹어.`]},newspaper:{kind:`talk`,duration:1.997,lines:[`份報紙睇完未呀？`,`Are you done with the paper?`,`报纸看完了吗？`,`新聞、もう読み終わった？`,`신문 다 봤어?`]},soy:{kind:`talk`,duration:1.742,lines:[`落少啲豉油呀。`,`Easy on the soy sauce.`,`少放点酱油。`,`醤油は少なめにね。`,`간장 좀 적게 넣어.`]},lift:{kind:`talk`,duration:1.935,lines:[`樓梯盞燈又壞咗喇。`,`The stair light’s out again.`,`楼梯灯又坏了。`,`階段の電球、また切れたよ。`,`계단 불이 또 나갔네.`]},homework:{kind:`talk`,duration:2.508,lines:[`你做晒功課未呀？`,`Finished all your homework?`,`你作业都做完了吗？`,`宿題、全部終わった？`,`숙제는 다 했어?`]},smoke:{kind:`mutter`,duration:2.419,lines:[`包煙擺咗喺邊呢？`,`Where did I put my cigarettes?`,`那包烟放哪儿了？`,`タバコ、どこに置いたっけ。`,`담뱃갑을 어디 뒀더라?`]},rice:{kind:`mutter`,duration:2.029,lines:[`一杯米，兩杯水。`,`One cup of rice, two cups of water.`,`一杯米，两杯水。`,`米一杯に、水二杯。`,`쌀 한 컵에 물 두 컵.`]},race:{kind:`mutter`,duration:1.773,lines:[`早知買七號啦。`,`Should’ve bet on number seven.`,`早知道就押七号了。`,`七番に賭けときゃよかった。`,`7번에 걸 걸 그랬네.`]},drip:{kind:`mutter`,duration:2.181,lines:[`唉，又漏水喇。`,`Oh no… It’s leaking again.`,`唉，又漏水喇。`,`はあ…また水漏れか。`,`에휴… 물이 또 새네.`]},bill:{kind:`mutter`,duration:1.775,lines:[`電費又加價……`,`Electricity’s gone up again…`,`电费又涨了……`,`電気代、また値上がりか…`,`전깃세가 또 올랐네…`]}},C={tap:[1.286,1.205,-15.772],water:[1.28,1.062,-15.553],cord:[1.833,1.568,-15.696],scale:[-.61,1.114,-15.636],curtain:[1.855,1.389,-18.315],voice:[1.366,1.58,-18.956],radio:[.036,1.407,-17.982],fan:[-.608,2.018,-17.735],bigLamp:[-.12,2.695,-15.353],littleLamp:[1.247,2.699,-15.436],exit:[0,1.47,-20.3]},ye=[-.58,-.237,.11,.459],be=-15.964,xe=2.044,Se=1.256,Ce=[-3.467,2.976],we=1.98,Te=[36.48,37.9,40.72,41.97,44.27,45.53],w={entry:[0,3.387,-33.49],directory:[1.027,3.447,-34.95],fan:[.599,2.84,-39.45],bike:[-.825,2.46,-38.99],pipe:[-.895,3.16,-42.315],kitchen:[1.23,3.38,-36.22],old:[1.12,3.39,-41.97],end:[0,3.42,-47.37],memo:[-.872,3.434,-45.685],tv:[-.619,3.388,-43.168]};function T(e,t,n,r,...i){return{p:[e,t,-n],shy:r,lines:i}}var Ee=[T(1.34,1.43,1.028,.22,`whereKeys`,`anotherPair`,`smoke`,`bill`),T(-1.73,2.82,1.183,.09,`steam`,`dinner`,`looseChange`,`soup`,`rice`),T(1.385,1.53,3.038,.44,`laughLittle`,`fan`,`stopDragging`,`homework`,`newspaper`),T(-2.1,1.69,4.15,.16,`looseChange`,`phone`,`shutIt`,`soy`,`race`),T(-1.34,1.48,7.804,.59,`laughLow`,`phone`,`openGate`,`lift`,`bill`),T(1.36,1.58,7.716,.29,`dinner`,`whereKeys`,`shutIt`,`soup`,`soy`),T(-1.04,1.4,11.537,.59,`laughHigh`,`stopDragging`,`anotherPair`,`drip`,`newspaper`),T(1.271,1.46,11.24,.13,`mahjong`,`stopTiles`,`laughLow`,`race`,`smoke`),T(-2.076,1.4,12.98,.38,`looseChange`,`laughLow`,`washing`,`rice`,`bill`),T(3.09,1.634,14.103,.32,`steam`,`shutIt`,`washing`,`soup`,`rice`),T(-3.566,1.46,16.111,.35,`laughLittle`,`phone`,`homework`,`newspaper`),T(-3.573,1.592,17.75,.52,`countSteps`,`whereKeys`,`laughHigh`,`lift`,`bill`),T(-3.573,1.562,20.523,.34,`fan`,`phone`,`stopTiles`,`race`,`smoke`),T(-.453,1.841,19.78,.51,`dinner`,`stopDragging`,`laughLow`,`soy`,`soup`),T(-2.241,1.54,22.14,.28,`openGate`,`anotherPair`,`countSteps`,`drip`,`homework`),T(-1.059,1.426,23.214,.28,`fan`,`dinner`,`laughLittle`,`bill`,`newspaper`),T(-1.066,1.63,24.8,.43,`anotherPair`,`stopDragging`,`openGate`,`drip`,`lift`),T(1.286,1.83,23.68,.1,`stopTiles`,`mahjong`,`looseChange`,`race`,`smoke`),T(-2.53,1.36,28.84,.24,`shutIt`,`steam`,`laughHigh`,`rice`,`soy`),T(2.51,1.598,28.78,.62,`laughLow`,`washing`,`stopDragging`,`soup`,`newspaper`),T(-2.47,3.61,28.826,.21,`mahjong`,`stopTiles`,`whereKeys`,`race`,`bill`),T(2.43,3.58,28.821,.48,`washing`,`laughLittle`,`fan`,`homework`,`drip`),T(-.314,3.381,33.85,.56,`countSteps`,`openGate`,`laughLow`,`lift`,`smoke`),T(-1.194,3.491,36.48,.25,`anotherPair`,`looseChange`,`shutIt`,`rice`,`lift`),T(1.158,3.513,36.22,.41,`steam`,`dinner`,`washing`,`soup`,`soy`),T(1.221,3.425,37.9,.5,`fan`,`laughLittle`,`phone`,`homework`,`newspaper`),T(-1.174,3.447,40.72,.48,`anotherPair`,`laughHigh`,`bill`,`drip`),T(1.213,3.41,41.97,.22,`whereKeys`,`countSteps`,`laughLittle`,`rice`,`smoke`),T(-1.18,3.5,44.27,.56,`washing`,`openGate`,`stopDragging`,`homework`,`lift`),T(1.235,3.472,45.53,.25,`mahjong`,`stopTiles`,`laughLow`,`race`,`newspaper`)],De=[`knockHell`,`knockGetLost`,`knockSleep`,`knockBaby`,`knockMad`,`knockGo`,`wrongFlat`],Oe=e=>Math.max(0,Math.min(1,e)),E=e=>{let t=Oe(e);return t*t*(3-2*t)},ke=e=>e===`clock`?3.92:e===`rain`?4.24:e===`mist`?2.96:S[e].duration,D=e=>e===`clock`||e===`rain`||e===`mist`?`tv`:S[e].kind;function Ae(e,t,n,r,i){let a=Math.hypot(e[0]-t,e[1]-n,e[2]-r),o=0;if(e[2]<-33.65!=r<-33.65&&(o+=1-.76*i),(t+1.146)*(e[0]+1.146)<0){let n=r+(-1.146-t)/(e[0]-t)*(e[2]-r);o+=.88*E((-15.39-n)/.55)*E((n+20.1)/.55)}return Math.abs(e[1]-n)>1.62&&(o+=.41),{distance:a,level:(1-E((a-2.25)/4.46))*Math.exp(-1.5*o),cutoff:Math.max(490,3920/(1+.083*a*a+2.88*o))}}var je=class{pose;sound;random;later=Ee.map(()=>0);recent=[];lastHome=-1;nextLaugh=0;lastLaugh;lastComplaint=[];doorstep;answerAfter=new Map;nextComplaint=0;next=-1;line;note;events=[];spoken=[];speakAt=0;unlock=1/0;entered=!1;warned=!1;call=!1;wait=!1;final=1/0;heard=!1;after=0;previousStride=0;delayed=1/0;foot=[0,0,0];speed=1;piped=[];changed=!1;pulled=!1;quietUntil=0;oldAt=-100;lastStep=0;subTread=!1;constructor(e,t,n=Math.random){this.pose=e,this.sound=t,this.random=n}get opening(){return this.unlock<1/0}get passable(){return this.pose.gate>.96}get answered(){return this.wait}get caption(){if(this.line&&this.line.level>.21){let{id:e}=this.line,t=D(e);return{id:e,speaker:t===`tv`?`roomTv`:e===`mimic`?`follower`:t===`story`?`oldLady`:`neighbour`}}if(this.note)return{id:this.note.id,speaker:void 0}}out(e,t,n,r,i=!1){this.stop(),this.line={id:e,p:t,start:n,end:n+ke(e),story:r,shy:i,level:1},D(e)===`laugh`&&(this.nextLaugh=this.line.end+60,this.lastLaugh=e),this.sound.neighbour(e,t,r),this.next=this.line.end+2.24+this.random()*3.31,e===`mahjong`&&this.effect(n+.415,`tiles`,t),(e===`steam`||e===`dinner`)&&this.effect(n+.363,`hiss`,t)}stop(){this.line&&this.sound.hush(),this.line=void 0}effect(e,t,n){this.events.push({at:e,effect:t,p:n})}hush(e,t){this.doorstep=void 0,this.line?.story||this.stop(),this.quietUntil=Math.max(e+t,this.quietUntil)}knock(e){this.opening||(this.unlock=e+2.72,this.hush(e,5.07),this.effect(e+2.53,`lock`,w.entry),this.effect(e+2.86,`creak`,w.entry),this.effect(e+3.12,`chain`,w.entry))}door(e,t){if(this.wait||this.spoken.length||this.line?.story)return;if(Math.abs(e[2]-w.old[2])<.05){this.hush(t,4.46),this.call=!0,this.spoken.push(`oldWait`),this.speakAt=t+1.384;return}if(this.doorstep||t<this.nextComplaint||t<(this.answerAfter.get(e[2])??0)||(this.hush(t,3.6),this.answerAfter.set(e[2],t+3.6),this.random()>=.38))return;let n=De.filter(e=>!this.lastComplaint.includes(e)),r=n[Math.floor(this.random()*n.length)];this.doorstep={id:r,p:e,at:t+.62+this.random()*1.14},this.answerAfter.set(e[2],t+14),this.nextComplaint=t+5.5}reply=w.old;react(e,t,n,r){this.spoken.length||this.line?.story||this.wait||(this.reply=r,this.speakAt=t+n,this.spoken.push(e))}touch(e,t,n,r){e===`pipe`?n<30?(this.piped.length&&t-this.piped[this.piped.length-1]>2.5&&(this.piped=[]),this.piped.push(t),this.piped.length>7&&this.piped.shift()):(this.sound.domestic(`pipe`,w.pipe),this.effect(t+.86,`pipe`,[-1.07,4.3,-38.222])):e===`fan`?(this.pose.fanOn=!this.pose.fanOn,this.sound.domestic(`fan`,w.fan),this.pose.fanOn||this.react(`fan`,t,1.043,[1.17,3.457,-39.66])):e===`bell`?(this.sound.domestic(`bell`,w.bike),this.effect(t+1.35,`bell`,[-.557,2.462,-45.78]),t>=this.nextLaugh&&this.lastLaugh!==`laughLittle`&&this.random()<.22&&this.react(`laughLittle`,t,1.786,[1.098,3.492,-37.872])):e===`tv`?this.changed=!0:e===`upTv`?(this.line&&D(this.line.id)===`tv`&&this.stop(),this.spoken.length&&D(this.spoken[0])===`tv`&&(this.spoken=[]),this.sound.domestic(`click`,w.tv),r===1&&this.react(`clock`,t,.28,w.tv)):this.pulled=!0}knockLast(e){this.wait||(this.wait=!0,this.hush(e,25),this.spoken=this.spoken.filter(e=>D(e)===`story`&&e!==`oldWait`),this.line?.id===`oldWait`?this.approach(this.line.end):(this.spoken.push(`oldWait`),this.speakAt=Math.max(this.speakAt,e+1.246)))}approach(e){this.final=e+.802;for(let e=0;e<22;e++)this.effect(this.final+e*.319,`wetStep`,[(e%2?1:-1)*.109,2.032,-34.276-.576*e])}ambient(e,t,n,r,i){let a=-1,o=0;for(let i=0;i<Ee.length;i++){if(e<this.later[i])continue;let s=Ae(Ee[i].p,t,n,r,this.pose.gate);if(s.distance>4.481||s.level<.35)continue;let c=(.57+this.random())*s.level/(.711+s.distance)*(i===this.lastHome?.08:1);c>o&&(o=c,a=i)}if(a<0){this.next=e+.466;return}let s=Ee[a],c=s.lines.filter(e=>D(e)!==`laugh`),l=i?c.filter(e=>D(e)===`mutter`):c,u=l.length?l:c,d=u.filter(e=>!this.recent.includes(e));d.length||(d=[this.recent.find(e=>u.includes(e))]);let f=!i&&e>=this.nextLaugh?s.lines.find(e=>D(e)===`laugh`&&e!==this.lastLaugh):void 0,p=f&&this.random()<.16?f:d[Math.floor(this.random()*d.length)];this.recent=this.recent.filter(e=>e!==p),this.recent.push(p),this.recent.length>9&&this.recent.shift(),this.lastHome=a,this.later[a]=e+13+this.random()*13,this.out(p,s.p,e,!1,this.random()<s.shy)}tick(e,t,n,r,i,a,o,s,c){let l=-i,u=this.pose;this.next<0&&(this.next=e+2.173,this.nextLaugh=e+10),this.note&&this.note.until<e&&(this.note=void 0),this.line&&e>this.line.end&&this.stop();let d=e-this.unlock;if(d>0&&!u.gate&&(this.note={id:`unlocked`,until:e+1.31}),u.gate=E(d/1.85),this.opening&&l>34.321&&!this.entered){this.entered=!0,s&&!this.warned&&(this.warned=!0,this.react(`oldSkip`,e,.32,w.old));for(let t of this.piped)this.effect(e+1.157+t-this.piped[0],`pipe`,[-.967,4.31,-36.859])}if(l>38.941&&!this.call&&(this.call=!0,this.hush(e,10),this.spoken.push(`oldAsk`,`oldTwo`),this.speakAt=Math.max(this.speakAt,e+.242)),this.changed&&l>41.25&&!this.wait&&this.call&&(this.changed=!1,c===1?this.spoken.push(`rain`):c===2&&this.effect(e+.28,`hiss`,w.tv)),!this.line?.story&&this.spoken.length&&e>=this.speakAt&&!o){let t=this.spoken.shift(),n=D(t)===`tv`?w.tv:D(t)===`story`?w.old:this.reply;this.out(t,n,e,!0),this.speakAt=e+ke(t)+.831,D(t)===`story`&&(this.oldAt=e),t===`oldTwo`&&(this.after=e+.412),t===`oldWait`&&this.wait&&this.approach(e+ke(t))}this.previousStride!==a&&(this.previousStride=a,this.after&&e>this.after&&l>34.48&&!this.wait&&(this.delayed=e+.29,this.foot=[n+(a%2?.19:-.18),2.091,i+.927],this.lastStep=e)),e>this.delayed&&(this.delayed=1/0,this.sound.domestic(`step`,this.foot)),this.lastStep&&!this.subTread&&!this.wait&&e-this.lastStep>.677&&l>35.3&&!this.line?.story&&(this.subTread=!0,this.sound.domestic(`step`,this.foot),this.note={id:`tread`,until:e+1.72}),u.arrival=Math.max(-100,e-this.final),u.arrival>0&&u.arrival<4&&(this.note={id:`climbing`,until:this.final+4}),u.arrival>6.97&&!this.heard&&(this.heard=!0,this.sound.domestic(`lock`,w.end),l>33.52&&this.out(`mimic`,[n+.264,r-.016,i+.218],e,!0),this.effect(e+1.274,`bell`,w.bike)),this.speed+=(+!!u.fanOn-this.speed)*(1-Math.exp(-t*(u.fanOn?2.5:1.31))),u.rotation+=t*this.speed*(12.11+.34*Math.sin(e*3.77)),u.wet+=((!s&&this.entered?1:0)-u.wet)*(1-Math.exp(-t*.447)),u.red=this.pulled?E((l-35.312)/2.742):0;let f=e-this.oldAt;u.visitor=-1.336+1.364*E((f+.33)/1.33)-1.576*E((f-2.887)/1.441);let p=this.doorstep;p&&e>=p.at&&(this.doorstep=void 0,!o&&!this.spoken.length&&!this.line&&Ae(p.p,n,r,i,u.gate).level>.2&&(this.out(p.id,p.p,e,!1),this.lastComplaint=[p.id,...this.lastComplaint.slice(0,2)])),e>this.quietUntil&&!this.line&&!this.spoken.length&&e>this.next&&!this.note&&(!o||l<8.5&&l>3.51)&&this.ambient(e,n,r,i,o);let m=this.line,h=0,g=4500;if(m){let t=Ae(m.p,n,r,i,u.gate),a=t.distance<1.013&&m.shy&&e-m.start>.326;!m.story&&(a||t.level<.075||o&&l>8.45)?this.hush(e,1.433):(m.level=(m.story?1:t.level)*(o?.43:1),g=m.id===`mimic`?9400:m.story?3900:t.cutoff,h=m.level*(m.story?1.07:D(m.id)===`knock`?1.04:D(m.id)===`rage`?.938:D(m.id)===`laugh`?.693:.788))}this.events.length&&(this.events=this.events.filter(t=>t.at>e||(this.sound.domestic(t.effect,t.p),!1)));let _=this.wait?E((u.arrival+3.64)/2.45)*(1-E((u.arrival-8.98)/2.814)):0;this.sound.acoustics(h,g,u.fanOn,u.wet,_)}};function Me(){return{gate:0,rotation:0,wet:0,red:0,visitor:-2,arrival:-100,fanOn:!0}}var Ne=class{pose=Me();parts=new Map;matrix=new m;shift=new m;bind(e,t){this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push(t)}transform(e,t,n,r,i,a=!1){let o=this.matrix.makeTranslation(t,n,r);o.multiply(a?this.shift.makeScale(i,1,1):e===`homeFan`?this.shift.makeRotationX(i):this.shift.makeRotationY(i)),o.multiply(this.shift.makeTranslation(-t,-n,-r));for(let t of this.parts.get(e)??[])t.matrix.copy(o),t.matrixWorldNeedsUpdate=!0}update(){let e=this.pose;this.transform(`homeFan`,...w.fan,e.rotation),this.transform(`hinge`,-.591,0,-33.69,1.582*Math.min(1,e.gate*1.62)),this.transform(`accordion`,.588,0,0,1-.846*Math.min(1,Math.max(0,(e.gate-.183)/.817)),!0)}},Pe=[[`zh-Hant`,`繁體中文`],[`en`,`English`],[`zh-Hans`,`简体中文`],[`ja`,`日本語`],[`ko`,`한국어`]],Fe=e=>e[Be],Ie={directory:[`查看住戶名冊`,`Read the register`,`查看住户名册`,`入居者名簿を読む`,`입주자 명부 보기`],directoryText:[`龍津樓二樓　共六戶，201 至 206 室。204 室住著馮婆婆。`,`Six flats on this floor, 201 to 206. Mrs Fung lives in 204.`,`龙津楼二楼共六户，201 至 206 室。冯婆婆住在 204 室。`,`龍津樓の二階は201号室から206号室までの六世帯。馮さんは204号室だ。`,`룽춘루 2층은 201호부터 206호까지 여섯 가구. 204호에는 펑 할머니가 산다.`],memo:[`讀字條`,`Read the note`,`读字条`,`メモを読む`,`쪽지 읽기`],memoText:[`阿仔，記住等埋佢先。　婆婆`,`Son, remember to wait for him.  — Granny`,`孩子，记得等他一起走。　婆婆`,`あの子を待って、一緒に行くんだよ。　おばあちゃんより`,`얘야, 꼭 그 애를 기다렸다가 같이 가렴.　할머니가`],lastDoor:[`敲 207 室的鐵閘`,`Knock at 207`,`敲 207 室的铁门`,`207号室をノックする`,`207호 문 두드리기`],fan:[`關風扇`,`Switch off the fan`,`关风扇`,`扇風機を止める`,`선풍기 끄기`],fanStart:[`開風扇`,`Turn on the fan`,`开风扇`,`扇風機を回す`,`선풍기 켜기`],bell:[`撳車鈴`,`Ring the bell`,`按车铃`,`ベルを鳴らす`,`자전거 벨 울리기`],upTv:[`電視轉台`,`Change channel`,`电视换台`,`チャンネルを変える`,`채널 바꾸기`],roomTv:[`走廊電視`,`Corridor TV`,`走廊电视`,`廊下のテレビ`,`복도 TV`],neighbour:[`隔牆的人聲`,`Through the wall`,`隔壁的人声`,`壁の向こう`,`벽 너머`],oldLady:[`馮婆婆`,`Mrs Fung`,`冯婆婆`,`馮さん`,`펑 할머니`],follower:[`耳邊`,`At your ear`,`耳边`,`耳もと`,`귓가`],tread:[`［身後又響了一步］`,`[One more step behind you]`,`［身后又响了一步］`,`［背後でもう一歩］`,`[등 뒤에서 한 걸음 더]`],climbing:[`［腳步聲從樓梯口逼近］`,`[Footsteps approaching from the stairs]`,`［脚步声从楼梯口逼近］`,`［階段から足音が近づく］`,`[계단 쪽에서 다가오는 발소리]`],noAnswer:[`裡面靜了。`,`It’s gone quiet inside.`,`里面安静了。`,`中は静まり返った。`,`안이 조용해졌다.`],unlocked:[`［門閂滑開］`,`[A bolt slides back]`,`［门闩滑开］`,`［かんぬきが外れる］`,`[빗장이 풀리는 소리]`],world:[`九龍寨城第一人稱場景`,`Kowloon Walled City in first person`,`九龙寨城第一人称场景`,`九龍城砦の一人称視点`,`구룡성채 1인칭 시점`],loading:[`載入街景`,`Loading the streets`,`载入街景`,`街並みを読み込んでいます`,`거리 불러오는 중`],warm:[`點亮街燈`,`Lighting the alley`,`点亮街灯`,`路地に明かりを灯しています`,`골목에 불을 켜는 중`],menu:[`主選單`,`Main menu`,`主菜单`,`メインメニュー`,`메인 메뉴`],start:[`進入寨城`,`Enter Kowloon`,`进入寨城`,`城砦に入る`,`성채로 들어가기`],resume:[`繼續探索`,`Resume`,`继续探索`,`探索を再開`,`계속하기`],guide:[`操作說明`,`Controls`,`操作说明`,`操作方法`,`조작법`],settings:[`遊戲設定`,`Settings`,`游戏设置`,`ゲーム設定`,`게임 설정`],title:[`返回主選單`,`Main menu`,`返回主菜单`,`メインメニューへ`,`메인 메뉴로`],back:[`返回`,`Back`,`返回`,`戻る`,`뒤로`],move:[`行走`,`Move`,`移动`,`移動`,`이동`],look:[`環顧四周`,`Look around`,`环顾四周`,`視点移動`,`둘러보기`],mouse:[`移動滑鼠`,`Move mouse`,`移动鼠标`,`マウスを動かす`,`마우스 이동`],run:[`快步`,`Walk faster`,`快走`,`早歩き`,`빠르게 걷기`],crouch:[`蹲下`,`Crouch`,`蹲下`,`しゃがむ`,`웅크리기`],or:[`或`,`or`,`或`,`または`,`또는`],torch:[`手電筒`,`Flashlight`,`手电筒`,`懐中電灯`,`손전등`],use:[`靠近互動`,`Interact`,`靠近互动`,`調べる・使う`,`상호작용`],leftClick:[`滑鼠左鍵`,`Left click`,`鼠标左键`,`左クリック`,`왼쪽 클릭`],zoom:[`仔細看`,`Look closer`,`仔细看`,`よく見る`,`가까이 보기`],rightClick:[`按住滑鼠右鍵`,`Hold right click`,`按住鼠标右键`,`右クリック長押し`,`오른쪽 버튼 길게 누르기`],pause:[`暫停`,`Pause`,`暂停`,`一時停止`,`일시 정지`],touchInstructions:[`左側滑動行走，右側滑動環顧。輕觸畫面中央的提示互動。右上角可開關手電筒或暫停。`,`Drag on the left to move and on the right to look around. Tap a prompt to interact. The flashlight and pause buttons are at the top right.`,`左侧滑动行走，右侧滑动环顾。轻触画面中央的提示互动。右上角可开关手电筒或暂停。`,`左側をスワイプして移動、右側で視点を操作します。画面中央の表示をタップして調べます。右上のボタンで懐中電灯の切り替えと一時停止ができます。`,`왼쪽을 밀어 이동하고 오른쪽을 밀어 둘러보세요. 화면 중앙의 문구를 누르면 상호작용할 수 있습니다. 손전등과 일시 정지 버튼은 오른쪽 위에 있습니다.`],guideText:[`龍津路今晚停水。穿過榮記肉檔，或走左邊小巷，到天井上樓。敲一敲二樓的鐵閘，在門前等一會。`,`The water is off tonight. Go through Wing Kee or take the left alley. Climb the stairs by the lightwell. Knock on the gate and wait.`,`龙津路今晚停水。穿过荣记肉铺，或走左边小巷，到天井上楼。敲一敲二楼的铁门，在门前等一会儿。`,`今夜、龍津路は断水だ。榮記の店内か左の路地を抜け、吹き抜けの階段を上ろう。二階の鉄格子を叩いて、少し待ってみる。`,`오늘 밤 룽춘로는 단수다. 윙키 정육점이나 왼쪽 골목을 지나 안뜰 계단으로 올라가자. 2층 철문을 두드리고 잠시 기다려 보자.`],language:[`介面與字幕語言`,`Interface & subtitles`,`界面和字幕语言`,`表示・字幕言語`,`화면 및 자막 언어`],vol:[`音量`,`Volume`,`环境音量`,`音量`,`음량`],sens:[`視角靈敏度`,`Look sensitivity`,`视角灵敏度`,`視点感度`,`시점 감도`],fov:[`視野角度`,`Field of view`,`视野角度`,`視野角`,`시야각`],exp:[`畫面亮度`,`Brightness`,`画面亮度`,`明るさ`,`밝기`],detail:[`渲染精度`,`Graphics`,`画质`,`画質`,`그래픽`],low:[`效能優先`,`Performance`,`性能优先`,`速度優先`,`성능 우선`],medium:[`平衡`,`Balanced`,`均衡`,`バランス`,`균형`],high:[`高畫質`,`High`,`高画质`,`高画質`,`고화질`],captions:[`對話字幕`,`Dialogue subtitles`,`对话字幕`,`会話の字幕`,`대화 자막`],sway:[`走路晃動`,`Camera bob`,`走路晃动`,`歩行時の揺れ`,`걸을 때 화면 흔들림`],steady:[`減少閃爍`,`Reduce flicker`,`减少闪烁`,`点滅を抑える`,`깜빡임 줄이기`],ear:[`建議佩戴耳機`,`Headphones recommended`,`建议佩戴耳机`,`ヘッドホン推奨`,`헤드폰 착용 권장`],mute:[`靜音`,`Mute`,`静音`,`ミュート`,`음소거`],unmute:[`開啟聲音`,`Unmute`,`开启声音`,`ミュート解除`,`음소거 해제`],full:[`全螢幕`,`Full screen`,`全屏`,`全画面表示`,`전체 화면`],small:[`離開全螢幕`,`Exit full screen`,`退出全屏`,`全画面を終了`,`전체 화면 종료`],error:[`未能進入寨城`,`Couldn’t enter Kowloon`,`未能进入寨城`,`城砦に入れませんでした`,`성채에 들어갈 수 없습니다`],errorText:[`請重新載入，或改用支援 WebGL 2 並啟用硬體加速的瀏覽器。`,`Reload or open this page in a browser with WebGL 2 and hardware acceleration enabled.`,`请重新载入，或换用支持 WebGL 2 并开启硬件加速的浏览器。`,`再読み込みするか、WebGL 2 とハードウェアアクセラレーションが有効なブラウザーで開いてください。`,`페이지를 새로고침하거나 WebGL 2와 하드웨어 가속을 지원하는 브라우저에서 열어 주세요.`],retry:[`重新載入`,`Reload`,`重新载入`,`再読み込み`,`다시 불러오기`],help:[`WASD 移動　·　滑鼠環顧　·　F 手電筒　·　E 互動　·　Esc 暫停`,`WASD Move   ·   Mouse Look   ·   F Flashlight   ·   E Interact   ·   Esc Pause`,`WASD 移动　·　鼠标环顾　·　F 手电筒　·　E 互动　·　Esc 暂停`,`WASD 移動　·　マウス 視点　·　F 懐中電灯　·　E 調べる　·　Esc 一時停止`,`WASD 이동　·　마우스 시점　·　F 손전등　·　E 상호작용　·　Esc 일시 정지`],drag:[`按住滑鼠左鍵拖曳環顧　·　WASD 移動　·　F 手電筒　·　E 互動　·　Esc 暫停`,`Drag to look around   ·   WASD Move   ·   F Flashlight   ·   E Interact   ·   Esc Pause`,`按住鼠标左键拖动环顾　·　WASD 移动　·　F 手电筒　·　E 互动　·　Esc 暂停`,`左ドラッグで視点移動　·　WASD 移動　·　F 懐中電灯　·　E 調べる　·　Esc 一時停止`,`왼쪽 버튼 드래그로 둘러보기　·　WASD 이동　·　F 손전등　·　E 상호작용　·　Esc 일시 정지`],touch:[`左側滑動行走　·　右側滑動環顧`,`Drag on the left to move  ·  Drag on the right to look`,`左侧滑动行走　·　右侧滑动环顾`,`左側で移動　·　右側で視点操作`,`왼쪽 화면을 밀어 이동　·　오른쪽을 밀어 둘러보기`],tv:[`電視轉台`,`Change channel`,`电视换台`,`チャンネルを変える`,`채널 바꾸기`],pipe:[`敲水喉`,`Tap the pipe`,`敲水管`,`水道管を叩く`,`수도관 두드리기`],notice:[`查看停水通告`,`Read water notice`,`查看停水通知`,`断水のお知らせを読む`,`단수 안내문 읽기`],clinic:[`查看休診牌`,`Read clinic sign`,`查看休诊牌`,`休診の札を見る`,`휴진 안내 보기`],knock:[`敲鐵閘`,`Knock on the gate`,`敲铁门`,`鉄格子を叩く`,`철문 두드리기`],tap:[`閂水喉`,`Turn off the tap`,`关水龙头`,`蛇口を閉める`,`수도꼭지 잠그기`],checkTap:[`試開水喉`,`Try the tap`,`试开水龙头`,`蛇口をひねる`,`수도꼭지 돌리기`],lightsOut:[`拉繩熄燈`,`Pull cord to turn lights off`,`拉绳关灯`,`ひもを引いて消す`,`끈을 당겨 불 끄기`],lightsOn:[`拉繩開燈`,`Pull cord to turn lights on`,`拉绳开灯`,`ひもを引いて点ける`,`끈을 당겨 불 켜기`],scale:[`輕按磅盤`,`Press the scale`,`轻按秤盘`,`はかりの皿を押す`,`저울 접시 누르기`],curtain:[`撥開膠簾`,`Part the curtain`,`掀开胶帘`,`ビニールのれんを開ける`,`비닐 커튼 걷기`],shut:[`放下膠簾`,`Close the curtain`,`放下胶帘`,`のれんを閉じる`,`커튼 내리기`],note:[`查看收檔字條`,`Read closing note`,`查看收摊字条`,`店じまいのメモを読む`,`마감 쪽지 읽기`],radio:[`重聽廣播`,`Replay announcement`,`重听广播`,`放送をもう一度聞く`,`방송 다시 듣기`],date:[`翻看日曆`,`Check the calendar`,`查看日历`,`カレンダーを見る`,`달력 확인하기`],dry:[`一滴水也沒有。`,`Not a drop.`,`一滴水也没有。`,`一滴も出ない。`,`한 방울도 안 나온다.`],noticeText:[`三月十四日　晚上七時起停水，直至另行通知。`,`14 March • Water supply suspended from 7 pm until further notice.`,`三月十四日　晚上七点起停水，直至另行通知。`,`3月14日　午後7時より断水。復旧時刻は未定。`,`3월 14일 오후 7시부터 별도 공지가 있을 때까지 단수.`],clinicText:[`今日休診`,`Closed today.`,`今日休诊`,`本日休診`,`오늘 휴진`],noteText:[`收檔前，記住閂水喉，熄埋盞燈。`,`Before closing, turn off the tap and the lights.`,`收摊前记得关水龙头，还要关灯。`,`店じまいの前に水を止めて、明かりも消すこと。`,`가게 문 닫기 전에 수도꼭지 잠그고 불 끄는 거 잊지 말 것.`],dateText:[`一九八九年三月十四日　星期二`,`Tuesday, 14 March 1989`,`一九八九年三月十四日　星期二`,`1989年3月14日　火曜日`,`1989년 3월 14일 화요일`],television:[`士多電視`,`Shop TV`,`小卖部电视`,`雑貨店のテレビ`,`잡화점 TV`],speaker:[`街坊廣播`,`Local announcement`,`街坊广播`,`町内放送`,`동네 방송`],behind:[`膠簾後的聲音`,`Voice behind the curtain`,`胶帘后的声音`,`のれんの奥の声`,`커튼 너머 목소리`],stranger:[`陌生男人`,`A man’s voice`,`陌生男人`,`見知らぬ男の声`,`낯선 남자`],clock:[`而家係晚上七點鐘。以下係本港天氣預報。`,`It’s seven o’clock. Here’s the Hong Kong weather forecast.`,`现在是晚上七点。以下是香港天气预报。`,`午後7時です。香港の天気予報をお伝えします。`,`지금은 저녁 7시입니다. 홍콩 일기예보입니다.`],rain:[`今晚大致多雲，有幾陣驟雨，局部地區有雷暴。`,`Mostly cloudy tonight, with showers and isolated thunderstorms.`,`今晚大致多云，有几阵骤雨，局部地区有雷暴。`,`今夜は曇りがちで、にわか雨や局地的な雷雨があるでしょう。`,`오늘 밤은 대체로 흐리고 곳곳에 소나기와 뇌우가 있겠습니다.`],mist:[`聽日朝早有薄霧，稍後會有陽光。`,`Mist tomorrow morning, clearing to sunshine later.`,`明天早上有薄雾，稍后会有阳光。`,`明朝は薄い霧が出ますが、のちに晴れる見込みです。`,`내일 아침엔 옅은 안개가 끼고 이후 맑아지겠습니다.`],announcement:[`各位街坊請留意，今晚七點開始停水。`,`Attention, residents. The water goes off at seven tonight.`,`各位街坊请注意，今晚七点开始停水。`,`住民の皆様へ。今夜7時から断水となります。`,`주민 여러분께 알립니다. 오늘 저녁 7시부터 단수됩니다.`],request:[`有冇人喺度呀？幫我閂埋個水喉吖。`,`Anyone there? Would you shut off the tap for me?`,`有人在吗？帮我把水龙头关了吧。`,`誰かいるかい？　そこの水、止めてくれないか。`,`거기 누구 있어요? 수도꼭지 좀 잠가 줘요.`],thanks:[`唔該晒。`,`Thanks.`,`多谢了。`,`ありがとよ。`,`고마워요.`],lights:[`走嗰陣，幫我熄埋盞燈吖。`,`Turn out the lights on your way out, would you?`,`走的时候，帮我把灯也关了吧。`,`帰りに、明かりも消しといてくれよ。`,`갈 때 불도 좀 꺼 줘요.`]},Le=`kowloon-language`;function Re(e){let t=e.trim().toLowerCase().replaceAll(`_`,`-`).split(`-`);switch(t[0]){case`en`:case`ja`:case`ko`:return t[0];case`yue`:return`zh-Hant`;case`zh`:return t.includes(`hant`)?`zh-Hant`:t.includes(`hans`)?`zh-Hans`:t.some(e=>[`hk`,`tw`,`mo`].includes(e))?`zh-Hant`:`zh-Hans`}}function ze(e,t,n){for(let r of[e,t,...n]){let e=r&&Re(r);if(e)return e}return`en`}var Be=0,O=e=>Ie[e][Be];function Ve(e){let t=Array.from(document.querySelectorAll(`select[data-language]`)),n=new URL(location.href),r=null;try{r=localStorage.getItem(Le)}catch{}function i(r,i=!1){Be=Pe.findIndex(([e])=>e===r),document.documentElement.lang=r===`zh-Hant`?`zh-Hant-HK`:r;for(let e of t)e.value=r;if(document.getElementById(`langName`).textContent=Pe[Be][1],document.querySelectorAll(`[data-text]`).forEach(e=>e.textContent=O(e.dataset.text)),document.querySelectorAll(`[data-label]`).forEach(e=>{let t=O(e.dataset.label);e.setAttribute(`aria-label`,t),(e.tagName===`BUTTON`||e.tagName===`SELECT`)&&(e.title=t)}),i){try{localStorage.setItem(Le,r)}catch{}n.searchParams.has(`lang`)&&location.protocol.startsWith(`http`)&&(n.searchParams.set(`lang`,r),history.replaceState(null,``,n))}e()}for(let e of t){for(let[t,n]of Pe){let r=new Option(n,t);r.lang=t,e.add(r)}e.onchange=()=>i(e.value,!0)}i(ze(n.searchParams.get(`lang`),r,navigator.languages||[navigator.language]))}var k={clock:{speaker:`television`,url:`clock`,duration:3.92},rain:{speaker:`television`,url:`rain`,duration:4.24},mist:{speaker:`television`,url:`mist`,duration:2.96},announcement:{speaker:`speaker`,url:`notice`,duration:3.84},request:{speaker:`behind`,url:`request`,duration:3.46},thanks:{speaker:`behind`,url:`thanks`,duration:2.62},lights:{speaker:`stranger`,url:`lights`,duration:3.04}},He=[`clock`,`rain`,`mist`],A=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Ue=class{pose;audio;nextTV=0;bulletin=0;broadcast=!1;arrived;asked=!1;thanked=!1;lastRequest=!1;closed=-1e5;pressed=-1e5;switched=-1e5;lit=!0;relit=!1;parted=!1;until=0;voice;constructor(e,t){this.pose=e,this.audio=t,Object.assign(this.pose,{power:1,flow:1,needle:0,open:0,pull:0,glimpse:0})}get passageOpen(){return this.pose.open>.65}get running(){return this.closed<0}get caption(){return this.voice}get powered(){return this.lit}speak(e,t){this.voice=e,this.until=t+k[e].duration,this.audio.say(e)}cancel(){this.audio.quiet(),this.voice=void 0,this.until=0}retune(e){this.voice&&k[this.voice].speaker===`television`&&this.cancel(),this.nextTV=e+.35,this.bulletin=0}prompt(e,t){switch(e){case`tap`:return this.running?`tap`:`checkTap`;case`cord`:return this.lit?`lightsOut`:`lightsOn`;case`curtain`:return this.parted?Math.abs(C.curtain[2]-t)<.53?void 0:`shut`:`curtain`;case`unit`:case`flat`:case`landing`:return`knock`;default:return e}}pull(e,t=!1){this.lit=!this.lit,this.switched=e,this.audio.effect(t?`reignite`:`switch`)}act(e,t){switch(e){case`tap`:if(!this.running)return this.audio.effect(`dry`),`dry`;this.closed=t,this.asked=!0,this.audio.effect(`stop`),this.voice&&this.cancel();break;case`scale`:this.pressed=t,this.audio.effect(`scale`);break;case`cord`:this.pull(t);break;case`curtain`:this.parted=!this.parted,this.audio.effect(`strip`);break;case`radio`:this.audio.effect(`tune`),this.broadcast=!0,this.speak(`announcement`,t);break;case`date`:return`dateText`;case`note`:return`noteText`;case`notice`:return`noticeText`;case`clinic`:return`clinicText`}}tick(e,t,n,r,i){let a=-r,o=e-this.closed;this.voice&&e>=this.until&&(this.voice=void 0);let s=a>1.83&&a<8.481,c=a>=12.4&&a<18.467&&n>-1.42;this.voice&&k[this.voice].speaker===`television`&&(!s||i!==1)&&this.cancel(),i===1&&s&&!this.voice&&e>=this.nextTV&&(this.speak(He[this.bulletin],e),this.bulletin=(this.bulletin+1)%He.length,this.nextTV=this.until+(this.bulletin===0?6.44:.366)),!this.broadcast&&a>9.287&&a<15.2&&this.running&&(this.speak(`announcement`,e),this.broadcast=!0),c&&(this.arrived??=e),!this.asked&&c&&!this.voice&&this.arrived!==void 0&&e-this.arrived>5.663&&(this.asked=!0,this.speak(`request`,e)),!this.running&&!this.thanked&&o>=1.31&&(this.thanked=!0,this.speak(`thanks`,e)),!this.running&&this.thanked&&!this.lastRequest&&o>4.872&&!this.voice&&(this.lastRequest=!0,this.lit&&a>10&&a<20.45&&this.speak(`lights`,e)),(a>19.984||a<10.71||n<-1.47&&a>16.794)&&!this.lit&&!this.relit&&e-this.switched>2.172&&(this.relit=!0,this.pull(e,!0));let l=e-this.switched,u=e-this.pressed;this.pose.power=this.lit?A(.062,.235,l):1-A(.049,.113,l),this.pose.pull=A(0,.09,l)*(1-A(.09,.362,l)),this.pose.flow=this.running?1:1-A(.07,.415,o),this.pose.open+=(+!!this.parted-this.pose.open)*(1-Math.exp(-8.731*t)),this.pose.needle=.822*A(0,.162,u)*(1-A(.196,.644,u))+(u>.53?.068*Math.exp(-4.4*(u-.53))*Math.sin(23*(u-.53)):0),this.pose.glimpse=this.running||this.parted?0:A(.12,.883,o)*(1-A(2.537,3.931,o))}};function We(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new y;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Ge(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Ge(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Ge(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Ke(){return{power:1,flow:1,needle:0,open:0,pull:0,glimpse:0}}var qe=`
  attribute float strip;
  varying vec2 vUv;
  varying float vIndex;
  varying vec3 vWorld;
  uniform float t,open;
  void main(){
    vec3 p=position;
    float h=1.-uv.y;
    float dir=sign(strip);
    float sweep=1.-abs(strip)/6.;
    float sway=sin(t*2.72+strip*.82+h*4.)*.035+cos(t*1.54+strip)*.017;
    float arch=smoothstep(0.,.47,h);
    p.x+=dir*open*arch*(.072+.475*sweep)+sway*h*h*.337;
    p.y+=open*arch*.083*sweep;
    p.z+=.008*sin(uv.x*9.+strip*7.2)+.016*cos(strip*4.4)+h*h*sway+
         open*arch*dir*(.077*sin(strip*2.+h*4.)+.062);
    vWorld=p;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    vUv=uv;
    vIndex=strip;
  }
`,Je=`
  varying vec2 vUv;
  varying float vIndex;
  varying vec3 vWorld;
  uniform vec2 size;
  uniform sampler2D backdrop,stain;
  uniform float power,torch,glimpse;
  float sq(float a){return a*a;}
  void main(){
    vec2 uv=gl_FragCoord.xy/size;
    vec2 q=vUv;
    float k=vIndex;
    float grain=texture2D(stain,vec2(q.x*.212+k*.61,q.y*2.37)).r;
    float film=texture2D(stain,vec2(q.x*.61+k*.347,q.y*.4)).g;
    float scratch=texture2D(stain,vec2(q.x*1.32+k*.147,q.y*.057)).r;
    vec2 edge=abs(q-.5);
    float rim=smoothstep(.444,.5,edge.x);
    float wrinkle=sin(9.27*q.x-1.87*q.y+k*.477);
    vec2 distortion=vec2(wrinkle*.006+(film-.3)*.011+sin(k*8.74)*.003,
                       .001+grain*.009+sin(k*7.21)*.007);
    float fog=1.-smoothstep(3.,8.,distance(vWorld,cameraPosition));
    vec3 bg=textureLod(backdrop,clamp(uv+distortion,vec2(.002),vec2(.998)),.54+1.95*abs(grain-.35)+.62*rim).rgb;
    vec3 through=bg*mix(vec3(.196,.143,.096),vec3(.912,.752,.402),smoothstep(.016,.48,film));
    // Behind the dirty vinyl, a shape recedes along the aisle.
    vec3 eyeRay=vWorld-cameraPosition;
    vec2 behind=vWorld.xy+eyeRay.xy*.31/max(.17,-eyeRay.z);
    float x=behind.x-1.77+(1.-glimpse)*.537+(grain-.24)*.087+wrinkle*.016;
    float y=behind.y;
    float head=length(vec2((x+.04+(y-1.64)*.16)*1.23,y-1.655))-.151;
    float neck=max(abs(x+.018)-.077,abs(y-1.478)-.098);
    float shoulder=length(vec2(x*.545,y-1.341))-.142;
    float coat=max(abs(x+.012)-.189-.026*smoothstep(.96,1.35,y),abs(y-1.031)-.352);
    float elbow=y-1.34;
    float sleeve=max(abs(abs(x+.03*elbow)-.214+.047*elbow)-.059+.056*abs(elbow),abs(y-1.124)-.264);
    float pants=max(abs(abs(x+.02)-.109+.024*(y-.8))-.083-.023*y,y-.776);
    float outline=min(min(head,neck),min(min(shoulder,coat),min(sleeve,pants)));
    float softness=.044+.078*(1.-smoothstep(.31,1.33,y));
    float shade=(1.-smoothstep(-softness,softness,outline))*glimpse*
                smoothstep(.01,.16,-eyeRay.z)*(.13+.87*smoothstep(.035,1.31,y));
    float glare=pow(max(.01,wrinkle),6.)*.164+rim*.11+.016;
    vec3 sheen=vec3(.017,.038,.036)+vec3(.34,.074,.025)*power;
    float ray=length(uv-.5);
    float spot=torch*exp(-sq(ray*5.45))*smoothstep(-3.,1.,3.86-distance(cameraPosition,vWorld));
    vec3 filmColor=through*(1.-shade*.95)+
       (sheen+vec3(1.,.82,.48)*spot)*(glare+scratch*.17+grain*.062)
       +vec3(.028,.018,.008)*(1.-q.y+.13)+rim*vec3(.032,.043,.027);
    // Backlight through vinyl scatters, with only the wet ridges retaining glare.
    float spill=exp(-sq((y-1.52)*1.84)-sq(x*1.36))*glimpse;
    filmColor+=vec3(.026,.064,.042)*spill;
    filmColor*=1.-shade*(.849-.311*rim-.32*spot);
    gl_FragColor=vec4(mix(vec3(.08,.043,.025),filmColor,.22+.78*fog),.944);
  }
`,Ye=`
  varying vec2 vUv;
  uniform float t,flow;
  void main(){
    vec3 p=position;
    float f=1.-uv.y;
    p.xz*=max(.014,flow)*(.84+.106*sin(f*25.-t*23.)+.085*sin(t*34.+f*69.));
    p.x+=f*.002*sin(f*22.-t*14.);
    p.y-=(1.-flow)*.38;
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`,Xe=`
  varying vec2 vUv;
  uniform float t,flow,power,torch;
  void main(){
    float beam=pow(.5+.5*sin(vUv.x*24.+sin(vUv.y*32.+t*31.)),4.);
    float sheen=.3+.38*sin(vUv.y*66.+t*53.)+.28*sin(vUv.y*84.+t*63.);
    gl_FragColor=vec4(vec3(.131,.216,.245)*(beam+.23)+vec3(1.,.548,.218)*power*(beam+.251*sheen)+vec3(torch*.23),flow*.641);
  }
`,Ze=`
  varying vec2 vUv;
  uniform float t,flow,power,torch;
  void main(){
    vec2 pos=vUv-.5;
    float d=length(pos);
    float s=sin(pos.x*57.-sin(t*6.)+pos.y*25.)*sin(pos.y*39.+t*3.);
    float wave=sin(68.*d-17.*t+s)*exp(-d*6.)*flow;
    float caustic=pow(.5+.5*sin(pos.x*15.+wave*13.+.2*sin(t*3.12)),8.);
    float foam=exp(-35.*d)*flow*(.9+.3*sin(81.*t));
    vec3 surface=vec3(.038,.086,.081)*(.75+caustic)+vec3(.55,.129,.06)*power*(.146+caustic*.48)+vec3(.055*wave+.26*foam+.096*torch+.012*s);
    gl_FragColor=vec4(max(surface,vec3(.001)),1.);
  }
`,Qe=class{pose=Ke();screen;focus=new x(...C.curtain);curtainBox=new de(new x(1.1,0,-18.5),new x(2.59,2.25,-18.112));visible=new oe;glass;group=new c;stream;flies;waterDrops;items=new Map;u={backdrop:{value:null},stain:{value:null},size:{value:new ge},t:{value:0},open:{value:0},flow:{value:1},power:{value:1},torch:{value:0},glimpse:{value:0}};shift=new m;quat=new ae;pivot=new x;euler=new t;transform=new m;unit=new x(1,1,1);constructor(e,t){this.screen=new p(1,1,{type:t,generateMipmaps:!0,minFilter:s}),this.u.backdrop.value=this.screen.texture;let r=[];for(let e=0;e<10;e++){let t=e-4.5,i=2.143-.013*Math.sin(e*1.8),a=new pe(Se/10+.008,i,7,18);a.translate(C.curtain[0]+t*Se/10,2.213-i*.5,C.curtain[2]),a.setAttribute(`strip`,new n(new Float32Array(a.getAttribute(`position`).count).fill(t),1)),r.push(a)}this.glass=new g(We(r),new b({vertexShader:qe,fragmentShader:Je,side:2,uniforms:this.u,transparent:!0,depthWrite:!0,forceSinglePass:!0})),this.glass.frustumCulled=!1,r.forEach(e=>e.dispose()),this.stream=new g(new ne(.014,.009,.33,11,39,!0),new b({uniforms:this.u,vertexShader:Ye,fragmentShader:Xe,transparent:!0,depthWrite:!1})),this.stream.position.set(C.water[0],.901,C.water[2]);let i=new g(new ee(.225,40),new b({uniforms:this.u,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Ze}));i.position.set(1.287,.752,-15.56),i.rotation.x=-Math.PI/2;let a=(e,t,r)=>{let i=new y;i.setAttribute(`position`,new n(new Float32Array(e*3),3).setUsage(f));let a=new le(i,new fe({color:t,size:r,sizeAttenuation:!0}));return a.frustumCulled=!1,a};this.flies=a(11,1641738,.008),this.waterDrops=a(18,0xdabaaa,.005),this.group.add(this.stream,i,this.flies,this.waterDrops),e.add(this.group,this.glass),this.glass.visible=!1}assignDust(e){this.u.stain.value=e}bind(e,t){this.items.has(e)||this.items.set(e,[]),this.items.get(e).push(t)}resize(e,t){this.screen.setSize(Math.max(2,Math.floor(e*.41)),Math.max(2,Math.floor(t*.41))),this.u.size.value.set(e,t)}move(e,t,n=0,r=0,i=0,a=0){this.pivot.set(t[0],t[1]+a,t[2]),this.quat.setFromEuler(this.euler.set(n,r,i)),this.transform.compose(this.pivot,this.quat,this.unit),this.transform.multiply(this.shift.makeTranslation(-t[0],-t[1],-t[2]));let o=this.items.get(e);if(o)for(let e of o)e.matrix.copy(this.transform),e.matrixWorldNeedsUpdate=!0}update(e,t,n){if(this.glass.visible=!1,this.group.visible=n>5&&n<26,!this.group.visible)return;let{power:r,flow:i,needle:a,open:o,pull:s,glimpse:c}=this.pose;this.u.t.value=e,this.u.open.value=o,this.u.flow.value=i,this.u.power.value=r,this.u.torch.value=t,this.u.glimpse.value=c,this.stream.visible=i>.019,this.waterDrops.visible=i>.065,this.move(`bigLamp`,C.bigLamp,.024*Math.sin(3.27*e),0,.065*Math.sin(3.44*e)+.032*s),this.move(`littleLamp`,C.littleLamp,.043*Math.sin(3.41*e+.27),0,.036*Math.sin(3.64*e)+.108*s),this.move(`lever`,C.tap,0,(1-i)*2.516,0),this.move(`needle`,C.scale,0,0,-a*3.476+.01*Math.sin(e*4)),this.move(`pan`,C.scale,0,0,.02*Math.sin(e*2.36),-a*.043),this.move(`string`,[C.cord[0],2.18,C.cord[2]],.026*Math.cos(e*3.1),0,.043*Math.sin(e*3.86)-.102*s,-s*.093),this.move(`fan`,C.fan,0,0,e*-6.37+.15*Math.sin(6.271*e));for(let t=0;t<ye.length;t++)this.move(`hang`+t,[ye[t],xe,be],.051*Math.sin(3.6*e+t*.53),.076*Math.sin(e*1.312+2*t),.036*Math.cos(e*4.09+t*.9));let l=this.flies.geometry.getAttribute(`position`);for(let t=0;t<l.count;t++)l.setXYZ(t,.179+.497*Math.sin(4*t+3.2*e)+.041*Math.sin(23*e+t),1.326+.205*Math.sin(2.121*e+t*2.834)+.048*Math.cos(e*15+t),-15.882+.285*Math.sin(2*e+t*7.3)+.12*Math.cos(e*4.3+t*3.11));l.needsUpdate=!0;let u=this.waterDrops.geometry.getAttribute(`position`);for(let t=0;t<u.count;t++){let n=(e*6.3+t*.141)%1;u.setXYZ(t,1.28+.095*n*Math.sin(t*3.64),.754+i*.287*n*(1-n),-15.553+.115*n*Math.cos(t*3.64))}u.needsUpdate=!0}transmit(e,t,n){!this.group.visible||n.position.distanceToSquared(this.focus)>93||(this.visible.setFromProjectionMatrix(this.transform.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),this.visible.intersectsBox(this.curtainBox)&&(e.setRenderTarget(this.screen),e.render(t,n),this.glass.visible=!0))}};async function $e(e,t){let n=window.kowloonFiles?.[e];if(n)return t(n);let r=`./`+e;for(let e=0;;e++)try{return await t(e?r+`?retry=`+e:r)}catch(t){if(e>=2)throw t;await new Promise(t=>setTimeout(t,260*(e+1)**2+Math.random()*190))}}async function et(e,t,n){let r=e[Symbol.iterator]();await Promise.all(Array.from({length:t},async()=>{for(;;){let e=r.next();if(e.done)return;await n(e.value)}}))}var tt=Math.PI;function nt(){let e=[];function t(t,n,r){let i=t.index?t.toNonIndexed():t;i.translate(...n),i.deleteAttribute(`uv`);let a=i.getAttribute(`position`).count,o=new me(r),s=new Float32Array(3*a);for(let e=0;e<a;e++)o.toArray(s,e*3);i.setAttribute(`color`,new _(s,3)),e.push(i)}function n(e,n,r,i,a,o,s){t(new ne(i,r,n-e,24).rotateZ(-tt/2),[(e+n)*.5,a,o],s)}function a(e,n,i,a){let o=new ce(e.map(e=>new ge(...e)));t(new r(o,{depth:n,bevelEnabled:!1}).rotateX(-tt/2),[0,i,0],a)}let o=3752518,s=2700084,c=1383969;n(-22,21,2.94,2.94,0,0,o),n(-32,-22,.53,2.94,0,0,s),t(new ie(1,24,16).scale(6.12,2.953,2.953),[21,0,0],o);for(let e of[-1,1]){a([[7.6,0],[-12.436,29*e],[-14.608,29*e],[-10,11*e],[-9,0]],.69,-1.32,o),a([[-21.6,0],[-31,10*e],[-32.6,10*e],[-28,0]],.31,.12,s);for(let[r,i]of[[-.32,9.74],[-7.541,20.443]])t(new re(3.35,1.69,.31),[r,-1.62,i*e],s),n(r-3.37,r-1.03,.717,1.471,-3.321,i*e,s),n(r-1.03,r+2.88,1.471,1.457,-3.321,i*e,o),n(r+2.88,r+2.96,1.302,1.214,-3.321,i*e,c);for(let n=0;n<2;n++)t(new re(.227,2,.227),[-4+n*20,-3.052,e*(n?.4:2.993)],s),t(new ne(.692,.692,.77,14).rotateX(tt/2),[-4+n*20,-4.131,e*(n?.4:2.993)],c),t(new ne(.655,.655,.77,14).rotateX(tt/2),[-5.42+n*20,-4.131,e*(n?.4:2.993)],c)}let l=We(e);for(let t of e)t.dispose();return new g(l,new i({vertexColors:!0}))}var rt=`
  uniform float clock;
  attribute float kind;
  attribute float phase;
  varying float vKind,vFade;
  varying vec3 vTint;
  void main(){
    float k=kind;
    vec3 p=position;
    vKind=k;
    float size=1.,alpha=1.;
    vTint=vec3(.75,.91,.97);
    if(k<1.5){
      // Rain in both open areas and the five slower leaks in the arcade.
      float t=fract(clock*(k<.5?.85:1.34)+phase);
      float base=p.z< -33.7?1.98:0.;
      p.y=base+(p.y-base)*(1.-(k<.5?t*t:t));
      p.x+=t*.159*step(.5,k);
      size=k<.5?8.:5.;
      alpha=(k<.5?.74:.31)*smoothstep(.0,.057,t);
      vTint*=.551;
    }else if(k<2.5){
      p.x+=.067*sin(phase*31.+clock*.468);
      p.y+=.132*cos(phase*73.+clock*.51);
      p.z+=.12*cos(phase*9.+clock*.331);
      size=3.2;
      alpha=.069+.148*pow(sin(phase*7.+clock*.32),4.);
      vTint=vec3(1.,.874,.674);
    }else if(k<3.5){
      // Slowly curl wisps above burning joss sticks.
      float t=fract(phase+.189*clock);
      p.y+=t*.923;p.x+=sin(clock*.75+t*9.)*.022+t*.073;p.z+=t*t*.144;
      alpha=.042*(1.-t)*smoothstep(0.,.179,t);
      size=19.+146.*t;
    }else{
      // Fluorescent tubes, filament bulbs and red shrine light scattering.
      size=k<4.5?399.:k<5.5?242.:152.;
      alpha=k<4.5?.115:k<5.5?.338:.212;
      vTint=k<4.5?vec3(.348,.666,.542):k<5.5?vec3(1.,.493,.116):vec3(1.,.059,.005);
      alpha*=1.+.027*sin(7.*clock);
    }
    vec4 pView=modelViewMatrix*vec4(p,1.);
    float d=length(pView.xyz);
    gl_PointSize=clamp(size/max(.216,-pView.z),1.,420.);
    gl_Position=projectionMatrix*pView;
    vFade=alpha*smoothstep(.14,.66,d)*(1.-smoothstep(9.,20.,d));
  }
`,it=`
  varying float vKind,vFade;
  varying vec3 vTint;
  void main(){
    vec2 q=gl_PointCoord-.5;
    if(vKind<1.5)q.x=(q.x-.023*q.y)*6.;
    float d=dot(q,q)*4.;
    float fade=max(0.,1.-d);
    fade*=vKind>3.5?1./(1.+d*34.):fade;
    gl_FragColor=vec4(vTint,fade*vFade);
  }
`,at=class{group=new c;jet=nt();clock={value:0};constructor(e){let t=[],r=[],i=[],a=7241,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;function s(e,n,a,s,c=o()){t.push(e,n,a),r.push(s),i.push(c)}for(let e=0;e<7;e++)s([.37,-.54,.49,-.43,.409,.693,-2.464][e],2.721,[-3.03,-6.384,-10.55,-24.048,-27.86,-14.182,-18.7][e],0,[.05,.57,.31,.02,.84,.39,.68][e]);s(-.818,3.48,-38.237,0,0),s(.841,3.432,-43.89,0,.43);for(let e=0;e<281;e++)s((o()-.5)*1.457,2.14+o()*2.277,-34.03-o()*13.48,2);for(let e=0;e<1280;e++)s((o()-.5)*4.312,7.202,-26.19-o()*4.152,1),s((o()-.5)*12.27,6.52,1.56+o()*7.8,1);for(let e=0;e<568;e++)s((o()-.5)*1.544,.4+o()*2.28,-o()*26.6,2);for(let e=0;e<36;e++)s(-.727+o()*.019,2.396,-39.76+o()*.021,3,e/36),s(-.737+o()*.019,2.398,-45.366+o()*.018,3,e/36),s(-.841+o()*.016,.444,-.583+o()*.064,3,e/36),s(.74+o()*.01,.455,-12.501+o()*.052,3,e/36);for(let[e,t,n]of[[0,4.381,-36.91],[0,4.381,-44.19],[.19,2.638,-1.14],[.16,2.549,-5.235],[.269,2.459,-9.614],[.11,2.43,-24.964],[0,3.633,-30.61],[.872,1.921,-7.511],[.217,2.534,-20.997],[.737,2.339,-18.985]])for(let r=-1;r<=1;r++)s(e+.266*r,t,n,4);for(let[e,t,n]of[[-.132,4.178,-39.193],[.184,4.201,-46.142],[-1.03,1.935,-2.89],[.847,2.322,-1.39],[-.633,2.186,-11.8],[-1.944,2.37,-28.49],[.31,4.21,-33.247]])s(e,t,n,5);for(let[e,t,n]of[[-.767,2.277,-39.76],[-.757,2.266,-45.368],[-.843,.297,-.596],[.794,.337,-12.533],[1.68,.294,-29.91],[2.67,.294,-14.921]])s(e,t,n,6);let c=new y;c.setAttribute(`position`,new n(t,3)),c.setAttribute(`kind`,new n(r,1)),c.setAttribute(`phase`,new n(i,1));let l=new b({transparent:!0,blending:2,depthWrite:!1,uniforms:{clock:this.clock},vertexShader:rt,fragmentShader:it}),u=new le(c,l);u.frustumCulled=!1,this.group.add(u),e.add(this.jet,this.group)}set mainPass(e){this.group.visible=e}update(e,t){this.clock.value=e,this.jet.visible=Math.abs(t)<1.38,this.jet.position.set(t*59.4,269-t*3.7,-28.37),this.jet.rotation.set(-.096,.11,.024)}},ot=new u(-1,1,1,-1,0,1),st=new class extends y{constructor(){super(),this.setAttribute(`position`,new n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new n([0,2,0,0,2,0],2))}},ct=class{constructor(e){this._mesh=new g(st,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ot)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},lt=`
attribute vec2 atlas;
uniform float uTime;
attribute vec4 baked;
attribute vec4 tint,spill;
varying vec3 vSpill;
varying vec3 vWorld, vN;
varying vec4 vBaked,vTint;
varying vec2 vAtlas,vMap;
void main(){
  vWorld=(modelMatrix*vec4(position,1.)).xyz;
  vN=mat3(modelMatrix)*normal;
  #ifdef LINEN
    // Only the free hem lifts. The wire and pegs remain fixed to the wall.
    float fall=clamp((4.35-position.y)*1.43,0.,1.);
    float swing=sin(position.z*3.6+uTime*1.88+fall)*.017+sin(uTime*3.58+position.z*7.)*.012;
    vWorld.x+=fall*fall*swing;
    vWorld.z+=fall*.009*cos(position.z*3.+uTime*2.);
    vN.z+=fall*.061*cos(position.z*7.+uTime*3.58);
  #endif
  vMap=uv;
  vAtlas=atlas;
  vBaked=baked;
  vSpill=spill.rgb;
  vTint=vec4(pow(tint.rgb,vec3(2.2)),tint.a*15.9375);
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,ut=`
uniform sampler2D uMap,uBump,uLightmap,uMarketMap,uReflection,uShadow,uGrime;
uniform float uCircuit;
uniform vec4 uHouse; // tap leak, spare bulb, neighbour at grille, seconds into last approach
varying vec3 vSpill;
uniform vec2 uSize;
uniform float uTime,uLamp,uFlicker,uTv,uChannel,uVisitor,uCut,uBumpScale;
uniform mat4 uBeamMatrix;
uniform vec3 uFlash;
uniform vec4 uSource[7];
uniform vec3 uPower[7];
varying vec3 vWorld,vN;
varying vec4 vBaked,vTint;
varying vec2 vAtlas,vMap;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
mat3 frame(vec3 n,vec3 p,vec2 uv){
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec2 du=dFdx(uv),dv=dFdy(uv);
  vec3 tx=cross(dy,n),ty=cross(n,dx);
  vec3 T=tx*du.x+ty*dv.x;
  vec3 B=tx*du.y+ty*dv.y;
  float inv=inversesqrt(max(max(dot(T,T),dot(B,B)),1.e-22));
  return mat3(T*inv,B*inv,n);
}
float beam(vec3 point,float ndl){
  vec4 clip=uBeamMatrix*vec4(point,1.);
  vec3 xyz=clip.xyz/clip.w*.5+.5;
  vec2 c=xyz.xy-.5;
  float r=length(c)*2.;
  if(clip.w<.08||r>1.||xyz.z>1.)return 0.;
  float edge=1.-smoothstep(.65,1.,r);
  float focus=exp(-11.*r*r)*.83 + .195 + .062*exp(-1150.*sq(r-.752))+.088*exp(-420.*sq(r-.477));
  float bias=.00015+.00043*(1.-sat(ndl));
  float visible=0.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    float z=texture2D(uShadow,xyz.xy+vec2(float(i),float(j))/768.).r;
    visible+=step(xyz.z-bias,z);
  }
  return edge*focus*visible/9.;
}
#ifdef WET
vec2 ripple(vec2 p,vec2 centre,float phase) {
  float t=fract(uTime*.85+phase);
  vec2 off=p-centre;
  float d=length(off);
  float env=exp(-700.*sq(d-.32*t))*(1.-t);
  return off/(d+.001)*sin(127.*(d-.32*t))*env;
}
#endif
void main(){
  vec3 p=vWorld;
  vec3 n=normalize(vN);
  vec3 ray=cameraPosition-p;
  float distanceToView=length(ray);
  vec3 eye=ray/distanceToView;
  vec3 albedo=vTint.rgb;
  float rough=.55;
  vec3 gn=n;
  vec2 texOffset=vec2(0.);
  float water=0.;
  #ifdef HALL
  float track=0.;
  #endif
  #ifndef FLAT
    vec3 diff=texture2D(uMap,vMap).rgb;
    albedo*=diff;
    #ifdef PORK
     if(vMap.x<.51||vMap.y>.496) albedo*=vec3(.611,.794,.753);
    #endif
    #ifdef SCAN
      vec3 bump=texture2D(uBump,vMap).rgb;
      vec2 slopes=(bump.rg*2.-1.)*uBumpScale;
      rough=clamp(bump.b,.15,.99);
      #ifdef WET
        vec2 xz=p.xz;
        vec2 stainUV=xz*vec2(.387,.244)+vec2(.13,.67);
        float h=texture2D(uGrime,stainUV).r*.66 + texture2D(uGrime,stainUV*2.641).g*.34;
        #ifdef HALL
        // Dark green perimeter edging and small worn granolithic tiles.
        vec2 tile=(p.xz+vec2(.1,.06))/.188;
        vec2 cell=fract(tile);
        vec2 edge=.5-abs(cell-.5);
        vec2 aa=max(fwidth(tile),vec2(.004));
        vec2 grout=smoothstep(vec2(.005),.017+aa*.55,edge);
        float seam=min(grout.x,grout.y);
        float tint=fract(sin(dot(floor(tile),vec2(127.1,311.7)))*43758.54);
        float band=abs(p.x)<.663?0.:1.;
        albedo*=mix(vec3(.87,.871,.758),vec3(.23,.47,.42),band)*(.689+tint*.49)*mix(.55,1.,seam);
        slopes+=(1.-smoothstep(vec2(.01),vec2(.041),edge))*sign(cell-.5)*.22;
        // The pipe at 203 starts under the door, then finds the grout.
        vec2 delta=(xz-vec2(-.856,-40.72))*vec2(.94,1.59);
        float seep=1.-smoothstep(.0,.116,length(delta)-uHouse.x*1.11+(h-.17)*1.21);
        seep*=smoothstep(.0,.12,uHouse.x);
        water=max(.073+.22*smoothstep(.104,.262,h),seep);
        // Water prints develop from the stairwell, a heel then a tread.
        float index=floor((-p.z-34.)/.576);
        float side=mod(index,2.)*2.-1.;
        vec2 q=vec2((p.x-.107*side-.033*sin(index*1.3))*side,mod(-p.z-34.,.576)-.276);
        q.x-=q.y*.093;
        float heel=length((q-vec2(.002,-.076))*vec2(1.128,.97))-.045;
        float ball=length((q-vec2(.0,.046))*vec2(1.324,.83))-.071;
        float sole=min(min(heel,ball),length((q-vec2(.019,-.016))*vec2(1.74,.763))-.041);
        float printAge=uHouse.w-.319*index;
        float shoe=(1.-smoothstep(-.006,.006,sole+.038*(h-.223)))*smoothstep(.0,.115,printAge-q.y*.36);
        track=shoe*(1.-step(22.,index))*step(0.,index)*(.89+.11*sin(q.y*388.));
        water=max(water,track);
        slopes=mix(slopes*1.27,slopes*.077,water)+seep*ripple(xz,vec2(-.58,-40.51),.33)*.16;
        texOffset=slopes*.253;
        rough=mix(.535,.106,water);
        albedo*=mix(1.2,.54,water)*(1.-.85*track);
        #else
        water=smoothstep(.193,.277,h+sin(xz.x*6.+1.4)*.012);
        float inMarket=smoothstep(-16.73,-15.3,p.z)*(1.-smoothstep(-14.,-11.,p.z));
        water=max(water,.87*inMarket*smoothstep(.09,.25,h));
        vec2 ripples=ripple(xz,vec2(.37,-3.03),.05)+ripple(xz,vec2(-.54,-6.384),.57)+ripple(xz,vec2(.49,-10.55),.31)+ripple(xz,vec2(-.43,-24.048),.02)+ripple(xz,vec2(.409,-27.86),.84)+ripple(xz,vec2(.693,-14.182),.39)+ripple(xz,vec2(-2.464,-18.7),.68);
        vec2 micro=texture2D(uBump,stainUV*3.+vec2(0.,uTime*.014)).rg-.5;
        slopes=mix(slopes*2.17,slopes*.18,water)+ripples*.116+micro*.138;
        texOffset=(slopes+micro*.27)*.213;
        rough=mix(.528,.119,water);
        albedo*=vec3(1.8,2.27,2.676)*mix(1.76,.716,water)*clamp(h*2.63+.451,.29,1.42);
        #endif
      #endif
      vec3 local=normalize(vec3(slopes,sqrt(max(1.-dot(slopes,slopes),.036))));
      n=normalize(frame(n,p,vMap)*local);
    #endif
  #endif
  #if defined(TILES) || defined(PORK)
    vec2 stepUV=vec2(.0011,0.);
    float height=diff.g;
    vec2 slope=vec2(height-texture2D(uMap,vMap+stepUV).g,height-texture2D(uMap,vMap+stepUV.yx).g);
    #ifdef TILES
      float glaze=smoothstep(.074,.46,height);
      rough=mix(.794,.219,glaze);
      slope+=.019*sin(vMap.yx*vec2(99.,121.));
      n=normalize(frame(n,p,vMap)*normalize(vec3(slope*.884,1.)));
    #else
      n=normalize(frame(n,p,vMap)*normalize(vec3(slope*1.68,1.)));
      rough=.288+height*.229;
    #endif
  #endif
  #ifdef WEATHER
    vec2 coord=vec2((p.x+p.z*.962)*.45,p.y*.38);
    float grime=texture2D(uGrime,coord+vec2(.25,-.44)).r;
    float streaks=texture2D(uGrime,coord*vec2(1.62,.29)).r;
    float damp=sat(1.-p.y*.61);
    float w=smoothstep(.04,.36,grime+streaks*.42-damp*.081);
    albedo*=mix(vec3(.274,.32,.288),vec3(1.076),w);
    rough=mix(rough,.295,(1.-w)*.65);
  #endif
  float spec=vBaked.w;
  vec3 irradiance=vBaked.rgb;
  vec3 spill=vSpill;
  if(vAtlas.x>0.){
    irradiance=texture2D(uLightmap,vAtlas).rgb;
    spill=texture2D(uMarketMap,vAtlas).rgb;
  }
  float swing=1.+.031*cos(3.63*uTime+p.x*1.77+p.z*.66);
  irradiance=12.*(irradiance*irradiance+uCircuit*swing*spill*spill);
  float emission=vTint.w;
  #ifdef PENDANT
    emission*=uCircuit;
    irradiance+=vec3(.054,.038,.04)*(1.-uCircuit);
    if(vTint.w>1.&&uCircuit<.1)albedo*=.54;
  #endif
  #ifdef GLASS
    vec2 q = vec2(p.x+p.z,p.y);
    vec3 stain=texture2D(uGrime,q*vec2(.468,.734)).rgb;
    float grain=texture2D(uGrime,q*vec2(3.456,.49)).r;
    float blind=step(.929,fract(q.x*17.));
    albedo*=clamp(.113+stain*.99+grain*.52-.12*blind,.028,.96);
    if(p.z<-33.039 && p.z>-35.043){
      float x=p.x-uVisitor,y=p.y-3.36;
      float head=length(vec2(x*1.342,y-.18));
      float body=length(vec2(x*1.62,y+.443));
      float shape=min(head-.223,body-.535);
      albedo*=mix(.045,1.,smoothstep(-.027,.046,shape));
    }
    if(p.z<-35.05){
      float depth=-p.z;
      float nearGranny=1.-smoothstep(.49,.57,abs(depth-41.97));
      float glide=fract(uTime*.065+floor(depth*.237)*.811);
      float side=(depth-41.97)-uHouse.z;
      float dx=nearGranny>.5 ? side : fract(depth*.239)*4.18-mix(-2.,6.,smoothstep(.24,.84,glide));
      if(depth>47.3) dx=p.x-(uHouse.w>0.?max(0.,1.98-uHouse.w*.338):3.);
      float dy=p.y-3.436+.016*sin(uTime*1.8);
      float head=length(vec2(dx*1.19,dy-.026))-.165;
      float bun=length(vec2(dx+.131,dy-.087))-.073;
      float shoulders=length(vec2(dx*1.53,dy+.519))-.391;
      float neck=max(abs(dx)-.077,abs(dy+.156)-.124);
      float silhouette=min(min(head,bun),min(shoulders,neck));
      albedo*=mix(.062,1.,smoothstep(-.022,.061,silhouette+(grain-.406)*.018));
      if(depth>42.625&&depth<43.84&&p.x<0.)emission*=mix(.173,uTv,step(.5,uChannel));
    }
  #endif
  #ifdef CRT
    vec2 q=vec2((-p.z-5.047)/.352,(p.y-1.154)/.273);
    if(p.z<-40.)q=vec2((-p.z-43.168)/.352,(p.y-3.388)/.273);
    float noise=fract(sin(dot(floor(q*vec2(216.,163.)),vec2(28.151,17.371))+floor(uTime*29.))*541.456);
    float scan=sin(q.y*684.25)*.053+.94;
    float field=1.-smoothstep(.365,.56,max(abs(q.x),abs(q.y)));
    float bars=fract(q.x+q.y*.57+uTime*.012);
    vec3 pattern=vec3(.132,.283,.392)+vec3(.23,.417,.318)*smoothstep(.52,.59,bars);
    float y=.212+.048*sin(q.x*11.);
    if(q.y<y&&q.y>y-.029&&abs(q.x)<.283) pattern=vec3(.929);
    if(length(vec2(q.x-.226,q.y-.091))<.089)pattern=vec3(.951,.671,.142);
    if(q.y<-.256&&q.y>-.358)pattern=vec3(.083,.194,.236)+step(.521,fract((q.x+uTime*.125)*14.))*.4;
    if(uChannel>1.5)pattern=vec3(.52,.56,.612)*noise;
    emission=uChannel<.5?.033:field*uTv;
    albedo=(pattern+noise*.086)*scan;
  #endif
  #ifdef RED
    emission*=uHouse.y;
  #endif
  float flicker=mix(1.,uFlicker,smoothstep(-12.65,-9.645,p.z)*(1.-smoothstep(-9.645,-6.867,p.z)));
  if(p.z < -9.54 && p.z > -9.7 && p.y > 2.4 && emission > 4.)flicker=uFlicker;
  
  vec3 outgoing=albedo*(irradiance+emission)*flicker;
  vec3 highlights=vec3(0.);
  float gloss=1.-rough;
  float ndv=sat(dot(n,eye));
  float fresnel=pow(1.-ndv,4.);
  float shininess=8.+145.*gloss*gloss;
  vec3 r=reflect(-eye,n);
  if(emission<.9){
    float strength=0.,relief=0.;
    for(int i=0;i<7;i++){
      vec3 delta=uSource[i].xyz-p;
      float d2=dot(delta,delta);
      float att=sat(1.-d2/uSource[i].w);
      if(att<=.001)continue;
      vec3 l=delta*inversesqrt(max(.00001,d2));
      vec3 energy=uPower[i]*att*att/(d2+.296);
      float ndl=dot(n,l);
      float w=dot(energy,vec3(.33));
      relief+=w*(ndl-dot(gn,l));
      strength+=w;
      float angle=max(.002,dot(n,normalize(eye+l)));
      highlights+=energy*pow(angle,shininess)*sat(ndl*3.)*(.17+.92*gloss);
    }
    outgoing*=clamp(1.+relief/(.094+strength)*1.41,.314,1.675);
    #ifdef PORK
      if(vMap.x<.51||vMap.y>.496){
        outgoing+=albedo*vec3(.289,.038,.027)*(.29+gloss)*(fresnel+.061)*uCircuit;
        outgoing+=albedo*vec3(.138,.041,.028)*sat(strength)*uCircuit;
      }
    #endif
    highlights*=min(1.,dot(irradiance,vec3(.78)));
    outgoing+=highlights*spec*(.412+fresnel)*flicker;
    outgoing+=vec3(.054,.08,.092)*spec*fresnel*sat(r.y+.2);
  }
  if(p.z<-33.6){
    float red=exp(-.398*dot(p-vec3(-.34,4.18,-46.821),p-vec3(-.34,4.18,-46.821)));
    outgoing+=uHouse.y*red*vec3(2.67,.056,.008)*(albedo+.046);
    float wave=1.-smoothstep(.23,1.34,abs(p.z+34.+uHouse.w*1.808));
    outgoing*=1.-.81*wave*step(.0,uHouse.w);
  }
  if(uCut>0.) {
    float elapsed=uCut-clamp((p.z+26.)*.142,0.,3.61);
    float dim=smoothstep(.0,.215,elapsed)*(1.-smoothstep(9.,10.4,elapsed));
    dim*=smoothstep(-28.75,-25.,p.z)*(1.-smoothstep(-4.,-.2,p.z));
    vec3 unlit=outgoing*vec3(.037,.076,.102);
    float warm=smoothstep(.11,.48,albedo.r-albedo.g);
    outgoing=mix(outgoing,unlit+outgoing*warm*.23,dim);
  }
  if(uLamp>.005) {
    vec3 d=uFlash-p;
    float d2=dot(d,d);
    vec3 l=d*inversesqrt(d2);
    float cosine=dot(n,l);
    float b=beam(p+gn*.006,cosine)*uLamp;
    float spot=pow(sat(dot(n,normalize(eye+l))),shininess);
    outgoing+=b*vec3(1.,.846,.624)*(albedo*(.07+sat(cosine))+.24*spot*spec)*10./(.85+d2);
  }
  #ifdef WET
    vec2 screenUV=gl_FragCoord.xy/uSize;
    vec2 uv=vec2(screenUV.x,1.-screenUV.y)+texOffset*vec2(.41,1.12);
    vec3 reflected=texture2D(uReflection,uv).rgb;
    float mixAmt=(.113+.887*pow(1.-ndv,3.4))*mix(.155,.933,water);
    #ifdef HALL
    mixAmt*=.54+.26*water;
    mixAmt*=1.-.885*track;
    #endif
    outgoing=outgoing*(1.-.609*mixAmt)+reflected*mixAmt;
  #endif
  float fog=1.-exp(-distanceToView*(.0125+smoothstep(7.,28.,distanceToView)*.038));
  vec3 haze=mix(vec3(.028,.063,.069),vec3(.212,.328,.412),smoothstep(3.,17.,p.y));
  float redScatter=exp(-.077*dot(p-vec3(.48,1.42,-15.78),p-vec3(.48,1.42,-15.78)));
  haze=mix(haze,vec3(.189,.021,.012),redScatter*sat(uCircuit));
  #ifdef OUTSIDE
    haze=vec3(.175,.225,.266);
  #endif
  vec3 combined=mix(outgoing,haze,fog);
  #ifdef HORIZON
    combined=mix(combined,vec3(.408,.578,.674),smoothstep(8.,11.11,p.y));
  #endif
  gl_FragColor=vec4(combined,1.);
}
`,dt=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,ft=`
  varying vec2 vUv;
  uniform sampler2D uScreen;
  uniform float uTime,uExposure;
  uniform vec2 uSize;
  float noise(vec2 p){
    return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));
  }
  vec3 film(vec3 c){
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  }
  void main(){
    vec2 uv=vUv;
    vec2 centered=uv-.5;
    float r2=dot(centered,centered);
    vec3 base=texture2D(uScreen,uv).rgb;
    vec3 halo=textureLod(uScreen,uv,3.).rgb*.27+textureLod(uScreen,uv,4.5).rgb*.29+
              textureLod(uScreen,uv,5.5).rgb*.27+textureLod(uScreen,uv,6.8).rgb*.17;
    vec3 c=base+.274*max(halo-.117,0.)+.044*halo;
    c*=uExposure*(1.-smoothstep(.02,.62,r2)*.68);
    c=film(c);
    c=mix(vec3(dot(c,vec3(.239,.641,.12))),c,.948);
    c=pow(max(vec3(0.),c),vec3(.465,.452,.45));
    c=c*vec3(.998,.999,.97)+vec3(.004,.008,.008);
    float grain=noise(gl_FragCoord.xy+fract(uTime*.51)*84.36)-.5;
    gl_FragColor=vec4(c+grain*.029,1.);
  }
`,pt=new Set([`residence`,`signs`,`paper`,`flats`,`shelves`,`street`,`roadend`,`market`,`ceramic`,`wing`]),mt=new Set([`cement`,`jade`,`stucco`,`metal`,`rust`,`flake`,`shutter`,`porcelain`]),ht={wet:1.1,stucco:1.03,metal:1.04,wood:.7,cement:1.6,jade:1.06,shutter:.628},gt=new m().makeScale(1,-1,1);async function _t(e,t){return $e(`scene/`+e,async n=>{let r=await fetch(n);if(!r.ok)throw Error(e+` `+r.status);if(t===`json`)return await r.json();let i=r.body.pipeThrough(new DecompressionStream(`gzip`));return await new Response(i).arrayBuffer()})}var vt=class{landing=new Ne;market;gl;scene=new te;eye=new e(68,1,.035,340);reflection=new e;flash=new e(55,1,.056,13);color;water;shadow;depthMaterial=new i({colorWrite:!1,side:2});interiors=new me(.05,.061,.045);sky=new me(.408,.578,.674);screen;cut=0;common={uHouse:{value:new v},uMarketMap:{value:null},uCircuit:{value:1},uLightmap:{value:null},uReflection:{value:null},uShadow:{value:null},uGrime:{value:null},uScreen:{value:null},uTime:{value:0},uSize:{value:new ge},uLamp:{value:0},uFlicker:{value:1},uTv:{value:1},uChannel:{value:1},uVisitor:{value:0},uCut:{value:0},uBeamMatrix:{value:new m},uFlash:{value:new x},uExposure:{value:.89},uSource:{value:Array.from({length:7},()=>new v)},uPower:{value:Array.from({length:7},()=>new x)}};lights=[];batches=[];channel=1;visitor=-10;reducedFlicker=!1;atmosphere=new at(this.scene);fly=10;layout;quality=1;constructor(e){this.gl=new ve({canvas:e,alpha:!1,powerPreference:`high-performance`,antialias:!1});let t=this.gl.extensions.has(`EXT_color_buffer_float`);this.gl.info.autoReset=!1;let n=t?l:he;this.market=new Qe(this.scene,n),this.color=new p(1,1,{type:n,generateMipmaps:!0,minFilter:s}),this.water=new p(1,1,{type:n}),this.shadow=new p(768,768,{depthTexture:new _e(768,768,se)}),this.common.uShadow.value=this.shadow.depthTexture,this.common.uReflection.value=this.water.texture,this.common.uScreen.value=this.color.texture,this.scene.background=this.sky,this.eye.rotation.order=`YXZ`,this.screen=new ct(new b({uniforms:this.common,vertexShader:dt,fragmentShader:ft,depthTest:!1,depthWrite:!1})),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio||1,Math.sqrt(225e4/(e*t)),1.65)*this.quality,r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.gl.setSize(r,i,!1),this.eye.aspect=e/t,this.eye.updateProjectionMatrix(),this.color.samples=this.quality>=.99?Math.min(this.gl.capabilities.maxSamples,2):0,this.color.setSize(r,i),this.water.setSize(Math.floor(r*.512),Math.floor(i*.512)),this.market.resize(r,i),this.common.uSize.value.set(r,i)}async init(e){this.layout=await _t(`alley.json`,`json`);let t=_t(`alley.bin`,`gzip`),n=new ue,r=matchMedia(`(pointer: coarse)`).matches,i=r&&!window.kowloonFiles?`compact/`:``,s=new Map,c=new Map,l=new Set([`scene/lightmap`,`scene/market-light`,`materials/stucco`]);for(let e of this.layout.batches)if(![`plain`,`glass`,`crt`].includes(e.material)){if(pt.has(e.material))l.add(`photographs/`+e.material);else{let t=e.material===`wet`?`road`:e.material;l.add(`materials/`+t),l.add(`materials/`+t+`-nr`)}}let[u]=await Promise.all([t,et(l,r?7:10,async t=>{let c=await $e(i+t+`.webp`,e=>n.loadAsync(e));t.startsWith(`scene/`)?(c.flipY=!1,c.minFilter=a,c.generateMipmaps=!1):((t.startsWith(`materials/`)||t===`photographs/ceramic`)&&(c.wrapS=c.wrapT=o),t.endsWith(`-nr`)||(c.colorSpace=d),c.anisotropy=r?2:4),s.set(t.split(`/`)[1],c),e(s.size/l.size*.77)})]);this.common.uLightmap.value=s.get(`lightmap`),this.common.uMarketMap.value=s.get(`market-light`),this.market.assignDust(s.get(`stucco`)),this.common.uGrime.value=s.get(`stucco`);let f=0;for(let e of this.layout.batches){let t=new y,n=e.vertices,r=(e,r)=>{t.setAttribute(e,new _(new Float32Array(u,f,n*r),r)),f+=n*r*4};r(`position`,3),r(`uv`,2),t.setAttribute(`atlas`,new _(new Uint16Array(u,f,n*2),2,!0)),f+=n*4,t.setAttribute(`normal`,new _(new Int8Array(u,f,n*3),3,!0)),f+=n*3;for(let e of[`baked`,`tint`,`spill`])t.setAttribute(e,new _(new Uint8Array(u,f,n*4),4,!0)),f+=n*4;f+=n%4,t.setIndex(new _(new Uint32Array(u,f,e.indices),1)),f+=e.indices*4;let i=e.material,a=e.motion?.endsWith(`Lamp`),o=e.motion===`laundry`||e.motion===`redBulb`?e.motion:``,l=i+(a?`-bulb`:``)+o;if(!c.has(l)){let e=i===`wet`?`road`:i,t={};[`plain`,`glass`,`crt`].includes(i)?t.FLAT=1:pt.has(i)||(t.SCAN=1),(i===`wet`||i===`asphalt`||i===`floor`)&&(t.WET=1),i===`floor`&&(t.HALL=1),o===`laundry`&&(t.LINEN=1),o===`redBulb`&&(t.RED=1),a&&(t.PENDANT=1),i===`ceramic`&&(t.TILES=1),i===`market`&&(t.PORK=1),i===`roadend`&&(t.HORIZON=1),i===`glass`&&(t.GLASS=1),i===`crt`&&(t.CRT=1),mt.has(i)&&(t.WEATHER=1),(i===`street`||i===`flats`||i===`roadend`)&&(t.OUTSIDE=1);let n={...this.common,uMap:{value:s.get(e)??null},uBump:{value:s.get(e+`-nr`)??null},uBumpScale:{value:ht[i]??1}};c.set(l,new b({vertexShader:lt,fragmentShader:ut,uniforms:n,defines:t}))}let d=new g(t,c.get(l));e.motion&&(e.zone===6?this.landing:this.market).bind(e.motion,d),d.name=i+`/`+e.zone,d.matrixAutoUpdate=!1,this.batches.push({mesh:d,zone:e.zone,material:i}),this.scene.add(d)}if(f!==u.byteLength)throw Error(`Level binary length mismatch`);this.lights=this.layout.fixtures.map(e=>({p:new x().fromArray(e.pos),c:new x().fromArray(e.color),r2:e.radius*e.radius,d2:0,switched:!!e.circuit})),e(.89),await this.gl.compileAsync(this.scene,this.eye),e(1)}draw(e,t,n=1,r){let{gl:i,scene:a,eye:o,common:s,reflection:c,flash:l}=this;i.info.reset(),this.atmosphere.update(e,this.fly),this.atmosphere.mainPass=!1,o.updateMatrixWorld();let u=o.position,d=-u.z;this.market.update(e,t,d);let f=this.landing.pose;d>18&&this.landing.update(),s.uHouse.value.set(f.wet,f.red,f.visitor,f.arrival),s.uCircuit.value=this.market.pose.power,s.uExposure.value=n,s.uTime.value=e;let p=this.reducedFlicker?1:e%8.697;s.uChannel.value=this.channel,s.uVisitor.value=this.visitor,s.uCut.value=this.cut,s.uFlicker.value=p<.063||p>.147&&p<.195||p>.359&&p<.411?.084:.992+.008*Math.cos(214*e),s.uTv.value=this.reducedFlicker?1:1.125+.293*Math.sin(31*e)*Math.cos(3.23*e);for(let e of this.lights)e.d2=e.p.distanceToSquared(u);this.lights.sort((e,t)=>e.d2-t.d2);for(let e=0;e<7;e++){let{p:t,c:n,r2:r,switched:i}=this.lights[e];s.uSource.value[e].set(t.x,t.y,t.z,r),s.uPower.value[e].copy(n),i&&s.uPower.value[e].multiplyScalar(s.uCircuit.value)}let m=()=>{for(let e of this.batches)e.mesh.visible=e.zone===6?d>19.9:e.zone===5?d<35.1:e.zone===4?d>20||d<3||o.rotation.x>.38:e.zone===3?d>12.7:e.zone===0||e.zone===1?d<20.3:e.zone!==2||d<23.2};if(m(),s.uLamp.value=t,t>.001){l.position.set(.148,-.136,-.061).applyQuaternion(o.quaternion).add(u),l.quaternion.copy(r??o.quaternion),l.updateMatrixWorld(),s.uFlash.value.copy(l.position),s.uBeamMatrix.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);for(let e of this.batches)[`paper`,`residence`,`floor`,`signs`,`wet`,`asphalt`,`street`,`roadend`,`flats`,`shelves`,`crt`].includes(e.material)&&(e.mesh.visible=!1);a.overrideMaterial=this.depthMaterial,i.setRenderTarget(this.shadow),i.render(a,l),a.overrideMaterial=null,m()}c.copy(o,!1),c.matrixWorld.multiplyMatrices(gt,o.matrixWorld).multiply(gt),d>31.93&&(c.matrixWorld.elements[13]+=2*we),c.matrixWorld.decompose(c.position,c.quaternion,c.scale);for(let e of this.batches)(e.material===`wet`||e.material===`asphalt`||e.material===`floor`||d>31.93&&e.zone!==6)&&(e.mesh.visible=!1);this.scene.background=d>31.93?this.interiors:this.sky,i.setRenderTarget(this.water),i.render(a,c),this.scene.background=this.sky,m(),this.market.transmit(i,a,o),this.atmosphere.mainPass=!0,i.setRenderTarget(this.color),i.render(a,o),i.setRenderTarget(null),this.screen.render(i)}},yt=[-.98,1.16,-5.04],bt=[-.95,1.03,-6.37],j=(e,t)=>e+Math.random()*(t-e),xt=new x,St=new x,Ct=class{ctx;main;roomVoice;upperFan;upstairsWater;hallNoise;stairBed;tenants={};tenantReady;nearby;heldLine;filtered=0;motorOn=!0;veil=0;echo;white;tv;tvNoise;airline;motor;turbine;sources=[];channel=1;muted=!1;volume=.71;dripTime=0;clatter=0;rattle=0;talk;active=!1;water;wheel;radio;voice;handle;noiseAt=0;sounds={};current;serial=0;pending={};nextTick=0;lastFlicker=0;nextFoot=0;stepIndex=0;replyAt=0;taps=0;previousTaps=0;setVolume(e,t){this.volume=e,this.muted=t,this.ctx&&this.main.gain.setTargetAtTime(t||!this.active?0:e,this.ctx.currentTime,.045)}reset(){this.pause(),this.quiet(),this.hush(),this.nextFoot=0,this.filtered=0,this.veil=0,this.channel=1,this.noiseAt=this.nextTick=this.lastFlicker=this.rattle=this.clatter=this.dripTime=0,this.previousTaps=this.taps=this.stepIndex=0,this.ctx&&(this.tvNoise.gain.gain.setTargetAtTime(.016,this.ctx.currentTime,.035),this.tv.gain.gain.setTargetAtTime(.68,this.ctx.currentTime,.035))}resume(){if(!this.ctx){if(!window.AudioContext)return;let e=this.ctx=new AudioContext;this.main=e.createGain(),this.main.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-11,t.knee.value=12,t.ratio.value=5,this.main.connect(t).connect(e.destination),this.echo=e.createConvolver();let n=e.createBuffer(2,Math.round(e.sampleRate*1.86),e.sampleRate);for(let t=0;t<2;t++){let r=n.getChannelData(t);for(let t=0;t<r.length;t++){let n=t/e.sampleRate;r[t]=n<.019?0:j(-1,1)*Math.exp(-4.53*n)}}this.echo.buffer=n;let r=e.createGain();r.gain.value=.293,this.echo.connect(r).connect(this.main),this.white=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let i=this.white.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=j(-1,1);let a=(e,t,n,r=.1,i=1.5)=>{let a=this.spatial(e,t,i);return this.loop(a.filter,n,r),this.sources.push(a),a};a([-1,2,2.05],.267,644,.48,3.6),a([.48,5.1,-28.1],.131,2294,.55,5.2),a([1.08,2.22,-3.12],.082,161,2.66),a([-.93,2.48,-8.61],.091,126,1.05),a([1.58,1.53,-12.6],.103,536,2.01);let o=a([.1,2.48,-9.62],.021,3721,.77,1.1);this.osc(o.filter,99.96,.017,`triangle`),this.osc(o.filter,199.91,.008);let s=e.createGain();s.gain.value=.047,s.connect(this.main),this.stairBed=s,this.osc(s,48,.352),this.osc(s,48.75,.306),this.osc(s,72.1,.126),this.loop(s,99,.84),this.tv=this.spatial(yt,.68,1.54),this.tvNoise=a(yt,.016,2840,.61,1.43),this.airline=a([40,19,-26],0,145,.388,22),this.loop(this.airline.filter,544,.666),this.motor=this.osc(this.airline.filter,82,.389),this.turbine=this.osc(this.airline.filter,192,.09,`sawtooth`),this.water=a(C.water,.18,2517,.65,.941),this.loop(this.water.filter,829,.652),this.loop(this.water.filter,5531,1.347),this.wheel=a(C.fan,.032,173,1.061),this.osc(this.wheel.filter,76,.096,`triangle`),this.radio=this.spatial(C.radio,1.17,4.64),this.voice=this.spatial(C.voice,1.162,3.382),this.handle=this.spatial(C.cord,1.27,2.356),this.upperFan=a(w.fan,0,348,.83,.958),this.osc(this.upperFan.filter,82,.115,`triangle`),this.upstairsWater=a([-.771,2.06,-40.71],0,2674,.59,.757),this.hallNoise=a(w.tv,0,2589,.68,.737),this.roomVoice=this.spatial(w.entry,0,1.32),this.roomVoice.panner.panningModel=`HRTF`,this.roomVoice.filter.Q.value=.38,this.roomVoice.panner.rolloffFactor=1.27;for(let t of Object.keys(k))this.pending[t]=$e(`sound/`+k[t].url+`.mp3`,async n=>{let r=await fetch(n);if(!r.ok)throw Error(`Audio unavailable`);this.sounds[t]=await e.decodeAudioData(await r.arrayBuffer())}).catch(()=>{});this.tenantReady=et(Object.keys(S),4,async t=>{try{this.tenants[t]=await $e(`sound/tenants/`+t+`.mp3`,async t=>{let n=await fetch(t);if(!n.ok)throw Error(`Voice unavailable`);return e.decodeAudioData(await n.arrayBuffer())}),this.heldLine?.id===t&&this.startNeighbour()}catch{}})}this.active=!0,this.ctx.resume().catch(()=>{}),this.setVolume(this.volume,this.muted)}pause(){this.active=!1,this.setVolume(this.volume,this.muted),setTimeout(()=>{this.active||this.ctx?.suspend().catch(()=>{})},45)}spatial(e,t,n=1){let r=this.ctx,i=r.createGain(),a=r.createBiquadFilter(),o=r.createPanner();return a.type=`lowpass`,a.frequency.value=12e3,o.distanceModel=`inverse`,o.refDistance=n,o.rolloffFactor=1.38,o.setPosition(...e),i.gain.value=t,a.connect(o).connect(i).connect(this.main),i.connect(this.echo),{gain:i,panner:o,filter:a}}osc(e,t,n,r=`sine`){let i=this.ctx,a=i.createOscillator(),o=i.createGain();return a.type=r,a.frequency.value=t,o.gain.value=n,a.connect(o).connect(e),a.start(),a}loop(e,t,n){let r=this.ctx,i=r.createBufferSource(),a=r.createBiquadFilter();i.buffer=this.white,i.loop=!0,a.type=`bandpass`,a.frequency.value=t,a.Q.value=n,i.connect(a).connect(e),i.start(0,j(0,2.95))}ping(e,t,n,r,i=0,a,o=`sine`,s=.74){if(!this.ctx||!this.active)return;let c=this.ctx,l=c.currentTime+i,u=c.createGain();if(u.gain.setValueAtTime(1e-5,l),u.gain.linearRampToValueAtTime(r,l+Math.min(.007,n*.18)),u.gain.exponentialRampToValueAtTime(1e-5,l+n),u.connect(a??this.main),a||u.connect(this.echo),o===`noise`){let r=c.createBiquadFilter(),i=c.createBufferSource();i.buffer=this.white,r.type=`bandpass`,r.Q.value=s,r.frequency.setValueAtTime(e,l),r.frequency.exponentialRampToValueAtTime(t,l+n),i.connect(r).connect(u),i.start(l,j(0,1)),i.stop(l+n)}else{let r=c.createOscillator();r.type=o,r.frequency.setValueAtTime(e,l),r.frequency.exponentialRampToValueAtTime(t,l+n),r.connect(u),r.start(l),r.stop(l+n)}}get ready(){return Promise.all([...Object.values(this.pending),this.tenantReady])}hush(){if(this.nearby&&this.ctx){let e=this.ctx.currentTime;this.roomVoice.gain.gain.setTargetAtTime(0,e,.004),this.nearby.stop(e+.021)}this.nearby=void 0,this.filtered=-1,this.heldLine=void 0}neighbour(e,t,n){if(!this.ctx)return;this.hush();let r=this.roomVoice.panner;r.setPosition(...t),r.refDistance=n?3.37:1.12,r.rolloffFactor=n?.576:1.287,this.heldLine={id:e,at:this.ctx.currentTime},e===`rain`||e===`mist`||e===`clock`?this.pending[e]?.then(()=>this.startNeighbour()):this.startNeighbour()}startNeighbour(){if(!this.ctx||!this.heldLine||this.nearby)return;let{id:e,at:t}=this.heldLine,n=e===`clock`||e===`rain`||e===`mist`?this.sounds[e]:this.tenants[e],r=this.ctx.currentTime-t;if(!n||r>=n.duration)return;let i=this.ctx.createBufferSource();i.buffer=n,i.connect(this.roomVoice.filter),i.start(0,r),this.nearby=i}acoustics(e,t,n,r,i){if(!this.ctx)return;let a=this.ctx.currentTime,o=this.roomVoice.gain.gain;(Math.abs(this.filtered-e)>.001||e===0&&this.filtered!==0)&&(this.filtered=e,o.setTargetAtTime(e,a,e>0?.028:.005)),e&&this.roomVoice.filter.frequency.setTargetAtTime(t,a,.06),this.upstairsWater.gain.gain.setTargetAtTime(.097*r,a,.167),this.stairBed.gain.setTargetAtTime(.047*(1-.923*i),a,.175),this.motorOn=n,this.veil=i}domestic(e,t){if(!this.ctx||!this.active)return;if(e===`bell`){this.ring(t,.94,0,1234),this.ring(t,.55,.086,1213);return}if(e===`pipe`){this.ring(t,1.14,0,338);return}let n=this.spatial(t,1,1.43).filter;if(e===`chain`){for(let e=0;e<16;e++){let t=e*.069+j(0,.024);this.ping(1482+j(-336,461),378,.157,.146,t,n,`noise`,3.7),this.ping(579+j(-74,131),415,.092,.027,t,n,`triangle`)}this.ping(151,63,.632,.23,1.178,n,`noise`),this.ping(328,162,.424,.073,1.187,n,`triangle`)}else if(e===`creak`)this.ping(260,519,1.79,.027,0,n,`sawtooth`),this.ping(749,1213,1.02,.028,.352,n,`noise`,12),this.ping(422,190,.791,.018,.717,n,`triangle`);else if(e===`step`||e===`wetStep`){let t=j(.9,1.073);this.ping(122*t,57,.247,.138,0,n,`triangle`),this.ping(232*t,86,.348,.288,0,n,`noise`),this.ping(910*t,323,.251,.167,.052,n,`noise`),e===`wetStep`&&this.ping(3821,813,.282,.144,.074,n,`noise`,.611)}else if(e===`tiles`)for(let e=0;e<11;e++)this.ping(j(940,3100),791,.113,.259,j(0,.661),n,`noise`,2);else if(e===`hiss`){this.ping(2530,1074,2.02,.209,0,n,`noise`);for(let e=0;e<16;e++)this.ping(2912,1483,.077,.081,j(0,1.29),n,`noise`,1.76)}else this.ping(581,241,.164,.097,0,n,`triangle`),this.ping(1977,733,.131,.191,.006,n,`noise`),e===`lock`&&(this.ping(1002,413,.32,.23,.165,n,`noise`,3),this.ping(117,61,.353,.177,.247,n,`triangle`))}quiet(){this.serial++,this.talk?.stop(),this.talk=void 0,this.current=void 0}say(e){if(this.quiet(),this.current=e,!this.ctx)return;let t=this.serial,n=this.ctx.currentTime,r=()=>{let r=this.sounds[e];if(!r||!this.ctx||t!==this.serial||this.current!==e)return;let i=this.ctx.currentTime-n;if(i>=r.duration)return;let a=this.talk=this.ctx.createBufferSource();a.buffer=r;let o=k[e].speaker===`television`?this.tv:e===`announcement`?this.radio:this.voice;a.connect(o.filter),a.start(0,i)};this.sounds[e]?r():this.pending[e]?.then(r)}effect(e){if(this.ctx&&this.active){if(e===`switch`||e===`reignite`){let t=this.handle.filter;for(let e=0;e<6;e++)this.ping(2943-e*99,884,.077,.113,e*.015,t,`noise`,3.2);if(this.ping(699,199,.086,.163,.09,t,`triangle`),this.ping(329,162,.125,.089,.136,t),e===`reignite`){let e=this.spatial([.061,2.676,-20.218],1.31,2.6);this.ping(2471,977,.173,.36,.129,e.filter,`noise`,.79),this.ping(109,57,.65,.139,.176,e.filter,`triangle`)}}else if(e===`dry`||e===`stop`){if(this.ping(1419,524,.407,.217,0,this.water.filter,`noise`,6),this.ping(1300,750,.199,.029,0,this.water.filter,`triangle`),this.ping(394,145,.215,.152,.206,this.water.filter),e===`stop`)for(let e=0;e<3;e++)this.ping(746,1233,.113,.029+e*.006,.42+e*.197,this.water.filter)}else if(e===`scale`)this.ring(C.scale,.363,0,784),this.ring(C.scale,.29,.572,897);else if(e===`strip`){let e=this.spatial(C.curtain,.88,1.291).filter;for(let t=0;t<7;t++)this.ping(j(1416,4201),814,.391,.087,.049*t,e,`noise`,.63);this.ping(140,66,.198,.101,.212,e,`triangle`)}else e===`tune`&&this.ping(3204,712,.213,.334,0,this.radio.filter,`noise`,1.2)}}switchTorch(){this.ping(2293,1160,.066,.099,0,void 0,`noise`,1.74),this.ping(426,173,.059,.064,.037,void 0,`triangle`)}tune(e=!1){return this.channel=(this.channel+1)%3,this.ctx&&(this.tvNoise.gain.gain.setTargetAtTime(this.channel===2?.172:this.channel===0?0:.016,this.ctx.currentTime,.09),this.tv.gain.gain.setTargetAtTime(this.channel===1?.68:0,this.ctx.currentTime,.016),e||(this.ping(2700,830,.252,.23,0,this.tvNoise.filter,`noise`),this.ping(680,89,.078,.08))),this.channel}ring(e,t,n,r){if(!this.ctx)return;let i=this.spatial(e,t,1.56).filter;this.ping(3900,377,.17,.246,n,i,`noise`);for(let[e,t,a]of[[1,.156,.61],[2.412,.051,.74],[3.03,.04,.43],[5.876,.022,.29]])this.ping(r*e,r*e*.98,a,t,n,i)}knockPipe(e){this.ring(bt,1,0,337),this.taps=Math.min(6,this.taps+1),this.replyAt=e+.93}knockDoor(e){this.ring(e,.87,0,189),this.ring(e,.76,.197,187),this.ring([e[0],e[1],e[2]-.75],.54,1.28,212),this.ping(513,213,.93,.065,1.7,void 0,`noise`,9)}step(e,t,n){if(!this.ctx||this.ctx.currentTime<this.nextFoot)return;this.nextFoot=this.ctx.currentTime+.21;let r=n?.27:t?1.19:.84,i=j(.89,1.07)*(this.stepIndex++%2?1:1.13);if(this.ping(103*i,52,.244,.108*r,0,void 0,`triangle`),this.ping(189*i,68,.345,.276*r,0,void 0,`noise`,.53),this.ping(647*i,255,.22,.163*r,.013,void 0,`noise`),e<.08){this.ping(2480*i,756,.341,.105*r,.029,void 0,`noise`,.33);for(let e=0;e<5;e++){let e=j(1070,2590);this.ping(e,e*1.26,.059,.0125*r,j(.036,.163))}}}relay(){for(let e=0;e<4;e++)this.ring([.18,2.55,-24.94+5.45*e],.55,e*.46,105);for(let e=0;e<Math.max(2,this.previousTaps);e++)this.ring(bt,1.64,2.94+e*.23,337)}tick(e,t,n,r=1,i=0){if(!this.ctx||!this.active)return;let a=this.ctx,o=a.currentTime,s=a.listener,{x:c,y:l,z:u}=e.position;s.setPosition(c,l,u),e.getWorldDirection(xt),St.set(0,1,0).applyQuaternion(e.quaternion),s.setOrientation(xt.x,xt.y,xt.z,St.x,St.y,St.z),this.upperFan.gain.gain.setTargetAtTime(this.motorOn?(.144+.031*Math.cos(7.2*t))*(1-this.veil):0,o,.39),this.hallNoise.gain.gain.setTargetAtTime((this.channel===2?.156:this.channel===1?.014:0)*(1-this.veil),o,.067),this.water.gain.gain.setTargetAtTime(.166*r*(1+.076*Math.sin(t*14.7)),o,.061),this.wheel.gain.gain.setTargetAtTime(.096+.029*Math.cos(t*5.77),o,.044);let d=c<-1.251||u<-19.889;if(this.voice.filter.frequency.setTargetAtTime(d?1071:u<-18.341?5600:3091+i*3301,o,.086),this.radio.filter.frequency.setTargetAtTime(d?853:3674,o,.066),t>this.noiseAt&&u<-9.62&&u>-20.61&&(this.ping(324,96,.167,.023,0,this.wheel.filter,`triangle`),this.noiseAt=t+.981),t>this.nextTick){for(let e of[this.tv,...this.sources]){let t=Math.abs(e.panner.positionZ.value-u);e.filter.frequency.setTargetAtTime(Math.min(15600,19600/(1+t*t*.069)),o,.11)}this.nextTick=t+.093}let f=n*27;this.airline.panner.setPosition(f,21,-27.72);let p=Math.max(0,1-Math.abs(n)/9);if(this.airline.gain.gain.setTargetAtTime(p*.667,o,.087),this.motor.frequency.setTargetAtTime(87-21*Math.tanh(n),o,.081),this.turbine.frequency.setTargetAtTime(334-93*Math.tanh(n),o,.087),Math.abs(n)<1.8&&t>this.rattle&&(this.ping(1466,683,.172,.087*p,0,void 0,`noise`,5.9),this.rattle=t+j(.063,.22)),t>this.dripTime&&u<-33.2){let e=u<-40.67?[.83,2.008,-43.885]:[-.837,2.008,-38.247];this.veil<.3&&this.ping(756,1450,.118,.071,0,this.spatial(e,.844,.92).filter),this.dripTime=t+1.176}if(t>this.dripTime){let e=this.spatial([j(-.83,.83),.023,u+j(-3.41,3.41)],j(.23,.59),1.2).filter,n=j(650,1560);this.ping(n,n*1.85,.122,.062,0,e),this.ping(3500,1220,.123,.143,0,e,`noise`),this.ping(n*1.19,n*1.423,.11,.035,.095,e),this.dripTime=t+j(.19,1.26)}if(t>this.clatter&&u<-33.2&&(this.veil<.21&&this.domestic(`tiles`,[1.33,3.345,-45.483]),this.clatter=t+j(4.3,10.22)),t>this.clatter){let e=this.spatial([1.613,1.3,-11.31],.61).filter;for(let t=0;t<6;t++)this.ping(j(1e3,2400),840,.118,.099,j(.052,.83),e,`noise`,2);this.clatter=t+j(4.587,10.47)}if(t%8.697<.3&&t>this.lastFlicker&&(this.ping(3564,234,.278,.821,.023,this.sources[5].filter,`noise`,.2),this.lastFlicker=t+.823),this.taps&&t>this.replyAt){for(let e=0;e<this.taps;e++)this.ring([.37,2.192,-9.871],.819,.218*e,341);for(let e=0;e<this.previousTaps;e++)this.ring([-.4,1.93,-4.11],.471,.224*e+1.646,272);this.previousTaps=this.taps,this.taps=0}}},wt=h.damp,M=h.clamp,Tt=[{position:[-.962,1.17,-5.049],id:`tv`,reach:1.823,radius:.32},{position:[-1.006,1.017,-6.376],id:`pipe`,reach:1.937,radius:.586},{position:[-1.146,1.465,-9.462],id:`notice`,reach:1.746,radius:.352},{position:[1.098,1.35,-7.867],id:`clinic`,reach:1.75,radius:.495},{position:C.tap,id:`tap`,reach:1.95,radius:.426},{position:C.cord,id:`cord`,reach:1.875,radius:.318},{position:C.scale,id:`scale`,reach:1.659,radius:.333},{position:[1.28,.346,-15.421],id:`note`,reach:1.78,radius:.24},{position:C.curtain,id:`curtain`,reach:1.96,radius:.706},{position:C.radio,id:`radio`,reach:1.584,radius:.35},{position:[.734,1.912,-18.298],id:`date`,reach:1.558,radius:.382},{position:[2.852,1.544,-16.205],id:`notice`,reach:1.455,radius:.266},{position:[1.259,1.553,-19.721],id:`notice`,reach:1.168,radius:.309},{position:[1.099,1.32,-19.92],id:`notice`,reach:1.436,radius:.32},{position:[1.067,1.448,-1.028],id:`flat`,reach:1.59,radius:.476},{position:[-1.067,1.448,-7.804],id:`flat`,reach:1.59,radius:.48},{position:[-.767,1.448,-11.537],id:`flat`,reach:1.54,radius:.441},{position:[-2.184,1.448,-28.827],id:`flat`,reach:1.65,radius:.53},{position:[-3.287,1.48,-16.113],id:`flat`,reach:1.599,radius:.559},{position:[-.768,1.446,-24.786],id:`flat`,reach:1.61,radius:.64},{position:w.entry,id:`landing`,reach:1.73,radius:.775},{position:[-1.68,1.53,-30.294],id:`notice`,reach:1.669,radius:.389},{position:w.directory,id:`directory`,reach:1.78,radius:.432},{position:w.fan,id:`fan`,reach:1.63,radius:.285},{position:w.bike,id:`bell`,reach:1.86,radius:.344},{position:w.pipe,id:`pipe`,reach:1.677,radius:.413},{position:w.memo,id:`memo`,reach:1.69,radius:.246},{position:w.end,id:`lastDoor`,reach:1.762,radius:.694},{position:w.tv,id:`upTv`,reach:1.59,radius:.25},...Te.map((e,t)=>({position:[t%2?.824:-.824,3.393,-e],id:`unit`,reach:1.56,radius:.496}))],N=new x,P=new x,Et=[[-1.5,-1.98,-.981,.04],[.96,-9.922,1.233,.06],[-1.63,-9.922,-.976,-5.571],[-1.194,-13.006,-.707,-9.95],[.93,-13.006,1.183,-9.95],[-1.194,-25.88,-.707,-22.044],[.93,-25.88,1.183,-22.044],[-2.45,-30.32,-2.139,-26],[2.113,-30.32,2.45,-26],[-2.39,-30.389,-.817,-30.116],[.817,-30.389,2.39,-30.116],[-1.104,-34.407,-.45,-33.499],[.446,-34.407,1.104,-33.499],[-1.362,.001,-.829,.526],[.866,.001,1.362,.462]];function Dt(e,t){return t<=-32.271?we:Math.abs(e)<.804?M((-t-29.019)*.165/.271,0,1.98):0}var Ot=class{eye;settings;sound;passageOpen=!1;upstairsOpen=!1;strides=0;gate=[C.curtain[0]-Se/2,C.curtain[2]-.024,C.curtain[0]+Se/2,C.curtain[2]+.024];held=new Set;movingX=0;movingY=0;zoom=!1;torch=!1;beam=new ae;strength=0;yaw=0;pitch=-.071;sway=0;cycle=0;nextStep=.206;distance=0;height=1.542;speed=0;x=0;z=.31;rects;constructor(e,t,n,r){this.eye=e,this.settings=t,this.sound=r,this.rects=[...n,...Et,this.gate]}reset(e=!1){this.passageOpen=!1,this.upstairsOpen=!1,this.strides=0,this.x=.026,this.z=e?-32.56:.247,this.pitch=-.071,this.yaw=0,this.distance=this.strength=this.sway=this.cycle=this.speed=0,this.height=1.542,this.torch=!1,this.nextStep=.25,this.stop(),this.eye.rotation.set(this.pitch,this.yaw,0,`YXZ`),this.beam.copy(this.eye.quaternion)}stop(){this.zoom=!1,this.held.clear(),this.movingX=this.movingY=this.speed=0}look(e,t){let n=this.settings.sens*208e-7*(this.zoom?.49:1);this.pitch=M(this.pitch-t*n,-1.528,1.541),this.yaw-=e*n}toggle(){this.torch=!this.torch,this.sound.switchTorch()}slide(e,t){let n=.212;this.upstairsOpen&&Math.abs(e)<.446&&Math.abs(e)>.155&&(t<this.z&&t<-32.741&&t>-33.5||t>this.z&&t<-34.56&&t>-35.281)&&(e-=Math.sign(e)*Math.min(Math.abs(e)-.155,.523*Math.abs(t-this.z)));for(let r=0;r<3;r++){e=M(e,t>0?-.852:Ce[0]+n,t>0?.883:Ce[1]-n),t=M(t,this.upstairsOpen?-46.654:-32.672,1.499);for(let r of this.rects){if(r===this.gate&&this.passageOpen)continue;let[i,a,o,s]=r;if(t<a-n||t>s+n||e<i-n||e>o+n)continue;let c=e-M(e,i,o),l=t-M(t,a,s),u=c*c+l*l;if(u>=n*n||u<1e-12)continue;let d=n/Math.sqrt(u)-1;e+=c*d,t+=l*d}}this.x=e,this.z=t}target(){this.eye.getWorldDirection(N);let e,t=1/0;for(let n of Tt){let{x:r,z:i}=this.eye.position;if(n.id===`landing`&&this.upstairsOpen||n.position[2]<-33.98&&!this.upstairsOpen||(n.id===`tap`||n.id===`note`||n.id===`scale`)&&i<-16.03||(n.id===`date`||n.id===`radio`)&&(i<-18.32||r<-1.1)||n.id===`curtain`&&(Math.abs(r-C.curtain[0])>.998||i<-19.86)||n.id===`notice`&&n.position[2]<-19&&n.position[2]>-21&&(n.position[2]<-19.82?i>-19.8:i<-19.8||i>-18.327)||n.id===`scale`&&r<-1.154&&i<-15.5)continue;if(n.id===`curtain`&&Math.abs(N.z)>.1){let e=(C.curtain[2]-i)/N.z,t=this.eye.position.y+N.y*e;if(e>0&&e<=n.reach&&t>.03&&t<2.29&&Math.abs(r+N.x*e-C.curtain[0])<=.628)return n}if(P.fromArray(n.position).sub(this.eye.position),n.id===`cord`||n.id===`scale`){let e=N.x*N.x+N.z*N.z;if(e>.001){let t=(N.x*P.x+N.z*P.z)/e,r=N.y*t-P.y;P.y+=n.id===`cord`?M(r,-.21,.53):M(r,0,.305)}}let a=P.length(),o=N.dot(P);if(a>n.reach||o<=.09)continue;let s=Math.sqrt(Math.max(0,a*a-o*o));s>n.radius||s>a*.81||s<t&&(e=n,t=s)}return e}update(e,t,n){let r=e=>Number(this.held.has(e)),i=!!(r(`ShiftLeft`)+r(`ShiftRight`)),a=!!(r(`ControlLeft`)+r(`ControlRight`)+r(`KeyC`)),o=r(`KeyW`)-r(`KeyS`)+r(`ArrowUp`)-r(`ArrowDown`)+this.movingY,s=r(`KeyD`)-r(`KeyA`)+this.movingX;r(`ArrowLeft`)&&(this.yaw+=1.91*e),r(`ArrowRight`)&&(this.yaw-=1.91*e);let c=Math.hypot(o,s),l=Math.cos(this.yaw),u=Math.sin(this.yaw),d=i&&!a?.862:a?.432:.647,f=a?.825:this.zoom?.92:i?2.973:1.609;this.speed=wt(this.speed,f*Math.min(1,c),18,e);let p=this.x,m=this.z;if(c>.002){let t=e*this.speed/c,n=Math.ceil(e*this.speed/.038)||1;for(let e=0;e<n;e++)this.slide(this.x+(s*l-o*u)*t/n,this.z-(o*l+s*u)*t/n)}let h=Math.hypot(this.x-p,this.z-m),g=Dt(this.x,this.z);this.distance+=h,this.cycle+=Math.PI*h/d,this.distance>this.nextStep&&(this.nextStep=this.distance+d,this.strides++,this.sound.step(g,i,a));let _=this.settings.sway&&!this.zoom;this.sway=wt(this.sway,_?Math.min(1,h/Math.max(.001,e)):0,12,e);let v=Math.sin(this.cycle)*.013*this.sway,ee=Math.cos(this.cycle*2)*.014*this.sway;this.height=wt(this.height,a?1.028:1.542,10.8,e);let te=_?Math.exp(-n*n)*Math.sin(t*78.55):0;this.eye.position.set(this.x+l*v,g+this.height+ee+(_?.0035*Math.sin(t*2.1):0)+te*.0034,this.z-u*v),this.eye.rotation.set(this.pitch+te*92e-5,this.yaw,-v*.32,`YXZ`),this.eye.fov=wt(this.eye.fov,this.settings.fov*(this.zoom?.5:1),13,e),this.eye.updateProjectionMatrix(),this.beam.slerp(this.eye.quaternion,1-Math.exp(-e*15)),this.strength=wt(this.strength,+!!this.torch,41,e)}},F=e=>document.getElementById(e),kt=document.body,I=F(`world`),At=matchMedia(`(any-pointer: coarse)`).matches,jt=new URLSearchParams(location.search).get(`start`)===`stairs`,L=matchMedia(`(prefers-reduced-motion: reduce)`).matches,R={vol:72,sens:100,fov:68,exp:100,detail:At?.8:1,sway:!L,steady:L,mute:!1,subtitles:!0},Mt=`kowloon-alley-options-v1`;try{let e=JSON.parse(localStorage.getItem(Mt)||`{}`);for(let t of Object.keys(R))typeof e[t]==typeof R[t]&&Object.assign(R,{[t]:e[t]})}catch{}var z=new Ct,B,V,H,U,W=`loading`,G=``,K=2,Nt=0,q=18,Pt=!1,Ft=-100,J=0,It=0,Y=!1,Lt=`help`,Rt,zt,Bt=-100,Vt=!1,X=!1,Z=!1,Ht=0,Ut=0,Wt=0,Gt=0,Kt=0,qt=F(`prompt`).querySelector(`span`),Jt=F(`stick`).querySelector(`i`),Yt=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ControlLeft`,`ControlRight`,`KeyC`,`ShiftLeft`,`ShiftRight`,`KeyF`,`KeyE`]);function Xt(e){W=e,kt.dataset.state=e,F(`front`).inert=e===`playing`||e===`loading`||e===`error`||!!G,F(`tools`).inert=e===`playing`||e===`loading`||!!G}function Zt(e,t=3.15,n=!1){Y=n,Lt=e,F(`help`).textContent=O(e),It=K+t,F(`help`).classList.add(`show`)}function Q(){let e=R.mute||R.vol===0;F(`mute`).classList.toggle(`active`,e);for(let[t,n]of[[`full`,document.fullscreenElement?`small`:`full`],[`mute`,e?`unmute`:`mute`]])F(t).title=O(n),F(t).setAttribute(`aria-label`,O(n));F(`go`).querySelector(`span`).textContent=O(W===`pause`?`resume`:`start`),F(`help`).textContent=O(Lt),Rt=void 0,zt=void 0}function $(){try{localStorage.setItem(Mt,JSON.stringify(R))}catch{}Q(),B.reducedFlicker=R.steady,z.setVolume(R.vol/100,R.mute),B.quality!==R.detail&&(B.quality=R.detail,B.resize())}function Qt(){for(let e of[`vol`,`sens`,`exp`,`fov`]){let t=F(e);t.value=String(R[e]);let n=()=>{R[e]=t.valueAsNumber,F(e+`Text`).textContent=t.value+(e===`fov`?`°`:`%`)};n(),t.oninput=()=>{n(),e===`vol`&&(R.mute=!1),$()}}for(let e of[`sway`,`steady`,`subtitles`]){let t=F(e);t.checked=R[e],t.onchange=()=>{R[e]=t.checked,$()}}let e=F(`detail`);e.value=String(R.detail),e.value||=`1`,R.detail=Number(e.value),e.onchange=()=>{R.detail=Number(e.value),$()},F(`mute`).onclick=()=>{if(R.vol)R.mute=!R.mute;else{let e=F(`vol`);e.value=`72`,e.dispatchEvent(new Event(`input`))}$()},$()}function $t(e=``){let t=G;G=e,kt.classList.toggle(`sub`,!!e),F(`panel`).hidden=!e,F(`front`).inert=!!e,F(`tools`).inert=!!e;for(let t of[`instructions`,`settings`])F(t).hidden=t!==e;e?(F(`panel`).scrollTop=0,F(`close`).focus({preventScroll:!0})):t&&F(t===`instructions`?`guide`:`options`).focus({preventScroll:!0})}function en(){W===`playing`&&(Xt(`pause`),Q(),z.pause(),V.stop(),Z=!1,Jt.style.translate=``,document.pointerLockElement&&document.exitPointerLock())}function tn(){Xt(`title`),Q(),H=new Ue(B.market.pose,z),B.landing.pose=Me(),U=new je(B.landing.pose,z),F(`speech`).classList.remove(`show`),F(`help`).classList.remove(`show`,`reading`),It=0,Y=!1,z.reset(),V.reset(),K=2,q=18,Pt=!1,Ft=-100,J=0,B.visitor=-10,B.fly=10,B.channel=1,B.cut=0,Vt=!1,Bt=-100,F(`prompt`).classList.remove(`show`)}function nn(){W===`playing`&&!X&&Zt(`drag`,5.9)}function rn(){let e=W===`title`;if((e||W===`pause`)&&(e&&(B.eye.position.set(.026,jt?3.52:1.542,jt?-32.56:.247),Object.assign(B.landing.pose,Me()),V.reset(jt),jt&&(Pt=!0),q=K+1e5),Xt(`playing`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),z.resume(),e&&Zt(At?`touch`:`help`,5.75),!At)){if(I.requestPointerLock)try{I.requestPointerLock()?.catch(nn)}catch{nn()}else nn()}}function an(e){if(!(e===`landing`&&U.opening)){if(e===`fan`&&!B.landing.pose.fanOn)return`fanStart`;if(!(e===`lastDoor`&&U.answered))return H.prompt(e,B.eye.position.z)}}function on(){if(W!==`playing`||J>K)return;let e=V.target();if(!e||!an(e.id))return;let t=e.id;Y&&(It=0),J=K+.138;let n=-B.eye.position.z;if((t===`tv`||t===`upTv`)&&(B.channel=z.tune(t===`upTv`),H.retune(K)),(t===`pipe`||t===`tv`||t===`upTv`||t===`cord`||t===`bell`||t===`fan`)&&U.touch(t,K,n,B.channel),t===`pipe`)n<30&&z.knockPipe(K);else if(t===`directory`||t===`memo`)Zt(t===`directory`?`directoryText`:`memoText`,4.64,!0),J=K+.577;else if(t===`bell`||t===`fan`||t===`upTv`||t===`tv`)J=K+(t===`tv`?.18:.578);else if(t===`flat`||t===`landing`||t===`unit`||t===`lastDoor`)z.knockDoor(e.position),t===`landing`?(U.knock(K),Ft=K,Vt=!0):t===`lastDoor`?U.knockLast(K):U.door(e.position,K),J=K+(t===`landing`?2.686:1.1);else{let e=H.act(t,K);J=K+(t===`curtain`?.743:.512),e&&Zt(e,t===`notice`||t===`note`?4.58:2.786,!0)}}function sn(){let e=V.target(),t=e&&an(e.id);t!==Rt&&(Rt=t,qt.textContent=t?O(t):``);let n=K<It,r=n&&Y,i=R.subtitles?H.caption:void 0,a=R.subtitles?U.caption:void 0,o=i??a?.id,s=i?k[i].speaker:a?.speaker,c=o?s+`-`+o:void 0;c!==zt&&(zt=c,F(`speaker`).textContent=s?O(s):``,F(`line`).textContent=o?o in S?Fe(S[o].lines):O(o):``),F(`speech`).classList.toggle(`show`,!!o),F(`prompt`).classList.toggle(`show`,!!t&&J<K&&!r),F(`help`).classList.toggle(`reading`,r),F(`help`).classList.toggle(`show`,n&&(Y||!o&&!t))}function cn(){Qt(),F(`go`).onclick=rn,F(`leave`).onclick=tn,F(`guide`).onclick=()=>$t(`instructions`),F(`options`).onclick=()=>$t(`settings`),F(`close`).onclick=()=>$t(),F(`prompt`).onclick=on,F(`pauseTouch`).onclick=en,F(`torchTouch`).onclick=()=>V.toggle(),document.fullscreenEnabled||(F(`full`).hidden=!0),F(`full`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{F(`full`).hidden=!0}},document.addEventListener(`fullscreenchange`,()=>{F(`full`).classList.toggle(`active`,!!document.fullscreenElement),Q(),B.resize()}),window.addEventListener(`resize`,()=>B.resize()),document.addEventListener(`pointerlockchange`,()=>{let e=X;X=document.pointerLockElement===I,kt.classList.toggle(`locked`,X),e&&!X&&en()}),document.addEventListener(`pointerlockerror`,nn),document.addEventListener(`visibilitychange`,()=>{document.hidden&&en()}),window.addEventListener(`blur`,en),document.addEventListener(`keydown`,e=>{let t=e.code;t===`Escape`?G?$t():W===`playing`&&en():W===`playing`?!Yt.has(t)||e.metaKey||e.altKey||(e.preventDefault(),e.repeat||(V.held.add(t),t===`KeyF`&&V.toggle(),t===`KeyE`&&on())):!G&&t===`Enter`&&!e.repeat&&document.activeElement===kt&&rn()}),document.addEventListener(`keyup`,e=>V.held.delete(e.code)),document.addEventListener(`mousemove`,e=>{if(W===`playing`&&(X||Z)){let{movementX:t,movementY:n}=e;if(Math.abs(t)>620||Math.abs(n)>620)return;Ht+=Math.abs(t)+Math.abs(n),V.look(t,n)}else W===`title`&&(Ut=e.clientX/innerWidth-.5,Wt=e.clientY/innerHeight-.5)}),I.addEventListener(`contextmenu`,e=>e.preventDefault()),I.addEventListener(`mousedown`,e=>{W===`playing`&&(e.button===0&&(X?on():(Z=!0,Ht=0)),e.button===2&&(V.zoom=!0))}),window.addEventListener(`mouseup`,e=>{e.button===0&&Z&&(Ht<4&&on(),Z=!1),e.button===2&&(V.zoom=!1)});let e=-1,t=-1,n=0,r=0,i=0,a=0;I.addEventListener(`pointerdown`,o=>{o.pointerType!==`mouse`&&W===`playing`&&(I.setPointerCapture(o.pointerId),o.clientX<innerWidth*.43&&e<0?(e=o.pointerId,i=o.clientX,a=o.clientY,F(`stick`).style.left=i+`px`,F(`stick`).style.bottom=innerHeight-a+`px`):(t=o.pointerId,n=o.clientX,r=o.clientY))}),I.addEventListener(`pointermove`,o=>{if(W===`playing`){if(e===o.pointerId){let e=o.clientX-i,t=o.clientY-a,n=Math.max(41,Math.hypot(e,t));V.movingX=e/n,V.movingY=-t/n,Jt.style.translate=e*32/n+`px `+t*32/n+`px`}t===o.pointerId&&(V.look((o.clientX-n)*2.18,(o.clientY-r)*2.18),n=o.clientX,r=o.clientY)}}),I.addEventListener(`lostpointercapture`,n=>{e===n.pointerId&&(e=-1,V.movingX=V.movingY=0,Jt.style.translate=``,F(`stick`).style.left=F(`stick`).style.bottom=``),t===n.pointerId&&(t=-1)})}function ln(e){if(W===`error`||(requestAnimationFrame(ln),document.hidden)||W!==`playing`&&e-Nt<(W===`pause`?96:31))return;let t=Math.min(.065,(e-Nt)/1e3);if(Nt=e,W===`title`){K+=t,Gt+=(Ut-Gt)*t*2.2,Kt+=(Wt-Kt)*t*2.2;let e=L?0:Math.sin(K*.217),n=innerWidth/innerHeight,r=n<=1,i=Math.min(1,Math.max(0,(n-1.3)/.65));B.eye.position.set(r?-.265:-.117+.026*e,(r?3.101:3.324)+.006*e,r?-35.715:-36.09-.38*i),B.eye.rotation.set((r?-.014:-.116)-(L?0:Kt*.035),(r?-.163:.158+.116*i)-.011*e-(L?0:Gt*.044),-.003,`YXZ`),B.landing.pose.gate=1,B.landing.pose.rotation=K*11.27,B.landing.pose.red=1,B.landing.pose.visitor=-2,B.eye.fov=r?85:Math.max(63,Math.min(82,2*Math.atan(1.08/n)*180/Math.PI)),B.eye.updateProjectionMatrix()}else if(W===`playing`){K+=t,!Pt&&B.eye.position.z<-24.77&&(q=K+(V.held.has(`ShiftLeft`)||V.held.has(`ShiftRight`)?1.42:2.42),Pt=!0),K-q>19&&(q=K+45),B.fly=Math.max(-20,K-q),V.update(t,K,B.fly);let{x:e,z:n}=B.eye.position;H.tick(K,t,e,n,B.channel),V.passageOpen=H.passageOpen,U.tick(K,t,e,B.eye.position.y,n,V.strides,!!H.caption,H.running,B.channel),V.upstairsOpen=U.passable,z.tick(B.eye,K,B.fly,B.market.pose.flow,B.market.pose.open),sn();let r=K-Ft;Vt&&r>2.65&&Math.cos(B.eye.rotation.y)<-.36&&(Vt=!1,Bt=K,z.relay()),B.cut=K-Bt<13?K-Bt:0,B.visitor=r<2.92?Math.max(-2,Math.min(-.142,(r-1.69)*.993))+Math.max(0,r-2.21)*2.12:-10}B.draw(K,V.strength,R.exp/100*(W===`title`?.89:1),V.beam)}function un(e){console.error(e),Xt(`error`),F(`error`).hidden=!1,F(`tools`).inert=!1,z.pause()}async function dn(){B=new vt(I),I.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),un(`WebGL context lost`)}),await B.init(e=>{document.documentElement.style.setProperty(`--progress`,Math.round(e*100)+`%`),F(`percent`).textContent=Math.round(e*100)+`%`,e>.8&&(F(`loadTitle`).textContent=O(`warm`))}),V=new Ot(B.eye,R,B.layout.solids,z),cn(),tn(),ln(performance.now())}Ve(Q),dn().catch(un);