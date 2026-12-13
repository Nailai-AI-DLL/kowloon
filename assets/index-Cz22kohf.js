import{$ as e,C as t,D as n,E as r,G as i,I as a,Kt as o,L as s,M as c,N as l,Q as u,Qt as d,S as f,Sn as p,U as m,V as h,W as g,a as _,bn as ee,c as te,en as ne,h as v,i as re,in as ie,it as ae,k as oe,mn as se,nn as ce,nt as le,o as y,on as ue,r as de,rt as fe,tn as b,tt as pe,u as me,un as he,vn as ge,x as _e,yn as x}from"./geometry-BiRC3bxE.js";import{t as ve}from"./webgl-dzy-USGc.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var ye=[[`zh-Hant`,`繁體中文`],[`en`,`English`],[`zh-Hans`,`简体中文`],[`ja`,`日本語`],[`ko`,`한국어`]],be={world:[`九龍寨城第一人稱場景`,`Kowloon Walled City in first person`,`九龙寨城第一人称场景`,`九龍城砦の一人称視点`,`구룡성채 1인칭 시점`],loading:[`載入街景`,`Loading the streets`,`载入街景`,`街並みを読み込んでいます`,`거리 불러오는 중`],warm:[`點亮街燈`,`Lighting the alley`,`点亮街灯`,`路地に明かりを灯しています`,`골목에 불을 켜는 중`],menu:[`主選單`,`Main menu`,`主菜单`,`メインメニュー`,`메인 메뉴`],start:[`進入寨城`,`Enter Kowloon`,`进入寨城`,`城砦に入る`,`성채로 들어가기`],resume:[`繼續探索`,`Resume`,`继续探索`,`探索を再開`,`계속하기`],guide:[`操作說明`,`Controls`,`操作说明`,`操作方法`,`조작법`],settings:[`遊戲設定`,`Settings`,`游戏设置`,`ゲーム設定`,`게임 설정`],title:[`返回主選單`,`Main menu`,`返回主菜单`,`メインメニューへ`,`메인 메뉴로`],back:[`返回`,`Back`,`返回`,`戻る`,`뒤로`],move:[`行走`,`Move`,`移动`,`移動`,`이동`],look:[`環顧四周`,`Look around`,`环顾四周`,`視点移動`,`둘러보기`],mouse:[`移動滑鼠`,`Move mouse`,`移动鼠标`,`マウスを動かす`,`마우스 이동`],run:[`快步`,`Walk faster`,`快走`,`早歩き`,`빠르게 걷기`],crouch:[`蹲下`,`Crouch`,`蹲下`,`しゃがむ`,`웅크리기`],or:[`或`,`or`,`或`,`または`,`또는`],torch:[`手電筒`,`Flashlight`,`手电筒`,`懐中電灯`,`손전등`],use:[`靠近互動`,`Interact`,`靠近互动`,`調べる・使う`,`상호작용`],leftClick:[`滑鼠左鍵`,`Left click`,`鼠标左键`,`左クリック`,`왼쪽 클릭`],zoom:[`仔細看`,`Look closer`,`仔细看`,`よく見る`,`가까이 보기`],rightClick:[`按住滑鼠右鍵`,`Hold right click`,`按住鼠标右键`,`右クリック長押し`,`오른쪽 버튼 길게 누르기`],pause:[`暫停`,`Pause`,`暂停`,`一時停止`,`일시 정지`],touchInstructions:[`左側滑動行走，右側滑動環顧。輕觸畫面中央的提示互動。右上角可開關手電筒或暫停。`,`Drag on the left to move and on the right to look around. Tap a prompt to interact. The flashlight and pause buttons are at the top right.`,`左侧滑动行走，右侧滑动环顾。轻触画面中央的提示互动。右上角可开关手电筒或暂停。`,`左側をスワイプして移動、右側で視点を操作します。画面中央の表示をタップして調べます。右上のボタンで懐中電灯の切り替えと一時停止ができます。`,`왼쪽을 밀어 이동하고 오른쪽을 밀어 둘러보세요. 화면 중앙의 문구를 누르면 상호작용할 수 있습니다. 손전등과 일시 정지 버튼은 오른쪽 위에 있습니다.`],guideText:[`龍津路今晚停水。沿著紅光走到榮記，聽聽還有哪裡在流水。肉檔左邊的小巷通往天井。`,`The water is off on Lung Chun Road tonight. Follow the red glow to Wing Kee. Can you still hear running water? The alley on the left leads to the lightwell.`,`龙津路今晚停水。沿着红光走到荣记，听听哪里还有流水声。肉铺左边的小巷通往天井。`,`今夜、龍津路は断水だ。赤い光を頼りに榮記の肉屋へ。まだ水音が聞こえないか。左の路地は吹き抜けに続いている。`,`오늘 밤 룽춘로는 단수다. 붉은 불빛을 따라 윙키 정육점으로 가 보자. 아직도 물소리가 들린다. 가게 왼쪽 골목은 안뜰로 이어진다.`],language:[`介面與字幕語言`,`Interface & subtitles`,`界面和字幕语言`,`表示・字幕言語`,`화면 및 자막 언어`],vol:[`音量`,`Volume`,`环境音量`,`音量`,`음량`],sens:[`視角靈敏度`,`Look sensitivity`,`视角灵敏度`,`視点感度`,`시점 감도`],fov:[`視野角度`,`Field of view`,`视野角度`,`視野角`,`시야각`],exp:[`畫面亮度`,`Brightness`,`画面亮度`,`明るさ`,`밝기`],detail:[`渲染精度`,`Graphics`,`画质`,`画質`,`그래픽`],low:[`效能優先`,`Performance`,`性能优先`,`速度優先`,`성능 우선`],medium:[`平衡`,`Balanced`,`均衡`,`バランス`,`균형`],high:[`高畫質`,`High`,`高画质`,`高画質`,`고화질`],captions:[`對話字幕`,`Dialogue subtitles`,`对话字幕`,`会話の字幕`,`대화 자막`],sway:[`走路晃動`,`Camera bob`,`走路晃动`,`歩行時の揺れ`,`걸을 때 화면 흔들림`],steady:[`減少閃爍`,`Reduce flicker`,`减少闪烁`,`点滅を抑える`,`깜빡임 줄이기`],ear:[`建議佩戴耳機`,`Headphones recommended`,`建议佩戴耳机`,`ヘッドホン推奨`,`헤드폰 착용 권장`],mute:[`靜音`,`Mute`,`静音`,`ミュート`,`음소거`],unmute:[`開啟聲音`,`Unmute`,`开启声音`,`ミュート解除`,`음소거 해제`],full:[`全螢幕`,`Full screen`,`全屏`,`全画面表示`,`전체 화면`],small:[`離開全螢幕`,`Exit full screen`,`退出全屏`,`全画面を終了`,`전체 화면 종료`],error:[`未能進入寨城`,`Couldn’t enter Kowloon`,`未能进入寨城`,`城砦に入れませんでした`,`성채에 들어갈 수 없습니다`],errorText:[`請重新載入，或改用支援 WebGL 2 並啟用硬體加速的瀏覽器。`,`Reload or open this page in a browser with WebGL 2 and hardware acceleration enabled.`,`请重新载入，或换用支持 WebGL 2 并开启硬件加速的浏览器。`,`再読み込みするか、WebGL 2 とハードウェアアクセラレーションが有効なブラウザーで開いてください。`,`페이지를 새로고침하거나 WebGL 2와 하드웨어 가속을 지원하는 브라우저에서 열어 주세요.`],retry:[`重新載入`,`Reload`,`重新载入`,`再読み込み`,`다시 불러오기`],help:[`WASD 移動　·　滑鼠環顧　·　F 手電筒　·　E 互動　·　Esc 暫停`,`WASD Move   ·   Mouse Look   ·   F Flashlight   ·   E Interact   ·   Esc Pause`,`WASD 移动　·　鼠标环顾　·　F 手电筒　·　E 互动　·　Esc 暂停`,`WASD 移動　·　マウス 視点　·　F 懐中電灯　·　E 調べる　·　Esc 一時停止`,`WASD 이동　·　마우스 시점　·　F 손전등　·　E 상호작용　·　Esc 일시 정지`],drag:[`按住滑鼠左鍵拖曳環顧　·　WASD 移動　·　F 手電筒　·　E 互動　·　Esc 暫停`,`Drag to look around   ·   WASD Move   ·   F Flashlight   ·   E Interact   ·   Esc Pause`,`按住鼠标左键拖动环顾　·　WASD 移动　·　F 手电筒　·　E 互动　·　Esc 暂停`,`左ドラッグで視点移動　·　WASD 移動　·　F 懐中電灯　·　E 調べる　·　Esc 一時停止`,`왼쪽 버튼 드래그로 둘러보기　·　WASD 이동　·　F 손전등　·　E 상호작용　·　Esc 일시 정지`],touch:[`左側滑動行走　·　右側滑動環顧`,`Drag on the left to move  ·  Drag on the right to look`,`左侧滑动行走　·　右侧滑动环顾`,`左側で移動　·　右側で視点操作`,`왼쪽 화면을 밀어 이동　·　오른쪽을 밀어 둘러보기`],tv:[`電視轉台`,`Change channel`,`电视换台`,`チャンネルを変える`,`채널 바꾸기`],pipe:[`敲水喉`,`Tap the pipe`,`敲水管`,`水道管を叩く`,`수도관 두드리기`],notice:[`查看停水通告`,`Read water notice`,`查看停水通知`,`断水のお知らせを読む`,`단수 안내문 읽기`],clinic:[`查看休診牌`,`Read clinic sign`,`查看休诊牌`,`休診の札を見る`,`휴진 안내 보기`],knock:[`敲鐵閘`,`Knock on the gate`,`敲铁门`,`鉄格子を叩く`,`철문 두드리기`],tap:[`閂水喉`,`Turn off the tap`,`关水龙头`,`蛇口を閉める`,`수도꼭지 잠그기`],checkTap:[`試開水喉`,`Try the tap`,`试开水龙头`,`蛇口をひねる`,`수도꼭지 돌리기`],lightsOut:[`拉繩熄燈`,`Pull cord to turn lights off`,`拉绳关灯`,`ひもを引いて消す`,`끈을 당겨 불 끄기`],lightsOn:[`拉繩開燈`,`Pull cord to turn lights on`,`拉绳开灯`,`ひもを引いて点ける`,`끈을 당겨 불 켜기`],scale:[`輕按磅盤`,`Press the scale`,`轻按秤盘`,`はかりの皿を押す`,`저울 접시 누르기`],curtain:[`撥開膠簾`,`Part the curtain`,`掀开胶帘`,`ビニールのれんを開ける`,`비닐 커튼 걷기`],shut:[`放下膠簾`,`Close the curtain`,`放下胶帘`,`のれんを閉じる`,`커튼 내리기`],note:[`查看收檔字條`,`Read closing note`,`查看收摊字条`,`店じまいのメモを読む`,`마감 쪽지 읽기`],radio:[`重聽廣播`,`Replay announcement`,`重听广播`,`放送をもう一度聞く`,`방송 다시 듣기`],date:[`翻看日曆`,`Check the calendar`,`查看日历`,`カレンダーを見る`,`달력 확인하기`],dry:[`一滴水也沒有。`,`Not a drop.`,`一滴水也没有。`,`一滴も出ない。`,`한 방울도 안 나온다.`],noticeText:[`三月十四日　晚上七時起停水，直至另行通知。`,`14 March • Water supply suspended from 7 pm until further notice.`,`三月十四日　晚上七点起停水，直至另行通知。`,`3月14日　午後7時より断水。復旧時刻は未定。`,`3월 14일 오후 7시부터 별도 공지가 있을 때까지 단수.`],clinicText:[`今日休診`,`Closed today.`,`今日休诊`,`本日休診`,`오늘 휴진`],noteText:[`收檔前，記住閂水喉，熄埋盞燈。`,`Before closing, turn off the tap and the lights.`,`收摊前记得关水龙头，还要关灯。`,`店じまいの前に水を止めて、明かりも消すこと。`,`가게 문 닫기 전에 수도꼭지 잠그고 불 끄는 거 잊지 말 것.`],dateText:[`一九八九年三月十四日　星期二`,`Tuesday, 14 March 1989`,`一九八九年三月十四日　星期二`,`1989年3月14日　火曜日`,`1989년 3월 14일 화요일`],television:[`士多電視`,`Shop TV`,`小卖部电视`,`雑貨店のテレビ`,`잡화점 TV`],speaker:[`街坊廣播`,`Local announcement`,`街坊广播`,`町内放送`,`동네 방송`],behind:[`膠簾後的聲音`,`Voice behind the curtain`,`胶帘后的声音`,`のれんの奥の声`,`커튼 너머 목소리`],stranger:[`陌生男人`,`A man’s voice`,`陌生男人`,`見知らぬ男の声`,`낯선 남자`],clock:[`而家係晚上七點鐘。以下係本港天氣預報。`,`It’s seven o’clock. Here’s the Hong Kong weather forecast.`,`现在是晚上七点。以下是香港天气预报。`,`午後7時です。香港の天気予報をお伝えします。`,`지금은 저녁 7시입니다. 홍콩 일기예보입니다.`],rain:[`今晚大致多雲，有幾陣驟雨，局部地區有雷暴。`,`Mostly cloudy tonight, with showers and isolated thunderstorms.`,`今晚大致多云，有几阵骤雨，局部地区有雷暴。`,`今夜は曇りがちで、にわか雨や局地的な雷雨があるでしょう。`,`오늘 밤은 대체로 흐리고 곳곳에 소나기와 뇌우가 있겠습니다.`],mist:[`聽日朝早有薄霧，稍後會有陽光。`,`Mist tomorrow morning, clearing to sunshine later.`,`明天早上有薄雾，稍后会有阳光。`,`明朝は薄い霧が出ますが、のちに晴れる見込みです。`,`내일 아침엔 옅은 안개가 끼고 이후 맑아지겠습니다.`],announcement:[`各位街坊請留意，今晚七點開始停水。`,`Attention, residents. The water goes off at seven tonight.`,`各位街坊请注意，今晚七点开始停水。`,`住民の皆様へ。今夜7時から断水となります。`,`주민 여러분께 알립니다. 오늘 저녁 7시부터 단수됩니다.`],request:[`有冇人喺度呀？幫我閂埋個水喉吖。`,`Anyone there? Would you shut off the tap for me?`,`有人在吗？帮我把水龙头关了吧。`,`誰かいるかい？　そこの水、止めてくれないか。`,`거기 누구 있어요? 수도꼭지 좀 잠가 줘요.`],thanks:[`唔該晒。`,`Thanks.`,`多谢了。`,`ありがとよ。`,`고마워요.`],lights:[`走嗰陣，幫我熄埋盞燈吖。`,`Turn out the lights on your way out, would you?`,`走的时候，帮我把灯也关了吧。`,`帰りに、明かりも消しといてくれよ。`,`갈 때 불도 좀 꺼 줘요.`]},xe=`kowloon-language`;function Se(e){let t=e.trim().toLowerCase().replaceAll(`_`,`-`).split(`-`);switch(t[0]){case`en`:case`ja`:case`ko`:return t[0];case`yue`:return`zh-Hant`;case`zh`:return t.includes(`hant`)?`zh-Hant`:t.includes(`hans`)?`zh-Hans`:t.some(e=>[`hk`,`tw`,`mo`].includes(e))?`zh-Hant`:`zh-Hans`}}function Ce(e,t,n){for(let r of[e,t,...n]){let e=r&&Se(r);if(e)return e}return`en`}var we=0,S=e=>be[e][we];function Te(e){let t=Array.from(document.querySelectorAll(`select[data-language]`)),n=new URL(location.href),r=null;try{r=localStorage.getItem(xe)}catch{}function i(r,i=!1){we=ye.findIndex(([e])=>e===r),document.documentElement.lang=r===`zh-Hant`?`zh-Hant-HK`:r;for(let e of t)e.value=r;if(document.getElementById(`langName`).textContent=ye[we][1],document.querySelectorAll(`[data-text]`).forEach(e=>e.textContent=S(e.dataset.text)),document.querySelectorAll(`[data-label]`).forEach(e=>{let t=S(e.dataset.label);e.setAttribute(`aria-label`,t),(e.tagName===`BUTTON`||e.tagName===`SELECT`)&&(e.title=t)}),i){try{localStorage.setItem(xe,r)}catch{}n.searchParams.has(`lang`)&&location.protocol.startsWith(`http`)&&(n.searchParams.set(`lang`,r),history.replaceState(null,``,n))}e()}for(let e of t){for(let[t,n]of ye){let r=new Option(n,t);r.lang=t,e.add(r)}e.onchange=()=>i(e.value,!0)}i(Ce(n.searchParams.get(`lang`),r,navigator.languages||[navigator.language]))}var C={tap:[1.286,1.205,-15.772],water:[1.28,1.062,-15.553],cord:[1.833,1.568,-15.696],scale:[-.61,1.114,-15.636],curtain:[1.855,1.389,-18.315],voice:[1.366,1.58,-18.956],radio:[.036,1.407,-17.982],fan:[-.608,2.018,-17.735],bigLamp:[-.12,2.695,-15.353],littleLamp:[1.247,2.699,-15.436],exit:[0,1.47,-20.3]},Ee=[-.58,-.237,.11,.459],De=-15.964,Oe=2.044,ke=1.256,Ae=[-3.467,2.976],w={clock:{speaker:`television`,url:`clock`,duration:3.92},rain:{speaker:`television`,url:`rain`,duration:4.24},mist:{speaker:`television`,url:`mist`,duration:2.96},announcement:{speaker:`speaker`,url:`notice`,duration:3.84},request:{speaker:`behind`,url:`request`,duration:3.46},thanks:{speaker:`behind`,url:`thanks`,duration:2.62},lights:{speaker:`stranger`,url:`lights`,duration:3.04}},je=[`clock`,`rain`,`mist`],T=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Me=class{pose;audio;nextTV=0;bulletin=0;broadcast=!1;arrived;asked=!1;thanked=!1;lastRequest=!1;closed=-1e5;pressed=-1e5;switched=-1e5;lit=!0;relit=!1;parted=!1;until=0;voice;constructor(e,t){this.pose=e,this.audio=t,Object.assign(this.pose,{power:1,flow:1,needle:0,open:0,pull:0,glimpse:0})}get passageOpen(){return this.pose.open>.65}get running(){return this.closed<0}get caption(){return this.voice}get powered(){return this.lit}speak(e,t){this.voice=e,this.until=t+w[e].duration,this.audio.say(e)}cancel(){this.audio.quiet(),this.voice=void 0,this.until=0}retune(e){this.voice&&w[this.voice].speaker===`television`&&this.cancel(),this.nextTV=e+.35,this.bulletin=0}prompt(e,t){switch(e){case`tap`:return this.running?`tap`:`checkTap`;case`cord`:return this.lit?`lightsOut`:`lightsOn`;case`curtain`:return this.parted?Math.abs(C.curtain[2]-t)<.53?void 0:`shut`:`curtain`;case`flat`:case`landing`:return`knock`;default:return e}}pull(e,t=!1){this.lit=!this.lit,this.switched=e,this.audio.effect(t?`reignite`:`switch`)}act(e,t){switch(e){case`tap`:if(!this.running)return this.audio.effect(`dry`),`dry`;this.closed=t,this.asked=!0,this.audio.effect(`stop`),this.voice&&this.cancel();break;case`scale`:this.pressed=t,this.audio.effect(`scale`);break;case`cord`:this.pull(t);break;case`curtain`:this.parted=!this.parted,this.audio.effect(`strip`);break;case`radio`:this.audio.effect(`tune`),this.broadcast=!0,this.speak(`announcement`,t);break;case`date`:return`dateText`;case`note`:return`noteText`;case`notice`:return`noticeText`;case`clinic`:return`clinicText`}}tick(e,t,n,r,i){let a=-r,o=e-this.closed;this.voice&&e>=this.until&&(this.voice=void 0);let s=a>1.83&&a<8.481,c=a>=12.4&&a<18.467&&n>-1.42;this.voice&&w[this.voice].speaker===`television`&&(!s||i!==1)&&this.cancel(),i===1&&s&&!this.voice&&e>=this.nextTV&&(this.speak(je[this.bulletin],e),this.bulletin=(this.bulletin+1)%je.length,this.nextTV=this.until+(this.bulletin===0?6.44:.366)),!this.broadcast&&a>9.287&&a<15.2&&this.running&&(this.speak(`announcement`,e),this.broadcast=!0),c&&(this.arrived??=e),!this.asked&&c&&!this.voice&&this.arrived!==void 0&&e-this.arrived>5.663&&(this.asked=!0,this.speak(`request`,e)),!this.running&&!this.thanked&&o>=1.31&&(this.thanked=!0,this.speak(`thanks`,e)),!this.running&&this.thanked&&!this.lastRequest&&o>4.872&&!this.voice&&(this.lastRequest=!0,this.lit&&a>10&&a<20.45&&this.speak(`lights`,e)),(a>19.984||a<10.71||n<-1.47&&a>16.794)&&!this.lit&&!this.relit&&e-this.switched>2.172&&(this.relit=!0,this.pull(e,!0));let l=e-this.switched,u=e-this.pressed;this.pose.power=this.lit?T(.062,.235,l):1-T(.049,.113,l),this.pose.pull=T(0,.09,l)*(1-T(.09,.362,l)),this.pose.flow=this.running?1:1-T(.07,.415,o),this.pose.open+=(+!!this.parted-this.pose.open)*(1-Math.exp(-8.731*t)),this.pose.needle=.822*T(0,.162,u)*(1-T(.196,.644,u))+(u>.53?.068*Math.exp(-4.4*(u-.53))*Math.sin(23*(u-.53)):0),this.pose.glimpse=this.running||this.parted?0:T(.12,.883,o)*(1-T(2.537,3.931,o))}};function Ne(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new y;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Pe(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Pe(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Pe(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Fe(){return{power:1,flow:1,needle:0,open:0,pull:0,glimpse:0}}var Ie=`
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
`,Le=`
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
`,Re=`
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
`,ze=`
  varying vec2 vUv;
  uniform float t,flow,power,torch;
  void main(){
    float beam=pow(.5+.5*sin(vUv.x*24.+sin(vUv.y*32.+t*31.)),4.);
    float sheen=.3+.38*sin(vUv.y*66.+t*53.)+.28*sin(vUv.y*84.+t*63.);
    gl_FragColor=vec4(vec3(.131,.216,.245)*(beam+.23)+vec3(1.,.548,.218)*power*(beam+.251*sheen)+vec3(torch*.23),flow*.641);
  }
