import{$ as e,$t as t,C as n,Cn as r,D as i,E as a,G as o,H as s,I as c,K as l,L as u,M as d,N as f,R as p,S as m,W as h,a as g,an as _,at as v,bn as y,c as b,dn as ee,et as te,h as ne,hn as re,i as ie,it as ae,k as oe,nn as x,nt as se,o as S,qt as ce,r as le,rn as ue,rt as de,sn as fe,tn as pe,u as C,x as me,xn as he,yn as ge}from"./geometry-dghwkK4h.js";import{t as _e}from"./webgl-Bqkfso-V.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var w={tap:[1.286,1.205,-15.772],water:[1.28,1.062,-15.553],cord:[1.833,1.568,-15.696],scale:[-.61,1.114,-15.636],curtain:[1.855,1.389,-18.315],voice:[1.366,1.58,-18.956],radio:[.036,1.407,-17.982],fan:[-.608,2.018,-17.735],bigLamp:[-.12,2.695,-15.353],littleLamp:[1.247,2.699,-15.436],exit:[0,1.47,-20.3]},ve=[-.58,-.237,.11,.459],ye=-15.964,be=2.044,xe=1.256,Se=[-3.467,2.976],Ce=1.98,T=(e,t,n)=>[1.3-n,Ce+t,-41.97+e],we=[36.48,37.9,40.72,41.97,44.27,45.53],E={entry:[0,3.387,-33.49],directory:[1.027,3.447,-34.95],fan:[.599,2.84,-39.45],bike:[-.825,2.46,-38.99],pipe:[-.895,3.16,-42.315],kitchen:[1.23,3.38,-36.22],old:[1.12,3.39,-41.97],end:[0,3.42,-47.37],memo:[-.872,3.434,-45.685],tv:[-.619,3.388,-43.168]},D={oldAsk:{kind:`story`,duration:3.038,lines:[`後生仔，你搵邊個呀？`,`Young man, who are you looking for?`,`小伙子，你找谁啊？`,`お兄さん、誰をお探し？`,`총각, 누구 찾아?`]},oldTwo:{kind:`story`,duration:2.879,lines:[`你哋兩個一齊嚟㗎？`,`Did you two come together?`,`你们俩一起来的？`,`あんたたち、二人で来たのかい？`,`둘이 같이 왔어?`]},oldWait:{kind:`story`,duration:3.273,lines:[`等埋佢先，佢就上到嚟喇。`,`Wait for him. He’s almost up the stairs.`,`等等他，他就快上来了。`,`待っておあげよ。もうすぐ上がってくるから。`,`기다려 줘. 이제 곧 올라올 테니까.`]},oldSkip:{kind:`story`,duration:3.087,lines:[`點解唔幫佢閂水喉呀？`,`Why didn’t you turn off the tap for him?`,`怎么没帮他关水龙头啊？`,`どうしてあの人の蛇口、閉めてあげなかったの？`,`왜 그 사람 수도꼭지 좀 안 잠가 줬어?`]},mimic:{kind:`story`,duration:2.11,lines:[`我喺你後面呀。`,`I’m right behind you.`,`我就在你后面啊。`,`すぐ後ろにいるよ。`,`나 네 바로 뒤에 있어.`]},looseChange:{kind:`mutter`,duration:3.313,lines:[`一蚊，兩蚊，三蚊，又唔夠嘅？`,`One dollar, two, three… Still short?`,`一块，两块，三块……怎么又不够？`,`１ドル、２ドル、３ドル…また足りないの？`,`1달러, 2달러, 3달러… 또 모자라네?`]},whereKeys:{kind:`mutter`,duration:3.136,lines:[`條鎖匙呢？頭先仲喺度㗎。`,`Where’s the key? It was right here.`,`钥匙呢？刚才还在这儿啊。`,`鍵は？ さっきまでここにあったのに。`,`열쇠가 어딨지? 아까 여기 있었는데.`]},countSteps:{kind:`mutter`,duration:2.291,lines:[`十級，十一級，十二級。`,`Ten steps, eleven, twelve…`,`十级，十一级，十二级……`,`十段、十一段、十二段…`,`열 계단, 열한 계단, 열두 계단…`]},steam:{kind:`mutter`,duration:1.873,lines:[`煲滾先，煲滾先。`,`Let it boil first. Let it boil…`,`先烧开，先烧开……`,`沸かしてから、沸かしてから…`,`먼저 끓여야지. 먼저 끓여야지…`]},anotherPair:{kind:`mutter`,duration:2.788,lines:[`點解多咗對鞋嘅？`,`Why’s there an extra pair of shoes?`,`怎么多了一双鞋？`,`どうして靴が一足多いの？`,`신발이 왜 한 켤레 더 있지?`]},wrongFlat:{kind:`rage`,duration:2.311,lines:[`喂喂喂，你又拍錯門呀！`,`Hey, hey, hey! Wrong door again!`,`喂喂喂，你又敲错门了！`,`おいおいおい！ またドアを間違えてるぞ！`,`야, 야, 야! 또 남의 집 문을 두드리잖아!`]},shutIt:{kind:`rage`,duration:2.232,lines:[`嘈乜鬼呀！收聲啦！`,`What’s that bloody racket? Shut up!`,`吵什么吵！闭嘴！`,`うるせえな！ 黙れ！`,`뭘 그렇게 떠들어! 닥쳐!`]},stopTiles:{kind:`rage`,duration:2.936,lines:[`仲打？輸晒成份糧喇！`,`Still playing? You’ve lost your whole pay!`,`还打？工资都输光了！`,`まだ打つの？ 給料全部すったくせに！`,`또 마작이야? 월급을 다 날려 놓고!`]},stopDragging:{kind:`rage`,duration:2.24,lines:[`叫咗你唔好拖櫈呀！`,`I told you to stop dragging that chair!`,`都说了别拖椅子！`,`椅子を引きずるなって言っただろ！`,`의자 끌지 말랬잖아!`]},openGate:{kind:`rage`,duration:2.308,lines:[`開門呀！我叫你開門呀！`,`Open up! I said open the door!`,`开门！我叫你开门！`,`開けろ！ ドアを開けろって！`,`문 열어! 문 열라고!`]},fan:{kind:`talk`,duration:2.403,lines:[`開大啲把風扇啦。`,`Turn the fan up a bit.`,`把风扇开大点。`,`扇風機、もう少し強くして。`,`선풍기 좀 더 세게 틀어 줘.`]},dinner:{kind:`talk`,duration:3.207,lines:[`食飯喇！幫手擺碗筷呀！`,`Dinner’s ready! Help me set the table!`,`吃饭了！帮忙摆碗筷！`,`ご飯よ！ お茶碗とお箸を並べて！`,`밥 먹자! 그릇이랑 젓가락 좀 놔 줘!`]},mahjong:{kind:`talk`,duration:2.476,lines:[`碰！哈哈，你又出呢隻？`,`Pung! Ha, you played that one again?`,`碰！哈，你又打这张？`,`ポン！ あはは、またそれ切るの？`,`퐁! 하하, 또 그 패를 버려?`]},phone:{kind:`talk`,duration:3.28,lines:[`喂？聽唔聽到呀？喂？`,`Hello? Can you hear me? Hello?`,`喂？听得见吗？喂？`,`もしもし？ 聞こえる？ もしもし？`,`여보세요? 들려요? 여보세요?`]},washing:{kind:`talk`,duration:2.377,lines:[`落雨喇，收衫呀！`,`It’s raining! Bring the washing in!`,`下雨了，收衣服啊！`,`雨よ！ 洗濯物、取り込んで！`,`비 온다! 빨래 걷어!`]},laughHigh:{kind:`laugh`,duration:2.115,lines:[`［尖聲嘻笑］`,`[A shrill giggle]`,`［尖细的笑声］`,`［甲高い笑い声］`,`[새된 웃음소리]`]},laughLow:{kind:`laugh`,duration:3.007,lines:[`［低聲怪笑］`,`[A low chuckle]`,`［低沉的笑声］`,`［低い含み笑い］`,`[낮게 웃는 소리]`]},laughLittle:{kind:`laugh`,duration:2.606,lines:[`［竊笑聲］`,`[Stifled giggles]`,`［窃笑声］`,`［忍び笑い］`,`[낄낄거리는 소리]`]},knockHell:{kind:`knock`,duration:1.631,lines:[`拍乜撚嘢門呀！`,`Why the fuck are you banging on my door?!`,`你他妈敲什么门！`,`何ドア叩いてんだ、クソが！`,`씨발, 왜 남의 집 문을 두드려!`]},knockGetLost:{kind:`knock`,duration:2.516,lines:[`喂！咪再拍喇！躝開啦！`,`Oi! Stop knocking! Get lost!`,`喂！别再敲了！滚开！`,`おい！ もう叩くな！ 失せろ！`,`야! 그만 두드려! 꺼져!`]},knockSleep:{kind:`knock`,duration:2.331,lines:[`搞乜鬼呀，唔使瞓呀？`,`What the hell? Can’t a man get some sleep?`,`搞什么鬼，还让不让人睡了？`,`何だよ！ こっちは寝たいんだよ！`,`뭐 하는 짓이야? 잠 좀 자자!`]},knockBaby:{kind:`knock`,duration:2.796,lines:[`咪拍啦！個仔啱啱瞓着咋！`,`Stop knocking! My boy just fell asleep!`,`别敲了！我儿子才刚睡着！`,`叩かないでよ！ やっと息子が寝たのに！`,`그만 두드려! 우리 애 이제 겨우 잠들었단 말이야!`]},knockMad:{kind:`knock`,duration:2.056,lines:[`你黐線㗎？拍咩門呀！`,`Are you mad? Why are you pounding on my door?!`,`你疯了？敲什么门啊！`,`どうかしてるの？ 何でドアを叩くのよ！`,`미쳤어? 왜 문을 두드리고 난리야!`]},knockGo:{kind:`knock`,duration:2.472,lines:[`話咗唔開門呀！走啦！`,`I said I’m not opening up! Go away!`,`说了不开门！快走！`,`開けないって言ったでしょ！ 帰って！`,`안 열어 준댔잖아! 저리 가!`]},soup:{kind:`talk`,duration:1.828,lines:[`飲埋碗湯先啦。`,`Finish your soup first.`,`先把这碗汤喝完吧。`,`スープ、先に飲んじゃいな。`,`국부터 마저 먹어.`]},newspaper:{kind:`talk`,duration:1.997,lines:[`份報紙睇完未呀？`,`Are you done with the paper?`,`报纸看完了吗？`,`新聞、もう読み終わった？`,`신문 다 봤어?`]},soy:{kind:`talk`,duration:1.742,lines:[`落少啲豉油呀。`,`Easy on the soy sauce.`,`少放点酱油。`,`醤油は少なめにね。`,`간장 좀 적게 넣어.`]},lift:{kind:`talk`,duration:1.935,lines:[`樓梯盞燈又壞咗喇。`,`The stair light’s out again.`,`楼梯灯又坏了。`,`階段の電球、また切れたよ。`,`계단 불이 또 나갔네.`]},homework:{kind:`talk`,duration:2.508,lines:[`你做晒功課未呀？`,`Finished all your homework?`,`你作业都做完了吗？`,`宿題、全部終わった？`,`숙제는 다 했어?`]},smoke:{kind:`mutter`,duration:2.419,lines:[`包煙擺咗喺邊呢？`,`Where did I put my cigarettes?`,`那包烟放哪儿了？`,`タバコ、どこに置いたっけ。`,`담뱃갑을 어디 뒀더라?`]},rice:{kind:`mutter`,duration:2.029,lines:[`一杯米，兩杯水。`,`One cup of rice, two cups of water.`,`一杯米，两杯水。`,`米一杯に、水二杯。`,`쌀 한 컵에 물 두 컵.`]},race:{kind:`mutter`,duration:1.773,lines:[`早知買七號啦。`,`Should’ve bet on number seven.`,`早知道就押七号了。`,`七番に賭けときゃよかった。`,`7번에 걸 걸 그랬네.`]},drip:{kind:`mutter`,duration:2.181,lines:[`唉，又漏水喇。`,`Oh no… It’s leaking again.`,`唉，又漏水喇。`,`はあ…また水漏れか。`,`에휴… 물이 또 새네.`]},bill:{kind:`mutter`,duration:1.775,lines:[`電費又加價……`,`Electricity’s gone up again…`,`电费又涨了……`,`電気代、また値上がりか…`,`전깃세가 또 올랐네…`]},invite:{kind:`story`,duration:2.989,lines:[`仲企喺度做乜呀？入嚟啦。`,`What are you standing there for? Come on in.`,`还站那儿干吗？进来吧。`,`何を突っ立ってるんだい？ お入りよ。`,`뭘 그렇게 서 있어? 어서 들어와.`]},comeSit:{kind:`story`,duration:2.707,lines:[`入嚟坐吖，出面凍呀。`,`Come in and sit down. It’s cold out there.`,`进来坐坐，外头冷。`,`入ってお座り。外は寒いだろう。`,`들어와서 앉아. 밖은 춥잖아.`]},eat:{kind:`story`,duration:2.705,lines:[`啲餸仲熱㗎，食飯啦。`,`Come and eat while it’s still hot.`,`菜还热着呢，吃饭吧。`,`まだ温かいうちに、お食べ。`,`음식 아직 따뜻해. 어서 먹어.`]},friend:{kind:`story`,duration:2.547,lines:[`你個朋友唔食飯呀？`,`Isn’t your friend eating with us?`,`你朋友不吃饭吗？`,`お友達は食べないのかい？`,`친구는 밥 안 먹어?`]},son:{kind:`story`,duration:2.772,lines:[`阿明呀？佢瞓後房㗎。`,`Ah Ming? He sleeps in the back room.`,`阿明啊？他睡后屋。`,`アーミンかい？ あの子は奥の部屋で寝てるよ。`,`아밍 말이야? 걔는 뒷방에서 자.`]},water:{kind:`story`,duration:4.361,lines:[`今晚停水呀，幫我拎桶水過去畀阿明吖。`,`The water’s off tonight. Take a bucket of water to Ah Ming for me, will you?`,`今晚停水，帮我提桶水过去给阿明吧。`,`今晩は断水でね。アーミンにバケツ一杯の水を届けてくれるかい？`,`오늘 밤엔 물이 끊겨. 아밍한테 물 한 양동이만 갖다 줄래?`]},backWay:{kind:`story`,duration:2.741,lines:[`行後面嗰條路就得㗎喇。`,`Just take the path round the back.`,`走后面那条路就行了。`,`裏の道を通ればいいよ。`,`뒤쪽 길로 가면 돼.`]},saveMeal:{kind:`story`,duration:3.571,lines:[`唔好收住，留返隻碗畀佢。`,`Don’t clear the table yet. Leave a bowl for him.`,`先别收，给他留个碗。`,`まだ片付けないで。あの子のお茶碗、残しといてね。`,`아직 치우지 마. 그 애 밥그릇은 남겨 둬.`]},unlockMing:{kind:`story`,duration:3.002,lines:[`阿明呀，開門畀人啦。`,`Ah Ming, open the door for him, would you?`,`阿明呀，给人家开个门吧。`,`アーミン、お客さんに戸を開けておやり。`,`아밍아, 손님께 문 좀 열어 드려.`]},excuse:{kind:`story`,duration:1.692,lines:[`唔該，借借。`,`Excuse me. Just squeezing past.`,`劳驾，借过一下。`,`すみません、ちょっと通ります。`,`실례합니다. 잠시 지나갈게요.`]},closer:{kind:`story`,duration:2.042,lines:[`先生，借借吖。`,`Sir, could you let me through?`,`先生，麻烦让一让。`,`あの、ちょっと通してもらえますか。`,`선생님, 길 좀 비켜 주시겠어요?`]},grateful:{kind:`story`,duration:1.784,lines:[`唔該晒。`,`Thanks very much.`,`多谢了。`,`どうも。`,`고맙습니다.`]},homeMing:{kind:`story`,duration:2.167,lines:[`阿明，返嚟喇？`,`Ah Ming, you’re home?`,`阿明，回来啦？`,`アーミン、帰ったのかい？`,`아밍아, 이제 왔니?`]},washUp:{kind:`story`,duration:3.685,lines:[`快啲洗手食飯啦，啲餸凍晒喇。`,`Go wash your hands and come eat. The food’s gone cold.`,`快洗手吃饭吧，菜都凉了。`,`早く手を洗っておいで。ご飯がすっかり冷めちまったよ。`,`얼른 손 씻고 밥 먹어. 반찬이 다 식었어.`]},otherMing:{kind:`story`,duration:2.505,lines:[`阿媽！我仲喺呢邊呀！`,`Mum! I’m still over here!`,`妈！我还在这边啊！`,`母さん！ 俺、まだこっちにいるよ！`,`엄마! 나 아직 이쪽에 있어!`]},laundryCall:{kind:`court`,duration:3.077,lines:[`樓上呀！你啲衫滴晒水落嚟呀！`,`Hey, upstairs! Your washing’s dripping all over us!`,`楼上的！你家衣服一直往下滴水啊！`,`ちょっと、上の人！ 洗濯物から水が垂れてくるよ！`,`위층이요! 빨래에서 물이 뚝뚝 떨어지잖아요!`]},laundryReply:{kind:`court`,duration:2.604,lines:[`唔好意思呀，我即刻收返入嚟。`,`Sorry! I’ll bring it in right away.`,`不好意思啊，我马上收进来。`,`ごめんなさい、すぐ取り込むわ。`,`미안해요. 지금 바로 걷을게요.`]},rentCall:{kind:`court`,duration:2.86,lines:[`陳生，兩個月租喇喎！`,`Mr Chan, that’s two months’ rent you owe me!`,`陈先生，你都欠两个月房租了！`,`陳さん、家賃もう二か月分だよ！`,`찬 씨, 벌써 월세가 두 달이나 밀렸어요!`]},rentReply:{kind:`court`,duration:2.339,lines:[`聽日出糧，聽日一定畀你。`,`I get paid tomorrow. I’ll have it for you then, I promise.`,`明天发工资，明天一定给你。`,`明日が給料日だから、明日必ず払うよ。`,`내일이 월급날이라서요. 내일은 꼭 드릴게요.`]},bucketCall:{kind:`court`,duration:2.824,lines:[`三姑，你嗰邊仲有冇水呀？`,`Auntie, is your water still running?`,`三姑，你那边还有水吗？`,`おばさん、そっちはまだ水が出る？`,`고모, 그쪽은 아직 물 나와요?`]},bucketReply:{kind:`court`,duration:3.205,lines:[`冇喇！我仲成頭都係泡呀！`,`It’s gone! I’ve still got suds all over my hair!`,`没了！我还满头泡沫呢！`,`止まったよ！ まだ頭が泡だらけなのに！`,`끊겼어! 머리에 아직 거품이 잔뜩 있는데!`]},lineCall:{kind:`court`,duration:2.244,lines:[`喂，我搵阿珍呀。`,`Hello? Could I speak to Ah Chun?`,`喂，我找阿珍。`,`もしもし、アーチャンいますか？`,`여보세요? 아잔 좀 바꿔 주세요.`]},lineReply:{kind:`court`,duration:2.201,lines:[`呢度冇阿珍，你打錯喇。`,`There’s no Ah Chun here. Wrong number.`,`这儿没有阿珍，你打错了。`,`うちにアーチャンなんていないよ。かけ間違いだよ。`,`여기 아잔이란 사람 없어요. 잘못 거셨어요.`]},tilesCall:{kind:`court`,duration:2.251,lines:[`碰！嗰隻白板我碰呀！`,`Pung! I’ll take that white dragon!`,`碰！那张白板我碰！`,`ポン！ その白、ポンだよ！`,`퐁! 그 백패 내가 퐁이야!`]},tilesReply:{kind:`court`,duration:2.148,lines:[`你慢咗喇，我食糊喇！`,`Too late. I’ve already won!`,`你慢了，我胡了！`,`遅いよ、こっちはロンだ！`,`늦었어, 내가 났어!`]},fishCall:{kind:`court`,duration:2.547,lines:[`阿仔，睇吓條魚熟未呀。`,`Son, see if the fish is done, will you?`,`儿子，看看鱼熟了没。`,`ねえ、魚に火が通ったか見ておくれ。`,`아들, 생선 다 익었는지 좀 봐.`]},fishReply:{kind:`court`,duration:2.197,lines:[`蒸咗成個字喇，仲未熟？`,`It’s been steaming for five minutes. Still not done?`,`都蒸了五分钟了，还没熟？`,`もう五分も蒸したよ。まだなの？`,`벌써 5분이나 쪘는데 아직도 안 익었어?`]},horsesCall:{kind:`court`,duration:2.34,lines:[`又買馬？啲奶粉錢呢？`,`Betting on the horses again? Where’s the baby’s milk money?`,`又赌马？买奶粉的钱呢？`,`また競馬？ 赤ん坊のミルク代はどうしたのよ？`,`또 경마야? 애 분유 살 돈은?`]},horsesReply:{kind:`court`,duration:1.99,lines:[`我買咗十蚊咋嘛！`,`It was only ten bucks!`,`我就买了十块钱而已！`,`たった十ドルじゃないか！`,`딱 10달러 걸었을 뿐이야!`]},tvCall:{kind:`court`,duration:2.671,lines:[`開細聲啲啦，個仔聽日考試呀！`,`Turn it down! He’s got an exam tomorrow!`,`小点声！儿子明天考试啊！`,`音、下げてよ！ あの子、明日試験なのよ！`,`소리 좀 줄여! 애가 내일 시험이잖아!`]},tvReply:{kind:`court`,duration:3.181,lines:[`出面架飛機咁嘈，點聽呀？`,`How can I hear a thing with that plane going over?`,`外面飞机那么吵，怎么听得见啊？`,`外の飛行機がうるさくて、聞こえないんだよ。`,`밖에 비행기 소리가 저렇게 시끄러운데 어떻게 들어?`]}},Te=[{id:`rice`,position:T(-.15,.845,-1.765),radius:.516,reach:1.97},{id:`armchair`,position:T(-1.575,.676,-.686),radius:.446,reach:1.63},{id:`flatTV`,position:T(1.738,.962,-1.988),radius:.406,reach:1.78},{id:`almanac`,position:T(1.849,1.686,-3.338),radius:.258,reach:1.59},{id:`incense`,position:T(.02,1.328,-3.235),radius:.338,reach:1.74},{id:`portrait`,position:T(-.915,.94,-6.23),radius:.397,reach:1.91},{id:`notches`,position:T(-.255,1.34,-4.632),radius:.424,reach:1.626},{id:`sink`,position:T(1.946,1.016,-4.255),radius:.36,reach:1.622},{id:`pail`,position:T(.285,.388,-5.42),radius:.448,reach:1.97},{id:`backDoor`,position:T(1.05,1.32,-6.453),radius:.487,reach:1.847}],Ee=e=>Te.some(t=>t.id===e),De=T(1.669,1.435,-4.718),Oe=T(-1.43,1.423,-4.642),ke=T(-.25,1.17,-2.04),Ae=T(-.155,.84,-1.64),je=T(1.05,1.08,-6.416),Me=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Ne(e,t,n){if(e<1.267)return!1;let[r,,i]=n.position,a=4.776;if(e>a&&r>a&&t<-42.07!=i<-42.07)return!1;if(e>a!=r>a){let n=t+(i-t)*(a-e)/(r-e)+41.97;if(Math.abs(n+1)>.49&&Math.abs(n-1.05)>.49)return!1}return!0}var Pe=class{pose;sound;queue=[];pending=[];played=new Set;next=0;started=1/0;seated=1/0;rockAt=-100;nextDish=1/0;asked=1/0;end=1/0;oldSteps=0;soothed=!1;photoRead=!1;mealSeen=!1;constructor(e,t){this.pose=e,this.sound=t}get open(){return this.pose.door>.956}get finished(){return this.pose.back>.99}get carried(){return this.pose.bucket===`carried`}get active(){return Number.isFinite(this.started)}get hasLines(){return!!this.queue.length}say(e,t,n){e!==`clock`&&this.played.has(e)||(this.played.add(e),this.queue.push({id:e,p:t,at:n}))}noise(e,t,n){this.pending.push({effect:e,p:t,at:n})}kitchen(e){this.started=e-25,this.seated=e-18,this.photoRead=this.mealSeen=!0,this.pose.door=1,this.pose.bucket=`carried`}begin(e){this.active||(this.started=e,this.noise(`lock`,E.old,e+.72),this.noise(`creak`,E.old,e+1.168),this.noise(`chain`,E.old,e+2.017),this.say(`invite`,E.old,e+2.03))}noticeMeal(e){this.mealSeen||(this.mealSeen=!0,this.rockAt=e+.452,this.noise(`china`,Ae,e+.19),this.say(`friend`,Oe,e+1.121))}readPhoto(e){this.photoRead||(this.photoRead=!0,this.noticeMeal(e),this.say(`son`,De,e+.364),this.say(`water`,ke,e+3.381))}prompt(e){return e===`flatTV`?this.pose.tv?`flatTV`:`switchTV`:e===`backDoor`?this.finished?this.pose.bridge.chain>0?void 0:`chain`:this.carried?`leavePail`:this.pose.bucket===`placed`?void 0:`backDoor`:e===`pail`?this.pose.bucket===`floor`?this.photoRead?`takePail`:`pail`:void 0:e}act(e,t){let n=Te.find(t=>t.id===e).position;switch(e){case`rice`:return this.noticeMeal(t),this.sound.domestic(`china`,n),`threeBowls`;case`armchair`:return this.rockAt=t,this.sound.domestic(`creak`,n),`chairText`;case`flatTV`:this.pose.tv=!this.pose.tv,this.sound.domestic(`click`,n),this.pose.tv?this.say(`clock`,n,t+.423):this.queue=this.queue.filter(e=>e.id!==`clock`);return;case`almanac`:return`dateText`;case`incense`:return`altarText`;case`notches`:return`marksText`;case`sink`:return this.sound.domestic(`drop`,n),`basinText`;case`pail`:return this.photoRead?this.pose.bucket===`floor`?(this.pose.bucket=`carried`,this.sound.domestic(`slosh`,n),`goBack`):void 0:`lookPhoto`;case`backDoor`:if(this.end!==1/0)return`endRoom`;if(!this.carried)return this.photoRead?`getWater`:`lookPhoto`;this.pose.bucket=`placed`,this.sound.domestic(`slosh`,n),this.sound.domestic(`lock`,n),this.say(`backWay`,ke,t+.624);return}}hint(e,t,n){if(this.open&&!this.hasLines&&!this.finished){if(t<1.2&&n<-34&&this.seated===1/0&&e>this.started+6.3)return`find204`;if(!(t<1.2||this.pose.bucket===`placed`)){if(this.carried)return`goBack`;if(e>this.asked+4.36)return`getWater`;if(!this.photoRead&&e>this.seated+11)return`lookPhoto`}}}tick(e,t,n,r,i){if(!this.active)return;let a=e-this.started,o=this.pose;o.door=Me((a-1.064)/2.878),t>1.31&&this.open&&(Number.isFinite(this.seated)||(this.seated=e,this.nextDish=e+3.27,this.say(`comeSit`,De,e+.09),this.say(`eat`,ke,e+3.796)),e>this.seated+8.55&&!this.photoRead&&this.noticeMeal(e),e>this.nextDish&&(this.end===1/0&&this.sound.domestic(`china`,t>4.775?De:Oe),this.nextDish=e+13.453),this.carried&&r!==this.oldSteps&&r%2==0&&this.sound.domestic(`slosh`,[t,2.644,n]),this.oldSteps=r);let s=Math.max(0,e-this.rockAt);if(o.rock=.06*Math.sin(s*3.85)*Math.exp(-s*.31),o.back=Me((e-this.end)/1.527),this.finished&&!this.soothed){this.soothed=!0,this.rockAt=e;for(let t of[0,.35,1.13])this.noise(`knuckle`,je,e+t);this.noise(`china`,Ae,e+2.3),this.say(`saveMeal`,ke,e+2.912)}this.pending=this.pending.filter(t=>e<t.at||(this.sound.domestic(t.effect,t.p),!1));let c=this.queue[0];if(!i||!c||e<c.at||e<this.next||n>-34||t<1.18&&c.id!==`invite`)return;this.queue.shift();let l=c.id===`clock`?3.92:D[c.id].duration;return this.next=e+l+.586,c.id===`water`&&(this.asked=e),c.id===`backWay`&&(this.end=e+l+.295,this.noise(`creak`,je,this.end),this.noise(`chain`,je,this.end+.493)),c}},O=-40.92,Fe=[7.81,3.31,O],Ie=[23.82,3.34,O],Le=[7.21,3.47,-41.21],Re=[{id:`farDoor`,position:Ie,radius:.57,reach:1.87},{id:`redMarks`,position:[23.85,3.48,-40.34],radius:.222,reach:1.52}],ze=[[`laundryCall`,[8.04,3.49,-38.2],`laundryReply`,[8.16,6.19,-36.06]],[`rentCall`,[12.45,6.2,-50.82],`rentReply`,[15.45,6.2,-50.82]],[`bucketCall`,[8.18,.73,-43.64],`bucketReply`,[8.13,3.49,-46.35]],[`lineCall`,[16.97,3.49,-31.05],`lineReply`,[17.22,3.41,-31.05]],[`tilesCall`,[19.79,6.19,-40.92],`tilesReply`,[19.78,6.19,-41.31]],[`fishCall`,[12.45,3.49,-50.82],`fishReply`,[12.71,3.49,-50.82]],[`horsesCall`,[8.05,6.2,-43.64],`horsesReply`,[8.19,6.2,-43.93]],[`tvCall`,[19.86,3.49,-38.2],`tvReply`,[19.89,3.49,-38.42]]],Be=e=>e<=0?0:e>=1?1:e*e*(3-2*e),Ve=()=>({open:0,chain:0,flight:-100,gust:0,guest:40,swish:-100,last:40,stamp:-100,leg:1,footprints:0,player:-100,sealed:!1,dark:0,seep:0,fade:0,stop:7.637,makeWay:!1,hold:!1,done:!1}),He=19.7,Ue=.5,We=.456,Ge=class{pose;sound;random;start=1/0;plane=1/0;arrival=1/0;asked=1/0;again=1/0;pass=1/0;close=1/0;ending=1/0;free=1/0;marked=!1;call=0;reply=!1;nextWindow=1/0;nextDrop=1/0;order=[];voice;clock=-1/0;pending=[];constructor(e,t,n){this.pose=e,this.sound=t,this.random=n}get b(){return this.pose.bridge}get active(){return this.start<1/0}get quiet(){return this.b.flight>-1.7}noise(e,t,n){this.pending.push({effect:e,p:t,t:n})}say(e,t,n=!0){this.voice={id:e,p:t,story:n}}begin(e){if(this.active)return;this.order=ze.map((e,t)=>t);for(let e=this.order.length-1;e>1;e--){let t=1+Math.floor(this.random()*e);[this.order[e],this.order[t]]=[this.order[t],this.order[e]]}this.start=e,this.nextDrop=e+2.1;let t=e+D.unlockMing.duration;this.noise(`chain`,Fe,t+.19),this.noise(`lock`,Fe,t+.73),this.noise(`creak`,Fe,t+1.21),this.noise(`slosh`,[7.26,2.34,O],t+2.12),this.noise(`tiles`,[9.01,6.36,-43.64],t+2.96),this.noise(`hiss`,[12.45,3.5,-49.92],t+3.73),this.nextWindow=t+2.58}prompt(e){if(!(this.ending<1/0))return e===`redMarks`?`notches`:`knockWood`}act(e,t){if(!this.prompt(e))return;if(e===`redMarks`)return this.marked=!0,`sameMarks`;if(this.sound.domestic(`knuckle`,Ie),this.noise(`knuckle`,Ie,t+.22),t<this.free)return`listenHome`;this.ending=t+.91;let n=this.ending+D.otherMing.duration;this.noise(`breaker`,Le,n+.33),this.noise(`trickle`,[23.81,2,O],n+.68);for(let e of[0,.35,1.13])this.noise(`knuckle`,Ie,n+3.34+e)}hint(e,t,n=O){let r=this.b;if(r.done)return`endBridge`;if(!(this.ending<1/0)){if(r.flight>-3.85&&r.flight<-.74)return`overhead`;if(r.makeWay&&e>this.asked+D.excuse.duration+.64)return t<13.16?`findBay`:`stepAside`;if(r.footprints>=4&&r.footprints<8&&this.asked===1/0)return`planksBend`;if(e>this.free+.65&&n>-40.550000000000004&&t<15)return`backToPath`;if(e>this.free+1.25)return t>22&&!this.marked?`lookMarks`:`crossOver`;if(e>this.close-.27&&e<this.close+1.62||e>this.pass+1.43&&e<this.close-.3)return`behindYou`;if(e<this.pass&&r.flight>2.7&&t<12.72)return`onBridge`;if(r.open>.99&&t<9.85&&e<this.plane-4)return`takeWater`}}tread(e,t){let n=this.b;n.last=He-Ue*e,n.stamp=t,n.leg=e%2?1:-1,n.footprints=e+1;let r=[n.last,2.015,O+.105*n.leg];this.sound.domestic(e>=4&&e<20?`timber`:`wetStep`,r),(e===7||e===9||e===12||e===16)&&this.noise(`splash`,r,t+.04),e===8&&(n.swish=t,this.noise(`rustle`,[15.55,3.51,-41.260000000000005],t+.09)),(e===5||e===11||e===17)&&this.noise(`rattle`,[n.last,2.85,-41.480000000000004],t+.079)}tick(e,t,n,r){if(!this.active||e<this.start)return;let i=this.b,a=e-this.start-D.unlockMing.duration;if(this.clock<this.start&&this.say(`unlockMing`,[6.05,3.38,-41.28]),i.chain=Be((a-.16)/.64),i.open=Be((a-1.14)/1.94)*(1-Be((e-this.close+.53)/.53)),a>2.07&&(this.pose.bucket=`carried`),i.stop=i.open>.91?14.37:7.637,t>=9.9&&this.plane===1/0&&(this.plane=e+3.86,this.noise(`rattle`,[13.95,2.95,-40.370000000000005],this.plane-.47),this.noise(`slosh`,[13.91,2.64,O],this.plane+.19),this.noise(`rustle`,[15.28,3.35,-41.39],this.plane+.32),this.noise(`rattle`,[9.44,4.62,-42.84],this.plane+.59)),i.flight=Math.max(-100,e-this.plane),i.gust=Math.exp(-.86*i.flight*i.flight),e>=this.nextDrop&&t>5.12&&this.ending===1/0){let t=[9.69+this.random()*8.7,this.random()<.4?-.7:2.01,O+(this.random()-.5)*5.7];this.sound.domestic(`drop`,t),this.nextDrop=e+.98+this.random()*3.75}if(e>this.nextWindow&&r&&t>5&&i.flight<-2.2){let[t,n,r,i]=ze[this.order[this.call%ze.length]],a=this.reply?r:t,o=this.reply?i:n;(t===`tilesCall`||t===`fishCall`||t===`lineCall`)&&this.noise(t===`tilesCall`?`tiles`:t===`fishCall`?`hiss`:`bell`,o,e+.08),this.say(a,o,!1),this.nextWindow=e+D[a].duration+(this.reply?1.59+this.random()*2.4:.32),this.reply&&this.call++,this.reply=!this.reply}if(i.flight>2.32&&t>12.57&&this.arrival===1/0&&(this.arrival=e+.4),e>=this.arrival){let n=(e-this.arrival)/We,r=Math.min(9,n);for(i.footprints<10&&(i.guest=He-r*Ue);i.footprints<=r;)this.tread(i.footprints,e);n>=10.03&&this.asked===1/0&&t>12.61&&(this.asked=e,this.say(`excuse`,[15.14,3.49,-40.995000000000005]))}if(i.makeWay=e>this.asked+D.excuse.duration+.13&&this.pass===1/0,i.makeWay&&(t>13.125&&t<14.76&&n- -40.92>.63&&this.again===1/0?this.pass=e:e>this.asked+5.09&&this.again===1/0&&t>12.6&&(this.again=e,this.tread(10,e),this.noise(`sigh`,[14.71,3.48,O],e+2.97)),e>=this.again&&(i.guest=14.7,this.clock<this.again+.34&&e>=this.again+.34&&this.say(`closer`,[14.69,3.48,-40.885000000000005]),t>13.125&&t<14.76&&n- -40.92>.63&&e>this.again+.51+D.closer.duration&&(this.pass=e))),e>=this.pass){i.makeWay=!1;let n=e-this.pass,r=this.again<1/0?11:10,a=r+(n-.22)/.414;for(i.guest=He-Ue*Math.min(25,a);i.footprints<=Math.min(25,a);)this.tread(i.footprints,e);i.hold=(i.hold||!i.sealed)&&i.guest>t-.66&&a<14,i.hold||(i.stop=23.681),i.sealed=!0,this.close===1/0&&(this.close=this.pass+.22+(25-r)*.414+.64,this.free=this.close+1.42+D.homeMing.duration+D.washUp.duration+.53,this.noise(`slam`,Fe,this.close),this.noise(`chain`,Fe,this.close+.31),this.noise(`scrape`,[6.84,2.35,-41.370000000000005],this.close+2.03),this.noise(`china`,Le,this.free-.61));let o=this.close+.83,s=o+D.homeMing.duration+.59;this.clock<this.pass+1.15&&n>=1.15&&this.say(`grateful`,[13.44,3.46,-40.760000000000005]),this.clock<o&&e>=o&&this.say(`homeMing`,Le),this.clock<s&&e>=s&&this.say(`washUp`,Le)}if(e>=this.ending){this.clock<this.ending&&this.say(`otherMing`,[24.13,3.49,O]);let t=e-this.ending-D.otherMing.duration;i.dark=Be((t-.31)/.17),i.seep=Be((t-.43)/3.37),i.fade=Be((t-4.62)/1.46),i.done=i.fade>=1}this.pending=this.pending.filter(t=>e<t.t||(this.sound.domestic(t.effect,t.p),!1)),this.clock=e;let o=this.voice;return this.voice=void 0,o}},Ke=[[0,33.8],[4,36.91],[8,39.19],[12,41.24],[16,44.19],[20,46.52]],qe=.319,Je=.29,Ye=31.7;function Xe(e,t,n){return n>=1||t<=0||e<=Ye?0:s.smoothstep(e,Ye,33.6)*s.smoothstep(t,0,Je)*(1-n)}var Ze=`
uniform vec3 uOutage; // approach time, restored power, view through the stairwell
float trip(float delay){return smoothstep(delay,delay+${Je},uOutage.x);}
float switchedOff(float d) {
  if(uOutage.x<0. || uOutage.y>=1.) return 0.;
  if(d<${Ye}) return uOutage.z;
  float off=trip(0.);
  ${Ke.slice(1).map(([e,t],n)=>{let r=(t+Ke[n][1])/2;return`off=mix(off,trip(${(e*qe).toFixed(3)}),smoothstep(${(r-.42).toFixed(3)},${(r+.42).toFixed(3)},d));`}).join(`
`)}
  return off*(1.-uOutage.y);
}
`;function k(e,t,n,r,...i){return{p:[e,t,-n],shy:r,lines:i}}var Qe=[k(1.34,1.43,1.028,.22,`whereKeys`,`anotherPair`,`smoke`,`bill`),k(-1.73,2.82,1.183,.09,`steam`,`dinner`,`looseChange`,`soup`,`rice`),k(1.385,1.53,3.038,.44,`laughLittle`,`fan`,`stopDragging`,`homework`,`newspaper`),k(-2.1,1.69,4.15,.16,`looseChange`,`phone`,`shutIt`,`soy`,`race`),k(-1.34,1.48,7.804,.59,`laughLow`,`phone`,`openGate`,`lift`,`bill`),k(1.36,1.58,7.716,.29,`dinner`,`whereKeys`,`shutIt`,`soup`,`soy`),k(-1.04,1.4,11.537,.59,`laughHigh`,`stopDragging`,`anotherPair`,`drip`,`newspaper`),k(1.271,1.46,11.24,.13,`mahjong`,`stopTiles`,`laughLow`,`race`,`smoke`),k(-2.076,1.4,12.98,.38,`looseChange`,`laughLow`,`washing`,`rice`,`bill`),k(3.09,1.634,14.103,.32,`steam`,`shutIt`,`washing`,`soup`,`rice`),k(-3.566,1.46,16.111,.35,`laughLittle`,`phone`,`homework`,`newspaper`),k(-3.573,1.592,17.75,.52,`countSteps`,`whereKeys`,`laughHigh`,`lift`,`bill`),k(-3.573,1.562,20.523,.34,`fan`,`phone`,`stopTiles`,`race`,`smoke`),k(-.453,1.841,19.78,.51,`dinner`,`stopDragging`,`laughLow`,`soy`,`soup`),k(-2.241,1.54,22.14,.28,`openGate`,`anotherPair`,`countSteps`,`drip`,`homework`),k(-1.059,1.426,23.214,.28,`fan`,`dinner`,`laughLittle`,`bill`,`newspaper`),k(-1.066,1.63,24.8,.43,`anotherPair`,`stopDragging`,`openGate`,`drip`,`lift`),k(1.286,1.83,23.68,.1,`stopTiles`,`mahjong`,`looseChange`,`race`,`smoke`),k(-2.53,1.36,28.84,.24,`shutIt`,`steam`,`laughHigh`,`rice`,`soy`),k(2.51,1.598,28.78,.62,`laughLow`,`washing`,`stopDragging`,`soup`,`newspaper`),k(-2.47,3.61,28.826,.21,`mahjong`,`stopTiles`,`whereKeys`,`race`,`bill`),k(2.43,3.58,28.821,.48,`washing`,`laughLittle`,`fan`,`homework`,`drip`),k(-.314,3.381,33.85,.56,`countSteps`,`openGate`,`laughLow`,`lift`,`smoke`),k(-1.194,3.491,36.48,.25,`anotherPair`,`looseChange`,`shutIt`,`rice`,`lift`),k(1.158,3.513,36.22,.41,`steam`,`dinner`,`washing`,`soup`,`soy`),k(1.221,3.425,37.9,.5,`fan`,`laughLittle`,`phone`,`homework`,`newspaper`),k(-1.174,3.447,40.72,.48,`anotherPair`,`laughHigh`,`bill`,`drip`),k(1.213,3.41,41.97,.22,`whereKeys`,`countSteps`,`laughLittle`,`rice`,`smoke`),k(-1.18,3.5,44.27,.56,`washing`,`openGate`,`stopDragging`,`homework`,`lift`),k(1.235,3.472,45.53,.25,`mahjong`,`stopTiles`,`laughLow`,`race`,`newspaper`)],$e=[`knockHell`,`knockGetLost`,`knockSleep`,`knockBaby`,`knockMad`,`knockGo`,`wrongFlat`],et=e=>Math.max(0,Math.min(1,e)),A=e=>{let t=et(e);return t*t*(3-2*t)},tt=e=>e===`clock`?3.92:e===`rain`?4.24:e===`mist`?2.96:D[e].duration,j=e=>e===`clock`||e===`rain`||e===`mist`?`tv`:D[e].kind;function nt(e,t,n,r,i){let a=Math.hypot(e[0]-t,e[1]-n,e[2]-r),o=0;if(e[2]<-33.65!=r<-33.65&&(o+=1-.76*i),(t+1.146)*(e[0]+1.146)<0){let n=r+(-1.146-t)/(e[0]-t)*(e[2]-r);o+=.88*A((-15.39-n)/.55)*A((n+20.1)/.55)}return Math.abs(e[1]-n)>1.62&&(o+=.41),{distance:a,level:(1-A((a-2.25)/4.46))*Math.exp(-1.5*o),cutoff:Math.max(490,3920/(1+.083*a*a+2.88*o))}}var rt=class{pose;sound;random;later=Qe.map(()=>0);recent=[];lastHome=-1;nextLaugh=0;lastLaugh;lastComplaint=[];doorstep;answerAfter=new Map;nextComplaint=0;next=-1;line;note;events=[];spoken=[];speakAt=0;unlock=1/0;entered=!1;warned=!1;call=!1;wait=!1;final=1/0;heard=!1;powerAt=1/0;crossing;flat;after=0;previousStride=0;delayed=1/0;foot=[0,0,0];speed=1;piped=[];changed=!1;pulled=!1;quietUntil=0;oldAt=-100;lastStep=0;subTread=!1;constructor(e,t,n=Math.random){this.pose=e,this.sound=t,this.random=n,this.flat=new Pe(e,t),this.crossing=new Ge(e,t,n)}start207(e){this.unlock=e-12,this.entered=this.call=this.warned=!0,this.pose.gate=1,this.quietUntil=e+4}start204(e){this.start207(e),this.wait=this.heard=!0,this.flat.kitchen(e)}get opening(){return this.unlock<1/0}get passable(){return this.pose.gate>.96}get answered(){return this.wait}get caption(){if(this.line&&this.line.level>.21){let{id:e}=this.line,t=j(e);return{id:e,speaker:e===`otherMing`?`woodVoice`:e===`excuse`||e===`closer`||e===`grateful`?`stranger`:t===`tv`?`roomTv`:e===`mimic`?`follower`:t===`story`?`oldLady`:`neighbour`}}if(this.note)return{id:this.note.id,speaker:void 0}}out(e,t,n,r,i=!1){this.stop(),this.line={id:e,p:t,start:n,end:n+tt(e),story:r,shy:i,level:1},j(e)===`laugh`&&(this.nextLaugh=this.line.end+60,this.lastLaugh=e),this.sound.neighbour(e,t,r),this.next=this.line.end+2.24+this.random()*3.31,e===`mahjong`&&this.effect(n+.415,`tiles`,t),(e===`steam`||e===`dinner`)&&this.effect(n+.363,`hiss`,t)}stop(){this.line&&this.sound.hush(),this.line=void 0}effect(e,t,n){this.events.push({at:e,effect:t,p:n})}hush(e,t){this.doorstep=void 0,this.line?.story||this.stop(),this.quietUntil=Math.max(e+t,this.quietUntil)}knock(e){this.opening||(this.unlock=e+2.72,this.hush(e,5.07),this.effect(e+2.53,`lock`,E.entry),this.effect(e+2.86,`creak`,E.entry),this.effect(e+3.12,`chain`,E.entry))}door(e,t){if(this.wait||this.spoken.length||this.line?.story)return;if(Math.abs(e[2]-E.old[2])<.05){this.hush(t,4.46),this.call=!0,this.spoken.push(`oldWait`),this.speakAt=t+1.384;return}if(this.doorstep||t<this.nextComplaint||t<(this.answerAfter.get(e[2])??0)||(this.hush(t,3.6),this.answerAfter.set(e[2],t+3.6),this.random()>=.38))return;let n=$e.filter(e=>!this.lastComplaint.includes(e)),r=n[Math.floor(this.random()*n.length)];this.doorstep={id:r,p:e,at:t+.62+this.random()*1.14},this.answerAfter.set(e[2],t+14),this.nextComplaint=t+5.5}reply=E.old;react(e,t,n,r){this.spoken.length||this.line?.story||this.wait||(this.reply=r,this.speakAt=t+n,this.spoken.push(e))}touch(e,t,n,r){this.wait&&(this.pose.restore<1||!this.heard||this.flat.hasLines)||(e===`pipe`?n<30?(this.piped.length&&t-this.piped[this.piped.length-1]>2.5&&(this.piped=[]),this.piped.push(t),this.piped.length>7&&this.piped.shift()):(this.sound.domestic(`pipe`,E.pipe),this.effect(t+.86,`pipe`,[-1.07,4.3,-38.222])):e===`fan`?(this.pose.fanOn=!this.pose.fanOn,this.sound.domestic(`fan`,E.fan),this.pose.fanOn||this.react(`fan`,t,1.043,[1.17,3.457,-39.66])):e===`bell`?(this.sound.domestic(`bell`,E.bike),this.effect(t+1.35,`bell`,[-.557,2.462,-45.78]),t>=this.nextLaugh&&this.lastLaugh!==`laughLittle`&&this.random()<.22&&this.react(`laughLittle`,t,1.786,[1.098,3.492,-37.872])):e===`tv`?this.changed=!0:e===`upTv`?(this.line&&j(this.line.id)===`tv`&&this.stop(),this.spoken.length&&j(this.spoken[0])===`tv`&&(this.spoken=[]),this.sound.domestic(`click`,E.tv),r===1&&this.react(`clock`,t,.28,E.tv)):this.pulled=!0)}knockLast(e){this.wait||(this.wait=!0,this.hush(e,25),this.spoken=this.spoken.filter(e=>j(e)===`story`&&e!==`oldWait`),this.line?.id===`oldWait`?this.approach(this.line.end):(this.spoken.push(`oldWait`),this.speakAt=Math.max(this.speakAt,e+1.246)))}approach(e){this.final=e+.802;for(let[e,t]of Ke)this.effect(this.final+e*qe,`breaker`,[0,4.31,-t]);for(let e=0;e<22;e++)this.effect(this.final+e*qe,`wetStep`,[(e%2?1:-1)*.109,2.032,-34.276-.576*e])}ambient(e,t,n,r,i){let a=-1,o=0;for(let i=0;i<Qe.length;i++){if(e<this.later[i])continue;let s=nt(Qe[i].p,t,n,r,this.pose.gate);if(s.distance>4.481||s.level<.35)continue;let c=(.57+this.random())*s.level/(.711+s.distance)*(i===this.lastHome?.08:1);c>o&&(o=c,a=i)}if(a<0){this.next=e+.466;return}let s=Qe[a],c=s.lines.filter(e=>j(e)!==`laugh`),l=i?c.filter(e=>j(e)===`mutter`):c,u=l.length?l:c,d=u.filter(e=>!this.recent.includes(e));d.length||(d=[this.recent.find(e=>u.includes(e))]);let f=!i&&e>=this.nextLaugh?s.lines.find(e=>j(e)===`laugh`&&e!==this.lastLaugh):void 0,p=f&&this.random()<.16?f:d[Math.floor(this.random()*d.length)];this.recent=this.recent.filter(e=>e!==p),this.recent.push(p),this.recent.length>9&&this.recent.shift(),this.lastHome=a,this.later[a]=e+13+this.random()*13,this.out(p,s.p,e,!1,this.random()<s.shy)}tick(e,t,n,r,i,a,o,s,c){let l=-i,u=this.pose;this.next<0&&(this.next=e+2.173,this.nextLaugh=e+10),this.note&&this.note.until<e&&(this.note=void 0),this.line&&e>this.line.end&&this.stop();let d=e-this.unlock;if(d>0&&!u.gate&&(this.note={id:`unlocked`,until:e+1.31}),u.gate=A(d/1.85),this.opening&&l>34.321&&!this.entered){this.entered=!0,s&&!this.warned&&(this.warned=!0,this.react(`oldSkip`,e,.32,E.old));for(let t of this.piped)this.effect(e+1.157+t-this.piped[0],`pipe`,[-.967,4.31,-36.859])}if(l>38.941&&!this.call&&(this.call=!0,this.hush(e,10),this.spoken.push(`oldAsk`,`oldTwo`),this.speakAt=Math.max(this.speakAt,e+.242)),this.changed&&l>41.25&&!this.wait&&this.call&&(this.changed=!1,c===1?this.spoken.push(`rain`):c===2&&this.effect(e+.28,`hiss`,E.tv)),!this.line?.story&&this.spoken.length&&e>=this.speakAt&&!o){let t=this.spoken.shift(),n=j(t)===`tv`?E.tv:j(t)===`story`?E.old:this.reply;this.out(t,n,e,!0),this.speakAt=e+tt(t)+.831,j(t)===`story`&&(this.oldAt=e),t===`oldTwo`&&(this.after=e+.412),t===`oldWait`&&this.wait&&this.approach(e+tt(t))}this.previousStride!==a&&(this.previousStride=a,this.after&&e>this.after&&l>34.48&&!this.wait&&(this.delayed=e+.29,this.foot=[n+(a%2?.19:-.18),2.091,i+.927],this.lastStep=e)),e>this.delayed&&(this.delayed=1/0,this.sound.domestic(`step`,this.foot)),this.lastStep&&!this.subTread&&!this.wait&&e-this.lastStep>.677&&l>35.3&&!this.line?.story&&(this.subTread=!0,this.sound.domestic(`step`,this.foot),this.note={id:`tread`,until:e+1.72}),u.arrival=Math.max(-100,e-this.final),u.arrival>0&&u.arrival<4&&(this.note={id:`climbing`,until:this.final+4}),u.arrival>0&&(u.restore=A((e-this.powerAt)/.327)),u.arrival>6.97&&!this.heard&&(this.heard=!0,this.sound.domestic(`lock`,E.end),l>33.52&&this.out(`mimic`,[n+.264,r-.016,i+.218],e,!0),this.powerAt=e+(l>33.52?tt(`mimic`):0)+.083,this.effect(this.powerAt,`breaker`,E.entry),this.effect(this.powerAt+.042,`breaker`,E.end)),e>=this.powerAt&&!this.flat.active&&l>34.5&&this.flat.begin(e);let f=this.flat.tick(e,n,i,a,!o&&!this.line&&!this.spoken.length);f&&(this.out(f.id,f.p,e,!0),f.id===`saveMeal`&&this.crossing.begin(e+tt(f.id)+2.71));let p=this.crossing.tick(e,n,i,!this.line&&!o);p&&this.out(p.id,p.p,e,p.story),this.crossing.quiet&&this.line&&j(this.line.id)===`court`&&this.stop(),this.sound.court?.(n,u.bridge.flight,u.bridge.open,u.bridge.fade),this.speed+=(+!!u.fanOn-this.speed)*(1-Math.exp(-t*(u.fanOn?2.5:1.31))),u.rotation+=t*this.speed*(12.11+.34*Math.sin(e*3.77)),u.wet+=((!s&&this.entered?1:0)-u.wet)*(1-Math.exp(-t*.447)),u.red=this.pulled?A((l-35.312)/2.742):0;let m=e-this.oldAt;u.visitor=-1.336+1.364*A((m+.33)/1.33)-1.576*A((m-2.887)/1.441);let h=this.doorstep;h&&e>=h.at&&(this.doorstep=void 0,!o&&!this.spoken.length&&!this.line&&nt(h.p,n,r,i,u.gate).level>.2&&(this.out(h.id,h.p,e,!1),this.lastComplaint=[h.id,...this.lastComplaint.slice(0,2)])),(!this.wait||l<31.5)&&e>this.quietUntil&&!this.line&&!this.spoken.length&&e>this.next&&!this.note&&(!o||l<8.5&&l>3.51)&&this.ambient(e,n,r,i,o);let g=this.line,_=0,v=4500;if(g){let t=nt(g.p,n,r,i,u.gate);if(j(g.id)===`court`){let e=1-A((n-6.3)/1.84);t.level=(.97-.52*A((t.distance-2)/11))*(1-.65*e),t.cutoff=4700/(1+.043*t.distance*t.distance+e*4.6)}let a=t.distance<1.013&&g.shy&&e-g.start>.326;!g.story&&(a||t.level<.075||o&&l>8.45)?this.hush(e,1.433):(g.level=(g.story?1:t.level)*(o?.43:1),v=g.id===`mimic`?9400:g.story?3900:t.cutoff,_=g.level*(g.story?1.07:j(g.id)===`knock`?1.04:j(g.id)===`rage`?.938:j(g.id)===`laugh`?.693:.788))}this.events.length&&(this.events=this.events.filter(t=>t.at>e||(this.sound.domestic(t.effect,t.p),!1)));let y=this.wait?Math.max(A((u.arrival+3.64)/2.45)*(1-A((e-this.powerAt)/1.341)),A((n-.88)/1.69)):0;this.sound.acoustics(_,v,u.fanOn,u.wet,y)}};function it(){return{bridge:Ve(),gate:0,rotation:0,wet:0,red:0,visitor:-2,arrival:-100,restore:1,door:0,back:0,tv:!0,rock:0,bucket:`floor`,fanOn:!0}}var at=class{pose=it();parts=new Map;seatAxis=new y(Math.sin(2.17),0,Math.cos(2.17));matrix=new h;shift=new h;bind(e,t){this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push(t)}transform(e,t,n,r,i,a=!1){let o=this.matrix.makeTranslation(t,n,r);o.multiply(a?this.shift.makeScale(i,1,1):e===`homeFan`?this.shift.makeRotationX(i):this.shift.makeRotationY(i)),o.multiply(this.shift.makeTranslation(-t,-n,-r)),this.assign(e)}assign(e){let t=this.matrix;for(let n of this.parts.get(e)??[])n.matrix.copy(t),n.matrixWorldNeedsUpdate=!0}update(e,t){let n=this.pose,r=this.matrix,i=this.shift;this.transform(`door204`,1.025,0,-42.472,Math.min(1,n.door*1.39)*1.581);let a=Math.max(0,(n.door-.235)/.765);r.makeTranslation(0,0,-41.465).multiply(i.makeScale(1,1,1-.884*a)).multiply(i.makeTranslation(0,0,41.465)),this.assign(`gate204`),this.transform(`diningFan`,3.279,0,-42.4,e*2.234);let o=n.bridge;if(this.transform(`backDoor`,7.814,0,-41.36,(1-o.open)*.205*n.back*(1-o.chain)+1.562*o.open),r.makeTranslation(7.675,3.394,-40.458).multiply(i.makeRotationX(-1.51*o.chain)).multiply(i.makeTranslation(-7.675,-3.394,40.458)),this.assign(`doorChain`),r.makeTranslation(1.986,1.98,-43.545).multiply(i.makeRotationAxis(this.seatAxis,n.rock)).multiply(i.makeTranslation(-1.986,-1.98,43.545)),this.assign(`rocker`),n.bucket===`floor`)r.identity();else if(n.bucket===`placed`)r.makeTranslation(.633,0,.078);else{let n=t.position,a=n.x>7.62,c=Math.exp(-3.5*Math.max(0,e-o.player)),l=0,u=0;if(a){let e=t.rotation.y,r=n.x+.421*Math.cos(e)-.525*Math.sin(e),i=n.z-.421*Math.sin(e)-.525*Math.cos(e);l=Math.min(0,23.57-r);let a=s.smoothstep(r,13.1,13.42)*(1-s.smoothstep(r,14.44,14.79)),o=Math.max(0,9.98-r,r-17.94),c=.301+s.smoothstep(o,0,.452)*1.021;u=s.clamp(i,-40.92-c,-40.92+c+a*1.016)-i,r>19.64&&(u=s.clamp(i,-41.394,-40.446)-i)}r.makeTranslation(n.x+l,Math.max(2.044,n.y-1.071),n.z+u).multiply(i.makeRotationY(t.rotation.y)).multiply(i.makeTranslation(a?.421:.296,.013*Math.sin(4.17*e),a?-.525:-.555)).multiply(i.makeRotationX((c*.132+o.gust*.093)*Math.sin(e*11.65))).multiply(i.makeRotationZ(.023*Math.sin(3.22*e))).multiply(i.makeTranslation(-6.72,-1.98,41.685))}this.assign(`pail`),this.transform(`homeFan`,...E.fan,n.rotation),this.transform(`hinge`,-.591,0,-33.69,1.582*Math.min(1,n.gate*1.62)),this.transform(`accordion`,.588,0,0,1-.846*Math.min(1,Math.max(0,(n.gate-.183)/.817)),!0)}},ot=[[`zh-Hant`,`繁體中文`],[`en`,`English`],[`zh-Hans`,`简体中文`],[`ja`,`日本語`],[`ko`,`한국어`]],st=e=>e[ft],ct={enter204:[`進入 204 室`,`Enter 204`,`进入 204 室`,`204号室へ`,`204호 입장`],planksBend:[`對面有塊木板沉了下去。`,`A plank dips at the far end.`,`对面有块木板沉了下去。`,`向こうの板が沈んだ。`,`건너편 나무판이 내려앉았다.`],backToPath:[`走回橋中央，繼續往對岸走。`,`Step back onto the bridge and cross to the other side.`,`走回桥中央，继续往对岸走。`,`橋の中央に戻り、向こう側へ進もう。`,`다리 한가운데로 돌아가 건너편으로 가자.`],continue204:[`從 204 後門接續`,`Start at the back door of 204`,`从 204 后门继续`,`204号室の勝手口から`,`204호 뒷문에서 시작`],woodVoice:[`木門後`,`Behind the wooden door`,`木门后`,`木戸の向こう`,`나무문 너머`],knockWood:[`敲木門`,`Knock on the wooden door`,`敲木门`,`木戸をノックする`,`나무문 두드리기`],sameMarks:[`一樣的身高線。一樣的「明」字。`,`The same height marks. The same red “Ming”.`,`一样的身高线。一样的「明」字。`,`同じ背比べの印。同じ赤い「明」の字。`,`똑같은 키 눈금. 똑같이 붉은 글씨로 쓴 ‘明’.`],takeWater:[`提著水桶，走過天橋。`,`Carry the bucket across the bridge.`,`提着水桶，走过天桥。`,`バケツを持って渡り廊下を進もう。`,`물통을 들고 다리를 건너자.`],overhead:[`頭頂傳來轟隆聲。`,`A roar overhead.`,`头顶传来轰隆声。`,`頭上から轟音がする。`,`머리 위에서 굉음이 들린다.`],onBridge:[`橋中央，木板響了一聲。`,`A plank creaks in the middle of the bridge.`,`桥中央，木板响了一声。`,`橋の真ん中で板がきしむ。`,`다리 한가운데서 나무판이 삐걱거린다.`],findBay:[`走到橋中央那盞燈旁。`,`Approach the lamp at midspan.`,`走到桥中央那盏灯旁。`,`橋の真ん中の灯りへ。`,`다리 한가운데 있는 등불로 가자.`],stepAside:[`往右側燈下的木台退一步，讓佢過。`,`Step aside onto the platform under the lamp on the right.`,`往右侧灯下的木台退一步，让他过。`,`右の灯りの下に張り出した足場へよけよう。`,`오른쪽 등불 아래로 한 걸음 비켜 주자.`],behindYou:[`腳步聲朝 204 室去了。`,`The steps head back to 204.`,`脚步声朝 204 室去了。`,`足音が204号室へ向かう。`,`발소리가 204호로 향한다.`],listenHome:[`204 室裡有人在說話。`,`Someone is talking in 204.`,`204 室里有人在说话。`,`204号室から話し声がする。`,`204호에서 말소리가 들린다.`],crossOver:[`橋的另一頭，巷底有扇木門。`,`A wooden door at the end of the passage, across the bridge.`,`桥的另一头，巷底有扇木门。`,`橋を渡った先、路地の奥に木戸がある。`,`다리 건너 골목 끝에 나무문이 있다.`],lookMarks:[`右邊門框上有紅色的字。`,`There’s red writing on the right doorpost.`,`右边门框上有红色的字。`,`右の柱に赤い文字がある。`,`오른쪽 문틀에 붉은 글씨가 있다.`],endBridge:[`《借借》　完`,`《借借》　End of 03B`,`《借借》　完`,`《借借》　終`,`《借借》　끝`],continue207:[`從 207 室接續`,`Start at Room 207`,`从 207 室继续`,`207号室から始める`,`207호에서 시작`],faceBack:[`敲閘後，回頭望向樓梯口。`,`Knock, then turn to face the stairs.`,`敲门后，回头望向楼梯口。`,`ノックしたら、階段の方を振り向く。`,`문을 두드린 뒤 계단 쪽으로 돌아보자.`],find204:[`204 室的鐵閘開了。`,`The gate at 204 is open.`,`204 室的铁门开了。`,`204号室の扉が開いた。`,`204호 철문이 열렸다.`],rice:[`看看桌上的晚飯`,`Look at dinner`,`看看桌上的晚饭`,`夕飯を見る`,`저녁상 살펴보기`],threeBowls:[`三副碗筷。靠門那碗飯還冒著熱氣。`,`Three places set. The rice nearest the door is still steaming.`,`三副碗筷。靠门的那碗饭还冒着热气。`,`茶碗と箸が三人分。入口側のご飯から湯気が立っている。`,`세 사람 몫이다. 문가의 밥그릇에서 김이 난다.`],armchair:[`輕推藤椅`,`Nudge the rocking chair`,`轻推藤椅`,`籐椅子を揺らす`,`흔들의자 밀기`],chairText:[`椅墊還暖。`,`The seat is still warm.`,`坐垫还是暖的。`,`座面がまだ温かい。`,`아직 온기가 남아 있다.`],flatTV:[`關掉電視`,`Turn off the TV`,`关掉电视`,`テレビを消す`,`TV 끄기`],switchTV:[`打開電視`,`Turn on the TV`,`打开电视`,`テレビをつける`,`TV 켜기`],almanac:[`看日曆`,`Check the calendar`,`看日历`,`日めくりを見る`,`달력 보기`],incense:[`看神檯`,`Examine the altar`,`查看神台`,`祭壇を見る`,`제단 살펴보기`],altarText:[`香才剛點上。左邊房裡，書檯燈也亮著。`,`Fresh incense. A desk lamp is on in the room to the left.`,`香才刚点上。左边房里的台灯也亮着。`,`線香に火をつけたばかりだ。左の部屋に電気スタンドが灯っている。`,`막 향을 피웠다. 왼쪽 방에 책상 등이 켜져 있다.`],portrait:[`拿起舊相片`,`Pick up the photograph`,`拿起旧照片`,`古い写真を手に取る`,`낡은 사진 들기`],turnPhoto:[`翻到背面`,`Turn it over`,`翻到背面`,`裏返す`,`뒤집기`],closePhoto:[`放回相片`,`Put it back`,`放回照片`,`写真を戻す`,`사진 내려놓기`],inscription:[`一九七九年三月十四日　阿明今日搬入後房。終於有自己間房喇。`,`14 March 1979. Ah Ming moved into the back room today. At last, a room of his own.`,`一九七九年三月十四日　阿明今天搬进后屋，终于有自己的房间了。`,`1979年3月14日　今日アーミンが奥の部屋に移った。ようやく自分の部屋ができたね。`,`1979년 3월 14일. 오늘 아밍이 뒷방으로 옮겼다. 드디어 자기 방이 생겼구나.`],notches:[`看看門框上的刻痕`,`Inspect the height marks`,`看看门框上的刻痕`,`柱の傷を調べる`,`문틀의 눈금 살펴보기`],marksText:[`門被封死了。身高線旁邊，有個紅鉛筆寫的「明」字。`,`A sealed door. Next to the height marks, “Ming” in red pencil.`,`门被封死了。身高线旁有个用红铅笔写的“明”字。`,`戸は板で塞がれている。背比べの印の横に、赤鉛筆で「明」。`,`문은 막혀 있다. 키를 잰 눈금 옆에 빨간 연필로 ‘明’이라 썼다.`],sink:[`扭開水喉`,`Try the kitchen tap`,`拧开水龙头`,`蛇口をひねる`,`수도꼭지 돌리기`],basinText:[`只剩幾滴水。水桶放在對面牆邊。`,`Only a few drops left. A bucket sits against the opposite wall.`,`只剩几滴水。水桶在对面墙边。`,`数滴しか出ない。向かいの壁際にバケツがある。`,`몇 방울만 떨어진다. 맞은편 벽에 양동이가 있다.`],pail:[`查看紅膠桶`,`Examine the red bucket`,`查看红色塑料桶`,`赤いバケツを見る`,`빨간 양동이 살펴보기`],lookPhoto:[`睡房的書檯上，有張舊相片。`,`There’s a photograph on the bedroom desk.`,`卧室的书桌上有张旧照片。`,`寝室の机に古い写真がある。`,`침실 책상 위에 오래된 사진이 있다.`],getWater:[`去廚房提起紅色水桶。`,`Pick up the red bucket in the kitchen.`,`去厨房提起红色水桶。`,`台所の赤いバケツを持つ。`,`부엌에서 빨간 양동이를 들자.`],takePail:[`提起紅色水桶`,`Pick up the red bucket`,`提起红色水桶`,`赤いバケツを持つ`,`빨간 양동이 들기`],goBack:[`把水提到廚房盡頭的後門。`,`Take the water to the door at the back of the kitchen.`,`把水提到厨房尽头的后门。`,`台所の奥の勝手口へ水を運ぶ。`,`부엌 끝 뒷문으로 물을 가져가자.`],backDoor:[`試開後門`,`Try the back door`,`试开后门`,`勝手口を調べる`,`뒷문 살펴보기`],leavePail:[`放低水桶，推開後門`,`Set down the bucket and push the door`,`放下水桶，推开后门`,`バケツを置いて戸を押す`,`양동이를 놓고 뒷문 밀기`],chain:[`查看門鏈`,`Check the door chain`,`查看门链`,`ドアチェーンを確かめる`,`문고리 사슬 확인하기`],endRoom:[`門鏈被人從外面扣住了。`,`The chain is fastened from outside.`,`门链被人从外面扣住了。`,`外からチェーンが掛けられている。`,`문 밖에서 사슬을 걸어 잠갔다.`],directory:[`查看住戶名冊`,`Read the register`,`查看住户名册`,`入居者名簿を読む`,`입주자 명부 보기`],directoryText:[`龍津樓二樓　共六戶，201 至 206 室。204 室住著馮婆婆。`,`Six flats on this floor, 201 to 206. Mrs Fung lives in 204.`,`龙津楼二楼共六户，201 至 206 室。冯婆婆住在 204 室。`,`龍津樓の二階は201号室から206号室までの六世帯。馮さんは204号室だ。`,`룽춘루 2층은 201호부터 206호까지 여섯 가구. 204호에는 펑 할머니가 산다.`],memo:[`讀字條`,`Read the note`,`读字条`,`メモを読む`,`쪽지 읽기`],memoText:[`阿仔，記住等埋佢先。　婆婆`,`Son, remember to wait for him.  — Granny`,`孩子，记得等他一起走。　婆婆`,`あの子を待って、一緒に行くんだよ。　おばあちゃんより`,`얘야, 꼭 그 애를 기다렸다가 같이 가렴.　할머니가`],lastDoor:[`敲 207 室的鐵閘`,`Knock at 207`,`敲 207 室的铁门`,`207号室をノックする`,`207호 문 두드리기`],fan:[`關風扇`,`Switch off the fan`,`关风扇`,`扇風機を止める`,`선풍기 끄기`],fanStart:[`開風扇`,`Turn on the fan`,`开风扇`,`扇風機を回す`,`선풍기 켜기`],bell:[`撳車鈴`,`Ring the bell`,`按车铃`,`ベルを鳴らす`,`자전거 벨 울리기`],upTv:[`電視轉台`,`Change channel`,`电视换台`,`チャンネルを変える`,`채널 바꾸기`],roomTv:[`走廊電視`,`Corridor TV`,`走廊电视`,`廊下のテレビ`,`복도 TV`],neighbour:[`隔牆的人聲`,`Through the wall`,`隔壁的人声`,`壁の向こう`,`벽 너머`],oldLady:[`馮婆婆`,`Mrs Fung`,`冯婆婆`,`馮さん`,`펑 할머니`],follower:[`耳邊`,`At your ear`,`耳边`,`耳もと`,`귓가`],tread:[`［身後又響了一步］`,`[One more step behind you]`,`［身后又响了一步］`,`［背後でもう一歩］`,`[등 뒤에서 한 걸음 더]`],climbing:[`［腳步聲從樓梯口逼近］`,`[Footsteps approaching from the stairs]`,`［脚步声从楼梯口逼近］`,`［階段から足音が近づく］`,`[계단 쪽에서 다가오는 발소리]`],noAnswer:[`裡面靜了。`,`It’s gone quiet inside.`,`里面安静了。`,`中は静まり返った。`,`안이 조용해졌다.`],unlocked:[`［門閂滑開］`,`[A bolt slides back]`,`［门闩滑开］`,`［かんぬきが外れる］`,`[빗장이 풀리는 소리]`],world:[`九龍寨城第一人稱場景`,`Kowloon Walled City in first person`,`九龙寨城第一人称场景`,`九龍城砦の一人称視点`,`구룡성채 1인칭 시점`],loading:[`載入街景`,`Loading the streets`,`载入街景`,`街並みを読み込んでいます`,`거리 불러오는 중`],warm:[`點亮街燈`,`Lighting the alley`,`点亮街灯`,`路地に明かりを灯しています`,`골목에 불을 켜는 중`],menu:[`主選單`,`Main menu`,`主菜单`,`メインメニュー`,`메인 메뉴`],start:[`進入寨城`,`Enter Kowloon`,`进入寨城`,`城砦に入る`,`성채로 들어가기`],resume:[`繼續探索`,`Resume`,`继续探索`,`探索を再開`,`계속하기`],guide:[`操作說明`,`Controls`,`操作说明`,`操作方法`,`조작법`],settings:[`遊戲設定`,`Settings`,`游戏设置`,`ゲーム設定`,`게임 설정`],title:[`返回主選單`,`Main menu`,`返回主菜单`,`メインメニューへ`,`메인 메뉴로`],back:[`返回`,`Back`,`返回`,`戻る`,`뒤로`],move:[`行走`,`Move`,`移动`,`移動`,`이동`],look:[`環顧四周`,`Look around`,`环顾四周`,`視点移動`,`둘러보기`],mouse:[`移動滑鼠`,`Move mouse`,`移动鼠标`,`マウスを動かす`,`마우스 이동`],run:[`快步`,`Walk faster`,`快走`,`早歩き`,`빠르게 걷기`],crouch:[`蹲下`,`Crouch`,`蹲下`,`しゃがむ`,`웅크리기`],or:[`或`,`or`,`或`,`または`,`또는`],torch:[`手電筒`,`Flashlight`,`手电筒`,`懐中電灯`,`손전등`],use:[`靠近互動`,`Interact`,`靠近互动`,`調べる・使う`,`상호작용`],leftClick:[`滑鼠左鍵`,`Left click`,`鼠标左键`,`左クリック`,`왼쪽 클릭`],zoom:[`仔細看`,`Look closer`,`仔细看`,`よく見る`,`가까이 보기`],rightClick:[`按住滑鼠右鍵`,`Hold right click`,`按住鼠标右键`,`右クリック長押し`,`오른쪽 버튼 길게 누르기`],pause:[`暫停`,`Pause`,`暂停`,`一時停止`,`일시 정지`],touchInstructions:[`左側滑動行走，右側滑動環顧。輕觸畫面中央的提示互動。右上角可開關手電筒或暫停。`,`Drag on the left to move and on the right to look around. Tap a prompt to interact. The flashlight and pause buttons are at the top right.`,`左侧滑动行走，右侧滑动环顾。轻触画面中央的提示互动。右上角可开关手电筒或暂停。`,`左側をスワイプして移動、右側で視点を操作します。画面中央の表示をタップして調べます。右上のボタンで懐中電灯の切り替えと一時停止ができます。`,`왼쪽을 밀어 이동하고 오른쪽을 밀어 둘러보세요. 화면 중앙의 문구를 누르면 상호작용할 수 있습니다. 손전등과 일시 정지 버튼은 오른쪽 위에 있습니다.`],guideText:[`龍津路今晚停水。穿過榮記肉檔，或走左邊小巷，到天井上樓。敲一敲二樓的鐵閘，在門前等一會。`,`The water is off tonight. Go through Wing Kee or take the left alley. Climb the stairs by the lightwell. Knock on the gate and wait.`,`龙津路今晚停水。穿过荣记肉铺，或走左边小巷，到天井上楼。敲一敲二楼的铁门，在门前等一会儿。`,`今夜、龍津路は断水だ。榮記の店内か左の路地を抜け、吹き抜けの階段を上ろう。二階の鉄格子を叩いて、少し待ってみる。`,`오늘 밤 룽춘로는 단수다. 윙키 정육점이나 왼쪽 골목을 지나 안뜰 계단으로 올라가자. 2층 철문을 두드리고 잠시 기다려 보자.`],language:[`介面與字幕語言`,`Interface & subtitles`,`界面和字幕语言`,`表示・字幕言語`,`화면 및 자막 언어`],vol:[`音量`,`Volume`,`环境音量`,`音量`,`음량`],sens:[`視角靈敏度`,`Look sensitivity`,`视角灵敏度`,`視点感度`,`시점 감도`],fov:[`視野角度`,`Field of view`,`视野角度`,`視野角`,`시야각`],exp:[`畫面亮度`,`Brightness`,`画面亮度`,`明るさ`,`밝기`],detail:[`渲染精度`,`Graphics`,`画质`,`画質`,`그래픽`],low:[`效能優先`,`Performance`,`性能优先`,`速度優先`,`성능 우선`],medium:[`平衡`,`Balanced`,`均衡`,`バランス`,`균형`],high:[`高畫質`,`High`,`高画质`,`高画質`,`고화질`],captions:[`對話字幕`,`Dialogue subtitles`,`对话字幕`,`会話の字幕`,`대화 자막`],sway:[`走路晃動`,`Camera bob`,`走路晃动`,`歩行時の揺れ`,`걸을 때 화면 흔들림`],steady:[`減少閃爍`,`Reduce flicker`,`减少闪烁`,`点滅を抑える`,`깜빡임 줄이기`],ear:[`建議佩戴耳機`,`Headphones recommended`,`建议佩戴耳机`,`ヘッドホン推奨`,`헤드폰 착용 권장`],mute:[`靜音`,`Mute`,`静音`,`ミュート`,`음소거`],unmute:[`開啟聲音`,`Unmute`,`开启声音`,`ミュート解除`,`음소거 해제`],full:[`全螢幕`,`Full screen`,`全屏`,`全画面表示`,`전체 화면`],small:[`離開全螢幕`,`Exit full screen`,`退出全屏`,`全画面を終了`,`전체 화면 종료`],error:[`未能進入寨城`,`Couldn’t enter Kowloon`,`未能进入寨城`,`城砦に入れませんでした`,`성채에 들어갈 수 없습니다`],errorText:[`請重新載入，或改用支援 WebGL 2 並啟用硬體加速的瀏覽器。`,`Reload or open this page in a browser with WebGL 2 and hardware acceleration enabled.`,`请重新载入，或换用支持 WebGL 2 并开启硬件加速的浏览器。`,`再読み込みするか、WebGL 2 とハードウェアアクセラレーションが有効なブラウザーで開いてください。`,`페이지를 새로고침하거나 WebGL 2와 하드웨어 가속을 지원하는 브라우저에서 열어 주세요.`],retry:[`重新載入`,`Reload`,`重新载入`,`再読み込み`,`다시 불러오기`],help:[`WASD 移動　·　滑鼠環顧　·　F 手電筒　·　E 互動　·　Esc 暫停`,`WASD Move   ·   Mouse Look   ·   F Flashlight   ·   E Interact   ·   Esc Pause`,`WASD 移动　·　鼠标环顾　·　F 手电筒　·　E 互动　·　Esc 暂停`,`WASD 移動　·　マウス 視点　·　F 懐中電灯　·　E 調べる　·　Esc 一時停止`,`WASD 이동　·　마우스 시점　·　F 손전등　·　E 상호작용　·　Esc 일시 정지`],drag:[`按住滑鼠左鍵拖曳環顧　·　WASD 移動　·　F 手電筒　·　E 互動　·　Esc 暫停`,`Drag to look around   ·   WASD Move   ·   F Flashlight   ·   E Interact   ·   Esc Pause`,`按住鼠标左键拖动环顾　·　WASD 移动　·　F 手电筒　·　E 互动　·　Esc 暂停`,`左ドラッグで視点移動　·　WASD 移動　·　F 懐中電灯　·　E 調べる　·　Esc 一時停止`,`왼쪽 버튼 드래그로 둘러보기　·　WASD 이동　·　F 손전등　·　E 상호작용　·　Esc 일시 정지`],touch:[`左側滑動行走　·　右側滑動環顧`,`Drag on the left to move  ·  Drag on the right to look`,`左侧滑动行走　·　右侧滑动环顾`,`左側で移動　·　右側で視点操作`,`왼쪽 화면을 밀어 이동　·　오른쪽을 밀어 둘러보기`],tv:[`電視轉台`,`Change channel`,`电视换台`,`チャンネルを変える`,`채널 바꾸기`],pipe:[`敲水喉`,`Tap the pipe`,`敲水管`,`水道管を叩く`,`수도관 두드리기`],notice:[`查看停水通告`,`Read water notice`,`查看停水通知`,`断水のお知らせを読む`,`단수 안내문 읽기`],clinic:[`查看休診牌`,`Read clinic sign`,`查看休诊牌`,`休診の札を見る`,`휴진 안내 보기`],knock:[`敲鐵閘`,`Knock on the gate`,`敲铁门`,`鉄格子を叩く`,`철문 두드리기`],tap:[`閂水喉`,`Turn off the tap`,`关水龙头`,`蛇口を閉める`,`수도꼭지 잠그기`],checkTap:[`試開水喉`,`Try the tap`,`试开水龙头`,`蛇口をひねる`,`수도꼭지 돌리기`],lightsOut:[`拉繩熄燈`,`Pull cord to turn lights off`,`拉绳关灯`,`ひもを引いて消す`,`끈을 당겨 불 끄기`],lightsOn:[`拉繩開燈`,`Pull cord to turn lights on`,`拉绳开灯`,`ひもを引いて点ける`,`끈을 당겨 불 켜기`],scale:[`輕按磅盤`,`Press the scale`,`轻按秤盘`,`はかりの皿を押す`,`저울 접시 누르기`],curtain:[`撥開膠簾`,`Part the curtain`,`掀开胶帘`,`ビニールのれんを開ける`,`비닐 커튼 걷기`],shut:[`放下膠簾`,`Close the curtain`,`放下胶帘`,`のれんを閉じる`,`커튼 내리기`],note:[`查看收檔字條`,`Read closing note`,`查看收摊字条`,`店じまいのメモを読む`,`마감 쪽지 읽기`],radio:[`重聽廣播`,`Replay announcement`,`重听广播`,`放送をもう一度聞く`,`방송 다시 듣기`],date:[`翻看日曆`,`Check the calendar`,`查看日历`,`カレンダーを見る`,`달력 확인하기`],dry:[`一滴水也沒有。`,`Not a drop.`,`一滴水也没有。`,`一滴も出ない。`,`한 방울도 안 나온다.`],noticeText:[`三月十四日　晚上七時起停水，直至另行通知。`,`14 March • Water supply suspended from 7 pm until further notice.`,`三月十四日　晚上七点起停水，直至另行通知。`,`3月14日　午後7時より断水。復旧時刻は未定。`,`3월 14일 오후 7시부터 별도 공지가 있을 때까지 단수.`],clinicText:[`今日休診`,`Closed today.`,`今日休诊`,`本日休診`,`오늘 휴진`],noteText:[`收檔前，記住閂水喉，熄埋盞燈。`,`Before closing, turn off the tap and the lights.`,`收摊前记得关水龙头，还要关灯。`,`店じまいの前に水を止めて、明かりも消すこと。`,`가게 문 닫기 전에 수도꼭지 잠그고 불 끄는 거 잊지 말 것.`],dateText:[`一九八九年三月十四日　星期二`,`Tuesday, 14 March 1989`,`一九八九年三月十四日　星期二`,`1989年3月14日　火曜日`,`1989년 3월 14일 화요일`],television:[`士多電視`,`Shop TV`,`小卖部电视`,`雑貨店のテレビ`,`잡화점 TV`],speaker:[`街坊廣播`,`Local announcement`,`街坊广播`,`町内放送`,`동네 방송`],behind:[`膠簾後的聲音`,`Voice behind the curtain`,`胶帘后的声音`,`のれんの奥の声`,`커튼 너머 목소리`],stranger:[`陌生男人`,`A man’s voice`,`陌生男人`,`見知らぬ男の声`,`낯선 남자`],clock:[`而家係晚上七點鐘。以下係本港天氣預報。`,`It’s seven o’clock. Here’s the Hong Kong weather forecast.`,`现在是晚上七点。以下是香港天气预报。`,`午後7時です。香港の天気予報をお伝えします。`,`지금은 저녁 7시입니다. 홍콩 일기예보입니다.`],rain:[`今晚大致多雲，有幾陣驟雨，局部地區有雷暴。`,`Mostly cloudy tonight, with showers and isolated thunderstorms.`,`今晚大致多云，有几阵骤雨，局部地区有雷暴。`,`今夜は曇りがちで、にわか雨や局地的な雷雨があるでしょう。`,`오늘 밤은 대체로 흐리고 곳곳에 소나기와 뇌우가 있겠습니다.`],mist:[`聽日朝早有薄霧，稍後會有陽光。`,`Mist tomorrow morning, clearing to sunshine later.`,`明天早上有薄雾，稍后会有阳光。`,`明朝は薄い霧が出ますが、のちに晴れる見込みです。`,`내일 아침엔 옅은 안개가 끼고 이후 맑아지겠습니다.`],announcement:[`各位街坊請留意，今晚七點開始停水。`,`Attention, residents. The water goes off at seven tonight.`,`各位街坊请注意，今晚七点开始停水。`,`住民の皆様へ。今夜7時から断水となります。`,`주민 여러분께 알립니다. 오늘 저녁 7시부터 단수됩니다.`],request:[`有冇人喺度呀？幫我閂埋個水喉吖。`,`Anyone there? Would you shut off the tap for me?`,`有人在吗？帮我把水龙头关了吧。`,`誰かいるかい？　そこの水、止めてくれないか。`,`거기 누구 있어요? 수도꼭지 좀 잠가 줘요.`],thanks:[`唔該晒。`,`Thanks.`,`多谢了。`,`ありがとよ。`,`고마워요.`],lights:[`走嗰陣，幫我熄埋盞燈吖。`,`Turn out the lights on your way out, would you?`,`走的时候，帮我把灯也关了吧。`,`帰りに、明かりも消しといてくれよ。`,`갈 때 불도 좀 꺼 줘요.`]},lt=`kowloon-language`;function ut(e){let t=e.trim().toLowerCase().replaceAll(`_`,`-`).split(`-`);switch(t[0]){case`en`:case`ja`:case`ko`:return t[0];case`yue`:return`zh-Hant`;case`zh`:return t.includes(`hant`)?`zh-Hant`:t.includes(`hans`)?`zh-Hans`:t.some(e=>[`hk`,`tw`,`mo`].includes(e))?`zh-Hant`:`zh-Hans`}}function dt(e,t,n){for(let r of[e,t,...n]){let e=r&&ut(r);if(e)return e}return`en`}var ft=0,M=e=>ct[e][ft];function pt(e){let t=Array.from(document.querySelectorAll(`select[data-language]`)),n=new URL(location.href),r=null;try{r=localStorage.getItem(lt)}catch{}function i(r,i=!1){ft=ot.findIndex(([e])=>e===r),document.documentElement.lang=r===`zh-Hant`?`zh-Hant-HK`:r;for(let e of t)e.value=r;if(document.getElementById(`langName`).textContent=ot[ft][1],document.querySelectorAll(`[data-text]`).forEach(e=>e.textContent=M(e.dataset.text)),document.querySelectorAll(`[data-label]`).forEach(e=>{let t=M(e.dataset.label);e.setAttribute(`aria-label`,t),(e.tagName===`BUTTON`||e.tagName===`SELECT`)&&(e.title=t)}),i){try{localStorage.setItem(lt,r)}catch{}n.searchParams.has(`lang`)&&location.protocol.startsWith(`http`)&&(n.searchParams.set(`lang`,r),history.replaceState(null,``,n))}e()}for(let e of t){for(let[t,n]of ot){let r=new Option(n,t);r.lang=t,e.add(r)}e.onchange=()=>i(e.value,!0)}i(dt(n.searchParams.get(`lang`),r,navigator.languages||[navigator.language]))}var N={clock:{speaker:`television`,url:`clock`,duration:3.92},rain:{speaker:`television`,url:`rain`,duration:4.24},mist:{speaker:`television`,url:`mist`,duration:2.96},announcement:{speaker:`speaker`,url:`notice`,duration:3.84},request:{speaker:`behind`,url:`request`,duration:3.46},thanks:{speaker:`behind`,url:`thanks`,duration:2.62},lights:{speaker:`stranger`,url:`lights`,duration:3.04}},mt=[`clock`,`rain`,`mist`],P=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},ht=class{pose;audio;nextTV=0;bulletin=0;broadcast=!1;arrived;asked=!1;thanked=!1;lastRequest=!1;closed=-1e5;pressed=-1e5;switched=-1e5;lit=!0;relit=!1;parted=!1;until=0;voice;constructor(e,t){this.pose=e,this.audio=t,Object.assign(this.pose,{power:1,flow:1,needle:0,open:0,pull:0,glimpse:0})}get passageOpen(){return this.pose.open>.65}get running(){return this.closed<0}get caption(){return this.voice}get powered(){return this.lit}speak(e,t){this.voice=e,this.until=t+N[e].duration,this.audio.say(e)}cancel(){this.audio.quiet(),this.voice=void 0,this.until=0}retune(e){this.voice&&N[this.voice].speaker===`television`&&this.cancel(),this.nextTV=e+.35,this.bulletin=0}prompt(e,t){switch(e){case`tap`:return this.running?`tap`:`checkTap`;case`cord`:return this.lit?`lightsOut`:`lightsOn`;case`curtain`:return this.parted?Math.abs(w.curtain[2]-t)<.53?void 0:`shut`:`curtain`;case`unit`:case`flat`:case`landing`:return`knock`;default:return e}}pull(e,t=!1){this.lit=!this.lit,this.switched=e,this.audio.effect(t?`reignite`:`switch`)}act(e,t){switch(e){case`tap`:if(!this.running)return this.audio.effect(`dry`),`dry`;this.closed=t,this.asked=!0,this.audio.effect(`stop`),this.voice&&this.cancel();break;case`scale`:this.pressed=t,this.audio.effect(`scale`);break;case`cord`:this.pull(t);break;case`curtain`:this.parted=!this.parted,this.audio.effect(`strip`);break;case`radio`:this.audio.effect(`tune`),this.broadcast=!0,this.speak(`announcement`,t);break;case`date`:return`dateText`;case`note`:return`noteText`;case`notice`:return`noticeText`;case`clinic`:return`clinicText`}}tick(e,t,n,r,i){let a=-r,o=e-this.closed;this.voice&&e>=this.until&&(this.voice=void 0);let s=a>1.83&&a<8.481,c=a>=12.4&&a<18.467&&n>-1.42;this.voice&&N[this.voice].speaker===`television`&&(!s||i!==1)&&this.cancel(),i===1&&s&&!this.voice&&e>=this.nextTV&&(this.speak(mt[this.bulletin],e),this.bulletin=(this.bulletin+1)%mt.length,this.nextTV=this.until+(this.bulletin===0?6.44:.366)),!this.broadcast&&a>9.287&&a<15.2&&this.running&&(this.speak(`announcement`,e),this.broadcast=!0),c&&(this.arrived??=e),!this.asked&&c&&!this.voice&&this.arrived!==void 0&&e-this.arrived>5.663&&(this.asked=!0,this.speak(`request`,e)),!this.running&&!this.thanked&&o>=1.31&&(this.thanked=!0,this.speak(`thanks`,e)),!this.running&&this.thanked&&!this.lastRequest&&o>4.872&&!this.voice&&(this.lastRequest=!0,this.lit&&a>10&&a<20.45&&this.speak(`lights`,e)),(a>19.984||a<10.71||n<-1.47&&a>16.794)&&!this.lit&&!this.relit&&e-this.switched>2.172&&(this.relit=!0,this.pull(e,!0));let l=e-this.switched,u=e-this.pressed;this.pose.power=this.lit?P(.062,.235,l):1-P(.049,.113,l),this.pose.pull=P(0,.09,l)*(1-P(.09,.362,l)),this.pose.flow=this.running?1:1-P(.07,.415,o),this.pose.open+=(+!!this.parted-this.pose.open)*(1-Math.exp(-8.731*t)),this.pose.needle=.822*P(0,.162,u)*(1-P(.196,.644,u))+(u>.53?.068*Math.exp(-4.4*(u-.53))*Math.sin(23*(u-.53)):0),this.pose.glimpse=this.running||this.parted?0:P(.12,.883,o)*(1-P(2.537,3.931,o))}},gt=`
uniform float clock,gust,brush;
attribute vec4 linen;
attribute vec3 dye;
varying vec3 vWorld,vDye;
varying vec2 vUv;
varying float vHero;
void main(){
  vec3 p=position;
  float t=clock,fx=uv.x,drop=1.-uv.y;
  float f=drop*drop;
  float phase=linen.z;
  float hero=linen.w;
  float bow=.12*sin(t*2.+phase-3.8*drop+fx*2.31)+.056*sin(t*3.11+fx*5.26-drop*3.4);
  float pinch=sin(fx*21.3+phase+.76*sin(drop*3.+fx*4.+t*1.34));
  float folds=.031*pinch+.012*sin(fx*52.+phase+.84*sin(t*1.54+drop*3.11));
  float wake=gust*.37*sin(clock*9.4-drop*2.5+phase);
  float sweep=clamp(1.22-1.68*brush,-.32,1.3);
  float shoulder=exp(-pow(abs(fx-sweep)*3.9,2.)-pow(abs(drop-.475)*3.27,2.));
  float contact=smoothstep(-.15,.19,brush)*(1.-smoothstep(.78,1.22,brush));
  float flutter=sin(brush*9.-drop*3.2+fx)*exp(-2.3*max(0.,brush-.48))*smoothstep(.35,.66,brush);
  float wind=bow*f+wake*drop+folds*(.19+.86*sin(drop*1.64));
  wind+=hero*(-.497*contact*shoulder+.244*flutter*drop);
  p.xz+=linen.xy*wind;
  p.x-=hero*.257*shoulder*contact;
  p.y+=f*(.022*pinch+.081*abs(wake)+.18*abs(wind))+.11*hero*contact*shoulder;
  vDye=dye;vWorld=p;vHero=hero;vUv=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,_t=`
uniform sampler2D grime;
uniform float gust;
varying vec3 vWorld,vDye;
varying vec2 vUv;
varying float vHero;
void main(){
  vec3 dx=dFdx(vWorld),dy=dFdy(vWorld);
  vec3 n=normalize(cross(dx,dy));
  vec2 st=vUv*vec2(.78,1.);
  float dirt=texture2D(grime,st).r;
  float wrinkles=texture2D(grime,st*vec2(9.,1.5)).g;
  float grain=texture2D(grime,st*vec2(1.6,4.1)).g;
  vec3 light=vec3(.117,.196,.242)*(.51+.82*abs(dot(n,normalize(vec3(.67,.7,.44)))));
  light+=vec3(.082,.056,.037)*max(.0,dot(n,vec3(0.,.47,.78)));
  light+=vHero*vec3(.102,.076,.061)*(.56+.62*sin(st.x*5.4));
  vec2 seam=min(vUv,1.-vUv);
  float hem=1.-smoothstep(.009,.014,min(seam.x,seam.y));
  float stripe=1.-smoothstep(.002,.004,min(abs(seam.y-.053),abs(seam.y-.063)));
  vec3 base=mix(vDye,vec3(.168,.06,.035),stripe*vHero*.84);
  base*=.71+.58*dirt+.28*wrinkles+.21*grain-.28*hem;
  float haze=smoothstep(1.,27.,distance(vWorld,cameraPosition));
  gl_FragColor=vec4(mix(base*light*(1.-.38*gust),vec3(.071,.135,.168),haze*.72),1.);
}`,vt=`
uniform float clock,gust;
attribute vec3 seed;
varying float fade;
void main(){
  vec3 p=position;
  p.y=mod(p.y-clock*mix(6.6,10.2,seed.y),31.)-7.;
  p.y+=seed.x*(.036+.114*seed.z);
  p.x+=.075*sin(p.y*.37+clock*.75+seed.z*13.)-.018*seed.x;
  p.z+=gust*.32*cos(seed.z*6.+clock*4.2)+.021*p.y;
  vec4 pt=viewMatrix*vec4(p,1.);
  float d=length(pt.xyz);
  fade=smoothstep(.18,1.84,d)*(1.-smoothstep(8.,21.,d))*(.022+.119*seed.y)*(.77+.23*seed.x);
  gl_Position=projectionMatrix*pt;
}`,yt=`
varying float fade;
void main(){gl_FragColor=vec4(.41,.59,.69,fade);}`,bt=`
uniform float clock,gust,height;
uniform vec4 impact;
attribute vec3 tint;
attribute vec3 seed;
varying float fade;
varying float mode;
varying vec3 tone;
void main(){
  vec3 p=position;
  mode=seed.x;
  float width=seed.y;
  tone=tint;
  if(mode<.5){
    float age=impact.y;
    p=vec3(impact.x,1.989,-40.92+.105*impact.z);
    p.y+=age*(1.12+width*1.64)-4.9*age*age;
    p.xz+=vec2(sin(seed.z*85.),cos(seed.z*85.))*(.045+age*mix(.31,.98,seed.z));
    width=.003+.007*width;
    fade=.62*(1.-smoothstep(.19,.45,age))*step(1.974,p.y)*step(age,.63);
  }else if(mode<1.5){
    float age=fract(clock*.142+seed.z);
    p.y+=age*3.28;
    p.x+=.34*sin(age*5.+seed.z*12.)+.54*age;
    p.z+=age*.42+gust*.37;
    width*=.62+age;
    fade=.052*sin(age*3.141593);
  }else{
    fade=seed.z*(1.-.56*gust);
  }
  vec4 v=viewMatrix*vec4(p,1.);
  fade*=smoothstep(.12,.6,-v.z);
  gl_PointSize=clamp(width*height/max(.17,-v.z),1.,584.);
  gl_Position=projectionMatrix*v;
}`,xt=`
varying float mode,fade;
varying vec3 tone;
void main(){
  vec2 uv=gl_PointCoord*2.-1.;
  float r=dot(uv,uv);
  float a=max(.0,1.-r);
  a=a*a;
  if(mode>1.5)a/=1.+r*28.;
  gl_FragColor=vec4(tone,a*fade);
}`,St=class{uniforms={clock:{value:0},gust:{value:0},brush:{value:0},height:{value:0},impact:{value:new he},grime:{value:null}};group=new d;cloth;constructor(e){e.add(this.group),this.group.visible=!1;let t=99312,n=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=new S,a=[],s=[],u=[],d=[],f=[],p=(e,t,r,i,o,c,l,p=!1)=>{let m=a.length/3,h=p?78:32,g=p?60:24,_=new C(l),v=n()*6;for(let n=0;n<=g;n++)for(let l=0;l<=h;l++){let y=l/h,b=n/g,ee=(y-.5)*i,te=p?.064*(e+ee-15.53)**2:.013*Math.cos(y*6.28);if(a.push(e+(c?ee:0),t+te-b*o,r+(c?0:ee)),s.push(y,1-b),d.push(+!c,+!!c,v,Number(p)),u.push(_.r,_.g,_.b),n*l){let e=m+(h+1)*n+l;f.push(e-h-2,e-1,e,e,e-h-1,e-h-2)}}};p(15.52,4.132,-41.568,1.562,1.43,!0,0xf0eedc,!0);let m=[0x9fa8b4,0xae4940,0xefe1cb,4675938,4420723,0xe3c78c,8293780,0xc99472],h=[],g=(e,t,n,r,i,a)=>{let o=new y(e,t,n),s=new y(r,i,a),c=s.clone().sub(o),l=new ne(.014,.016,c.length(),6,1);l.applyQuaternion(new v().setFromUnitVectors(new y(0,1,0),c.normalize())).translate(...o.lerp(s,.5).toArray());let u=l.getAttribute(`position`);for(let e of l.index.array)h.push(u.getX(e),u.getY(e),u.getZ(e));l.dispose()};for(let[e,t,r]of[[9.16,6.88,-44.7],[18.8,6.98,-38.91],[9.31,1.37,-37.89],[18.84,.95,-43.91],[19.01,9.6,-45.5],[9.28,12.64,-38.93],[9.05,15.44,-46.7],[18.77,15.64,-36.59],[18.8,18.12,-41.61],[9.01,23.85,-41.74]]){for(let n of[-1,1])g(e,t,r+n*1.89,e<14?7.96:19.94,t+.077,r+n*1.89);g(e,t,r-1.89,e,t,r+1.89);for(let i=0;i<4;i++){let a=.45+.29*n();p(e,t,r+(i-1.5)*.847,a,.62+n()*.92,!1,m[Math.floor(n()*m.length)])}}let _=(e,t=3)=>new i(e,t),b=new S;b.setAttribute(`position`,_(h)),this.group.add(new o(b,new l({color:4798507}))),r.setAttribute(`position`,_(a)),r.setAttribute(`uv`,_(s,2)),r.setAttribute(`linen`,_(d,4)),r.setAttribute(`dye`,_(u)),r.setIndex(f);let ee=this.uniforms;this.cloth=new o(r,new x({uniforms:ee,side:2,vertexShader:gt,fragmentShader:_t})),this.group.add(this.cloth);let te=new S,re=[],ie=[];for(let e=0;e<4670;e++){let e=9.34+n()*9.32,t=n()*31,r=-49.58+n()*17.46,i=n(),a=n();re.push(e,t,r,e,t,r),ie.push(0,i,a,1,i,a)}te.setAttribute(`position`,_(re)),te.setAttribute(`seed`,_(ie));let ae={uniforms:ee,blending:2,transparent:!0,depthWrite:!1},oe=new c(te,new x({...ae,vertexShader:vt,fragmentShader:yt}));oe.frustumCulled=!1,this.group.add(oe);let se=new S,ce=[],le=[],ue=[];function fe(e,t,n,r,i,a,o){ce.push(e,t,n),le.push(r,i,a);let s=new C(o);ue.push(s.r,s.g,s.b)}for(let e=0;e<55;e++)fe(0,0,0,0,n(),n(),0xcee9ff);for(let[e,t,r]of[[9.97,-.77,-42.69],[18.97,.19,-38.07],[12.45,2.63,-49.93],[9.06,4.27,-37.51],[17.52,-4.94,-42.78],[12.57,-3.28,-36.92],[15.17,6.51,-31.85]])for(let i=0;i<11;i++)fe(e+.32*n(),t+.62*n(),r+.42*n(),1,1.37+n(),n(),9611693);for(let[e,t,n,r,i]of[[14.38,3.99,-39.29,0xffbb70,1.46],[19.71,3.48,-43.64,0xff3e23,2.79],[19.61,3.42,-38.2,7255285,2.32],[20.29,4.29,-40.92,9892310,1.68],[23.2,3.97,-40.71,0xffb15e,1.26],[8.3,4.1,-41.76,0xe2b984,1.74]])fe(e,t,n,2,i,.44,r),fe(e,t,n,2,i*2,.138,r);se.setAttribute(`position`,_(ce)),se.setAttribute(`seed`,_(le)),se.setAttribute(`tint`,_(ue));let pe=new de(se,new x({...ae,vertexShader:bt,fragmentShader:xt}));pe.frustumCulled=!1,this.group.add(pe)}update(e,t,n,r){let i=this.uniforms;i.clock.value=e,i.gust.value=t.gust,i.height.value=n,i.brush.value=e-t.swish,i.impact.value.set(t.last,e-t.stamp,t.leg,t.footprints),i.grime.value=r}};function Ct(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new S;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=wt(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=wt(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function wt(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new g(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Tt(){return{power:1,flow:1,needle:0,open:0,pull:0,glimpse:0}}var Et=`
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
`,Dt=`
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
`,Ot=`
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
`,kt=`
  varying vec2 vUv;
  uniform float t,flow,power,torch;
  void main(){
    float beam=pow(.5+.5*sin(vUv.x*24.+sin(vUv.y*32.+t*31.)),4.);
    float sheen=.3+.38*sin(vUv.y*66.+t*53.)+.28*sin(vUv.y*84.+t*63.);
    gl_FragColor=vec4(vec3(.131,.216,.245)*(beam+.23)+vec3(1.,.548,.218)*power*(beam+.251*sheen)+vec3(torch*.23),flow*.641);
  }
`,At=`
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
`,jt=class{pose=Tt();screen;focus=new y(...w.curtain);curtainBox=new le(new y(1.1,0,-18.5),new y(2.59,2.25,-18.112));visible=new oe;glass;group=new d;stream;flies;waterDrops;items=new Map;u={backdrop:{value:null},stain:{value:null},size:{value:new ge},t:{value:0},open:{value:0},flow:{value:1},power:{value:1},torch:{value:0},glimpse:{value:0}};shift=new h;quat=new v;pivot=new y;euler=new n;transform=new h;unit=new y(1,1,1);constructor(e,t){this.screen=new r(1,1,{type:t,generateMipmaps:!0,minFilter:p}),this.u.backdrop.value=this.screen.texture;let n=[];for(let e=0;e<10;e++){let t=e-4.5,r=2.143-.013*Math.sin(e*1.8),a=new se(xe/10+.008,r,7,18);a.translate(w.curtain[0]+t*xe/10,2.213-r*.5,w.curtain[2]),a.setAttribute(`strip`,new i(new Float32Array(a.getAttribute(`position`).count).fill(t),1)),n.push(a)}this.glass=new o(Ct(n),new x({vertexShader:Et,fragmentShader:Dt,side:2,uniforms:this.u,transparent:!0,depthWrite:!0,forceSinglePass:!0})),this.glass.frustumCulled=!1,n.forEach(e=>e.dispose()),this.stream=new o(new ne(.014,.009,.33,11,39,!0),new x({uniforms:this.u,vertexShader:Ot,fragmentShader:kt,transparent:!0,depthWrite:!1})),this.stream.position.set(w.water[0],.901,w.water[2]);let a=new o(new b(.225,40),new x({uniforms:this.u,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:At}));a.position.set(1.287,.752,-15.56),a.rotation.x=-Math.PI/2;let s=(e,t,n)=>{let r=new S;r.setAttribute(`position`,new i(new Float32Array(e*3),3).setUsage(m));let a=new de(r,new ae({color:t,size:n,sizeAttenuation:!0}));return a.frustumCulled=!1,a};this.flies=s(11,1641738,.008),this.waterDrops=s(18,0xdabaaa,.005),this.group.add(this.stream,a,this.flies,this.waterDrops),e.add(this.group,this.glass),this.glass.visible=!1}assignDust(e){this.u.stain.value=e}bind(e,t){this.items.has(e)||this.items.set(e,[]),this.items.get(e).push(t)}resize(e,t){this.screen.setSize(Math.max(2,Math.floor(e*.41)),Math.max(2,Math.floor(t*.41))),this.u.size.value.set(e,t)}move(e,t,n=0,r=0,i=0,a=0){this.pivot.set(t[0],t[1]+a,t[2]),this.quat.setFromEuler(this.euler.set(n,r,i)),this.transform.compose(this.pivot,this.quat,this.unit),this.transform.multiply(this.shift.makeTranslation(-t[0],-t[1],-t[2]));let o=this.items.get(e);if(o)for(let e of o)e.matrix.copy(this.transform),e.matrixWorldNeedsUpdate=!0}update(e,t,n){if(this.glass.visible=!1,this.group.visible=n>5&&n<26,!this.group.visible)return;let{power:r,flow:i,needle:a,open:o,pull:s,glimpse:c}=this.pose;this.u.t.value=e,this.u.open.value=o,this.u.flow.value=i,this.u.power.value=r,this.u.torch.value=t,this.u.glimpse.value=c,this.stream.visible=i>.019,this.waterDrops.visible=i>.065,this.move(`bigLamp`,w.bigLamp,.024*Math.sin(3.27*e),0,.065*Math.sin(3.44*e)+.032*s),this.move(`littleLamp`,w.littleLamp,.043*Math.sin(3.41*e+.27),0,.036*Math.sin(3.64*e)+.108*s),this.move(`lever`,w.tap,0,(1-i)*2.516,0),this.move(`needle`,w.scale,0,0,-a*3.476+.01*Math.sin(e*4)),this.move(`pan`,w.scale,0,0,.02*Math.sin(e*2.36),-a*.043),this.move(`string`,[w.cord[0],2.18,w.cord[2]],.026*Math.cos(e*3.1),0,.043*Math.sin(e*3.86)-.102*s,-s*.093),this.move(`fan`,w.fan,0,0,e*-6.37+.15*Math.sin(6.271*e));for(let t=0;t<ve.length;t++)this.move(`hang`+t,[ve[t],be,ye],.051*Math.sin(3.6*e+t*.53),.076*Math.sin(e*1.312+2*t),.036*Math.cos(e*4.09+t*.9));let l=this.flies.geometry.getAttribute(`position`);for(let t=0;t<l.count;t++)l.setXYZ(t,.179+.497*Math.sin(4*t+3.2*e)+.041*Math.sin(23*e+t),1.326+.205*Math.sin(2.121*e+t*2.834)+.048*Math.cos(e*15+t),-15.882+.285*Math.sin(2*e+t*7.3)+.12*Math.cos(e*4.3+t*3.11));l.needsUpdate=!0;let u=this.waterDrops.geometry.getAttribute(`position`);for(let t=0;t<u.count;t++){let n=(e*6.3+t*.141)%1;u.setXYZ(t,1.28+.095*n*Math.sin(t*3.64),.754+i*.287*n*(1-n),-15.553+.115*n*Math.cos(t*3.64))}u.needsUpdate=!0}transmit(e,t,n){!this.group.visible||n.position.distanceToSquared(this.focus)>93||(this.visible.setFromProjectionMatrix(this.transform.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),this.visible.intersectsBox(this.curtainBox)&&(e.setRenderTarget(this.screen),e.render(t,n),this.glass.visible=!0))}};async function Mt(e,t){let n=window.kowloonFiles?.[e];if(n)return t(n);let r=`./`+e;for(let e=0;;e++)try{return await t(e?r+`?retry=`+e:r)}catch(t){if(e>=2)throw t;await new Promise(t=>setTimeout(t,260*(e+1)**2+Math.random()*190))}}async function Nt(e,t,n){let r=e[Symbol.iterator]();await Promise.all(Array.from({length:t},async()=>{for(;;){let e=r.next();if(e.done)return;await n(e.value)}}))}var Pt=Math.PI;function Ft(){let e=[];function t(t,n,r){let i=t.index?t.toNonIndexed():t;i.translate(...n),i.deleteAttribute(`uv`);let a=i.getAttribute(`position`).count,o=new C(r),s=new Float32Array(3*a);for(let e=0;e<a;e++)o.toArray(s,e*3);i.setAttribute(`color`,new g(s,3)),e.push(i)}function n(e,n,r,i,a,o,s){t(new ne(i,r,n-e,24).rotateZ(-Pt/2),[(e+n)*.5,a,o],s)}function r(e,n,r,i){let o=new ue(e.map(e=>new ge(...e)));t(new a(o,{depth:n,bevelEnabled:!1}).rotateX(-Pt/2),[0,r,0],i)}let i=3752518,s=2700084,c=1383969;n(-22,21,2.94,2.94,0,0,i),n(-32,-22,.53,2.94,0,0,s),t(new _(1,24,16).scale(6.12,2.953,2.953),[21,0,0],i);for(let e of[-1,1]){r([[7.6,0],[-12.436,29*e],[-14.608,29*e],[-10,11*e],[-9,0]],.69,-1.32,i),r([[-21.6,0],[-31,10*e],[-32.6,10*e],[-28,0]],.31,.12,s);for(let[r,a]of[[-.32,9.74],[-7.541,20.443]])t(new ie(3.35,1.69,.31),[r,-1.62,a*e],s),n(r-3.37,r-1.03,.717,1.471,-3.321,a*e,s),n(r-1.03,r+2.88,1.471,1.457,-3.321,a*e,i),n(r+2.88,r+2.96,1.302,1.214,-3.321,a*e,c);for(let n=0;n<2;n++)t(new ie(.227,2,.227),[-4+n*20,-3.052,e*(n?.4:2.993)],s),t(new ne(.692,.692,.77,14).rotateX(Pt/2),[-4+n*20,-4.131,e*(n?.4:2.993)],c),t(new ne(.655,.655,.77,14).rotateX(Pt/2),[-5.42+n*20,-4.131,e*(n?.4:2.993)],c)}let u=Ct(e);for(let t of e)t.dispose();return new o(u,new l({vertexColors:!0}))}var It=`
  ${Ze}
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
    }else if(k>6.5){
      float t=fract(phase+.462*clock);
      p.y+=t*.314;p.x+=sin(clock*1.11+t*6.)*.025+t*.022;p.z+=t*t*.042;
      alpha=.026*(1.-t)*smoothstep(.0,.117,t);
      size=21.+105.*t;
      vTint=vec3(1.,.93,.83);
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
    vFade=(1.-switchedOff(-p.z))*alpha*smoothstep(.14,.66,d)*(1.-smoothstep(9.,20.,d));
  }
`,Lt=`
  varying float vKind,vFade;
  varying vec3 vTint;
  void main(){
    vec2 q=gl_PointCoord-.5;
    if(vKind<1.5)q.x=(q.x-.023*q.y)*6.;
    float d=dot(q,q)*4.;
    float fade=max(0.,1.-d);
    fade*=vKind>3.5&&vKind<6.5?1./(1.+d*34.):fade;
    gl_FragColor=vec4(vTint,fade*vFade);
  }
`,Rt=class{group=new d;jet=Ft();power={value:new y(-100,1,0)};clock={value:0};constructor(e){let t=[],n=[],r=[],a=7241,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;function s(e,i,a,s,c=o()){t.push(e,i,a),n.push(s),r.push(c)}for(let e=0;e<7;e++)s([.37,-.54,.49,-.43,.409,.693,-2.464][e],2.721,[-3.03,-6.384,-10.55,-24.048,-27.86,-14.182,-18.7][e],0,[.05,.57,.31,.02,.84,.39,.68][e]);s(-.818,3.48,-38.237,0,0),s(.841,3.432,-43.89,0,.43);for(let e=0;e<281;e++)s((o()-.5)*1.457,2.14+o()*2.277,-34.03-o()*13.48,2);for(let e=0;e<1280;e++)s((o()-.5)*4.312,7.202,-26.19-o()*4.152,1),s((o()-.5)*12.27,6.52,1.56+o()*7.8,1);for(let e=0;e<568;e++)s((o()-.5)*1.544,.4+o()*2.28,-o()*26.6,2);for(let e=0;e<36;e++)s(-.727+o()*.019,2.396,-39.76+o()*.021,3,e/36),s(-.737+o()*.019,2.398,-45.366+o()*.018,3,e/36),s(-.841+o()*.016,.444,-.583+o()*.064,3,e/36),s(.74+o()*.01,.455,-12.501+o()*.052,3,e/36);for(let[e,t,n]of[[0,4.381,-36.91],[0,4.381,-44.19],[.19,2.638,-1.14],[.16,2.549,-5.235],[.269,2.459,-9.614],[.11,2.43,-24.964],[0,3.633,-30.61],[.872,1.921,-7.511],[.217,2.534,-20.997],[.737,2.339,-18.985]])for(let r=-1;r<=1;r++)s(e+.266*r,t,n,4);for(let[e,t,n]of[[-.132,4.178,-39.193],[.184,4.201,-46.142],[-1.03,1.935,-2.89],[.847,2.322,-1.39],[-.633,2.186,-11.8],[-1.944,2.37,-28.49],[.31,4.21,-33.247]])s(e,t,n,5);for(let[e,t,n]of[[-.767,2.277,-39.76],[-.757,2.266,-45.368],[-.843,.297,-.596],[.794,.337,-12.533],[1.68,.294,-29.91],[2.67,.294,-14.921]])s(e,t,n,6);for(let e=0;e<32;e++)s(4.55,3.37,-41.95,3,e/32),s(2.941+o()*.046,2.89,-42.125+o()*.044,7,e/32),s(6.636+o()*.049,3.191,-40.044+o()*.069,7,e/32);s(3.085,4.062,-41.436,5),s(4.526,3.365,-41.97,6);let c=new S;c.setAttribute(`position`,new i(t,3)),c.setAttribute(`kind`,new i(n,1)),c.setAttribute(`phase`,new i(r,1));let l=new x({transparent:!0,blending:2,depthWrite:!1,uniforms:{clock:this.clock,uOutage:this.power},vertexShader:It,fragmentShader:Lt}),u=new de(c,l);u.frustumCulled=!1,this.group.add(u),e.add(this.jet,this.group)}set mainPass(e){this.group.visible=e}update(e,t,n,r=-100){this.power.value.copy(n),this.clock.value=e,Math.abs(r)<1.91?(this.jet.visible=!0,this.jet.position.set(13.93+r*4,77-r*3.03,-40.92+r*59.4),this.jet.rotation.set(.01,-1.504,-.031,`YXZ`)):(this.jet.visible=Math.abs(t)<1.38,this.jet.position.set(t*59.4,269-t*3.7,-28.37),this.jet.rotation.set(-.096,.11,.024))}},zt=new e(-1,1,1,-1,0,1),Bt=new class extends S{constructor(){super(),this.setAttribute(`position`,new i([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new i([0,2,0,0,2,0],2))}},Vt=class{constructor(e){this._mesh=new o(Bt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ht=`
attribute vec2 atlas;
uniform float uTime;
uniform vec4 uBridge,uFoot,uCross;
attribute vec4 baked;
attribute vec4 tint,spill;
varying vec3 vSpill;
varying vec3 vWorld, vN;
varying vec4 vBaked,vTint;
varying vec2 vAtlas,vMap;
void main(){
  vWorld=(modelMatrix*vec4(position,1.)).xyz;
  vN=mat3(modelMatrix)*normal;
  #ifdef PAIL
    // Keep the water almost level while carrying the pail.
    if(cameraPosition.x>4.6&&length(cameraPosition-vWorld)<1.55){
      vec3 local=position-vec3(6.72,2.381,-41.685);
      if(tint.r>.70&&tint.r<.73&&tint.b>.70&&tint.b<.73&&local.x<-.016&&cameraPosition.x>7.63){
        // Pivot the wire from its stowed position about the two rim pins.
        vec3 folded=local-vec3(0.,.010,0.);
        vec3 raised=vec3(-.52*folded.x+.854*folded.y,-.854*folded.x-.52*folded.y,folded.z);
        vWorld+=mat3(modelMatrix)*(raised-folded);
      }
      if(local.y>-.009 && local.y<.009 && tint.g>tint.r && tint.r<.4){
        float roll=.064*sin(4.1*uTime)+.074*uBridge.x*sin(11.*uTime);
        vWorld.y+=local.x*roll+local.z*(.052*cos(uTime*3.25));
        vN=normalize(vec3(roll,1.,.048*cos(uTime*3.25)));
      }
    }
  #endif
  #ifdef PLANK
    float index=floor((position.x-9.95)*4.);
    float mid=10.075+.25*index;
    float age=uFoot.y;
    float kick=exp(-age*6.)*sin(age*21.);
    float stepHere=exp(-41.*pow(abs(mid-uFoot.x),2.));
    float weight=exp(-16.*pow(abs(mid-uCross.x),2.));
    float own=exp(-28.*pow(abs(mid-cameraPosition.x),2.));
    vWorld.y-=(.033*stepHere*kick+.027*weight+.014*own)*(1.+(position.z+40.92)*.27*uFoot.z);
    vWorld.y+=.003*uBridge.x*sin(uTime*49.+index*.27);
  #endif
  #ifdef RAIL
    float clatter=exp(-5.*uFoot.y)*sin(uFoot.y*47.)*exp(-.67*abs(position.x-uFoot.x));
    vWorld.z+=(.01*clatter+.005*uBridge.x*sin(uTime*47.+position.x))*clamp(position.y-1.98,0.,1.);
  #endif
  #ifdef SAG
    float off=clamp((position.x-8.)*(19.95-position.x)*.028,0.,1.)*clamp((position.z+50.92)*(-30.92-position.z)*.012,0.,1.);
    vWorld.z+=off*(.033*sin(position.x*.28+uTime*1.203+position.y)+uBridge.x*.185*sin(uTime*9.1+position.y*.2));
    vWorld.y+=off*.068*uBridge.x*sin(uTime*12.2+position.z);
  #endif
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
`,Ut=`
uniform sampler2D uMap,uBump,uLightmap,uMarketMap,uReflection,uShadow,uGrime;
${Ze}
uniform float uCircuit,uDiningTV,uDoor;
uniform vec4 uBridge,uFoot,uCross;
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
  #ifdef SHAFT
    if(cameraPosition.y<1.89&&p.y<1.97)discard;
  #endif
  vec3 n=normalize(vN);
  vec3 ray=cameraPosition-p;
  float distanceToView=length(ray);
  vec3 eye=ray/distanceToView;
  vec3 albedo=vTint.rgb;
  float rough=.55;
  vec3 gn=n;
  vec2 texOffset=vec2(0.);
  float water=0.;
  #if defined(HALL) || defined(DECK)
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
        #ifdef DECK
        // Water collects in streaks along the timber. A sole expels the
        // surface film and a travelling wave catches the opposite windows.
        float top=step(.78,gn.y)*step(1.84,p.y)*step(p.y,2.027);
        float alley=step(19.94,p.x);
        vec2 qd=(p.xz-vec2(23.98,-40.92))*vec2(.75,1.43);
        float tide=1.-smoothstep(.0,.094,length(qd)-uBridge.z*1.26+(h-.17)*.87);
        if(alley>.5){
          vec2 grid=fract(xz*5.2);
          float edge=min(min(grid.x,grid.y),min(1.-grid.x,1.-grid.y));
          float joint=1.-smoothstep(.006,.023+fwidth(grid.x),edge);
          albedo*=mix(vec3(.74,.82,.73),vec3(.21,.34,.28),step(.38,abs(p.z+40.92)))*(.97-.49*joint);
          albedo*=.81+.31*fract(dot(floor(xz*5.2),vec2(.324,.238)));
          tide=max(tide,joint*smoothstep(.01,.4,uBridge.z)*(1.-smoothstep(.01,.21,length(qd)-uBridge.z*1.26)));
        }
        water=top*mix(.21+.75*smoothstep(.127,.324,h),.047+.953*tide*step(.01,uBridge.z),alley);
        float idx=floor((19.95-p.x)*2.);
        float foot=mod(idx,2.)*2.-1.;
        vec2 q=vec2((p.z+40.92)*foot-.105,19.70-idx*.5-p.x);
        q.x-=.104*q.y;
        float toe=length((q-vec2(-.007,.057))*vec2(1.44,.91))-.081;
        float heel=length((q-vec2(.005,-.084))*vec2(1.12,.87))-.052;
        float sole=min(min(toe,heel),length((q-vec2(.022,-.012))*vec2(1.64,.77))-.043);
        float ready=uFoot.w-idx;
        float age=ready>1.05?2.:uFoot.y;
        float tread=1.-smoothstep(-.003,.004,sole+(h-.23)*.035);
        track=tread*step(.5,ready)*step(.0,idx)*smoothstep(.0,.119,age-q.y*.416)*top;
        vec2 puddle=p.xz-vec2(uFoot.x,-40.92+.105*uFoot.z);
        float front=length(puddle)-age*.64;
        float ring=sin(front*142.)*exp(-sq(front*13.))*max(0.,1.-age*1.25);
        vec2 cell=floor(p.xz*1.92);
        float seed=fract(sin(dot(cell,vec2(21.32,63.174)))*6137.);
        vec2 rain=ripple(p.xz,(cell+.26+.47*vec2(seed,fract(seed*4.32)))/1.92,seed);
        vec2 waves=rain*.23*(1.-alley)+puddle/(length(puddle)+.01)*ring*.38;
        waves+=uBridge.z*alley*.21*ripple(xz,vec2(23.68,-40.88),.37);
        slopes=mix(slopes*1.15,slopes*.28,water)+top*waves;
        texOffset=slopes*.169;
        rough=mix(rough,.14,water);
        albedo*=mix(1.46,.72,water)*(1.-.91*track);
        albedo+=top*(1.-smoothstep(.003,.017,abs(sole)))*step(.5,ready)*step(.0,idx)*vec3(.158,.235,.266)*exp(-age*1.82);
        #elif defined(HALL)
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
    #ifdef SHAFT
      float course=floor((p.y-1.98)/2.89);
      float roomY=mod(p.y-1.98,2.89);
      float side=abs(gn.z)>.6?p.x-13.95:p.z+40.92;
      float size=abs(gn.z)>.6?3.:2.72;
      float pane=abs(gn.z)>.6?mod(side,size)-1.5:mod(side+1.36,size)-1.36;
      float seed=fract(sin(dot(vec2(course,floor((side-pane)/size+.5)),vec2(3.24,7.26)))*367.);
      float where=fract(uTime*.046+seed);
      float cx=pane-mix(-2.3,2.3,smoothstep(.41,.84,where));
      float cy=roomY-1.54+abs(sin(uTime*4.3))*.021;
      float head=length(vec2(cx*1.17,cy))-.159;
      float body=length(vec2(cx*1.89,cy+.532))-.47;
      float torso=min(min(head,body),max(abs(cx)-.083,abs(cy+.172)-.114));
      float human=1.-smoothstep(-.046,.093,torso);
      emission*=1.-.9*human*step(.47,seed)*step(uCross.w,1.3);
      float warm=step(albedo.b,albedo.r);
      emission*=1.-.58*uBridge.x*step(.41,seed);
      emission*=1.+.091*(uTv-1.)*(1.-warm);
      albedo*=.81+.17*cos(pane*8.12)+.18*roomY;
    #endif
    if(p.x<2.&&p.z<-33.039 && p.z>-35.043){
      float x=p.x-uVisitor,y=p.y-3.36;
      float head=length(vec2(x*1.342,y-.18));
      float body=length(vec2(x*1.62,y+.443));
      float shape=min(head-.223,body-.535);
      albedo*=mix(.045,1.,smoothstep(-.027,.046,shape));
    }
    if(p.z<-35.05 && p.x < 1.28){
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
    #ifdef DINING
    q=vMap-.5;
    #endif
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
    #ifdef DINING
      float line=sin(26.*uTime+q.y*18.);
      emission=mix(.014,field*uTv*1.43,uDiningTV);
      albedo=mix(vec3(.018,.027,.028),mix(vec3(.066,.186,.293),vec3(.694,.815,.832),noise*.34+step(.05,bars)*.094+step(.481,bars)*.26)*scan*(.84+.12*line),uDiningTV);
    #endif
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

  }
  if(uCut>0.) {
    float elapsed=uCut-clamp((p.z+26.)*.142,0.,3.61);
    float dim=smoothstep(.0,.215,elapsed)*(1.-smoothstep(9.,10.4,elapsed));
    dim*=smoothstep(-28.75,-25.,p.z)*(1.-smoothstep(-4.,-.2,p.z));
    vec3 unlit=outgoing*vec3(.037,.076,.102);
    float warm=smoothstep(.11,.48,albedo.r-albedo.g);
    outgoing=mix(outgoing,unlit+outgoing*warm*.23,dim);
  }
  #ifdef PAIL
    if(cameraPosition.x>7.61){
      float rim=pow(1.-ndv,2.);
      float reflected=smoothstep(.0,.17,gn.y);
      if(vTint.g>vTint.r&&vTint.r<.087&&gn.y>.6){
        vec2 q=p.xz*vec2(3.,5.)+vec2(.02,.005)*uTime;
        vec2 wave=texture2D(uGrime,q).rg-.28;
        vec3 sky=vec3(.139,.214,.274)*(1.+wave.x*.84);
        vec2 uv=vec2(gl_FragCoord.x/uSize.x,1.-gl_FragCoord.y/uSize.y);
        vec3 echo=texture2D(uReflection,uv+wave*.09).rgb;
        outgoing=mix(vec3(.014,.041,.043),sky,.111+rim*.34)+min(echo,vec3(.302))*.154;
        outgoing+=vec3(.25,.146,.082)*exp(-pow(abs(p.x-14.3)*1.1,2.))*max(.0,wave.y+.34);
      }else{
        outgoing*=.87+.31*reflected;
        outgoing+=vec3(.037,.056,.074)*(.056+.56*rim)*(.37+.59*reflected);
      }
    }
  #endif
  #ifdef SHAFT
    float fade=1.-.58*uBridge.x*exp(-abs(p.y-3.3)*.08);
    outgoing*=fade;
    vec2 shift=p.xz-vec2(14.28,-39.31);
    float lamp=exp(-dot(shift,shift)*1.09);
    outgoing+=vec3(.62,.27,.083)*lamp*albedo*max(0.,gn.y);
    #ifdef DECK
      outgoing+=vec3(.018,.027,.032)*water*(1.-track)*(1.-.74*step(19.9,p.x));
      outgoing*=1.-.72*track;
      outgoing+=.042*track*vec3(.35,.48,.6)*(.5+.5*sin(p.x*289.));
    #endif
  #endif
  float outage=switchedOff(-p.z);
  if(p.x>.96&&p.x<8.69&&p.y<4.858&&p.y>1.86&&p.z<-39.57&&p.z>-44.76)outage=max(outage,uBridge.y);
  // Leave a faint diffuse silhouette. Even 1% of an HDR tube's radiance
  // stays conspicuous after tone mapping. The torch is added separately.
  vec3 unpowered=albedo*vec3(.002,.003,.0035)/(1.+emission);
  outgoing=mix(outgoing,unpowered,outage);
  if(p.z<-39. && p.z>-45. && p.x<1.3){
    float pool=1.-smoothstep(.12,1.55,abs(p.z+41.97));
    outgoing+=albedo*vec3(.43,.219,.063)*pool*uDoor*smoothstep(-.3,1.26,p.x);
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
    #ifdef DECK
    mixAmt*=step(.78,gn.y)*step(1.84,p.y)*step(p.y,2.027)*(.32+.55*water)*(1.-track*.97)*(1.-.32*step(19.9,p.x));
    #endif
    #ifdef HALL
    mixAmt*=.54+.26*water;
    mixAmt*=1.-.885*track;
    #endif
    outgoing=outgoing*(1.-.609*mixAmt)+reflected*mixAmt;
  #endif
  float fog=1.-exp(-distanceToView*(.0125+smoothstep(7.,28.,distanceToView)*.038));
  vec3 haze=mix(vec3(.028,.063,.069),vec3(.212,.328,.412),smoothstep(3.,17.,p.y));
  #ifdef SHAFT
    haze=mix(vec3(.013,.029,.037),vec3(.162,.268,.354),smoothstep(1.,26.,p.y));
    haze*=1.-.34*uBridge.x;
    fog=1.-exp(-distanceToView*(.013+smoothstep(6.,32.,distanceToView)*.021));
  #endif
  float redScatter=exp(-.077*dot(p-vec3(.48,1.42,-15.78),p-vec3(.48,1.42,-15.78)));
  haze=mix(haze,vec3(.189,.021,.012),redScatter*sat(uCircuit));
  #ifdef OUTSIDE
    haze=vec3(.175,.225,.266);
  #endif
  haze*=1.-.965*outage;
  vec3 combined=mix(outgoing,haze,fog);
  #ifdef HORIZON
    combined=mix(combined,vec3(.408,.578,.674),smoothstep(8.,11.11,p.y)*(1.-outage));
  #endif
  gl_FragColor=vec4(combined,1.);
}
`,Wt=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Gt=`
  varying vec2 vUv;
  uniform sampler2D uScreen;
  uniform vec4 uBridge;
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
    gl_FragColor=vec4((c+grain*.029)*(1.-uBridge.w),1.);
  }
`,Kt=new Set([`family`,`oilcloth`,`quilt`,`terrazzo`,`residence`,`signs`,`paper`,`flats`,`shelves`,`street`,`roadend`,`market`,`ceramic`,`wing`]),qt=new Set([`cement`,`jade`,`stucco`,`metal`,`rust`,`flake`,`shutter`,`porcelain`]),Jt={wet:1.1,stucco:1.03,metal:1.04,wood:.7,cement:1.6,jade:1.06,shutter:.628},Yt=new h().makeScale(1,-1,1);async function Xt(e,t){return Mt(`scene/`+e,async n=>{let r=await fetch(n);if(!r.ok)throw Error(e+` `+r.status);if(t===`json`)return await r.json();let i=r.body.pipeThrough(new DecompressionStream(`gzip`));return await new Response(i).arrayBuffer()})}var Zt=class{landing=new at;market;gl;scene=new pe;eye=new te(68,1,.035,340);reflection=new te;flash=new te(55,1,.056,13);color;water;shadow;depthMaterial=new l({colorWrite:!1,side:2});interiors=new C(.05,.061,.045);sky=new C(.408,.578,.674);unlit=new C(29e-5,55e-5,68e-5);backdrop=new C;screen;cut=0;common={uBridge:{value:new he},uFoot:{value:new he},uCross:{value:new he},uOutage:{value:new y(-100,1,0)},uDoor:{value:0},uDiningTV:{value:1},uHouse:{value:new he},uMarketMap:{value:null},uCircuit:{value:1},uLightmap:{value:null},uReflection:{value:null},uShadow:{value:null},uGrime:{value:null},uScreen:{value:null},uTime:{value:0},uSize:{value:new ge},uLamp:{value:0},uFlicker:{value:1},uTv:{value:1},uChannel:{value:1},uVisitor:{value:0},uCut:{value:0},uBeamMatrix:{value:new h},uFlash:{value:new y},uExposure:{value:.89},uSource:{value:Array.from({length:7},()=>new he)},uPower:{value:Array.from({length:7},()=>new y)}};lights=[];batches=[];channel=1;visitor=-10;reducedFlicker=!1;weather=new St(this.scene);atmosphere=new Rt(this.scene);fly=10;layout;quality=1;constructor(e){this.gl=new _e({canvas:e,alpha:!1,powerPreference:`high-performance`,antialias:!1});let t=this.gl.extensions.has(`EXT_color_buffer_float`);this.gl.info.autoReset=!1;let n=t?f:ee;this.market=new jt(this.scene,n),this.color=new r(1,1,{type:n,generateMipmaps:!0,minFilter:p}),this.water=new r(1,1,{type:n}),this.shadow=new r(768,768,{depthTexture:new me(768,768,re)}),this.common.uShadow.value=this.shadow.depthTexture,this.common.uReflection.value=this.water.texture,this.common.uScreen.value=this.color.texture,this.scene.background=this.sky,this.eye.rotation.order=`YXZ`,this.screen=new Vt(new x({uniforms:this.common,vertexShader:Wt,fragmentShader:Gt,depthTest:!1,depthWrite:!1})),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio||1,Math.sqrt(225e4/(e*t)),1.65)*this.quality,r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.gl.setSize(r,i,!1),this.eye.aspect=e/t,this.eye.updateProjectionMatrix(),this.color.samples=this.quality>=.99?Math.min(this.gl.capabilities.maxSamples,2):0,this.color.setSize(r,i),this.water.setSize(Math.floor(r*.512),Math.floor(i*.512)),this.market.resize(r,i),this.common.uSize.value.set(r,i)}async init(e){this.layout=await Xt(`alley.json`,`json`);let n=Xt(`alley.bin`,`gzip`),r=new fe,i=matchMedia(`(pointer: coarse)`).matches,a=i&&!window.kowloonFiles?`compact/`:``,s=new Map,c=new Map,l=new Set([`scene/lightmap`,`scene/market-light`,`materials/stucco`]);for(let e of this.layout.batches)if(![`plain`,`glass`,`crt`].includes(e.material)){if(Kt.has(e.material))l.add(`photographs/`+e.material);else{let t=e.material===`wet`?`road`:e.material;l.add(`materials/`+t),l.add(`materials/`+t+`-nr`)}}let[d]=await Promise.all([n,Nt(l,i?7:10,async n=>{let o=await Mt(a+n+`.webp`,e=>r.loadAsync(e));n.startsWith(`scene/`)?(o.flipY=!1,o.minFilter=u,o.generateMipmaps=!1):((n.startsWith(`materials/`)||/^photographs\/(ceramic|oilcloth|quilt|terrazzo)$/.test(n))&&(o.wrapS=o.wrapT=ce),n.endsWith(`-nr`)||(o.colorSpace=t),o.anisotropy=i?2:4),s.set(n.split(`/`)[1],o),e(s.size/l.size*.77)})]);this.common.uLightmap.value=s.get(`lightmap`),this.common.uMarketMap.value=s.get(`market-light`),this.market.assignDust(s.get(`stucco`)),this.common.uGrime.value=s.get(`stucco`);let f=0;for(let e of this.layout.batches){let t=new S,n=e.vertices,r=(e,r)=>{t.setAttribute(e,new g(new Float32Array(d,f,n*r),r)),f+=n*r*4};r(`position`,3),r(`uv`,2),t.setAttribute(`atlas`,new g(new Uint16Array(d,f,n*2),2,!0)),f+=n*4,t.setAttribute(`normal`,new g(new Int8Array(d,f,n*3),3,!0)),f+=n*3;for(let e of[`baked`,`tint`,`spill`])t.setAttribute(e,new g(new Uint8Array(d,f,n*4),4,!0)),f+=n*4;f+=n%4,t.setIndex(new g(new Uint32Array(d,f,e.indices),1)),f+=e.indices*4;let i=e.material,a=e.motion?.endsWith(`Lamp`),l=e.motion===`pail`||e.motion===`sag`||e.motion===`rails`||e.motion===`planks`||e.motion===`laundry`||e.motion===`redBulb`||e.motion===`flatTV`?e.motion:``,u=e.zone>=8,p=u&&(e.material===`floor`||e.zone===10&&i===`cement`&&!e.motion||e.motion===`planks`&&i===`wood`),m=i+(u?p?`-deck`:`-shaft`:``)+(a?`-bulb`:``)+l;if(!c.has(m)){let e=i===`wet`?`road`:i,t={};[`plain`,`glass`,`crt`].includes(i)?t.FLAT=1:Kt.has(i)||(t.SCAN=1),(i===`wet`||i===`asphalt`||i===`floor`)&&(t.WET=1),i===`floor`&&!u&&(t.HALL=1),u&&(t.SHAFT=1),p&&(t.WET=1,t.DECK=1),l===`pail`&&(t.PAIL=1),l===`sag`&&(t.SAG=1),l===`planks`&&(t.PLANK=1),l===`rails`&&(t.RAIL=1),l===`flatTV`&&(t.DINING=1),l===`laundry`&&(t.LINEN=1),l===`redBulb`&&(t.RED=1),a&&(t.PENDANT=1),i===`ceramic`&&(t.TILES=1),i===`market`&&(t.PORK=1),i===`roadend`&&(t.HORIZON=1),i===`glass`&&(t.GLASS=1),i===`crt`&&(t.CRT=1),qt.has(i)&&(t.WEATHER=1),(i===`street`||i===`flats`||i===`roadend`)&&(t.OUTSIDE=1);let n={...this.common,uMap:{value:s.get(e)??null},uBump:{value:s.get(e+`-nr`)??null},uBumpScale:{value:Jt[i]??1}};c.set(m,new x({vertexShader:Ht,fragmentShader:Ut,uniforms:n,defines:t}))}let h=new o(t,c.get(m));e.motion&&(e.zone>=6?this.landing:this.market).bind(e.motion,h),h.name=i+`/`+e.zone,h.matrixAutoUpdate=!1,this.batches.push({mesh:h,motion:e.motion,zone:e.zone,material:i}),this.scene.add(h)}if(f!==d.byteLength)throw Error(`Level binary length mismatch`);this.lights=this.layout.fixtures.map(e=>({p:new y().fromArray(e.pos),c:new y().fromArray(e.color),r2:e.radius*e.radius,d2:0,switched:!!e.circuit})),e(.89),await this.gl.compileAsync(this.scene,this.eye),e(1)}draw(e,t,n=1,r){let{gl:i,scene:a,eye:o,common:s,reflection:c,flash:l}=this;i.info.reset();let u=this.landing.pose,d=Xe(-o.position.z,u.arrival,u.restore);s.uOutage.value.set(u.arrival,u.restore,d),s.uDoor.value=u.door,s.uDiningTV.value=+!!u.tv;let f=u.bridge;s.uBridge.value.set(f.gust,f.dark,f.seep,f.fade),s.uFoot.value.set(f.last,e-f.stamp,f.leg,f.footprints),s.uCross.value.set(f.guest,f.open,e-f.player,f.flight),this.atmosphere.update(e,this.fly,s.uOutage.value,f.flight),this.atmosphere.mainPass=!1,o.updateMatrixWorld();let p=o.position,m=-p.z;this.market.update(e,t,m);let h=this.landing.pose;m>18&&this.landing.update(e,o),s.uHouse.value.set(h.wet,h.red,h.visitor,h.arrival),s.uCircuit.value=this.market.pose.power,s.uExposure.value=n,s.uTime.value=e;let g=this.reducedFlicker?1:e%8.697;s.uChannel.value=this.channel,s.uVisitor.value=this.visitor,s.uCut.value=this.cut,s.uFlicker.value=g<.063||g>.147&&g<.195||g>.359&&g<.411?.084:.992+.008*Math.cos(214*e),s.uTv.value=this.reducedFlicker?1:1.125+.293*Math.sin(31*e)*Math.cos(3.23*e);for(let e of this.lights)e.d2=e.p.distanceToSquared(p);this.lights.sort((e,t)=>e.d2-t.d2);for(let e=0;e<7;e++){let{p:t,c:n,r2:r,switched:i}=this.lights[e];s.uSource.value[e].set(t.x,t.y,t.z,r),s.uPower.value[e].copy(n),i&&s.uPower.value[e].multiplyScalar(s.uCircuit.value)}let _=p.x>1.48&&m>36&&u.door>.95;this.weather.group.visible=!1,_&&this.weather.update(e,f,s.uSize.value.y,s.uGrime.value);let v=()=>{for(let e of this.batches)e.mesh.visible=e.zone>=8?_:e.zone<6&&_?!1:e.zone===7?h.door>.001&&m>32&&(p.x>1.19||Math.abs(m-41.97)<5.95):e.zone===6?m>19.9:e.zone===5?m<35.1:e.zone===4?m>20||m<3||o.rotation.x>.38:e.zone===3?m>12.7:e.zone===0||e.zone===1?m<20.3:e.zone!==2||m<23.2};if(v(),s.uLamp.value=t,t>.001){l.position.set(.148,-.136,-.061).applyQuaternion(o.quaternion).add(p),l.quaternion.copy(r??o.quaternion),l.updateMatrixWorld(),s.uFlash.value.copy(l.position),s.uBeamMatrix.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);for(let e of this.batches)[`paper`,`residence`,`floor`,`signs`,`wet`,`asphalt`,`street`,`roadend`,`flats`,`shelves`,`crt`].includes(e.material)&&(e.mesh.visible=!1);a.overrideMaterial=this.depthMaterial,i.setRenderTarget(this.shadow),i.render(a,l),a.overrideMaterial=null,v()}c.copy(o,!1),c.matrixWorld.multiplyMatrices(Yt,o.matrixWorld).multiply(Yt),m>31.93&&(c.matrixWorld.elements[13]+=2*Ce),c.matrixWorld.decompose(c.position,c.quaternion,c.scale);for(let e of this.batches)(e.material===`wet`||e.material===`asphalt`||e.material===`floor`||m>31.93&&e.zone<6||e.zone===10&&(e.material===`cement`||e.motion===`planks`)||e.motion===`pail`||e.zone===9&&p.x<7.91)&&(e.mesh.visible=!1);this.scene.background=this.backdrop.copy(m>31.93?this.interiors:this.sky).lerp(this.unlit,d),i.setRenderTarget(this.water),i.render(a,c),this.scene.background=this.backdrop.copy(this.sky).lerp(this.unlit,d),v(),this.market.transmit(i,a,o),this.weather.group.visible=_,this.atmosphere.mainPass=p.x<7.86,i.setRenderTarget(this.color),i.render(a,o),i.setRenderTarget(null),this.screen.render(i)}},Qt=[-.98,1.16,-5.04],$t=[-.95,1.03,-6.37],F=(e,t)=>e+Math.random()*(t-e),en=e=>Math.min(1,Math.max(0,e)),tn=new y,nn=new y,rn=class{ctx;main;indoors;airwell;courtPlaying=!1;roomVoice;upperFan;upstairsWater;hallNoise;diningTV;kitchenBed;ceilingFan;stairBed;tenants={};tenantReady;nearby;heldLine;filtered=0;motorOn=!0;veil=0;echo;white;tv;tvNoise;airline;motor;turbine;sources=[];channel=1;muted=!1;volume=.71;dripTime=0;clatter=0;rattle=0;talk;active=!1;water;wheel;radio;voice;handle;noiseAt=0;sounds={};current;serial=0;pending={};nextTick=0;lastFlicker=0;nextFoot=0;stepIndex=0;replyAt=0;taps=0;previousTaps=0;setVolume(e,t){this.volume=e,this.muted=t,this.ctx&&this.main.gain.setTargetAtTime(t||!this.active?0:e,this.ctx.currentTime,.045)}reset(){this.pause(),this.quiet(),this.hush(),this.nextFoot=0,this.filtered=0,this.veil=0,this.channel=1,this.noiseAt=this.nextTick=this.lastFlicker=this.rattle=this.clatter=this.dripTime=0,this.previousTaps=this.taps=this.stepIndex=0,this.ctx&&(this.leaveCourt(),this.tvNoise.gain.gain.setTargetAtTime(.016,this.ctx.currentTime,.035),this.tv.gain.gain.setTargetAtTime(.68,this.ctx.currentTime,.035))}resume(){if(!this.ctx){if(!window.AudioContext)return;let e=this.ctx=new AudioContext;this.main=e.createGain(),this.main.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-11,t.knee.value=12,t.ratio.value=5,this.main.connect(t).connect(e.destination),this.echo=e.createConvolver();let n=e.createBuffer(2,Math.round(e.sampleRate*1.86),e.sampleRate);for(let t=0;t<2;t++){let r=n.getChannelData(t);for(let t=0;t<r.length;t++){let n=t/e.sampleRate;r[t]=n<.019?0:F(-1,1)*Math.exp(-4.53*n)}}this.echo.buffer=n,this.indoors=e.createGain(),this.indoors.connect(this.main),this.indoors.connect(this.echo);let r=e.createGain();r.gain.value=.293,this.echo.connect(r).connect(this.main),this.white=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let i=this.white.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=F(-1,1);let a=(e,t,n,r=.1,i=1.5)=>{let a=this.spatial(e,t,i,this.indoors);return this.loop(a.filter,n,r),this.sources.push(a),a};a([-1,2,2.05],.267,644,.48,3.6),a([.48,5.1,-28.1],.131,2294,.55,5.2),a([1.08,2.22,-3.12],.082,161,2.66),a([-.93,2.48,-8.61],.091,126,1.05),a([1.58,1.53,-12.6],.103,536,2.01);let o=a([.1,2.48,-9.62],.021,3721,.77,1.1);this.osc(o.filter,99.96,.017,`triangle`),this.osc(o.filter,199.91,.008);let s=e.createGain();s.gain.value=.047,s.connect(this.main),this.stairBed=s,this.osc(s,48,.352),this.osc(s,48.75,.306),this.osc(s,72.1,.126),this.loop(s,99,.84),this.tv=this.spatial(Qt,.68,1.54,this.indoors),this.tvNoise=a(Qt,.016,2840,.61,1.43),this.airline=a([40,19,-26],0,145,.388,22),this.loop(this.airline.filter,544,.666),this.motor=this.osc(this.airline.filter,82,.389),this.turbine=this.osc(this.airline.filter,192,.09,`sawtooth`),this.water=a(w.water,.18,2517,.65,.941),this.loop(this.water.filter,829,.652),this.loop(this.water.filter,5531,1.347),this.wheel=a(w.fan,.032,173,1.061),this.osc(this.wheel.filter,76,.096,`triangle`),this.radio=this.spatial(w.radio,1.17,4.64),this.voice=this.spatial(w.voice,1.162,3.382),this.handle=this.spatial(w.cord,1.27,2.356),this.diningTV=a([3.29,2.94,-40.23],0,3135,.78,1.05),this.ceilingFan=a([3.28,4.34,-42.4],0,146,1.31,1.05),this.osc(this.ceilingFan.filter,78,.087,`triangle`),this.kitchenBed=a([6.637,3.191,-40.044],0,2310,.89,1.34),this.upperFan=a(E.fan,0,348,.83,.958),this.osc(this.upperFan.filter,82,.115,`triangle`),this.upstairsWater=a([-.771,2.06,-40.71],0,2674,.59,.757),this.hallNoise=a(E.tv,0,2589,.68,.737),this.roomVoice=this.spatial(E.entry,0,1.32),this.roomVoice.panner.panningModel=`HRTF`,this.roomVoice.filter.Q.value=.38,this.roomVoice.panner.rolloffFactor=1.27;for(let t of Object.keys(N))this.pending[t]=Mt(`sound/`+N[t].url+`.mp3`,async n=>{let r=await fetch(n);if(!r.ok)throw Error(`Audio unavailable`);this.sounds[t]=await e.decodeAudioData(await r.arrayBuffer())}).catch(()=>{});this.tenantReady=Nt(Object.keys(D),4,async t=>{try{this.tenants[t]=await Mt(`sound/tenants/`+t+`.mp3`,async t=>{let n=await fetch(t);if(!n.ok)throw Error(`Voice unavailable`);return e.decodeAudioData(await n.arrayBuffer())}),this.heldLine?.id===t&&this.startNeighbour()}catch{}})}this.active=!0,this.ctx.resume().catch(()=>{}),this.setVolume(this.volume,this.muted)}pause(){this.active=!1,this.setVolume(this.volume,this.muted),setTimeout(()=>{this.active||this.ctx?.suspend().catch(()=>{})},45)}spatial(e,t,n=1,r){let i=this.ctx,a=i.createGain(),o=i.createBiquadFilter(),s=i.createPanner();return o.type=`lowpass`,o.frequency.value=12e3,s.distanceModel=`inverse`,s.refDistance=n,s.rolloffFactor=1.38,s.setPosition(...e),a.gain.value=t,o.connect(s).connect(a).connect(r??this.main),r||a.connect(this.echo),{gain:a,panner:s,filter:o}}osc(e,t,n,r=`sine`){let i=this.ctx,a=i.createOscillator(),o=i.createGain();return a.type=r,a.frequency.value=t,o.gain.value=n,a.connect(o).connect(e),a.start(),a}loop(e,t,n){let r=this.ctx,i=r.createBufferSource(),a=r.createBiquadFilter();i.buffer=this.white,i.loop=!0,a.type=`bandpass`,a.frequency.value=t,a.Q.value=n,i.connect(a).connect(e),i.start(0,F(0,2.95))}ping(e,t,n,r,i=0,a,o=`sine`,s=.74,c=.007){if(!this.ctx||!this.active)return;let l=this.ctx,u=l.currentTime+i,d=l.createGain();if(d.gain.setValueAtTime(1e-5,u),d.gain.linearRampToValueAtTime(r,u+Math.min(c,n*.48)),d.gain.exponentialRampToValueAtTime(1e-5,u+n),d.connect(a??this.main),a||d.connect(this.echo),o===`noise`){let r=l.createBiquadFilter(),i=l.createBufferSource();i.buffer=this.white,r.type=`bandpass`,r.Q.value=s,r.frequency.setValueAtTime(e,u),r.frequency.exponentialRampToValueAtTime(t,u+n),i.connect(r).connect(d),i.start(u,F(0,1)),i.stop(u+n)}else{let r=l.createOscillator();r.type=o,r.frequency.setValueAtTime(e,u),r.frequency.exponentialRampToValueAtTime(t,u+n),r.connect(d),r.start(u),r.stop(u+n)}}get ready(){return Promise.all([...Object.values(this.pending),this.tenantReady])}hush(){if(this.nearby&&this.ctx){let e=this.ctx.currentTime;this.roomVoice.gain.gain.setTargetAtTime(0,e,.004),this.nearby.stop(e+.021)}this.nearby=void 0,this.filtered=-1,this.heldLine=void 0}neighbour(e,t,n){if(!this.ctx)return;this.hush();let r=this.roomVoice.panner;r.setPosition(...t);let i=e!==`clock`&&e!==`rain`&&e!==`mist`&&D[e].kind===`court`,a=e===`homeMing`||e===`washUp`;r.refDistance=a?6.3:i?5.6:n?3.37:1.12,r.rolloffFactor=a?.48:i?.65:n?.576:1.287,this.heldLine={id:e,at:this.ctx.currentTime},e===`rain`||e===`mist`||e===`clock`?this.pending[e]?.then(()=>this.startNeighbour()):this.startNeighbour()}startNeighbour(){if(!this.ctx||!this.heldLine||this.nearby)return;let{id:e,at:t}=this.heldLine,n=e===`clock`||e===`rain`||e===`mist`?this.sounds[e]:this.tenants[e],r=this.ctx.currentTime-t;if(!n||r>=n.duration)return;let i=this.ctx.createBufferSource();i.buffer=n,i.connect(this.roomVoice.filter),i.start(0,r),this.nearby=i}acoustics(e,t,n,r,i){if(!this.ctx)return;let a=this.ctx.currentTime,o=this.roomVoice.gain.gain;(Math.abs(this.filtered-e)>.001||e===0&&this.filtered!==0)&&(this.filtered=e,o.setTargetAtTime(e,a,e>0?.028:.005)),e&&this.roomVoice.filter.frequency.setTargetAtTime(t,a,.06),this.upstairsWater.gain.gain.setTargetAtTime(.097*r,a,.167),this.stairBed.gain.setTargetAtTime(.047*(1-.923*i),a,.175),this.motorOn=n,this.veil=i}courtSources(){let e=this.spatial([14.9,-1.6,-38.1],0,6.35);this.loop(e.filter,634,.61),this.loop(e.filter,1830,.83);let t=this.spatial([9.46,5.87,-43.9],0,3.77);this.loop(t.filter,143,1.61),this.osc(t.filter,49.88,.118,`triangle`),this.osc(t.filter,100.38,.061);let n=this.spatial([19.2,4.4,-40.92],0,2.97);this.loop(n.filter,3790,1.74),this.loop(n.filter,1108,1.52);let r=this.spatial([14,77,-40.92],0,74);return r.panner.panningModel=`HRTF`,r.panner.rolloffFactor=.53,this.loop(r.filter,142,.52),this.loop(r.filter,439,.74),this.loop(r.filter,1691,.84),{runoff:e,cooler:t,awning:n,jet:r,turbines:[this.osc(r.filter,66,.235,`triangle`),this.osc(r.filter,67.8,.173),this.osc(r.filter,326,.076,`sawtooth`)],nextDrop:0}}leaveCourt(){if(!this.ctx||!this.airwell||!this.courtPlaying)return;this.courtPlaying=!1;let e=this.ctx.currentTime,{runoff:t,cooler:n,awning:r,jet:i}=this.airwell;for(let a of[t,n,r,i])a.gain.gain.setTargetAtTime(0,e,.073);this.indoors.gain.setTargetAtTime(1,e,.081),this.airwell.nextDrop=0}court(e,t,n,r){if(!this.ctx||!this.active)return;let i=en((e-7.83)/.86),a=Math.max(i,.53*n);if(!a)return this.leaveCourt();this.courtPlaying=!0;let o=this.airwell??=this.courtSources(),{runoff:s,cooler:c,awning:l,jet:u,turbines:d}=o,f=this.ctx.currentTime,p=en((e-19.88)/2.1),m=a*(1-.82*p)*(1-en(r)),h=815+10500*a*(1-.945*p);this.indoors.gain.setTargetAtTime(1-.997*i,f,.122);for(let e of[s,c,l])e.filter.frequency.setTargetAtTime(h,f,.119);if(s.gain.gain.setTargetAtTime((.048+.006*Math.sin(1.71*f))*m,f,.097),c.gain.gain.setTargetAtTime((.131+.025*Math.sin(5.07*f))*m,f,.079),l.gain.gain.setTargetAtTime(.047*m,f,.089),f>=o.nextDrop&&m>.1){let e=F(878,1546);this.ping(e,e*.96,.177,.217,0,l.filter),this.ping(4791,1586,.108,1.24,0,l.filter,`noise`,1.3),Math.random()<.39&&this.ping(e*1.39,e,.139,.109,.092,l.filter),o.nextDrop=f+F(.086,.417)}let g=t*59.4,_=343/(343+59.4*g/Math.hypot(73.5,g)),v=en(1-Math.abs(t)/4.12);u.gain.gain.setTargetAtTime(.812*v**2*m,f,.089),v&&(u.panner.setPosition(14,77,-40.92+g),u.filter.frequency.setTargetAtTime(431+6760*v**3,f,.105),d[0].frequency.setTargetAtTime(66*_,f,.067),d[1].frequency.setTargetAtTime(67.8*_,f,.067),d[2].frequency.setTargetAtTime(326*_,f,.067))}domestic(e,t){if(!this.ctx||!this.active)return;if(e===`bell`){this.ring(t,.94,0,1234),this.ring(t,.55,.086,1213);return}if(e===`pipe`){this.ring(t,1.14,0,338);return}let n=this.spatial(t,1,1.43),r=n.filter;if(e===`timber`){let e=F(.886,1.17);n.panner.refDistance=2.02,n.panner.rolloffFactor=.81,n.panner.panningModel=`HRTF`,this.ping(119*e,62,.346,.204,0,r,`triangle`),this.ping(417*e,101,.299,.385,.005,r,`noise`),this.ping(221*e,169*e,.381,.046,.019,r),this.ping(2544,491,.19,.13,.053,r,`noise`,.63);let i=Math.sin(Math.round(t[0]*2)*7.93),a=F(.069,.142);if(i>-.54){let t=(264+93*i)*e;this.ping(t,t*F(.71,1.31),F(.19,.42),.017,a,r,`triangle`,1,.059),this.ping(t*2.17,t*2.71,.247,.111,a+.026,r,`noise`,7.2,.041)}for(let e=0;e<4;e++)this.ping(F(371,770),223,.084,F(.047,.13),a+e*F(.014,.033),r,`noise`,1.73)}else if(e===`rustle`)n.panner.panningModel=`HRTF`,this.ping(917,3240,.946,.136,0,r,`noise`,.62,.213),this.ping(5344,1088,.692,.117,.227,r,`noise`,.86,.133),this.ping(317,87,.424,.224,.311,r,`noise`);else if(e===`rattle`){let e=F(.89,1.14);for(let t of[0,.067,.152,.283]){let n=1-2.15*t;this.ping(2840,638,.154,.229*n,t,r,`noise`,2.7),this.ping(579*e,575*e,.311,.041*n,t,r),this.ping(1327*e,1325*e,.242,.033*n,t,r)}}else if(e===`sigh`)n.panner.panningModel=`HRTF`,this.ping(3439,1710,.84,.079,0,r,`noise`,.93,.131),this.ping(948,427,1.37,.287,.126,r,`noise`,1.92,.217),this.ping(132,74,.922,.016,.206,r,`triangle`,1,.131),this.ping(2050,821,1.061,.083,.323,r,`noise`,2.11,.214);else if(e===`splash`){this.ping(619,141,.28,.255,0,r,`noise`),this.ping(3654,1012,.346,.183,.009,r,`noise`,.88,.032);for(let e=0;e<7;e++){let e=F(834,2810);this.ping(e,e*1.59,.073,.013,F(.044,.3),r)}}else if(e===`slam`){n.panner.refDistance=4.38,n.panner.rolloffFactor=.72,this.ping(106,48,.621,.284,0,r,`triangle`),this.ping(821,119,.469,.681,.005,r,`noise`),this.ping(2731,423,.273,.407,.016,r,`noise`);for(let e of[217,435,853,1390])this.ping(e,e*.997,.671,.052,.021,r);this.ping(1539,672,.17,.269,.143,r,`noise`,2.63)}else if(e===`scrape`){n.panner.refDistance=5.28,n.panner.rolloffFactor=.76,r.frequency.value=1775,this.ping(282,94,.951,.266,0,r,`noise`,1.33,.141),this.ping(169,263,.793,.048,.03,r,`sawtooth`,1,.19);for(let e=0;e<13;e++)this.ping(F(371,538),192,.12,F(.073,.16),e*.039,r,`noise`,2.24);this.ping(224,104,.31,.263,.568,r,`triangle`)}else if(e===`trickle`){this.ping(968,2563,2.88,.125,0,r,`noise`,.88,1.09),this.ping(3940,1132,2.48,.114,1.11,r,`noise`,1.7,.73);for(let e=0;e<23;e++){let e=F(387,1468);this.ping(e,1.79*e,F(.086,.213),F(.007,.027),F(.22,2.78),r)}}else if(e===`breaker`)this.ping(148,61,.248,.216,0,r,`triangle`),this.ping(2410,310,.093,.274,.018,r,`noise`,2.3),this.ping(514,122,.093,.127,.056,r,`noise`);else if(e===`knuckle`)this.ping(218,119,.29,.297,0,r,`triangle`),this.ping(711,212,.138,.361,.008,r,`noise`);else if(e===`slosh`){this.ping(274,96,.215,.106,0,r,`noise`);for(let e=0;e<7;e++)this.ping(F(421,1293),F(1122,2100),.12,.049,e*.045,r,`noise`,3.83)}else if(e===`china`)for(let[e,t]of[[0,1657],[.122,1924],[.394,1898]])this.ping(t,t*.989,.38,.036,e,r,`sine`),this.ping(t*2.26,t*2.264,.167,.014,e,r,`sine`),this.ping(3348,836,.074,.113,e,r,`noise`);else if(e===`drop`)for(let e of[.12,.685,1.64])this.ping(569,1356,.164,.061,e,r,`sine`),this.ping(2341,681,.184,.097,e,r,`noise`);else if(e===`chain`){for(let e=0;e<16;e++){let t=e*.069+F(0,.024);this.ping(1482+F(-336,461),378,.157,.146,t,r,`noise`,3.7),this.ping(579+F(-74,131),415,.092,.027,t,r,`triangle`)}this.ping(151,63,.632,.23,1.178,r,`noise`),this.ping(328,162,.424,.073,1.187,r,`triangle`)}else if(e===`creak`)this.ping(260,519,1.79,.027,0,r,`sawtooth`),this.ping(749,1213,1.02,.028,.352,r,`noise`,12),this.ping(422,190,.791,.018,.717,r,`triangle`);else if(e===`step`||e===`wetStep`){let t=F(.9,1.073);this.ping(122*t,57,.247,.138,0,r,`triangle`),this.ping(232*t,86,.348,.288,0,r,`noise`),this.ping(910*t,323,.251,.167,.052,r,`noise`),e===`wetStep`&&this.ping(3821,813,.282,.144,.074,r,`noise`,.611)}else if(e===`tiles`)for(let e=0;e<11;e++)this.ping(F(940,3100),791,.113,.259,F(0,.661),r,`noise`,2);else if(e===`hiss`){this.ping(2530,1074,2.02,.209,0,r,`noise`);for(let e=0;e<16;e++)this.ping(2912,1483,.077,.081,F(0,1.29),r,`noise`,1.76)}else this.ping(581,241,.164,.097,0,r,`triangle`),this.ping(1977,733,.131,.191,.006,r,`noise`),e===`lock`&&(this.ping(1002,413,.32,.23,.165,r,`noise`,3),this.ping(117,61,.353,.177,.247,r,`triangle`))}quiet(){this.serial++,this.talk?.stop(),this.talk=void 0,this.current=void 0}say(e){if(this.quiet(),this.current=e,!this.ctx)return;let t=this.serial,n=this.ctx.currentTime,r=()=>{let r=this.sounds[e];if(!r||!this.ctx||t!==this.serial||this.current!==e)return;let i=this.ctx.currentTime-n;if(i>=r.duration)return;let a=this.talk=this.ctx.createBufferSource();a.buffer=r;let o=N[e].speaker===`television`?this.tv:e===`announcement`?this.radio:this.voice;a.connect(o.filter),a.start(0,i)};this.sounds[e]?r():this.pending[e]?.then(r)}effect(e){if(this.ctx&&this.active){if(e===`switch`||e===`reignite`){let t=this.handle.filter;for(let e=0;e<6;e++)this.ping(2943-e*99,884,.077,.113,e*.015,t,`noise`,3.2);if(this.ping(699,199,.086,.163,.09,t,`triangle`),this.ping(329,162,.125,.089,.136,t),e===`reignite`){let e=this.spatial([.061,2.676,-20.218],1.31,2.6);this.ping(2471,977,.173,.36,.129,e.filter,`noise`,.79),this.ping(109,57,.65,.139,.176,e.filter,`triangle`)}}else if(e===`dry`||e===`stop`){if(this.ping(1419,524,.407,.217,0,this.water.filter,`noise`,6),this.ping(1300,750,.199,.029,0,this.water.filter,`triangle`),this.ping(394,145,.215,.152,.206,this.water.filter),e===`stop`)for(let e=0;e<3;e++)this.ping(746,1233,.113,.029+e*.006,.42+e*.197,this.water.filter)}else if(e===`scale`)this.ring(w.scale,.363,0,784),this.ring(w.scale,.29,.572,897);else if(e===`strip`){let e=this.spatial(w.curtain,.88,1.291).filter;for(let t=0;t<7;t++)this.ping(F(1416,4201),814,.391,.087,.049*t,e,`noise`,.63);this.ping(140,66,.198,.101,.212,e,`triangle`)}else e===`tune`&&this.ping(3204,712,.213,.334,0,this.radio.filter,`noise`,1.2)}}switchTorch(){this.ping(2293,1160,.066,.099,0,void 0,`noise`,1.74),this.ping(426,173,.059,.064,.037,void 0,`triangle`)}tune(e=!1){return this.channel=(this.channel+1)%3,this.ctx&&(this.tvNoise.gain.gain.setTargetAtTime(this.channel===2?.172:this.channel===0?0:.016,this.ctx.currentTime,.09),this.tv.gain.gain.setTargetAtTime(this.channel===1?.68:0,this.ctx.currentTime,.016),e||(this.ping(2700,830,.252,.23,0,this.tvNoise.filter,`noise`),this.ping(680,89,.078,.08))),this.channel}ring(e,t,n,r){if(!this.ctx)return;let i=this.spatial(e,t,1.56).filter;this.ping(3900,377,.17,.246,n,i,`noise`);for(let[e,t,a]of[[1,.156,.61],[2.412,.051,.74],[3.03,.04,.43],[5.876,.022,.29]])this.ping(r*e,r*e*.98,a,t,n,i)}knockPipe(e){this.ring($t,1,0,337),this.taps=Math.min(6,this.taps+1),this.replyAt=e+.93}knockDoor(e){this.ring(e,.87,0,189),this.ring(e,.76,.197,187),this.ring([e[0],e[1],e[2]-.75],.54,1.28,212),this.ping(513,213,.93,.065,1.7,void 0,`noise`,9)}step(e,t,n){if(!this.ctx||this.ctx.currentTime<this.nextFoot)return;this.nextFoot=this.ctx.currentTime+.21;let r=n?.27:t?1.19:.84,i=F(.89,1.07)*(this.stepIndex++%2?1:1.13);if(this.ping(103*i,52,.244,.108*r,0,void 0,`triangle`),this.ping(189*i,68,.345,.276*r,0,void 0,`noise`,.53),this.ping(647*i,255,.22,.163*r,.013,void 0,`noise`),e<.08){this.ping(2480*i,756,.341,.105*r,.029,void 0,`noise`,.33);for(let e=0;e<5;e++){let e=F(1070,2590);this.ping(e,e*1.26,.059,.0125*r,F(.036,.163))}}}relay(){for(let e=0;e<4;e++)this.ring([.18,2.55,-24.94+5.45*e],.55,e*.46,105);for(let e=0;e<Math.max(2,this.previousTaps);e++)this.ring($t,1.64,2.94+e*.23,337)}tick(e,t,n,r=1,i=0,a=!1,o=!1){if(!this.ctx||!this.active)return;let s=this.ctx,c=s.currentTime,l=s.listener,{x:u,y:d,z:f}=e.position;l.setPosition(u,d,f),e.getWorldDirection(tn),nn.set(0,1,0).applyQuaternion(e.quaternion),l.setOrientation(tn.x,tn.y,tn.z,nn.x,nn.y,nn.z);let p=a?Math.min(1,Math.max(0,(u-.68)*.7)):0;this.diningTV.gain.gain.setTargetAtTime(o?.032*p:0,c,.06),this.ceilingFan.gain.gain.setTargetAtTime(p*(.107+.023*Math.cos(t*6.7)),c,.15),this.kitchenBed.gain.gain.setTargetAtTime(p*.053,c,.17),this.upperFan.gain.gain.setTargetAtTime(this.motorOn?(.144+.031*Math.cos(7.2*t))*(1-this.veil):0,c,.39),this.hallNoise.gain.gain.setTargetAtTime((this.channel===2?.156:this.channel===1?.014:0)*(1-this.veil),c,.067),this.water.gain.gain.setTargetAtTime(.166*r*(1+.076*Math.sin(t*14.7)),c,.061),this.wheel.gain.gain.setTargetAtTime(.096+.029*Math.cos(t*5.77),c,.044);let m=u<-1.251||f<-19.889;if(this.voice.filter.frequency.setTargetAtTime(m?1071:f<-18.341?5600:3091+i*3301,c,.086),this.radio.filter.frequency.setTargetAtTime(m?853:3674,c,.066),t>this.noiseAt&&f<-9.62&&f>-20.61&&(this.ping(324,96,.167,.023,0,this.wheel.filter,`triangle`),this.noiseAt=t+.981),t>this.nextTick){for(let e of[this.tv,...this.sources]){let t=Math.abs(e.panner.positionZ.value-f);e.filter.frequency.setTargetAtTime(Math.min(15600,19600/(1+t*t*.069)),c,.11)}this.nextTick=t+.093}let h=n*27;this.airline.panner.setPosition(h,21,-27.72);let g=Math.max(0,1-Math.abs(n)/9);if(this.airline.gain.gain.setTargetAtTime(g*.667,c,.087),this.motor.frequency.setTargetAtTime(87-21*Math.tanh(n),c,.081),this.turbine.frequency.setTargetAtTime(334-93*Math.tanh(n),c,.087),Math.abs(n)<1.8&&t>this.rattle&&(this.ping(1466,683,.172,.087*g,0,void 0,`noise`,5.9),this.rattle=t+F(.063,.22)),t>this.dripTime&&f<-33.2){let e=f<-40.67?[.83,2.008,-43.885]:[-.837,2.008,-38.247];this.veil<.3&&this.ping(756,1450,.118,.071,0,this.spatial(e,.844,.92).filter),this.dripTime=t+1.176}if(t>this.dripTime){let e=this.spatial([F(-.83,.83),.023,f+F(-3.41,3.41)],F(.23,.59),1.2).filter,n=F(650,1560);this.ping(n,n*1.85,.122,.062,0,e),this.ping(3500,1220,.123,.143,0,e,`noise`),this.ping(n*1.19,n*1.423,.11,.035,.095,e),this.dripTime=t+F(.19,1.26)}if(t>this.clatter&&f<-33.2&&(this.veil<.21&&this.domestic(`tiles`,[1.33,3.345,-45.483]),this.clatter=t+F(4.3,10.22)),t>this.clatter){let e=this.spatial([1.613,1.3,-11.31],.61).filter;for(let t=0;t<6;t++)this.ping(F(1e3,2400),840,.118,.099,F(.052,.83),e,`noise`,2);this.clatter=t+F(4.587,10.47)}if(t%8.697<.3&&t>this.lastFlicker&&(this.ping(3564,234,.278,.821,.023,this.sources[5].filter,`noise`,.2),this.lastFlicker=t+.823),this.taps&&t>this.replyAt){for(let e=0;e<this.taps;e++)this.ring([.37,2.192,-9.871],.819,.218*e,341);for(let e=0;e<this.previousTaps;e++)this.ring([-.4,1.93,-4.11],.471,.224*e+1.646,272);this.previousTaps=this.taps,this.taps=0}}},an=s.damp,I=s.clamp,on=[{position:[-.962,1.17,-5.049],id:`tv`,reach:1.823,radius:.32},{position:[-1.006,1.017,-6.376],id:`pipe`,reach:1.937,radius:.586},{position:[-1.146,1.465,-9.462],id:`notice`,reach:1.746,radius:.352},{position:[1.098,1.35,-7.867],id:`clinic`,reach:1.75,radius:.495},{position:w.tap,id:`tap`,reach:1.95,radius:.426},{position:w.cord,id:`cord`,reach:1.875,radius:.318},{position:w.scale,id:`scale`,reach:1.659,radius:.333},{position:[1.28,.346,-15.421],id:`note`,reach:1.78,radius:.24},{position:w.curtain,id:`curtain`,reach:1.96,radius:.706},{position:w.radio,id:`radio`,reach:1.584,radius:.35},{position:[.734,1.912,-18.298],id:`date`,reach:1.558,radius:.382},{position:[2.852,1.544,-16.205],id:`notice`,reach:1.455,radius:.266},{position:[1.259,1.553,-19.721],id:`notice`,reach:1.168,radius:.309},{position:[1.099,1.32,-19.92],id:`notice`,reach:1.436,radius:.32},{position:[1.067,1.448,-1.028],id:`flat`,reach:1.59,radius:.476},{position:[-1.067,1.448,-7.804],id:`flat`,reach:1.59,radius:.48},{position:[-.767,1.448,-11.537],id:`flat`,reach:1.54,radius:.441},{position:[-2.184,1.448,-28.827],id:`flat`,reach:1.65,radius:.53},{position:[-3.287,1.48,-16.113],id:`flat`,reach:1.599,radius:.559},{position:[-.768,1.446,-24.786],id:`flat`,reach:1.61,radius:.64},{position:E.entry,id:`landing`,reach:1.73,radius:.775},{position:[-1.68,1.53,-30.294],id:`notice`,reach:1.669,radius:.389},{position:E.directory,id:`directory`,reach:1.78,radius:.432},{position:E.fan,id:`fan`,reach:1.63,radius:.285},{position:E.bike,id:`bell`,reach:1.86,radius:.344},{position:E.pipe,id:`pipe`,reach:1.677,radius:.413},{position:E.memo,id:`memo`,reach:1.69,radius:.246},{position:E.end,id:`lastDoor`,reach:1.762,radius:.694},{position:E.tv,id:`upTv`,reach:1.59,radius:.25},...we.map((e,t)=>({position:[t%2?.824:-.824,3.393,-e],id:`unit`,reach:1.56,radius:.496}))],L=new y,R=new y,sn=[[-1.5,-1.98,-.981,.04],[.96,-9.922,1.233,.06],[-1.63,-9.922,-.976,-5.571],[-1.194,-13.006,-.707,-9.95],[.93,-13.006,1.183,-9.95],[-1.194,-25.88,-.707,-22.044],[.93,-25.88,1.183,-22.044],[-2.45,-30.32,-2.139,-26],[2.113,-30.32,2.45,-26],[-2.39,-30.389,-.817,-30.116],[.817,-30.389,2.39,-30.116],[-1.104,-34.407,-.45,-33.499],[.446,-34.407,1.104,-33.499],[-1.362,.001,-.829,.526],[.866,.001,1.362,.462]];function cn(e,t){return t<=-32.271?Ce:Math.abs(e)<.804?I((-t-29.019)*.165/.271,0,1.98):0}var ln=class{eye;settings;sound;bridge=Ve();passageOpen=!1;upstairsOpen=!1;homeOpen=!1;bucketOnFloor=!0;flatGate=[.766,-42.478,1.302,-41.464];folded=[.815,-41.602,1.017,-41.452];door204=[.941,-42.51,2.047,-42.376];bucket=[6.504,-41.91,6.94,-41.47];strides=0;gate=[w.curtain[0]-xe/2,w.curtain[2]-.024,w.curtain[0]+xe/2,w.curtain[2]+.024];held=new Set;movingX=0;movingY=0;zoom=!1;torch=!1;beam=new v;strength=0;yaw=0;pitch=-.071;sway=0;cycle=0;nextStep=.206;distance=0;height=1.542;speed=0;x=0;z=.31;rects;constructor(e,t,n,r){this.eye=e,this.settings=t,this.sound=r,this.rects=[...n,...sn,this.gate,this.flatGate,this.folded,this.door204,this.bucket]}reset(e=!1){this.passageOpen=!1,this.upstairsOpen=!1,this.homeOpen=!1,this.bucketOnFloor=!0,this.strides=0,this.x=.026,this.z=e?-32.56:.247,this.pitch=-.071,this.yaw=0,this.distance=this.strength=this.sway=this.cycle=this.speed=0,this.height=1.542,this.torch=!1,this.nextStep=.25,this.stop(),this.eye.rotation.set(this.pitch,this.yaw,0,`YXZ`),this.beam.copy(this.eye.quaternion)}start207(){this.reset(!0),this.upstairsOpen=!0,this.z=-46.4,this.eye.position.set(this.x,Ce+this.height,this.z)}start204(){this.start207(),this.homeOpen=!0,this.bucketOnFloor=!1,this.x=6.481,this.z=O,this.pitch=-.159,this.yaw=-Math.PI/2,this.eye.position.set(this.x,Ce+this.height,this.z),this.eye.rotation.set(this.pitch,this.yaw,0,`YXZ`),this.beam.copy(this.eye.quaternion)}stop(){this.zoom=!1,this.held.clear(),this.movingX=this.movingY=this.speed=0}look(e,t){let n=this.settings.sens*208e-7*(this.zoom?.49:1);this.pitch=I(this.pitch-t*n,-1.528,1.541),this.yaw-=e*n}toggle(){this.torch=!this.torch,this.sound.switchTorch()}slide(e,t){let n=.212,r=this.bridge;if(!r.done){if(e>7.49&&this.x>7.44&&r.stop>7.7&&(this.x>=7.64||Math.abs(t- -40.92)<.237)){let n=t-O;e=I(e,r.sealed?Math.min(12.91,this.x):0,r.stop),r.hold&&(e=I(e,13.19,14.68),n=Math.max(.59,n)),this.x>=8.14&&e<8.14&&Math.abs(n)>.214&&(e=8.14),this.x>=8.94&&e<8.94&&n<-.215&&(e=8.94),this.x<8.94&&e>=8.94&&n<-.514&&(e=8.937),Math.abs(n)>.343&&(this.x<=9.75&&e>9.75&&(e=9.75),this.x>=18.15&&e<18.15&&(e=18.15),n>0&&this.x>=13.164&&this.x<=14.73&&(e=I(e,13.164,14.73))),this.x<19.71&&e>=19.71&&Math.abs(n)>.446&&(e=19.709);let i=e<8.14?.21:e>9.75&&e<18.15?.343:e>19.709?.446:1.407;if(t=O+I(n,e<8.94?-.203:-i,e>=13.164&&e<=14.73?1.37:i),e>=7.636){this.x=e,this.z=t;return}}this.upstairsOpen&&Math.abs(e)<.446&&Math.abs(e)>.155&&(t<this.z&&t<-32.741&&t>-33.5||t>this.z&&t<-34.56&&t>-35.281)&&(e-=Math.sign(e)*Math.min(Math.abs(e)-.155,.523*Math.abs(t-this.z)));for(let r=0;r<3;r++){this.homeOpen&&this.x<1.23&&e>this.x&&e>.24&&Math.abs(t+41.97)<.517&&(t-=I(t+41.97,-.48*(e-this.x),.48*(e-this.x))),e=I(e,t>0?-.852:Se[0]+n,this.homeOpen&&t<-39.49&&t>-44.8?7.638:t>0?.883:Se[1]-n),t=I(t,this.upstairsOpen?-46.654:-32.672,1.499);for(let r of this.rects){if(r===this.flatGate&&this.homeOpen||(r===this.folded||r===this.door204)&&!this.homeOpen||r===this.bucket&&!this.bucketOnFloor||r===this.gate&&this.passageOpen)continue;let[i,a,o,s]=r;if(t<a-n||t>s+n||e<i-n||e>o+n)continue;let c=e-I(e,i,o),l=t-I(t,a,s),u=c*c+l*l;if(u>=n*n||u<1e-12)continue;let d=n/Math.sqrt(u)-1;e+=c*d,t+=l*d}}this.x=e,this.z=t}}target(){this.eye.getWorldDirection(L);let e,t=1/0,n=this.homeOpen&&this.eye.position.x>1.267&&this.eye.position.z<-39,r=n&&this.eye.position.x>=7.86;for(let i of r?Re:n?Te:on){let{x:a,z:o}=this.eye.position;if(n&&!r&&(!Ne(a,o,i)||i.id===`pail`&&!this.bucketOnFloor)||this.homeOpen&&i.id===`unit`&&Math.abs(i.position[2]+41.97)<.02||i.id===`landing`&&this.upstairsOpen||i.position[2]<-33.98&&!this.upstairsOpen||(i.id===`tap`||i.id===`note`||i.id===`scale`)&&o<-16.03||(i.id===`date`||i.id===`radio`)&&(o<-18.32||a<-1.1)||i.id===`curtain`&&(Math.abs(a-w.curtain[0])>.998||o<-19.86)||i.id===`notice`&&i.position[2]<-19&&i.position[2]>-21&&(i.position[2]<-19.82?o>-19.8:o<-19.8||o>-18.327)||i.id===`scale`&&a<-1.154&&o<-15.5)continue;if(i.id===`curtain`&&Math.abs(L.z)>.1){let e=(w.curtain[2]-o)/L.z,t=this.eye.position.y+L.y*e;if(e>0&&e<=i.reach&&t>.03&&t<2.29&&Math.abs(a+L.x*e-w.curtain[0])<=.628)return i}if(R.fromArray(i.position).sub(this.eye.position),i.id===`cord`||i.id===`scale`){let e=L.x*L.x+L.z*L.z;if(e>.001){let t=(L.x*R.x+L.z*R.z)/e,n=L.y*t-R.y;R.y+=i.id===`cord`?I(n,-.21,.53):I(n,0,.305)}}let s=R.length(),c=L.dot(R);if(s>i.reach||c<=.09)continue;let l=Math.sqrt(Math.max(0,s*s-c*c));l>i.radius||l>s*.81||l<t&&(e=i,t=l)}return e}update(e,t,n){let r=e=>Number(this.held.has(e)),i=!!(r(`ShiftLeft`)+r(`ShiftRight`)),a=!!(r(`ControlLeft`)+r(`ControlRight`)+r(`KeyC`)),o=r(`KeyW`)-r(`KeyS`)+r(`ArrowUp`)-r(`ArrowDown`)+this.movingY,s=r(`KeyD`)-r(`KeyA`)+this.movingX;r(`ArrowLeft`)&&(this.yaw+=1.91*e),r(`ArrowRight`)&&(this.yaw-=1.91*e);let c=Math.hypot(o,s),l=Math.cos(this.yaw),u=Math.sin(this.yaw),d=i&&!a?.862:a?.432:.647,f=a?.825:this.zoom?.92:i?2.973:1.609;this.speed=an(this.speed,f*Math.min(1,c),18,e);let p=this.x,m=this.z;if(c>.002){let t=e*this.speed/c,n=Math.ceil(e*this.speed/.038)||1;for(let e=0;e<n;e++)this.slide(this.x+(s*l-o*u)*t/n,this.z-(o*l+s*u)*t/n)}let h=Math.hypot(this.x-p,this.z-m),g=cn(this.x,this.z);this.distance+=h,this.cycle+=Math.PI*h/d,this.distance>this.nextStep&&(this.nextStep=this.distance+d,this.strides++,this.x>9.91&&this.x<18.01?(this.bridge.player=t,this.sound.domestic(`timber`,[this.x,2.01,this.z])):this.sound.step(g,i,a));let _=this.settings.sway&&!this.zoom;this.sway=an(this.sway,_?Math.min(1,h/Math.max(.001,e)):0,12,e);let v=Math.sin(this.cycle)*.013*this.sway,y=Math.cos(this.cycle*2)*.014*this.sway;this.height=an(this.height,a?1.028:1.542,10.8,e);let b=_?(Math.exp(-n*n)+1.71*this.bridge.gust)*Math.sin(t*78.55):0;this.eye.position.set(this.x+l*v,g+this.height+y+(_?.0035*Math.sin(t*2.1):0)+b*.0034,this.z-u*v),this.eye.rotation.set(this.pitch+b*92e-5,this.yaw,-v*.32,`YXZ`),this.eye.fov=an(this.eye.fov,this.settings.fov*(this.zoom?.5:1),13,e),this.eye.updateProjectionMatrix(),this.beam.slerp(this.eye.quaternion,1-Math.exp(-e*15)),this.strength=an(this.strength,+!!this.torch,41,e)}},z=e=>document.getElementById(e),un=document.body,B=z(`world`),dn=matchMedia(`(any-pointer: coarse)`).matches,fn=[`204`,`bridge`].includes(new URLSearchParams(location.search).get(`start`)??``),pn=new URLSearchParams(location.search).get(`start`)===`207`,V=0,mn=0,H=!1,hn,gn=new URLSearchParams(location.search).get(`start`)===`stairs`,_n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,U={vol:72,sens:100,fov:68,exp:100,detail:dn?.8:1,sway:!_n,steady:_n,mute:!1,subtitles:!0},vn=`kowloon-alley-options-v1`;try{let e=JSON.parse(localStorage.getItem(vn)||`{}`);for(let t of Object.keys(U))typeof e[t]==typeof U[t]&&Object.assign(U,{[t]:e[t]})}catch{}var W=new rn,G,K,q,J,Y=`loading`,yn=``,X=2,bn=0,xn=18,Sn=!1,Cn=-100,Z=0,Q=0,wn=!1,Tn=`help`,En,Dn,On=-100,kn=!1,An=!1,jn=!1,Mn=0,Nn=0,Pn=0,Fn=0,In=0,Ln=z(`prompt`).querySelector(`span`),Rn=z(`stick`).querySelector(`i`),zn=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ControlLeft`,`ControlRight`,`KeyC`,`ShiftLeft`,`ShiftRight`,`KeyF`,`KeyE`]);function Bn(e){Y=e,un.dataset.state=e,z(`front`).inert=e===`playing`||e===`loading`||e===`error`||!!yn,z(`tools`).inert=e===`playing`||e===`loading`||!!yn}function $(e,t=3.15,n=!1){wn=n,Tn=e,z(`help`).textContent=M(e),Q=X+t,z(`help`).classList.add(`show`)}function Vn(){let e=U.mute||U.vol===0;z(`mute`).classList.toggle(`active`,e);for(let[t,n]of[[`full`,document.fullscreenElement?`small`:`full`],[`mute`,e?`unmute`:`mute`]])z(t).title=M(n),z(t).setAttribute(`aria-label`,M(n));z(`go`).querySelector(`span`).textContent=M(Y===`pause`?`resume`:fn?`enter204`:`start`),z(`help`).textContent=M(Tn),En=void 0,Dn=void 0}function Hn(){try{localStorage.setItem(vn,JSON.stringify(U))}catch{}Vn(),G.reducedFlicker=U.steady,W.setVolume(U.vol/100,U.mute),G.quality!==U.detail&&(G.quality=U.detail,G.resize())}function Un(){for(let e of[`vol`,`sens`,`exp`,`fov`]){let t=z(e);t.value=String(U[e]);let n=()=>{U[e]=t.valueAsNumber,z(e+`Text`).textContent=t.value+(e===`fov`?`°`:`%`)};n(),t.oninput=()=>{n(),e===`vol`&&(U.mute=!1),Hn()}}for(let e of[`sway`,`steady`,`subtitles`]){let t=z(e);t.checked=U[e],t.onchange=()=>{U[e]=t.checked,Hn()}}let e=z(`detail`);e.value=String(U.detail),e.value||=`1`,U.detail=Number(e.value),e.onchange=()=>{U.detail=Number(e.value),Hn()},z(`mute`).onclick=()=>{if(U.vol)U.mute=!U.mute;else{let e=z(`vol`);e.value=`72`,e.dispatchEvent(new Event(`input`))}Hn()},Hn()}function Wn(e=``){let t=yn;yn=e,un.classList.toggle(`sub`,!!e),z(`panel`).hidden=!e,z(`front`).inert=!!e,z(`tools`).inert=!!e;for(let t of[`instructions`,`settings`])z(t).hidden=t!==e;e?(z(`panel`).scrollTop=0,z(`close`).focus({preventScroll:!0})):t&&z(t===`instructions`?`guide`:`options`).focus({preventScroll:!0})}function Gn(){Y===`playing`&&(Bn(`pause`),Vn(),W.pause(),K.stop(),jn=!1,Rn.style.translate=``,document.pointerLockElement&&document.exitPointerLock())}function Kn(){Bn(`title`),Vn(),q=new ht(G.market.pose,W),G.landing.pose=it(),J=new rt(G.landing.pose,W),z(`speech`).classList.remove(`show`),z(`help`).classList.remove(`show`,`reading`),Q=0,wn=!1,V=0,mn=0,H=!1,hn=void 0,un.classList.remove(`finale`),z(`keepsake`).hidden=!0,z(`keepsake`).classList.remove(`turned`),W.reset(),K.reset(),X=2,xn=18,Sn=!1,Cn=-100,Z=0,G.visitor=-10,G.fly=10,G.channel=1,G.cut=0,kn=!1,On=-100,z(`prompt`).classList.remove(`show`)}function qn(){Y===`playing`&&!An&&$(`drag`,5.9)}function Jn(e=fn){let t=Y===`title`;if((t||Y===`pause`)&&(t&&(G.eye.position.set(.026,gn?3.52:1.542,gn?-32.56:.247),Object.assign(G.landing.pose,it()),K.reset(gn),gn&&(Sn=!0),K.bridge=G.landing.pose.bridge,e?(Sn=!0,K.start204(),J.start204(X)):pn&&(Sn=!0,K.start207(),J.start207(X)),xn=X+1e5),Bn(`playing`),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),G.landing.pose.bridge.done||W.resume(),t&&$(e?`goBack`:pn?`faceBack`:dn?`touch`:`help`,5.75),!dn)){if(B.requestPointerLock)try{B.requestPointerLock()?.catch(qn)}catch{qn()}else qn()}}function Yn(e){if(e===`redMarks`||e===`farDoor`)return J.crossing.prompt(e);if(Ee(e))return J.flat.prompt(e);if(!(e===`landing`&&J.opening)&&!(J.answered&&!J.flat.open&&G.eye.position.z<-33.5)){if(e===`fan`&&!G.landing.pose.fanOn)return`fanStart`;if(!(e===`lastDoor`&&J.answered))return q.prompt(e,G.eye.position.z)}}function Xn(e){V=e;let t=z(`keepsake`);t.hidden=!e,t.classList.toggle(`turned`,e===2),K.stop(),Q=0,Z=X+.267,e||J.flat.readPhoto(X)}function Zn(){if(Y!==`playing`||Z>X)return;if(G.landing.pose.bridge.done){document.pointerLockElement&&document.exitPointerLock(),Kn();return}if(V){Xn(V===1?2:0);return}let e=K.target();if(!e||!Yn(e.id))return;let t=e.id;if(wn&&(Q=0),Z=X+.138,t===`redMarks`||t===`farDoor`){let e=J.crossing.act(t,X);Q=0,e&&$(e,2.75,!0),Z=X+.84;return}if(Ee(t)){if(t===`portrait`){Xn(1);return}let e=J.flat.act(t,X);e&&$(e,3.74,!0),Z=X+.49;return}let n=-G.eye.position.z;if((t===`tv`||t===`upTv`)&&(G.channel=W.tune(t===`upTv`),q.retune(X)),(t===`pipe`||t===`tv`||t===`upTv`||t===`cord`||t===`bell`||t===`fan`)&&J.touch(t,X,n,G.channel),t===`pipe`)n<30&&W.knockPipe(X);else if(t===`directory`||t===`memo`)$(t===`directory`?`directoryText`:`memoText`,4.64,!0),Z=X+.577;else if(t===`bell`||t===`fan`||t===`upTv`||t===`tv`)Z=X+(t===`tv`?.18:.578);else if(t===`flat`||t===`landing`||t===`unit`||t===`lastDoor`)W.knockDoor(e.position),t===`landing`?(J.knock(X),Cn=X,kn=!0):t===`lastDoor`?(J.knockLast(X),$(`faceBack`,4.67)):J.door(e.position,X),Z=X+(t===`landing`?2.686:1.1);else{let e=q.act(t,X);Z=X+(t===`curtain`?.743:.512),e&&$(e,t===`notice`||t===`note`?4.58:2.786,!0)}}function Qn(){let e=K.target(),t=V===1?`turnPhoto`:V===2?`closePhoto`:e&&Yn(e.id);if(!V&&!J.crossing.active&&!H&&X>=Q&&(J.flat.finished||X>=mn)&&!J.caption){let e=J.flat.hint(X,G.eye.position.x,G.eye.position.z);e&&(!t||e===`endRoom`)&&(H=e===`endRoom`,$(e,H?6.5:4.12,H),mn=X+13)}if(J.crossing.active&&!V){let e=J.crossing.hint(X,G.eye.position.x,G.eye.position.z);e!==hn&&!wn&&(Q=0),e&&(X>=Q||e===`endBridge`)&&(e!==hn||X>=mn)&&(H=e===`endBridge`,H&&(un.classList.contains(`finale`)||(un.classList.add(`finale`),W.pause())),$(e,H?1/0:e===`overhead`?2.73:4.65,H),mn=X+7.4),hn=e}t!==En&&(En=t,Ln.textContent=t?M(t):``);let n=X<Q,r=n&&wn,i=U.subtitles?q.caption:void 0,a=U.subtitles?J.caption:void 0,o=i??a?.id,s=i?N[i].speaker:a?.speaker,c=o?s+`-`+o:void 0;c!==Dn&&(Dn=c,z(`speaker`).textContent=s?M(s):``,z(`line`).textContent=o?o in D?st(D[o].lines):M(o):``),z(`speech`).classList.toggle(`show`,!!o),z(`prompt`).classList.toggle(`show`,!!t&&Z<X&&!r),z(`help`).classList.toggle(`reading`,r),z(`help`).classList.toggle(`show`,n&&(wn||!o&&!t))}function $n(){Un(),z(`go`).onclick=()=>Jn(),z(`chapter`).hidden=pn||fn,z(`chapter`).onclick=()=>Jn(!0),z(`leave`).onclick=Kn,z(`backToTitle`).onclick=Zn,z(`guide`).onclick=()=>Wn(`instructions`),z(`options`).onclick=()=>Wn(`settings`),z(`close`).onclick=()=>Wn(),z(`prompt`).onclick=Zn,z(`pauseTouch`).onclick=Gn,z(`torchTouch`).onclick=()=>K.toggle(),document.fullscreenEnabled||(z(`full`).hidden=!0),z(`full`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{z(`full`).hidden=!0}},document.addEventListener(`fullscreenchange`,()=>{z(`full`).classList.toggle(`active`,!!document.fullscreenElement),Vn(),G.resize()}),window.addEventListener(`resize`,()=>G.resize()),document.addEventListener(`pointerlockchange`,()=>{let e=An;An=document.pointerLockElement===B,un.classList.toggle(`locked`,An),e&&!An&&Gn()}),document.addEventListener(`pointerlockerror`,qn),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Gn()}),window.addEventListener(`blur`,Gn),document.addEventListener(`keydown`,e=>{let t=e.code;t===`Escape`?yn?Wn():Y===`playing`&&Gn():Y===`playing`?!zn.has(t)||e.metaKey||e.altKey||(e.preventDefault(),e.repeat||(K.held.add(t),G.landing.pose.bridge.done&&t!==`KeyE`||(t===`KeyF`&&K.toggle(),t===`KeyE`&&Zn()))):!yn&&t===`Enter`&&!e.repeat&&document.activeElement===un&&Jn()}),document.addEventListener(`keyup`,e=>K.held.delete(e.code)),document.addEventListener(`mousemove`,e=>{if(Y===`playing`&&!V&&(An||jn)){let{movementX:t,movementY:n}=e;if(Math.abs(t)>620||Math.abs(n)>620)return;Mn+=Math.abs(t)+Math.abs(n),K.look(t,n)}else Y===`title`&&(Nn=e.clientX/innerWidth-.5,Pn=e.clientY/innerHeight-.5)}),B.addEventListener(`contextmenu`,e=>e.preventDefault()),B.addEventListener(`mousedown`,e=>{Y===`playing`&&(e.button===0&&(An?Zn():(jn=!0,Mn=0)),e.button===2&&(K.zoom=!0))}),window.addEventListener(`mouseup`,e=>{e.button===0&&jn&&(Mn<4&&Zn(),jn=!1),e.button===2&&(K.zoom=!1)});let e=-1,t=-1,n=0,r=0,i=0,a=0;B.addEventListener(`pointerdown`,o=>{o.pointerType===`mouse`||Y!==`playing`||V||(B.setPointerCapture(o.pointerId),o.clientX<innerWidth*.43&&e<0?(e=o.pointerId,i=o.clientX,a=o.clientY,z(`stick`).style.left=i+`px`,z(`stick`).style.bottom=innerHeight-a+`px`):(t=o.pointerId,n=o.clientX,r=o.clientY))}),B.addEventListener(`pointermove`,o=>{if(!(Y!==`playing`||V)){if(e===o.pointerId){let e=o.clientX-i,t=o.clientY-a,n=Math.max(41,Math.hypot(e,t));K.movingX=e/n,K.movingY=-t/n,Rn.style.translate=e*32/n+`px `+t*32/n+`px`}t===o.pointerId&&(K.look((o.clientX-n)*2.18,(o.clientY-r)*2.18),n=o.clientX,r=o.clientY)}}),B.addEventListener(`lostpointercapture`,n=>{e===n.pointerId&&(e=-1,K.movingX=K.movingY=0,Rn.style.translate=``,z(`stick`).style.left=z(`stick`).style.bottom=``),t===n.pointerId&&(t=-1)})}function er(e){if(Y===`error`||(requestAnimationFrame(er),document.hidden)||Y!==`playing`&&e-bn<(Y===`pause`?96:31))return;let t=Math.min(.065,(e-bn)/1e3);if(bn=e,Y===`title`){X+=t,Fn+=(Nn-Fn)*t*2.2,In+=(Pn-In)*t*2.2;let e=_n?0:Math.sin(X*.217),n=innerWidth/innerHeight,r=n<=1,i=Math.min(1,Math.max(0,(n-1.3)/.65));G.eye.position.set(r?9.56:9.27+.04*e,(r?3.286:3.24)+.011*e,r?-40.91:-40.68),G.eye.rotation.set((r?.19:.048)-(_n?0:In*.035),(r?-1.55:-1.253+.153*i)-.011*e-(_n?0:Fn*.044),-.003,`YXZ`),G.landing.pose.door=1,G.landing.pose.gate=1,G.landing.pose.rotation=X*11.27,G.landing.pose.red=1,G.landing.pose.visitor=-2,G.eye.fov=r?85:Math.max(63,Math.min(82,2*Math.atan(1.08/n)*180/Math.PI)),G.eye.updateProjectionMatrix()}else if(Y===`playing`){X+=t,!Sn&&G.eye.position.z<-24.77&&(xn=X+(K.held.has(`ShiftLeft`)||K.held.has(`ShiftRight`)?1.42:2.42),Sn=!0),X-xn>19&&(xn=X+45),G.fly=G.eye.position.x>4?-20:Math.max(-20,X-xn),!V&&!G.landing.pose.bridge.done&&K.update(t,X,G.fly);let{x:e,z:n}=G.eye.position;q.tick(X,t,e,n,G.channel),K.passageOpen=q.passageOpen,J.tick(X,t,e,G.eye.position.y,n,K.strides,!!q.caption,q.running,G.channel),K.upstairsOpen=J.passable,K.homeOpen=J.flat.open,K.bucketOnFloor=G.landing.pose.bucket===`floor`,W.tick(G.eye,X,G.fly,G.market.pose.flow,G.market.pose.open,K.homeOpen,G.landing.pose.tv),Qn();let r=X-Cn;kn&&r>2.65&&Math.cos(G.eye.rotation.y)<-.36&&(kn=!1,On=X,W.relay()),G.cut=X-On<13?X-On:0,G.visitor=r<2.92?Math.max(-2,Math.min(-.142,(r-1.69)*.993))+Math.max(0,r-2.21)*2.12:-10}G.draw(X,K.strength,U.exp/100*(Y===`title`?.89:1),K.beam)}function tr(e){console.error(e),Bn(`error`),z(`error`).hidden=!1,z(`tools`).inert=!1,W.pause()}async function nr(){G=new Zt(B),B.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),tr(`WebGL context lost`)}),await G.init(e=>{document.documentElement.style.setProperty(`--progress`,Math.round(e*100)+`%`),z(`percent`).textContent=Math.round(e*100)+`%`,e>.8&&(z(`loadTitle`).textContent=M(`warm`))}),K=new ln(G.eye,U,G.layout.solids,W),z(`family`).src=window.kowloonFiles?.[`photographs/family.webp`]??`./`+(dn?`compact/`:``)+`photographs/family.webp`,$n(),Kn(),er(performance.now())}pt(Vn),nr().catch(tr);