`,Be=`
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
`,Ve=class{pose=Fe();screen;focus=new x(...C.curtain);curtainBox=new de(new x(1.1,0,-18.5),new x(2.59,2.25,-18.112));visible=new oe;glass;group=new c;stream;flies;waterDrops;items=new Map;u={backdrop:{value:null},stain:{value:null},size:{value:new ge},t:{value:0},open:{value:0},flow:{value:1},power:{value:1},torch:{value:0},glimpse:{value:0}};shift=new m;quat=new ae;pivot=new x;euler=new t;transform=new m;unit=new x(1,1,1);constructor(e,t){this.screen=new p(1,1,{type:t,generateMipmaps:!0,minFilter:s}),this.u.backdrop.value=this.screen.texture;let r=[];for(let e=0;e<10;e++){let t=e-4.5,i=2.143-.013*Math.sin(e*1.8),a=new pe(ke/10+.008,i,7,18);a.translate(C.curtain[0]+t*ke/10,2.213-i*.5,C.curtain[2]),a.setAttribute(`strip`,new n(new Float32Array(a.getAttribute(`position`).count).fill(t),1)),r.push(a)}this.glass=new g(Ne(r),new b({vertexShader:Ie,fragmentShader:Le,side:2,uniforms:this.u,transparent:!0,depthWrite:!0,forceSinglePass:!0})),this.glass.frustumCulled=!1,r.forEach(e=>e.dispose()),this.stream=new g(new v(.014,.009,.33,11,39,!0),new b({uniforms:this.u,vertexShader:Re,fragmentShader:ze,transparent:!0,depthWrite:!1})),this.stream.position.set(C.water[0],.901,C.water[2]);let i=new g(new te(.225,40),new b({uniforms:this.u,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Be}));i.position.set(1.287,.752,-15.56),i.rotation.x=-Math.PI/2;let a=(e,t,r)=>{let i=new y;i.setAttribute(`position`,new n(new Float32Array(e*3),3).setUsage(f));let a=new le(i,new fe({color:t,size:r,sizeAttenuation:!0}));return a.frustumCulled=!1,a};this.flies=a(11,1641738,.008),this.waterDrops=a(18,0xdabaaa,.005),this.group.add(this.stream,i,this.flies,this.waterDrops),e.add(this.group,this.glass),this.glass.visible=!1}assignDust(e){this.u.stain.value=e}bind(e,t){this.items.has(e)||this.items.set(e,[]),this.items.get(e).push(t)}resize(e,t){this.screen.setSize(Math.max(2,Math.floor(e*.41)),Math.max(2,Math.floor(t*.41))),this.u.size.value.set(e,t)}move(e,t,n=0,r=0,i=0,a=0){this.pivot.set(t[0],t[1]+a,t[2]),this.quat.setFromEuler(this.euler.set(n,r,i)),this.transform.compose(this.pivot,this.quat,this.unit),this.transform.multiply(this.shift.makeTranslation(-t[0],-t[1],-t[2]));let o=this.items.get(e);if(o)for(let e of o)e.matrix.copy(this.transform),e.matrixWorldNeedsUpdate=!0}update(e,t,n){if(this.glass.visible=!1,this.group.visible=n>5&&n<26,!this.group.visible)return;let{power:r,flow:i,needle:a,open:o,pull:s,glimpse:c}=this.pose;this.u.t.value=e,this.u.open.value=o,this.u.flow.value=i,this.u.power.value=r,this.u.torch.value=t,this.u.glimpse.value=c,this.stream.visible=i>.019,this.waterDrops.visible=i>.065,this.move(`bigLamp`,C.bigLamp,.024*Math.sin(3.27*e),0,.065*Math.sin(3.44*e)+.032*s),this.move(`littleLamp`,C.littleLamp,.043*Math.sin(3.41*e+.27),0,.036*Math.sin(3.64*e)+.108*s),this.move(`lever`,C.tap,0,(1-i)*2.516,0),this.move(`needle`,C.scale,0,0,-a*3.476+.01*Math.sin(e*4)),this.move(`pan`,C.scale,0,0,.02*Math.sin(e*2.36),-a*.043),this.move(`string`,[C.cord[0],2.18,C.cord[2]],.026*Math.cos(e*3.1),0,.043*Math.sin(e*3.86)-.102*s,-s*.093),this.move(`fan`,C.fan,0,0,e*-6.37+.15*Math.sin(6.271*e));for(let t=0;t<Ee.length;t++)this.move(`hang`+t,[Ee[t],Oe,De],.051*Math.sin(3.6*e+t*.53),.076*Math.sin(e*1.312+2*t),.036*Math.cos(e*4.09+t*.9));let l=this.flies.geometry.getAttribute(`position`);for(let t=0;t<l.count;t++)l.setXYZ(t,.179+.497*Math.sin(4*t+3.2*e)+.041*Math.sin(23*e+t),1.326+.205*Math.sin(2.121*e+t*2.834)+.048*Math.cos(e*15+t),-15.882+.285*Math.sin(2*e+t*7.3)+.12*Math.cos(e*4.3+t*3.11));l.needsUpdate=!0;let u=this.waterDrops.geometry.getAttribute(`position`);for(let t=0;t<u.count;t++){let n=(e*6.3+t*.141)%1;u.setXYZ(t,1.28+.095*n*Math.sin(t*3.64),.754+i*.287*n*(1-n),-15.553+.115*n*Math.cos(t*3.64))}u.needsUpdate=!0}transmit(e,t,n){!this.group.visible||n.position.distanceToSquared(this.focus)>93||(this.visible.setFromProjectionMatrix(this.transform.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),this.visible.intersectsBox(this.curtainBox)&&(e.setRenderTarget(this.screen),e.render(t,n),this.glass.visible=!0))}};async function He(e,t){let n=window.kowloonFiles?.[e];if(n)return t(n);let r=`./`+e;for(let e=0;;e++)try{return await t(e?r+`?retry=`+e:r)}catch(t){if(e>=2)throw t;await new Promise(t=>setTimeout(t,260*(e+1)**2+Math.random()*190))}}async function Ue(e,t,n){let r=e[Symbol.iterator]();await Promise.all(Array.from({length:t},async()=>{for(;;){let e=r.next();if(e.done)return;await n(e.value)}}))}var We=Math.PI;function Ge(){let e=[];function t(t,n,r){let i=t.index?t.toNonIndexed():t;i.translate(...n),i.deleteAttribute(`uv`);let a=i.getAttribute(`position`).count,o=new me(r),s=new Float32Array(3*a);for(let e=0;e<a;e++)o.toArray(s,e*3);i.setAttribute(`color`,new _(s,3)),e.push(i)}function n(e,n,r,i,a,o,s){t(new v(i,r,n-e,24).rotateZ(-We/2),[(e+n)*.5,a,o],s)}function a(e,n,i,a){let o=new ce(e.map(e=>new ge(...e)));t(new r(o,{depth:n,bevelEnabled:!1}).rotateX(-We/2),[0,i,0],a)}let o=3752518,s=2700084,c=1383969;n(-22,21,2.94,2.94,0,0,o),n(-32,-22,.53,2.94,0,0,s),t(new ie(1,24,16).scale(6.12,2.953,2.953),[21,0,0],o);for(let e of[-1,1]){a([[7.6,0],[-12.436,29*e],[-14.608,29*e],[-10,11*e],[-9,0]],.69,-1.32,o),a([[-21.6,0],[-31,10*e],[-32.6,10*e],[-28,0]],.31,.12,s);for(let[r,i]of[[-.32,9.74],[-7.541,20.443]])t(new re(3.35,1.69,.31),[r,-1.62,i*e],s),n(r-3.37,r-1.03,.717,1.471,-3.321,i*e,s),n(r-1.03,r+2.88,1.471,1.457,-3.321,i*e,o),n(r+2.88,r+2.96,1.302,1.214,-3.321,i*e,c);for(let n=0;n<2;n++)t(new re(.227,2,.227),[-4+n*20,-3.052,e*(n?.4:2.993)],s),t(new v(.692,.692,.77,14).rotateX(We/2),[-4+n*20,-4.131,e*(n?.4:2.993)],c),t(new v(.655,.655,.77,14).rotateX(We/2),[-5.42+n*20,-4.131,e*(n?.4:2.993)],c)}let l=Ne(e);for(let t of e)t.dispose();return new g(l,new i({vertexColors:!0}))}var Ke=`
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
      p.y*=1.-(k<.5?t*t:t);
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
`,qe=`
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
`,Je=class{group=new c;jet=Ge();clock={value:0};constructor(e){let t=[],r=[],i=[],a=7241,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;function s(e,n,a,s,c=o()){t.push(e,n,a),r.push(s),i.push(c)}for(let e=0;e<7;e++)s([.37,-.54,.49,-.43,.409,.693,-2.464][e],2.721,[-3.03,-6.384,-10.55,-24.048,-27.86,-14.182,-18.7][e],0,[.05,.57,.31,.02,.84,.39,.68][e]);for(let e=0;e<1280;e++)s((o()-.5)*4.312,7.202,-26.19-o()*4.152,1),s((o()-.5)*12.27,6.52,1.56+o()*7.8,1);for(let e=0;e<568;e++)s((o()-.5)*1.544,.4+o()*2.28,-o()*26.6,2);for(let e=0;e<36;e++)s(-.841+o()*.016,.444,-.583+o()*.064,3,e/36),s(.74+o()*.01,.455,-12.501+o()*.052,3,e/36);for(let[e,t,n]of[[.19,2.638,-1.14],[.16,2.549,-5.235],[.269,2.459,-9.614],[.11,2.43,-24.964],[0,3.633,-30.61],[.872,1.921,-7.511],[.217,2.534,-20.997],[.737,2.339,-18.985]])for(let r=-1;r<=1;r++)s(e+.266*r,t,n,4);for(let[e,t,n]of[[-1.03,1.935,-2.89],[.847,2.322,-1.39],[-.633,2.186,-11.8],[-1.944,2.37,-28.49],[.31,4.21,-33.247]])s(e,t,n,5);for(let[e,t,n]of[[-.843,.297,-.596],[.794,.337,-12.533],[1.68,.294,-29.91],[2.67,.294,-14.921]])s(e,t,n,6);let c=new y;c.setAttribute(`position`,new n(t,3)),c.setAttribute(`kind`,new n(r,1)),c.setAttribute(`phase`,new n(i,1));let l=new b({transparent:!0,blending:2,depthWrite:!1,uniforms:{clock:this.clock},vertexShader:Ke,fragmentShader:qe}),u=new le(c,l);u.frustumCulled=!1,this.group.add(u),e.add(this.jet,this.group)}set mainPass(e){this.group.visible=e}update(e,t){this.clock.value=e,this.jet.visible=Math.abs(t)<1.38,this.jet.position.set(t*59.4,269-t*3.7,-28.37),this.jet.rotation.set(-.096,.11,.024)}},Ye=new u(-1,1,1,-1,0,1),Xe=new class extends y{constructor(){super(),this.setAttribute(`position`,new n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new n([0,2,0,0,2,0],2))}},Ze=class{constructor(e){this._mesh=new g(Xe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ye)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Qe=`
attribute vec2 atlas;
attribute vec4 baked;
attribute vec4 tint,spill;
varying vec3 vSpill;
varying vec3 vWorld, vN;
varying vec4 vBaked,vTint;
varying vec2 vAtlas,vMap;
void main(){
  vWorld=(modelMatrix*vec4(position,1.)).xyz;
  vN=mat3(modelMatrix)*normal;
  vMap=uv;
  vAtlas=atlas;
  vBaked=baked;
  vSpill=spill.rgb;
  vTint=vec4(pow(tint.rgb,vec3(2.2)),tint.a*15.9375);
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,$e=`
uniform sampler2D uMap,uBump,uLightmap,uMarketMap,uReflection,uShadow,uGrime;
uniform float uCircuit;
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
    if(p.z<-32.9){
      float x=p.x-uVisitor,y=p.y-3.36;
      float head=length(vec2(x*1.342,y-.18));
      float body=length(vec2(x*1.62,y+.443));
      float shape=min(head-.223,body-.535);
      albedo*=mix(.045,1.,smoothstep(-.027,.046,shape));
    }
  #endif
  #ifdef CRT
    vec2 q=vec2((-p.z-5.047)/.352,(p.y-1.154)/.273);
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
    vec2 q=gl_FragCoord.xy/uSize;
    vec2 uv=vec2(q.x,1.-q.y)+texOffset*vec2(.41,1.12);
    vec3 reflected=texture2D(uReflection,uv).rgb;
    float mixAmt=(.113+.887*pow(1.-ndv,3.4))*mix(.155,.933,water);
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
`,et=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,tt=`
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
`,nt=new Set([`signs`,`paper`,`flats`,`shelves`,`street`,`roadend`,`market`,`ceramic`,`wing`]),rt=new Set([`cement`,`jade`,`stucco`,`metal`,`rust`,`flake`,`shutter`,`porcelain`]),it={wet:1.1,stucco:1.03,metal:1.04,wood:.7,cement:1.6,jade:1.06,shutter:.628},at=new m().makeScale(1,-1,1);async function ot(e,t){return He(`scene/`+e,async n=>{let r=await fetch(n);if(!r.ok)throw Error(e+` `+r.status);if(t===`json`)return await r.json();let i=r.body.pipeThrough(new DecompressionStream(`gzip`));return await new Response(i).arrayBuffer()})}var st=class{market;gl;scene=new ne;eye=new e(68,1,.035,340);reflection=new e;flash=new e(55,1,.056,13);color;water;shadow;depthMaterial=new i({colorWrite:!1,side:2});sky=new me(.408,.578,.674);screen;cut=0;common={uMarketMap:{value:null},uCircuit:{value:1},uLightmap:{value:null},uReflection:{value:null},uShadow:{value:null},uGrime:{value:null},uScreen:{value:null},uTime:{value:0},uSize:{value:new ge},uLamp:{value:0},uFlicker:{value:1},uTv:{value:1},uChannel:{value:1},uVisitor:{value:0},uCut:{value:0},uBeamMatrix:{value:new m},uFlash:{value:new x},uExposure:{value:.89},uSource:{value:Array.from({length:7},()=>new ee)},uPower:{value:Array.from({length:7},()=>new x)}};lights=[];batches=[];channel=1;visitor=-10;reducedFlicker=!1;atmosphere=new Je(this.scene);fly=10;layout;quality=1;constructor(e){this.gl=new ve({canvas:e,alpha:!1,powerPreference:`high-performance`,antialias:!1});let t=this.gl.extensions.has(`EXT_color_buffer_float`);this.gl.info.autoReset=!1;let n=t?l:he;this.market=new Ve(this.scene,n),this.color=new p(1,1,{type:n,generateMipmaps:!0,minFilter:s}),this.water=new p(1,1,{type:n}),this.shadow=new p(768,768,{depthTexture:new _e(768,768,se)}),this.common.uShadow.value=this.shadow.depthTexture,this.common.uReflection.value=this.water.texture,this.common.uScreen.value=this.color.texture,this.scene.background=this.sky,this.eye.rotation.order=`YXZ`,this.screen=new Ze(new b({uniforms:this.common,vertexShader:et,fragmentShader:tt,depthTest:!1,depthWrite:!1})),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio||1,Math.sqrt(225e4/(e*t)),1.65)*this.quality,r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.gl.setSize(r,i,!1),this.eye.aspect=e/t,this.eye.updateProjectionMatrix(),this.color.samples=this.quality>=.99?Math.min(this.gl.capabilities.maxSamples,2):0,this.color.setSize(r,i),this.water.setSize(Math.floor(r*.512),Math.floor(i*.512)),this.market.resize(r,i),this.common.uSize.value.set(r,i)}async init(e){this.layout=await ot(`alley.json`,`json`);let t=ot(`alley.bin`,`gzip`),n=new ue,r=matchMedia(`(pointer: coarse)`).matches,i=r&&!window.kowloonFiles?`compact/`:``,s=new Map,c=new Map,l=new Set([`scene/lightmap`,`scene/market-light`,`materials/stucco`]);for(let e of this.layout.batches)if(![`plain`,`glass`,`crt`].includes(e.material)){if(nt.has(e.material))l.add(`photographs/`+e.material);else{let t=e.material===`wet`?`road`:e.material;l.add(`materials/`+t),l.add(`materials/`+t+`-nr`)}}let[u]=await Promise.all([t,Ue(l,r?7:10,async t=>{let c=await He(i+t+`.webp`,e=>n.loadAsync(e));t.startsWith(`scene/`)?(c.flipY=!1,c.minFilter=a,c.generateMipmaps=!1):((t.startsWith(`materials/`)||t===`photographs/ceramic`)&&(c.wrapS=c.wrapT=o),t.endsWith(`-nr`)||(c.colorSpace=d),c.anisotropy=r?2:4),s.set(t.split(`/`)[1],c),e(s.size/l.size*.77)})]);this.common.uLightmap.value=s.get(`lightmap`),this.common.uMarketMap.value=s.get(`market-light`),this.market.assignDust(s.get(`stucco`)),this.common.uGrime.value=s.get(`stucco`);let f=0;for(let e of this.layout.batches){let t=new y,n=e.vertices,r=(e,r)=>{t.setAttribute(e,new _(new Float32Array(u,f,n*r),r)),f+=n*r*4};r(`position`,3),r(`uv`,2),t.setAttribute(`atlas`,new _(new Uint16Array(u,f,n*2),2,!0)),f+=n*4,t.setAttribute(`normal`,new _(new Int8Array(u,f,n*3),3,!0)),f+=n*3;for(let e of[`baked`,`tint`,`spill`])t.setAttribute(e,new _(new Uint8Array(u,f,n*4),4,!0)),f+=n*4;f+=n%4,t.setIndex(new _(new Uint32Array(u,f,e.indices),1)),f+=e.indices*4;let i=e.material,a=e.motion?.endsWith(`Lamp`),o=i+(a?`-bulb`:``);if(!c.has(o)){let e=i===`wet`?`road`:i,t={};[`plain`,`glass`,`crt`].includes(i)?t.FLAT=1:nt.has(i)||(t.SCAN=1),(i===`wet`||i===`asphalt`)&&(t.WET=1),a&&(t.PENDANT=1),i===`ceramic`&&(t.TILES=1),i===`market`&&(t.PORK=1),i===`roadend`&&(t.HORIZON=1),i===`glass`&&(t.GLASS=1),i===`crt`&&(t.CRT=1),rt.has(i)&&(t.WEATHER=1),(i===`street`||i===`flats`||i===`roadend`)&&(t.OUTSIDE=1);let n={...this.common,uMap:{value:s.get(e)??null},uBump:{value:s.get(e+`-nr`)??null},uBumpScale:{value:it[i]??1}};c.set(o,new b({vertexShader:Qe,fragmentShader:$e,uniforms:n,defines:t}))}let l=new g(t,c.get(o));e.motion&&this.market.bind(e.motion,l),l.name=i+`/`+e.zone,l.matrixAutoUpdate=!1,this.batches.push({mesh:l,zone:e.zone,material:i}),this.scene.add(l)}if(f!==u.byteLength)throw Error(`Level binary length mismatch`);this.lights=this.layout.fixtures.map(e=>({p:new x().fromArray(e.pos),c:new x().fromArray(e.color),r2:e.radius*e.radius,d2:0,switched:!!e.circuit})),e(.89),await this.gl.compileAsync(this.scene,this.eye),e(1)}draw(e,t,n=1,r){let{gl:i,scene:a,eye:o,common:s,reflection:c,flash:l}=this;i.info.reset(),this.atmosphere.update(e,this.fly),this.atmosphere.mainPass=!1,o.updateMatrixWorld();let u=o.position,d=-u.z;this.market.update(e,t,d),s.uCircuit.value=this.market.pose.power,s.uExposure.value=n,s.uTime.value=e;let f=this.reducedFlicker?1:e%8.697;s.uChannel.value=this.channel,s.uVisitor.value=this.visitor,s.uCut.value=this.cut,s.uFlicker.value=f<.063||f>.147&&f<.195||f>.359&&f<.411?.084:.992+.008*Math.cos(214*e),s.uTv.value=this.reducedFlicker?1:1.125+.293*Math.sin(31*e)*Math.cos(3.23*e);for(let e of this.lights)e.d2=e.p.distanceToSquared(u);this.lights.sort((e,t)=>e.d2-t.d2);for(let e=0;e<7;e++){let{p:t,c:n,r2:r,switched:i}=this.lights[e];s.uSource.value[e].set(t.x,t.y,t.z,r),s.uPower.value[e].copy(n),i&&s.uPower.value[e].multiplyScalar(s.uCircuit.value)}let p=()=>{for(let e of this.batches)e.mesh.visible=e.zone===4?d>20||d<3||o.rotation.x>.38:e.zone===3?d>12.7:e.zone===0||e.zone===1?d<20.3:e.zone!==2||d<23.2};if(p(),s.uLamp.value=t,t>.001){l.position.set(.148,-.136,-.061).applyQuaternion(o.quaternion).add(u),l.quaternion.copy(r??o.quaternion),l.updateMatrixWorld(),s.uFlash.value.copy(l.position),s.uBeamMatrix.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);for(let e of this.batches)[`paper`,`signs`,`wet`,`asphalt`,`street`,`roadend`,`flats`,`shelves`,`crt`].includes(e.material)&&(e.mesh.visible=!1);a.overrideMaterial=this.depthMaterial,i.setRenderTarget(this.shadow),i.render(a,l),a.overrideMaterial=null,p()}c.copy(o,!1),c.matrixWorld.multiplyMatrices(at,o.matrixWorld).multiply(at),c.matrixWorld.decompose(c.position,c.quaternion,c.scale);for(let e of this.batches)(e.material===`wet`||e.material===`asphalt`)&&(e.mesh.visible=!1);this.scene.background=this.sky,i.setRenderTarget(this.water),i.render(a,c),p(),this.market.transmit(i,a,o),this.atmosphere.mainPass=!0,i.setRenderTarget(this.color),i.render(a,o),i.setRenderTarget(null),this.screen.render(i)}},ct=[-.98,1.16,-5.04],lt=[-.95,1.03,-6.37],E=(e,t)=>e+Math.random()*(t-e),D=new x,ut=new x,dt=class{ctx;main;echo;white;tv;tvNoise;airline;motor;turbine;sources=[];channel=1;muted=!1;volume=.71;dripTime=0;clatter=0;rattle=0;talk;active=!1;water;wheel;radio;voice;handle;noiseAt=0;sounds={};current;serial=0;pending={};nextTick=0;lastFlicker=0;nextFoot=0;stepIndex=0;replyAt=0;taps=0;previousTaps=0;setVolume(e,t){this.volume=e,this.muted=t,this.ctx&&this.main.gain.setTargetAtTime(t||!this.active?0:e,this.ctx.currentTime,.045)}reset(){this.pause(),this.quiet(),this.channel=1,this.noiseAt=this.nextTick=this.lastFlicker=this.rattle=this.clatter=this.dripTime=0,this.previousTaps=this.taps=this.stepIndex=0,this.ctx&&(this.tvNoise.gain.gain.setTargetAtTime(.016,this.ctx.currentTime,.035),this.tv.gain.gain.setTargetAtTime(.68,this.ctx.currentTime,.035))}resume(){if(!this.ctx){if(!window.AudioContext)return;let e=this.ctx=new AudioContext;this.main=e.createGain(),this.main.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-11,t.knee.value=12,t.ratio.value=5,this.main.connect(t).connect(e.destination),this.echo=e.createConvolver();let n=e.createBuffer(2,Math.round(e.sampleRate*1.86),e.sampleRate);for(let t=0;t<2;t++){let r=n.getChannelData(t);for(let t=0;t<r.length;t++){let n=t/e.sampleRate;r[t]=n<.019?0:E(-1,1)*Math.exp(-4.53*n)}}this.echo.buffer=n;let r=e.createGain();r.gain.value=.293,this.echo.connect(r).connect(this.main),this.white=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let i=this.white.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=E(-1,1);let a=(e,t,n,r=.1,i=1.5)=>{let a=this.spatial(e,t,i);return this.loop(a.filter,n,r),this.sources.push(a),a};a([-1,2,2.05],.267,644,.48,3.6),a([.48,5.1,-28.1],.131,2294,.55,5.2),a([1.08,2.22,-3.12],.082,161,2.66),a([-.93,2.48,-8.61],.091,126,1.05),a([1.58,1.53,-12.6],.103,536,2.01);let o=a([.1,2.48,-9.62],.021,3721,.77,1.1);this.osc(o.filter,99.96,.017,`triangle`),this.osc(o.filter,199.91,.008);let s=e.createGain();s.gain.value=.047,s.connect(this.main),this.osc(s,48,.352),this.osc(s,48.75,.306),this.osc(s,72.1,.126),this.loop(s,99,.84),this.tv=this.spatial(ct,.68,1.54),this.tvNoise=a(ct,.016,2840,.61,1.43),this.airline=a([40,19,-26],0,145,.388,22),this.loop(this.airline.filter,544,.666),this.motor=this.osc(this.airline.filter,82,.389),this.turbine=this.osc(this.airline.filter,192,.09,`sawtooth`),this.water=a(C.water,.18,2517,.65,.941),this.loop(this.water.filter,829,.652),this.loop(this.water.filter,5531,1.347),this.wheel=a(C.fan,.032,173,1.061),this.osc(this.wheel.filter,76,.096,`triangle`),this.radio=this.spatial(C.radio,1.17,4.64),this.voice=this.spatial(C.voice,1.162,3.382),this.handle=this.spatial(C.cord,1.27,2.356);for(let t of Object.keys(w))this.pending[t]=He(`sound/`+w[t].url+`.mp3`,async n=>{let r=await fetch(n);if(!r.ok)throw Error(`Audio unavailable`);this.sounds[t]=await e.decodeAudioData(await r.arrayBuffer())}).catch(()=>{})}this.active=!0,this.ctx.resume().catch(()=>{}),this.setVolume(this.volume,this.muted)}pause(){this.active=!1,this.setVolume(this.volume,this.muted),setTimeout(()=>{this.active||this.ctx?.suspend().catch(()=>{})},220)}spatial(e,t,n=1){let r=this.ctx,i=r.createGain(),a=r.createBiquadFilter(),o=r.createPanner();return a.type=`lowpass`,a.frequency.value=12e3,o.distanceModel=`inverse`,o.refDistance=n,o.rolloffFactor=1.38,o.setPosition(...e),i.gain.value=t,a.connect(o).connect(i).connect(this.main),i.connect(this.echo),{gain:i,panner:o,filter:a}}osc(e,t,n,r=`sine`){let i=this.ctx,a=i.createOscillator(),o=i.createGain();return a.type=r,a.frequency.value=t,o.gain.value=n,a.connect(o).connect(e),a.start(),a}loop(e,t,n){let r=this.ctx,i=r.createBufferSource(),a=r.createBiquadFilter();i.buffer=this.white,i.loop=!0,a.type=`bandpass`,a.frequency.value=t,a.Q.value=n,i.connect(a).connect(e),i.start(0,E(0,2.95))}ping(e,t,n,r,i=0,a,o=`sine`,s=.74){if(!this.ctx||!this.active)return;let c=this.ctx,l=c.currentTime+i,u=c.createGain();if(u.gain.setValueAtTime(1e-5,l),u.gain.linearRampToValueAtTime(r,l+Math.min(.007,n*.18)),u.gain.exponentialRampToValueAtTime(1e-5,l+n),u.connect(a??this.main),a||u.connect(this.echo),o===`noise`){let r=c.createBiquadFilter(),i=c.createBufferSource();i.buffer=this.white,r.type=`bandpass`,r.Q.value=s,r.frequency.setValueAtTime(e,l),r.frequency.exponentialRampToValueAtTime(t,l+n),i.connect(r).connect(u),i.start(l,E(0,1)),i.stop(l+n)}else{let r=c.createOscillator();r.type=o,r.frequency.setValueAtTime(e,l),r.frequency.exponentialRampToValueAtTime(t,l+n),r.connect(u),r.start(l),r.stop(l+n)}}get ready(){return Promise.all(Object.values(this.pending))}quiet(){this.serial++,this.talk?.stop(),this.talk=void 0,this.current=void 0}say(e){if(this.quiet(),this.current=e,!this.ctx)return;let t=this.serial,n=this.ctx.currentTime,r=()=>{let r=this.sounds[e];if(!r||!this.ctx||t!==this.serial||this.current!==e)return;let i=this.ctx.currentTime-n;if(i>=r.duration)return;let a=this.talk=this.ctx.createBufferSource();a.buffer=r;let o=w[e].speaker===`television`?this.tv:e===`announcement`?this.radio:this.voice;a.connect(o.filter),a.start(0,i)};this.sounds[e]?r():this.pending[e]?.then(r)}effect(e){if(this.ctx&&this.active){if(e===`switch`||e===`reignite`){let t=this.handle.filter;for(let e=0;e<6;e++)this.ping(2943-e*99,884,.077,.113,e*.015,t,`noise`,3.2);if(this.ping(699,199,.086,.163,.09,t,`triangle`),this.ping(329,162,.125,.089,.136,t),e===`reignite`){let e=this.spatial([.061,2.676,-20.218],1.31,2.6);this.ping(2471,977,.173,.36,.129,e.filter,`noise`,.79),this.ping(109,57,.65,.139,.176,e.filter,`triangle`)}}else if(e===`dry`||e===`stop`){if(this.ping(1419,524,.407,.217,0,this.water.filter,`noise`,6),this.ping(1300,750,.199,.029,0,this.water.filter,`triangle`),this.ping(394,145,.215,.152,.206,this.water.filter),e===`stop`)for(let e=0;e<3;e++)this.ping(746,1233,.113,.029+e*.006,.42+e*.197,this.water.filter)}else if(e===`scale`)this.ring(C.scale,.363,0,784),this.ring(C.scale,.29,.572,897);else if(e===`strip`){let e=this.spatial(C.curtain,.88,1.291).filter;for(let t=0;t<7;t++)this.ping(E(1416,4201),814,.391,.087,.049*t,e,`noise`,.63);this.ping(140,66,.198,.101,.212,e,`triangle`)}else e===`tune`&&this.ping(3204,712,.213,.334,0,this.radio.filter,`noise`,1.2)}}switchTorch(){this.ping(2293,1160,.066,.099,0,void 0,`noise`,1.74),this.ping(426,173,.059,.064,.037,void 0,`triangle`)}tune(){return this.channel=(this.channel+1)%3,this.ctx&&(this.tvNoise.gain.gain.setTargetAtTime(this.channel===2?.172:this.channel===0?0:.016,this.ctx.currentTime,.09),this.tv.gain.gain.setTargetAtTime(this.channel===1?.68:0,this.ctx.currentTime,.016),this.ping(2700,830,.252,.23,0,this.tvNoise.filter,`noise`),this.ping(680,89,.078,.08)),this.channel}ring(e,t,n,r){if(!this.ctx)return;let i=this.spatial(e,t,1.56).filter;this.ping(3900,377,.17,.246,n,i,`noise`);for(let[e,t,a]of[[1,.156,.61],[2.412,.051,.74],[3.03,.04,.43],[5.876,.022,.29]])this.ping(r*e,r*e*.98,a,t,n,i)}knockPipe(e){this.ring(lt,1,0,337),this.taps=Math.min(6,this.taps+1),this.replyAt=e+.93}knockDoor(e){this.ring(e,.87,0,189),this.ring(e,.76,.197,187),this.ring([e[0],e[1],e[2]-.75],.54,1.28,212),this.ping(513,213,.93,.065,1.7,void 0,`noise`,9)}step(e,t,n){if(!this.ctx||this.ctx.currentTime<this.nextFoot)return;this.nextFoot=this.ctx.currentTime+.21;let r=n?.27:t?1.19:.84,i=E(.89,1.07)*(this.stepIndex++%2?1:1.13);if(this.ping(103*i,52,.244,.108*r,0,void 0,`triangle`),this.ping(189*i,68,.345,.276*r,0,void 0,`noise`,.53),this.ping(647*i,255,.22,.163*r,.013,void 0,`noise`),e<.08){this.ping(2480*i,756,.341,.105*r,.029,void 0,`noise`,.33);for(let e=0;e<5;e++){let e=E(1070,2590);this.ping(e,e*1.26,.059,.0125*r,E(.036,.163))}}}relay(){for(let e=0;e<4;e++)this.ring([.18,2.55,-24.94+5.45*e],.55,e*.46,105);for(let e=0;e<Math.max(2,this.previousTaps);e++)this.ring(lt,1.64,2.94+e*.23,337)}tick(e,t,n,r=1,i=0){if(!this.ctx||!this.active)return;let a=this.ctx,o=a.currentTime,s=a.listener,{x:c,y:l,z:u}=e.position;s.setPosition(c,l,u),e.getWorldDirection(D),ut.set(0,1,0).applyQuaternion(e.quaternion),s.setOrientation(D.x,D.y,D.z,ut.x,ut.y,ut.z),this.water.gain.gain.setTargetAtTime(.166*r*(1+.076*Math.sin(t*14.7)),o,.061),this.wheel.gain.gain.setTargetAtTime(.096+.029*Math.cos(t*5.77),o,.044);let d=c<-1.251||u<-19.889;if(this.voice.filter.frequency.setTargetAtTime(d?1071:u<-18.341?5600:3091+i*3301,o,.086),this.radio.filter.frequency.setTargetAtTime(d?853:3674,o,.066),t>this.noiseAt&&u<-9.62&&u>-20.61&&(this.ping(324,96,.167,.023,0,this.wheel.filter,`triangle`),this.noiseAt=t+.981),t>this.nextTick){for(let e of[this.tv,...this.sources]){let t=Math.abs(e.panner.positionZ.value-u);e.filter.frequency.setTargetAtTime(Math.min(15600,19600/(1+t*t*.069)),o,.11)}this.nextTick=t+.093}let f=n*27;this.airline.panner.setPosition(f,21,-27.72);let p=Math.max(0,1-Math.abs(n)/9);if(this.airline.gain.gain.setTargetAtTime(p*.667,o,.087),this.motor.frequency.setTargetAtTime(87-21*Math.tanh(n),o,.081),this.turbine.frequency.setTargetAtTime(334-93*Math.tanh(n),o,.087),Math.abs(n)<1.8&&t>this.rattle&&(this.ping(1466,683,.172,.087*p,0,void 0,`noise`,5.9),this.rattle=t+E(.063,.22)),t>this.dripTime){let e=this.spatial([E(-.83,.83),.023,u+E(-3.41,3.41)],E(.23,.59),1.2).filter,n=E(650,1560);this.ping(n,n*1.85,.122,.062,0,e),this.ping(3500,1220,.123,.143,0,e,`noise`),this.ping(n*1.19,n*1.423,.11,.035,.095,e),this.dripTime=t+E(.19,1.26)}if(t>this.clatter){let e=this.spatial([1.613,1.3,-11.31],.61).filter;for(let t=0;t<6;t++)this.ping(E(1e3,2400),840,.118,.099,E(.052,.83),e,`noise`,2);this.clatter=t+E(4.587,10.47)}if(t%8.697<.3&&t>this.lastFlicker&&(this.ping(3564,234,.278,.821,.023,this.sources[5].filter,`noise`,.2),this.lastFlicker=t+.823),this.taps&&t>this.replyAt){for(let e=0;e<this.taps;e++)this.ring([.37,2.192,-9.871],.819,.218*e,341);for(let e=0;e<this.previousTaps;e++)this.ring([-.4,1.93,-4.11],.471,.224*e+1.646,272);this.previousTaps=this.taps,this.taps=0}}},O=h.damp,k=h.clamp,ft=[{position:[-.962,1.17,-5.049],id:`tv`,reach:1.823,radius:.32},{position:[-1.006,1.017,-6.376],id:`pipe`,reach:1.937,radius:.586},{position:[-1.146,1.465,-9.462],id:`notice`,reach:1.746,radius:.352},{position:[1.098,1.35,-7.867],id:`clinic`,reach:1.75,radius:.495},{position:C.tap,id:`tap`,reach:1.95,radius:.426},{position:C.cord,id:`cord`,reach:1.79,radius:.267},{position:C.scale,id:`scale`,reach:1.659,radius:.333},{position:[1.28,.346,-15.421],id:`note`,reach:1.78,radius:.24},{position:C.curtain,id:`curtain`,reach:1.96,radius:.706},{position:C.radio,id:`radio`,reach:1.584,radius:.35},{position:[.734,1.912,-18.298],id:`date`,reach:1.558,radius:.382},{position:[2.852,1.544,-16.205],id:`notice`,reach:1.455,radius:.266},{position:[1.259,1.553,-19.721],id:`notice`,reach:1.168,radius:.309},{position:[1.099,1.32,-19.92],id:`notice`,reach:1.436,radius:.32},{position:[-3.287,1.48,-16.113],id:`flat`,reach:1.599,radius:.559},{position:[-.768,1.446,-24.786],id:`flat`,reach:1.61,radius:.64},{position:[0,3.387,-24.49-9],id:`landing`,reach:1.73,radius:.775},{position:[-1.68,1.53,-30.294],id:`notice`,reach:1.669,radius:.389}],A=new x,j=new x,pt=[[-1.5,-1.98,-.981,.04],[.96,-9.922,1.233,.06],[-1.63,-9.922,-.976,-5.571],[-1.194,-13.006,-.707,-9.95],[.93,-13.006,1.183,-9.95],[-1.194,-25.88,-.707,-22.044],[.93,-25.88,1.183,-22.044],[-2.45,-30.32,-2.139,-26],[2.113,-30.32,2.45,-26],[-2.39,-30.389,-.817,-30.116],[.817,-30.389,2.39,-30.116],[-1.101,-33.791,1.1,-33.482],[-1.362,.001,-.829,.526],[.866,.001,1.362,.462]];function mt(e,t){return Math.abs(e)<.804?k((-t-29.019)*.165/.271,0,1.98):0}var ht=class{eye;settings;sound;passageOpen=!1;gate=[C.curtain[0]-ke/2,C.curtain[2]-.024,C.curtain[0]+ke/2,C.curtain[2]+.024];held=new Set;movingX=0;movingY=0;zoom=!1;torch=!1;beam=new ae;strength=0;yaw=0;pitch=-.071;sway=0;cycle=0;nextStep=.206;distance=0;height=1.542;speed=0;x=0;z=.31;rects;constructor(e,t,n,r){this.eye=e,this.settings=t,this.sound=r,this.rects=[...n,...pt,this.gate]}reset(){this.passageOpen=!1,this.x=.026,this.z=.247,this.pitch=-.071,this.yaw=0,this.distance=this.strength=this.sway=this.cycle=this.speed=0,this.height=1.542,this.torch=!1,this.nextStep=.25,this.stop(),this.eye.rotation.set(this.pitch,this.yaw,0,`YXZ`),this.beam.copy(this.eye.quaternion)}stop(){this.zoom=!1,this.held.clear(),this.movingX=this.movingY=this.speed=0}look(e,t){let n=this.settings.sens*208e-7*(this.zoom?.49:1);this.pitch=k(this.pitch-t*n,-1.528,1.541),this.yaw-=e*n}toggle(){this.torch=!this.torch,this.sound.switchTorch()}slide(e,t){let n=.212;for(let r=0;r<3;r++){e=k(e,t>0?-.852:Ae[0]+n,t>0?.883:Ae[1]-n),t=k(t,-32.672,1.499);for(let r of this.rects){if(r===this.gate&&this.passageOpen)continue;let[i,a,o,s]=r;if(t<a-n||t>s+n||e<i-n||e>o+n)continue;let c=e-k(e,i,o),l=t-k(t,a,s),u=c*c+l*l;if(u>=n*n||u<1e-12)continue;let d=n/Math.sqrt(u)-1;e+=c*d,t+=l*d}}this.x=e,this.z=t}target(){this.eye.getWorldDirection(A);let e,t=1/0;for(let n of ft){let{x:r,z:i}=this.eye.position;if((n.id===`tap`||n.id===`note`||n.id===`scale`)&&i<-16.03||(n.id===`date`||n.id===`radio`)&&(i<-18.32||r<-1.1)||n.id===`curtain`&&(Math.abs(r-C.curtain[0])>.998||i<-19.86)||n.id===`notice`&&n.position[2]<-19&&n.position[2]>-21&&(n.position[2]<-19.82?i>-19.8:i<-19.8||i>-18.327)||n.id===`scale`&&r<-1.154&&i<-15.5)continue;if(n.id===`curtain`&&Math.abs(A.z)>.1){let e=(C.curtain[2]-i)/A.z,t=this.eye.position.y+A.y*e;if(e>0&&e<=n.reach&&t>.03&&t<2.29&&Math.abs(r+A.x*e-C.curtain[0])<=.628)return n}if(j.fromArray(n.position).sub(this.eye.position),n.id===`cord`||n.id===`scale`){let e=A.x*A.x+A.z*A.z;if(e>.001){let t=(A.x*j.x+A.z*j.z)/e,r=A.y*t-j.y;j.y+=n.id===`cord`?k(r,-.21,.53):k(r,0,.305)}}let a=j.length(),o=A.dot(j);if(a>n.reach||o<=.09)continue;let s=Math.sqrt(Math.max(0,a*a-o*o));s>n.radius||s>a*.81||s<t&&(e=n,t=s)}return e}update(e,t,n){let r=e=>Number(this.held.has(e)),i=!!(r(`ShiftLeft`)+r(`ShiftRight`)),a=!!(r(`ControlLeft`)+r(`ControlRight`)+r(`KeyC`)),o=r(`KeyW`)-r(`KeyS`)+r(`ArrowUp`)-r(`ArrowDown`)+this.movingY,s=r(`KeyD`)-r(`KeyA`)+this.movingX;r(`ArrowLeft`)&&(this.yaw+=1.91*e),r(`ArrowRight`)&&(this.yaw-=1.91*e);let c=Math.hypot(o,s),l=Math.cos(this.yaw),u=Math.sin(this.yaw),d=i&&!a?.862:a?.432:.647,f=a?.825:this.zoom?.92:i?2.973:1.609;this.speed=O(this.speed,f*Math.min(1,c),18,e);let p=this.x,m=this.z;if(c>.002){let t=e*this.speed/c,n=Math.ceil(e*this.speed/.038)||1;for(let e=0;e<n;e++)this.slide(this.x+(s*l-o*u)*t/n,this.z-(o*l+s*u)*t/n)}let h=Math.hypot(this.x-p,this.z-m),g=mt(this.x,this.z);this.distance+=h,this.cycle+=Math.PI*h/d,this.distance>this.nextStep&&(this.nextStep=this.distance+d,this.sound.step(g,i,a));let _=this.settings.sway&&!this.zoom;this.sway=O(this.sway,_?Math.min(1,h/Math.max(.001,e)):0,12,e);let ee=Math.sin(this.cycle)*.013*this.sway,te=Math.cos(this.cycle*2)*.014*this.sway;this.height=O(this.height,a?1.028:1.542,10.8,e);let ne=_?Math.exp(-n*n)*Math.sin(t*78.55):0;this.eye.position.set(this.x+l*ee,g+this.height+te+(_?.0035*Math.sin(t*2.1):0)+ne*.0034,this.z-u*ee),this.eye.rotation.set(this.pitch+ne*92e-5,this.yaw,-ee*.32,`YXZ`),this.eye.fov=O(this.eye.fov,this.settings.fov*(this.zoom?.5:1),13,e),this.eye.updateProjectionMatrix(),this.beam.slerp(this.eye.quaternion,1-Math.exp(-e*15)),this.strength=O(this.strength,+!!this.torch,41,e)}},M=e=>document.getElementById(e),gt=document.body,N=M(`world`),_t=matchMedia(`(any-pointer: coarse)`).matches,P=matchMedia(`(prefers-reduced-motion: reduce)`).matches,F={vol:72,sens:100,fov:68,exp:100,detail:_t?.8:1,sway:!P,steady:P,mute:!1,subtitles:!0},vt=`kowloon-alley-options-v1`;try{let e=JSON.parse(localStorage.getItem(vt)||`{}`);for(let t of Object.keys(F))typeof e[t]==typeof F[t]&&Object.assign(F,{[t]:e[t]})}catch{}var I=new dt,L,R,z,B=`loading`,V=``,H=2,yt=0,U=18,bt=!1,xt=-100,W=0,St=0,G=!1,Ct=`help`,wt,Tt,K=-100,q=!1,J=!1,Y=!1,Et=0,Dt=0,Ot=0,kt=0,At=0,jt=M(`prompt`).querySelector(`span`),Mt=M(`stick`).querySelector(`i`),Nt=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ControlLeft`,`ControlRight`,`KeyC`,`ShiftLeft`,`ShiftRight`,`KeyF`,`KeyE`]);function X(e){B=e,gt.dataset.state=e,M(`front`).inert=e===`playing`||e===`loading`||e===`error`||!!V,M(`tools`).inert=e===`playing`||e===`loading`||!!V}function Pt(e,t=3.15,n=!1){G=n,Ct=e,M(`help`).textContent=S(e),St=H+t,M(`help`).classList.add(`show`)}function Z(){let e=F.mute||F.vol===0;M(`mute`).classList.toggle(`active`,e);for(let[t,n]of[[`full`,document.fullscreenElement?`small`:`full`],[`mute`,e?`unmute`:`mute`]])M(t).title=S(n),M(t).setAttribute(`aria-label`,S(n));M(`go`).querySelector(`span`).textContent=S(B===`pause`?`resume`:`start`),M(`help`).textContent=S(Ct),wt=void 0,Tt=void 0}function Q(){try{localStorage.setItem(vt,JSON.stringify(F))}catch{}Z(),L.reducedFlicker=F.steady,I.setVolume(F.vol/100,F.mute),L.quality!==F.detail&&(L.quality=F.detail,L.resize())}function Ft(){for(let e of[`vol`,`sens`,`exp`,`fov`]){let t=M(e);t.value=String(F[e]);let n=()=>{F[e]=t.valueAsNumber,M(e+`Text`).textContent=t.value+(e===`fov`?`°`:`%`)};n(),t.oninput=()=>{n(),e===`vol`&&(F.mute=!1),Q()}}for(let e of[`sway`,`steady`,`subtitles`]){let t=M(e);t.checked=F[e],t.onchange=()=>{F[e]=t.checked,Q()}}let e=M(`detail`);e.value=String(F.detail),e.value||=`1`,F.detail=Number(e.value),e.onchange=()=>{F.detail=Number(e.value),Q()},M(`mute`).onclick=()=>{if(F.vol)F.mute=!F.mute;else{let e=M(`vol`);e.value=`72`,e.dispatchEvent(new Event(`input`))}Q()},Q()}function It(e=``){let t=V;V=e,gt.classList.toggle(`sub`,!!e),M(`panel`).hidden=!e,M(`front`).inert=!!e,M(`tools`).inert=!!e;for(let t of[`instructions`,`settings`])M(t).hidden=t!==e;e?(M(`panel`).scrollTop=0,M(`close`).focus({preventScroll:!0})):t&&M(t===`instructions`?`guide`:`options`).focus({preventScroll:!0})}function $(){B===`playing`&&(X(`pause`),Z(),I.pause(),R.stop(),Y=!1,Mt.style.translate=``,document.pointerLockElement&&document.exitPointerLock())}function Lt(){X(`title`),Z(),z=new Me(L.market.pose,I),M(`speech`).classList.remove(`show`),M(`help`).classList.remove(`show`,`reading`),St=0,G=!1,I.reset(),R.reset(),H=2,U=18,bt=!1,xt=-100,W=0,L.visitor=-10,L.fly=10,L.channel=1,L.cut=0,q=!1,K=-100,M(`prompt`).classList.remove(`show`)}function Rt(){B===`playing`&&!J&&Pt(`drag`,5.9)}function zt(){let e=B===`title`;if((e||B===`pause`)&&(e&&(R.reset(),U=H+1e5),X(`playing`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),I.resume(),e&&Pt(_t?`touch`:`help`,5.75),!_t)){if(N.requestPointerLock)try{N.requestPointerLock()?.catch(Rt)}catch{Rt()}else Rt()}}function Bt(){if(B!==`playing`||W>H)return;let e=R.target();if(!e||!z.prompt(e.id,L.eye.position.z))return;let t=e.id;if(G&&(St=0),W=H+.138,t===`tv`)L.channel=I.tune(),z.retune(H);else if(t===`pipe`)I.knockPipe(H);else if(t===`flat`||t===`landing`)I.knockDoor(e.position),t===`landing`&&(xt=H,q=!0),W=H+2.686;else{let e=z.act(t,H);W=H+(t===`curtain`?.743:.512),e&&Pt(e,t===`notice`||t===`note`?4.58:2.786,!0)}}function Vt(){let e=R.target(),t=e&&z.prompt(e.id,L.eye.position.z);t!==wt&&(wt=t,jt.textContent=t?S(t):``);let n=H<St,r=n&&G,i=F.subtitles?z.caption:void 0;i!==Tt&&(Tt=i,M(`speaker`).textContent=i?S(w[i].speaker):``,M(`line`).textContent=i?S(i):``),M(`speech`).classList.toggle(`show`,!!i),M(`prompt`).classList.toggle(`show`,!!t&&W<H&&!r),M(`help`).classList.toggle(`reading`,r),M(`help`).classList.toggle(`show`,n&&(G||!i&&!t))}function Ht(){Ft(),M(`go`).onclick=zt,M(`leave`).onclick=Lt,M(`guide`).onclick=()=>It(`instructions`),M(`options`).onclick=()=>It(`settings`),M(`close`).onclick=()=>It(),M(`prompt`).onclick=Bt,M(`pauseTouch`).onclick=$,M(`torchTouch`).onclick=()=>R.toggle(),document.fullscreenEnabled||(M(`full`).hidden=!0),M(`full`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{M(`full`).hidden=!0}},document.addEventListener(`fullscreenchange`,()=>{M(`full`).classList.toggle(`active`,!!document.fullscreenElement),Z(),L.resize()}),window.addEventListener(`resize`,()=>L.resize()),document.addEventListener(`pointerlockchange`,()=>{let e=J;J=document.pointerLockElement===N,gt.classList.toggle(`locked`,J),e&&!J&&$()}),document.addEventListener(`pointerlockerror`,Rt),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$()}),window.addEventListener(`blur`,$),document.addEventListener(`keydown`,e=>{let t=e.code;t===`Escape`?V?It():B===`playing`&&$():B===`playing`?!Nt.has(t)||e.metaKey||e.altKey||(e.preventDefault(),e.repeat||(R.held.add(t),t===`KeyF`&&R.toggle(),t===`KeyE`&&Bt())):!V&&t===`Enter`&&!e.repeat&&document.activeElement===gt&&zt()}),document.addEventListener(`keyup`,e=>R.held.delete(e.code)),document.addEventListener(`mousemove`,e=>{if(B===`playing`&&(J||Y)){let{movementX:t,movementY:n}=e;if(Math.abs(t)>620||Math.abs(n)>620)return;Et+=Math.abs(t)+Math.abs(n),R.look(t,n)}else B===`title`&&(Dt=e.clientX/innerWidth-.5,Ot=e.clientY/innerHeight-.5)}),N.addEventListener(`contextmenu`,e=>e.preventDefault()),N.addEventListener(`mousedown`,e=>{B===`playing`&&(e.button===0&&(J?Bt():(Y=!0,Et=0)),e.button===2&&(R.zoom=!0))}),window.addEventListener(`mouseup`,e=>{e.button===0&&Y&&(Et<4&&Bt(),Y=!1),e.button===2&&(R.zoom=!1)});let e=-1,t=-1,n=0,r=0,i=0,a=0;N.addEventListener(`pointerdown`,o=>{o.pointerType!==`mouse`&&B===`playing`&&(N.setPointerCapture(o.pointerId),o.clientX<innerWidth*.43&&e<0?(e=o.pointerId,i=o.clientX,a=o.clientY,M(`stick`).style.left=i+`px`,M(`stick`).style.bottom=innerHeight-a+`px`):(t=o.pointerId,n=o.clientX,r=o.clientY))}),N.addEventListener(`pointermove`,o=>{if(B===`playing`){if(e===o.pointerId){let e=o.clientX-i,t=o.clientY-a,n=Math.max(41,Math.hypot(e,t));R.movingX=e/n,R.movingY=-t/n,Mt.style.translate=e*32/n+`px `+t*32/n+`px`}t===o.pointerId&&(R.look((o.clientX-n)*2.18,(o.clientY-r)*2.18),n=o.clientX,r=o.clientY)}}),N.addEventListener(`lostpointercapture`,n=>{e===n.pointerId&&(e=-1,R.movingX=R.movingY=0,Mt.style.translate=``,M(`stick`).style.left=M(`stick`).style.bottom=``),t===n.pointerId&&(t=-1)})}function Ut(e){if(B===`error`||(requestAnimationFrame(Ut),document.hidden)||B!==`playing`&&e-yt<(B===`pause`?96:31))return;let t=Math.min(.065,(e-yt)/1e3);if(yt=e,B===`title`){H+=t,kt+=(Dt-kt)*t*2.2,At+=(Ot-At)*t*2.2;let e=P?0:Math.sin(H*.217),n=innerWidth/innerHeight,r=n<=1,i=Math.min(1,Math.max(0,(n-1.3)/.65));L.eye.position.set(r?.246:-.135+.028*e,1.478+.008*e,r?-12.268:-11.538-.4*i),L.eye.rotation.set((r?-.231:-.046)-(P?0:At*.035),(r?-.08:.116+.077*i)-.011*e-(P?0:kt*.044),-.003,`YXZ`),L.eye.fov=r?85:Math.max(63,Math.min(82,2*Math.atan(1.08/n)*180/Math.PI)),L.eye.updateProjectionMatrix()}else if(B===`playing`){H+=t,!bt&&L.eye.position.z<-24.77&&(U=H+(R.held.has(`ShiftLeft`)||R.held.has(`ShiftRight`)?1.42:2.42),bt=!0),H-U>19&&(U=H+45),L.fly=Math.max(-20,H-U),R.update(t,H,L.fly);let{x:e,z:n}=L.eye.position;z.tick(H,t,e,n,L.channel),R.passageOpen=z.passageOpen,I.tick(L.eye,H,L.fly,L.market.pose.flow,L.market.pose.open),Vt();let r=H-xt;q&&r>2.65&&Math.cos(L.eye.rotation.y)<-.36&&(q=!1,K=H,I.relay()),L.cut=H-K<13?H-K:0,L.visitor=r<6.5?Math.max(-2,Math.min(-.142,(r-1.82)*.76))+Math.max(0,r-4.19)*.88:-10}L.draw(H,R.strength,F.exp/100*(B===`title`?.89:1),R.beam)}function Wt(e){console.error(e),X(`error`),M(`error`).hidden=!1,M(`tools`).inert=!1,I.pause()}async function Gt(){L=new st(N),N.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Wt(`WebGL context lost`)}),await L.init(e=>{document.documentElement.style.setProperty(`--progress`,Math.round(e*100)+`%`),M(`percent`).textContent=Math.round(e*100)+`%`,e>.8&&(M(`loadTitle`).textContent=S(`warm`))}),R=new ht(L.eye,F,L.layout.solids,I),Ht(),Lt(),Ut(performance.now())}Te(Z),Gt().catch(Wt);