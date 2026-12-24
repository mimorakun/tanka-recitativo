/* 句: [かな, 高低アクセント H/L, 旋律, 長さ, 和音, 解説, テンポ係数]
   長さ h=16分 1=8分 .=付点8分 2=4分 3=付点4分。旋律は L→H で上がり H→L で下がる
   和音: [入るモーラ, 低音, 上三声, 和音名, 数字(上から), 奏法]  入る位置がモーラ数以上なら歌の後 */
const P=[
{id:'hisakata',tab:'ひさかたの',by:'紀友則',lines:['久方の','光のどけき','春の日に','静心なく','花の散るらむ'],
intro:'弦を長く伸ばす伴奏は、《マタイ受難曲》でイエスの言葉を包む弦の書き方に倣いました。ニ長調の静かな光を合奏の一撃が破り、散る花で嬰ヘ長調へ抜けます。',
ph:[
['ひ さ か た の','LHHHH','D4 A4 A4 A4 G4','111.2',[[0,'D3','A3 D4 F#4','D','','halo'],[4,'D3','A3 C#4 G4','A7/D','♯7 4 2','halo']],'「ひさかたの」は平板型。二拍目で上がったら高いまま唱えます。低音のレも動かさず、上だけが属七に変わります。'],
['ひ か り の ど け き','LHHLHHL','D4 B4 B4 G4 B4 D5 B4','11.11.2',[[0,'D3','B3 D4 G4','G/D','6 4','halo'],[4,'D3','B3 D4 G#4','E7/D','♯4 2','halo']],'「ひかり／のどけき」の二つの山をそのまま旋律に。二つ目の山でソがソ♯に上がり、明るさが増します。'],
['は る の ひ に','HLLLL','E5 C#5 A4 A4 F#4','.1112',[[0,'C#3','A3 E4 A4','A/C♯','6','halo'],[3,'C3','A3 D4 F#4','D7/C','♯4 2','halo'],[5,'B2','G#3 D4 F4','G♯°7/B','♯6 5','hit']],'「は」が高い頭高型なので、句の頭が頂点です。歌い終えた休みに、合奏が減七和音で割り込みます。'],
['し ず ご こ ろ な く','LHHLLHL','G#4 B4 D5 Bb4 G4 C#5 A4','11.11.2',[[0,'B2','G#3 D4 F4','G♯°7/B','♯6 5','trem'],[3,'Bb2','G3 D4 G4','Gm/B♭','6','trem'],[5,'A2','G3 C#4 E4','A7','7 ♯','halo']],'「しずご」で上がり「ころ」で落ちる抑揚を、減七和音のトレモロがあおります。低音はド、シ、シ♭、ラと沈みます。',.88],
['は な の ち る ら む','LHHLHHL','Bb4 D5 D5 A#4 C#5 D#5 B4','11.1123',[[0,'Bb2','F3 Bb3 D4','B♭','','halo'],[3,'A#2','F#3 C#4 F#4','F♯/A♯','6','halo'],[5,'B#2','F#3 A3 D#4','B♯°7','♮7 ♯5','trem'],[6,'C#3','G#3 B3 E#4','C♯7','7 ♯','halo'],[8,'F#2','F#3 A#3 F#4','F♯','♯','halo']],'「はな」のシ♭と「ちる」のラ♯は、鍵盤では同じ音です。同じ高さのまま変ロ長調が嬰ヘ長調に入れ替わり、低音はラ♯、シ♯、ド♯と昇ります。歌は問いのまま終わります。',1.25]]},
{id:'hananoiro',tab:'はなのいろは',by:'小野小町',lines:['花の色は','移りにけりな','いたづらに','我が身世にふる','ながめせしまに'],
intro:'ト長調の花が短調へ褪せ、減七和音を蝶番にしてロ短調の長雨へ移ります。色が「移る」ことを、和声が移ることで歌います。',
ph:[
['は な の い ろ は','LHHLHL','D4 B4 B4 G4 D5 B4','11.1.2',[[0,'G2','G3 B3 D4','G','','sec'],[3,'F3','G3 B3 D4','G7/F','4 2','sec']],'「いろは」は「ろ」だけが高い中高型。旋律もそこで跳ねます。低音だけがファへ滑り、咲いた花の下で床が動きます。'],
['う つ り に け り な','LHLLHLL','G4 E5 C5 C5 Eb5 C5 A4','1.11.12',[[0,'E3','G3 C4 G4','C/E','6','sec'],[3,'Eb3','G3 C4 G4','Cm/E♭','♭6','halo'],[6,'D3','F#3 C4 D4','D7','7 ♯','sec']],'同じ山が二度来ますが、一度目の頂点はミ、二度目はミ♭。その半音の差で色が褪せます。'],
['い た ず ら に','LHHHH','G4 Bb4 Bb4 C5 A4','111.2',[[0,'Eb3','G3 Bb3 G4','E♭','','sec'],[3,'Eb3','F#3 A3 C4','F♯°7/E♭','6 4 ♯2','halo'],[5,'C#3','G3 Bb3 E4','C♯°7','♭7 5','hit']],'ト調へ戻るはずの属七が変ホ長調へそれる偽終止。平らな抑揚が続いたあと、別の減七和音が打ち込まれます。'],
['わ が み よ に ふ る','LHHHLHL','F4 A4 A4 Bb4 G4 A#4 F#4','111.1.3',[[0,'D3','F3 A3 D4','Dm','','halo'],[3,'C#3','G3 Bb3 E4','C♯°7','♭7 5','trem'],[5,'C#3','F#3 A#3 E4','F♯7/C♯','6 4 3','halo']],'「よ」のシ♭と「ふ」のラ♯は同じ音。ニ短調がロ短調の入口に変わります。「経る」と「降る」の掛詞に、異名同音の掛詞を重ねました。',1.12],
['な が め せ し ま に','LHHLLHL','F#4 B4 B4 G4 E4 C5 A#4','11.1123',[[0,'B2','F#3 B3 D4','Bm','','halo'],[3,'G2','G3 B3 E4','Em/G','6','halo'],[5,'E3','G3 C4 G4','C/E','♮6','trem'],[6,'F#2','F#3 A#3 E4','F♯7','7 ♯','halo'],[7,'B2','G#3 D4 E#4','E♯°7/B','♯6 ♯4 3','hit'],[8.6,'B2','F#3 D#4 F#4','B','♯','halo']],'「ま」でナポリの六が差し込み、ドからラ♯へ減三度を下ります。主音の低音の上でもう一度減七和音が軋み、最後だけ長和音になります。',1.25]]},
{id:'ooumi',tab:'おおうみの',by:'源実朝',lines:['大海の','磯もとどろに','寄する波','われてくだけて','さけて散るかも'],
intro:'弦が刻む嵐の場面。句の切れ目ごとに合奏が打ち込み、「われて、くだけて」でニ短調の足場が嬰ヘ短調まで吹き飛びます。',
ph:[
['お お う み の','LHHLL','D4 A4 D5 A4 F4','11.12',[[0,'D3','F3 A3 D4','Dm','','trem'],[5,'D3','G3 Bb3 C#4','C♯°7/D','♯7 ♭6 4','hit']],'「おおうみの」の高まりと下がりが、そのまま一つのうねりです。休みに合奏が主音の上の減七をぶつけます。'],
['い そ も と ど ろ に','LHHLHHH','G4 Bb4 Bb4 F#4 C5 D5 D5','11.hh12',[[0,'D3','G3 Bb3 C#4','C♯°7/D','♯7 ♭6 4','trem'],[3,'C3','F#3 A3 D4','D7/C','♯4 2','trem']],'「とど」は減五度の跳躍。低音がドへ抜けて、とどろきが動き出します。',.9],
['よ す る な み','LHLLH','G4 D5 Bb4 Bb4 G5','1.112',[[0,'Bb2','G3 Bb3 D4','Gm/B♭','6','trem'],[3,'Eb3','G3 Bb3 Eb4','E♭','','trem'],[5,'Eb3','G3 Bb3 C#4','E♭ 増六','♯6 5','hit']],'「なみ」は後ろが高い尾高型。最高音のソを波頭に置き、砕ける寸前を増六の和音で打ちます。',.9],
['わ れ て く だ け て','LHHLHLL','Bb4 D5 D5 B4 F5 D5 G#4','h1.1.13',[[0,'D3','G3 Bb3 D4','Gm/D','6 4','sec'],[3,'G#2','F3 B3 D4','G♯°7','♮7 5','hit'],[7,'A2','F#3 C#4 F#4','F♯m/A','6','hit']],'「くだけて」は「だ」が山。低音は減五度落ち、歌はファからソ♯へ減七度落ちます。そのファをミ♯と読み替え、ニ短調から遠い嬰ヘ短調へ投げ出されます。',.88],
['さ け て ち る か も','HLLLHHL','C#5 A4 F#4 G4 C#5 Bb4 G4','.11h123',[[0,'A2','F#3 C#4 F#4','F♯m/A','6','halo'],[3,'G2','E3 A3 C#4','A7/G','♯4 2','halo'],[5,'G2','G3 Bb3 Eb4','E♭/G','♭6','trem'],[7,'A2','G3 A3 C#4','A7','7 ♯','hit'],[8.6,'D2','F#3 A3 D4','D','♯','hit']],'刻みが急に止み、しぶきだけが残ります。「さ」から落ちる頭高型。ナポリの六で浮いたまま歌が終わり、合奏が二打で閉じます。',1.15]]},
{id:'tokai',tab:'とうかいの',by:'石川啄木',lines:['東海の','小島の磯の','白砂に','われ泣きぬれて','蟹とたはむる'],
intro:'海、島、磯、砂、涙、蟹と視線が狭まる歌です。ハ短調からいきなりホ長調の島へ飛び、泣くところはアダージョに落として、低音を半音ずつ沈めました。',
ph:[
['と お か い の','LHHHH','Eb4 G4 G4 A4 F#4','111.2',[[0,'C3','G3 C4 Eb4','Cm','','halo'],[3,'C3','A3 Eb4 F#4','F♯°7/C','6 ♯4 ♭3','halo']],'平板型の広い海。低音を残したまま、行き先の分からない減七和音が乗ります。'],
['こ じ ま の い そ の','HLLLLHH','E5 B4 B4 G#4 G4 B4 C#5','.1111.2',[[0,'B2','G#3 B3 E4','E/B','♯6 4','sec'],[4,'B2','G3 B3 E4','Em/B','♮6 4','halo'],[6,'A#2','G3 C#4 E4','A♯°7','7 5','halo']],'「こじま」は頭高型。短七度跳び上がった最初の音で、ハ短調がホ長調へ変わります。ソ♯がソに落ちて、磯はすぐ翳ります。'],
['し ら す な に','LHHHH','F#4 B4 D#5 D#5 B4','111.2',[[0,'B2','F#3 B3 D#4','B','♯','halo'],[3,'A2','F#3 B3 D#4','B7/A','♯4 2','halo'],[5,'G#2','F3 B3 D4','G♯°7','♮7 ♮5','hit']],'ロ長調を白い砂の眩しさに。次はホ長調のはずが、休みの一撃で三つの声部が一斉に半音落ちます。'],
['わ れ な き ぬ れ て','HLLHHLL','D5 B4 G4 C5 Eb5 C5 Ab4','..1.213',[[0,'G#2','F3 B3 D4','G♯°7','♮7 ♮5','halo'],[2,'G2','G3 C4 Eb4','Cm/G','♭6 4','halo'],[4,'F#2','A3 C4 Eb4','F♯°7','♭7 5','trem'],[6,'F2','Ab3 C4 D4','Dm7♭5/F','6 5','halo']],'「われ」を高く言い出し、「ぬ」で泣き崩れる抑揚です。低音はソ♯、ソ、ファ♯、ファと沈む嘆きの歩みです。',1.35],
['か に と た わ む る','LHHLHHL','D4 B4 B4 Ab4 C5 C5 Ab4','11.1h13',[[0,'G2','G3 B3 D4','G','♮','sec'],[3,'Ab2','Eb3 Ab3 C4','A♭','','sec'],[6,'F2','F3 Ab3 Db4','D♭/F','♭6','sec'],[7,'G2','F3 G3 B3','G7','7 ♮','sec'],[8.6,'C3','Eb3 G3 C4','Cm','','sec']],'弦が引いて乾いたチェンバロが残り、短い音で蟹が動きます。偽終止とナポリの六をかすめ、もとのハ短調の海へ帰ります。',.95]]}
];
// 語りの時間: 一音ごとの長さの重み。| は語の切れ目の小さな間、|| は息を呑む間。最後の数は句のあとの沈黙（秒）
const TM=[
['1.1 .8 .85 1 2.6 .6','.9 .75 1.1 1.2 | .8 1.5 2.3 .5','1.5 .8 1.1 .9 2.4 .2','1 .7 .7 .75 .9 | 1.3 2 .9','1.3 1.1 1.7 || 1.2 1.1 1.9 3.6 .3'],
['1.1 .9 1.05 .8 1.2 2.4 .5','.9 1.1 .8 1 | 1.35 .9 2.5 .75','.9 .8 .8 .9 2.3 .15','.9 .75 1.2 1.1 1.5 || 1.8 2.6 .8','1 .8 1.1 .9 1.2 | 1.9 3.4 .3'],
['1.4 1 1.1 .8 1.9 .1','.8 .7 1.1 | .65 .7 .75 1.8 .3','.8 1.3 .75 | .8 2.4 .05','.75 .7 1.5 || .7 1.3 .75 2.2 .1','1.3 .75 1.4 || .8 .9 1.6 3.4 .4'],
['1.3 1.1 .9 .9 2.4 .5','1.3 .8 .8 1.1 | .8 .85 2 .6','.8 .75 .9 .9 2.6 .1','1.5 1.8 || 1 .95 1.6 1.1 2.6 1.1','.9 .8 1.4 || .75 .75 .95 3 .3']
];

// ---------- 追加の歌 ----------
// かな: ’ は下がり目、/ は語の切れ目、// は息を呑む間。和音: 入るモーラ:和音 ( ~ トレモロ  ! 合奏の一撃  . 短く )
const NEW=[
['chihaya','ちはやぶる','在原業平',['千早ぶる','神代も聞かず','竜田川','からくれなゐに','水くくるとは'],'川一面の紅葉が水を絞り染めにする。古い神の代から始め、紅の色が見えた瞬間に調を燃え上がらせます。',[
['ちはやぶ’る','0:D 4:A7/D','ニ長調の主音の上に属七を重ね、神の代の遠さを出します。'],
['か’みよも/きかず','0:D7/C 4:G/B','低音がドへ、シへと退き、昔へさかのぼります。'],
['たつた’がわ','0:Em 3:D#o7/E 5:C#o7!','ホ短調の川。歌の休みに減七が打たれ、水面が割れます。'],
['からくれ’ないに','0:F#/A#~ 4:B/D#','減七のシ♭をラ♯と読み替え、嬰ヘ長調の紅へ。この歌の頂点です。'],
['みず/くくる’とわ','0:E 2:E#o7~ 4:F#m 6:Bm/D 7:E7 8.6:A','低音がミ、ミ♯、ファ♯と昇り、イ長調で染め上がります。']],['D:P','Em:H','G:P','F#m:H','A:P']],
['himugashi','ひむがしの','柿本人麻呂',['東の','野に炎の','立つ見えて','かへり見すれば','月かたぶきぬ'],'東に曙光、振り返れば西に沈む月。ハ短調の夜にハ長調の光が立ち、振り返った途端に短調へ戻ります。',[
['ひむがしの','0:Cm 4:G7/C','夜明け前のハ短調。低音は動きません。'],
['の’に/かぎろ’いの','0:Ab/C 3:Bb7/Ab 6:Eb/G','変イ、変ロと和音が明るみ、変ホ長調の薄明かりへ。'],
['た’つ/み’えて','0:C~ 3:C7/Bb 5:Ao7!','ハ長調の光が弦の震えで立ち上がります。'],
['かえり’み/すれ’ば','0:F/A 3:Bbm/Db~ 5:C7/E','「かへり」で変ロ短調へ。首をめぐらすと光が背中に回ります。'],
['つき’//かたぶ’きぬ','0:Fm 2:F#o7~ 4:Cm/G 5:Db/F 7:G7 8.6:Cm','ナポリの六で月が傾き、ハ短調の夜に沈みます。']],['Cm:P','Eb:H','C:P','Fm:S','Cm:P']],
['tago','たごのうらに','山部赤人',['田子の浦に','うち出でてみれば','白妙の','富士の高嶺に','雪は降りつつ'],'浜へ出た目に、突然白い富士が立つ。ト長調の海辺からホ長調の白へ一気に開きます。',[
['た’ごの/うら’に','0:G 4:D7/G','ト長調の穏やかな海辺です。'],
['うちい’でて/み’れば','0:C/G 3:A7/C# 6:D','「出でて」で低音がソからド♯へ跳び、視界が動きます。'],
['しろ’たえの','0:B7/D#~ 2:E','ロ長調の属七からホ長調へ。白がまぶしく現れます。'],
['ふ’じの/たか’ねに','0:A/C# 3:F#7/A#~ 5:B','嬰ヘ、ロと五度ずつ昇り、高嶺に届きます。'],
['ゆき’わ/ふ’りつつ','0:G 3:Em/G 5:Am/C 6:D7 7:D7/C 8.6:G','ロ長調から三度下のト長調へ静かに降ります。雪は降り続けます。']],['G:P','D:P','E:H','A:P','G:I']],
['ama','あまのはら','阿倍仲麻呂',['天の原','ふりさけ見れば','春日なる','三笠の山に','出でし月かも'],'唐の空の月に奈良の月を重ねる歌。ヘ短調の異国から、変イを嬰トと読み替えて遠いホ長調の故郷を見ます。',[
['あまの’はら','0:Fm 4:C7/F','ヘ短調の暗い空。主音の低音が広がりを支えます。'],
['ふりさけ/み’れば','0:Db/F 3:Eb7/Db 5:Ab/C','見上げるにつれ、変イ長調へ明るみます。'],
['か’すがなる','0:E/B 3:E7/D','ラ♭とソ♯は同じ音。そこを扉にして、ホ長調の春日が見えます。'],
['み’かさの/やま’に','0:A/C# 4:C#o7~ 6:C7/E','イ長調の山影が減七に溶け、異国の属七へ引き戻されます。'],
['い’でし//つき’かも','0:Fm 3:Db/F 5:Gb/Bb 7:C7 8.6:F','ナポリの六をかすめ、最後だけヘ長調の月明かりになります。']],['Fm:H','Ab:P','E:H','C#m:S','Fm:T']],
['akikinu','あききぬと','藤原敏行',['秋来ぬと','目にはさやかに','見えねども','風の音にぞ','おどろかれぬる'],'目には見えず、風の音で秋に気づく。穏やかなハ長調を、合奏の一撃と変ホ長調の風が驚かせます。',[
['あ’き/き’ぬと','0:Am 3:G#o7/A','イ短調の主音の上に減七。もう気配はあります。'],
['め’にわ/さ’やかに','0:Am/C 3:D7/C 5:G/B','見た目は明るい長調へ進みます。'],
['みえね’ども','0:G7/F 3:C/E 5:F#o7!','ハ長調に落ち着いた直後、減七の一撃が鳴ります。'],
['かぜの/おと’にぞ','0:Eb/G~ 4:Ab/C~','ト調を待つ耳に、変ホ長調の風が吹き込みます。'],
['おどろか’れぬる','0:Bo7~ 3:Am/C 5:Bb/D 6:E7 7:D#o7/A! 8.6:A','ナポリの六のあと、主音の上でもう一度減七が鳴り、長和音で目が覚めます。']],['Am:P','C:P','F:H','Dm:H','Am:T']],
['miwataseba','みわたせば','藤原定家',['見わたせば','花も紅葉も','なかりけり','浦の苫屋の','秋の夕暮れ'],'花と紅葉を思い浮かべさせ、すぐに消す歌。長調の色を積み上げ、「なかりけり」で一度に奪います。',[
['みわた’せば','0:D 3:G/D','ニ長調の広い眺めです。'],
['はな’も/もみ’じも','0:A/C#~ 3:D 5:B7/D#','イ、ニ、ロと和音の色が濃くなります。'],
['な’かりけり','0:Cm/Eb. 3:D7/F# 5:F#o7!','ホ長調を期待させてハ短調へ。花も紅葉も消えます。'],
['うらの/とまやの','0:Gm 3:Eb/G 5:C#o7/E','ト短調の浜辺。色はもう戻りません。'],
['あ’きの/ゆうぐれ','0:Dm/F 3:Gm/Bb 5:Eb/G 7:G#o7/D 8.6:Dm','属和音を通らず、主音の上の減七がほどけて暮れます。']],['D:P','A:H','Cm:P','Gm:S','Dm:P']],
['kore','これやこの','蝉丸',['これやこの','行くも帰るも','別れては','知るも知らぬも','逢坂の関'],'行く人と帰る人、知る人と知らぬ人。対になる言葉を、調の行き来で描きます。',[
['これや/この','0:Dm 3:A7/C#','ニ短調の主和音と属七。関の門が開きます。'],
['ゆくも/か’えるも','0:Dm/F 3:C7/E 5:F','「行くも」は短調、「帰るも」は長調です。'],
['わかれ’てわ','0:D7/F# 3:Gm 5:G#o7!','ト短調へ別れ、低音が半音上がって一撃になります。'],
['しるも//しらぬも','0:Am~ 3:E7/G#~ 5:A7/G~','イ短調の人波。低音はラ、ソ♯、ソと降ります。'],
['おうさかの/せ’き','0:Dm/F 3:Gm/Bb 5:Eb/G 7:A7! 8.6:D!','ナポリの六から属七へ。二打で関に着きます。']],['Dm:P','F:P','Gm:H','Am:P','Dm:T']],
['okuyama','おくやまに','猿丸大夫',['奥山に','紅葉踏み分け','鳴く鹿の','声聞く時ぞ','秋は悲しき'],'山の奥で鹿の声を聞く。ニ長調の紅葉を歩き、声が届いた瞬間にロ短調が震えます。',[
['おくやまに','0:Bm 3:F#7/A#','ロ短調の奥山へ入ります。'],
['もみ’じ/ふみわ’け','0:G/B 3:A7/C# 5:D','低音がシ、ド♯、レと一歩ずつ踏み分けます。'],
['なく/しかの','0:D7/C 3:G/B 5:A#o7!','ト長調で遠く鳴き、休みに減七がこだまします。'],
['こ’え/きく/とき’ぞ','0:Bm/D~ 3:C#7/E# 5:F#7/E','属和音の属和音で耳をそばだてます。'],
['あ’きわ//かなし’き','0:Bm/D 3:Em/G 5:C/E 7:E#o7/B 8.6:Bm','ナポリの六で「悲しき」。主音の上の減七がほどけて終わります。']],['Bm:H','D:P','G:P','Em:H','Bm:P']],
['konjiki','こんじきの','与謝野晶子',['金色の','ちひさき鳥の','かたちして','銀杏ちるなり','夕日の岡に'],'銀杏の葉が金の小鳥になって散る。変ホ長調の輝きに、夕日の変ニ長調を差し込みます。',[
['こんじきの','0:Eb 3:Bb7/D','変ホ長調の金色です。'],
['ちいさ’き/とりの','0:Cm 3:Ab/C 5:F7/A','低音はドのまま和音が羽ばたき、ヘの属七へ移ります。'],
['かたちして','0:Bb 3:Bb7/Ab 5:Do7!','変ロ長調に形が定まり、減七の一撃で枝を離れます。'],
['いちょう/ちるな’り','0:Eb/G~ 3:C7/E~ 5:Fm','弦の震えが散る葉です。ヘ短調へ翳ります。'],
['ゆうひの/おかに','0:Db/F 3:Eo7/G~ 5:Fm/Ab 6:Bb7 7:Eb','変ニ長調の夕日。低音がファ、ソ、ラ♭、シ♭と丘を登ります。']],['Eb:P','Cm:H','Bb:P','Fm:H','Eb:P']],
['shiratori','しらとりは','若山牧水',['白鳥は','哀しからずや','空の青','海のあをにも','染まずただよふ'],'空と海、二つの青を互いに遠い調で塗り分けます。どちらにも染まらない鳥は、解決しない和音の上に残ります。',[
['しらと’りわ','0:Em 3:B7/D#','ホ短調の白い鳥です。'],
['かなしか’らずや','0:Em 2:E7/D 5:Am/C','低音がミ、レ、ドと沈み、問いかけになります。'],
['そ’らの/あ’お','0:F/A~ 3:C/G 5:C7/Bb!','空はヘ長調の青。'],
['う’みの/あ’おにも','0:A/C#~ 4:F#7/A#','海はイ長調の青。空の青から三度離れた別の色です。'],
['そまず//ただよ’う','0:Bm 3:G#o7/B~ 5:Am/C 6:B7/D# 7:B','主和音へ帰らず、属和音の上に漂ったまま終わります。']],['Em:H','G:P','F:P','D:H','Em:S']],
['kurenai','くれなゐの','正岡子規',['くれなゐの','二尺伸びたる','薔薇の芽の','針やはらかに','春雨のふる'],'柔らかい針に細かい雨。大きな転換を抑え、一か所だけ、針のところに減七を置きます。',[
['くれないの','0:G 4:D7/G','ト長調の主音の上で、芽がほころびます。'],
['に’しゃく/のび’たる','0:G7/F 3:C/E','低音に第七音が滑り込み、ハ長調へ伸びます。'],
['ばらの/め’の','0:Cm/Eb 3:G/D','ミがミ♭に変わる一瞬の陰りです。'],
['は’り//やわら’かに','0:C#o7~ 2:D7/C 5:G/B','「針」だけが減七。すぐ属七に溶けて柔らかくなります。'],
['はるさめの/ふ’る','0:Em~ 3:Am/C~ 5:D7~ 7:G','弦の細かい刻みが春雨です。']],['G:P','C:P','G:H','Em:S','G:P']],
['furusato','ふるさとの','石川啄木',['ふるさとの','訛なつかし','停車場の','人ごみの中に','そを聴きにゆく'],'人ごみの中へ、故郷の訛を聴きに行く。駅の雑踏を弦の刻みに、ふるさとをヘ長調の和音に託しました。',[
['ふる’さとの','0:F 3:C7/E','ヘ長調のふるさとです。'],
['なまり’/なつか’し','0:Dm 3:A7/C# 6:Dm','ニ短調に寄り、懐かしさが痛みに変わります。'],
['ていしゃ’ばの','0:Bb/D 3:G7/B 5:Bo7!','属七が減七の一撃に変わり、汽車が着きます。'],
['ひとごみの/な’かに','0:Cm/Eb~ 3:D7/F#~ 6:Gm~','雑踏のトレモロ。低音がミ♭、ファ♯、ソと押し合います。'],
['そ’を//ききに/ゆく','0:Gm/Bb 2:Db/F 4:F/C 6:C7 8:F','変ニ長調のかすかな声が聞こえ、ヘ長調へ帰ります。']],['F:P','Dm:H','Bb:P','Gm:H','F:P']]
];
const CH={hisakata:['D:P','A:P','Bm:H','G:D','F#m:T'],hananoiro:['G:P','Cm:H','Gm:D','Bm:H','Bm:T'],ooumi:['Dm:P','F:H','Gm:P','F#m:H','Dm:T'],tokai:['Cm:H','E:P','E:H','Cm:S','Cm:P']};

// ---------- 作曲の規則 ----------
const mora=s=>s.match(/[ぁ-ゖー][ゃゅょぁぃぅぇぉゎ]?/g)||[];
const LT='CDEFGAB',SEMI=[0,2,4,5,7,9,11],LF={F:-1,C:0,G:1,D:2,A:3,E:4,B:5};
const pn=s=>{const m=/^([A-G])(#{0,2}|b{0,2})(\d)$/.exec(s),l=LT.indexOf(m[1]);return{s,l,a:m[2],o:+m[3],st:+m[3]*7+l,m:12*(+m[3]+1)+SEMI[l]+(m[2][0]=='#'?1:-1)*m[2].length}};
// 音名は五度圏上の整数で扱う。C=0, G=1, F=-1。異名同音を区別できる
const lof=s=>LF[s[0]]+7*(s.slice(1).split('').reduce((a,c)=>a+(c=='#'?1:-1),0));
const nameL=x=>{const b=((x+1)%7+7)%7,l='FCGDAEB'[b],n=(x+1-b)/7;return l+(n>0?'#'.repeat(n):'b'.repeat(-n))};
const pcL=x=>((x*7)%12+12)%12;
const atMidi=(x,m)=>{const n=nameL(x);for(let o=1;o<7;o++){const p=pn(n+o);if(p.m==m)return p}};
const Q={'':[0,4,1],m:[0,-3,1],o:[0,-3,-6],'7':[0,4,1,-2],m7:[0,-3,1,-2],o7:[0,-3,-6,-9],h7:[0,-3,-6,-2]};
const pretty=s=>s.replace(/##/g,'𝄪').replace(/#/g,'♯').replace(/([A-G])b/g,'$1♭').replace('o','°').replace('h7','m7♭5');
const ACC={'#':'♯',b:'♭','##':'𝄪',bb:'𝄫','':'♮'};
function sym(s){const m=/^([A-G][#b]?)(o7|h7|m7|7|m|o)?(?:\/([A-G][#b]?))?([~!.])?$/.exec(s),r=lof(m[1]),q=m[2]||'';return{r,q,pc:Q[q].map(i=>r+i),bass:m[3]?lof(m[3]):r,nm:pretty(s.replace(/[~!.]$/,'')),tx:{'~':'trem','!':'hit','.':'sec'}[m[4]]||'halo'}}
function figs(b,us){const g={};for(const u of us){if(u.l==b.l)continue;let i=((u.l-b.l)%7+7)%7+1;g[i]=u.a}const k=Object.keys(g).map(Number).sort((a,b)=>b-a),key=k.join('');
 const show={'53':[],'3':[],'5':[],'63':[6],'6':[6],'64':[6,4],'753':[7],'73':[7],'75':[7],'653':[6,5],'65':[6,5],'643':[6,4,3],'43':[4,3],'642':[6,4,2],'42':[4,2],'62':[6,2]}[key]||k;
 const o=show.map(i=>(g[i]?ACC[g[i]]:'')+i);if(g[3]!==undefined&&g[3]&&!show.includes(3))o.push(ACC[g[3]]);if(g[5]&&!show.includes(5))o.push(ACC[g[5]]+'5');return o}
const rng=s=>()=>(s=(s*1103515245+12345)%2147483648)/2147483648;
// かなの印からアクセントと切れ目を読む
function parse(s){const k=mora(s),wb=[],gap=[];let a='',z=0;for(const x of s.split('/')){const n=mora(x).length;if(!n){gap[z-1]=.3;continue}const q=x.indexOf('’'),d=q<0?99:mora(x.slice(0,q)).length;for(let i=0;i<n;i++)a+=d==1?(i?'L':'H'):i==0?'L':i<d?'H':'L';if(z)gap[z-1]=gap[z-1]||.1;z+=n;wb.push(z-1)}return{k,a,wb,gap}}
function timing(p,last,hit,urg){const N=p.k.length,a=p.a;return{g:p.gap,z:last?.35:hit?.12:N<7?.5:.65,w:p.k.map((_,i)=>i==N-1?(last?3.3:2.4):a[i]=='H'&&a[i+1]=='L'?1.35:p.wb.includes(i)?1.2:i&&!p.wb.includes(i-1)?(urg?.72:.84):1)}}
const durs=(p,last)=>p.k.map((_,i)=>i==p.k.length-1?(last?3:2):p.wb.includes(i)||p.a[i]=='H'&&p.a[i+1]=='L'?1.5:1);
// 伴奏の上三声と低音: 動きが最小で並行5度・8度のない配置を選ぶ
function voicings(cs){let beam=[{c:0,v:[]}];for(const c of cs){const op=[],lows=[];for(let m=36;m<=52;m++)if(m%12==pcL(c.bass))lows.push([c.bass,m]);
  const ns=[];for(let m=52;m<=69;m++)for(const x of c.pc)if(m%12==pcL(x))ns.push([x,m]);
  for(const b of lows)for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++)for(let k=j+1;k<ns.length;k++){const v=[b,ns[i],ns[j],ns[k]];if(v[1][1]<=b[1]||v[3][1]-v[1][1]>15||v[2][1]==v[1][1]||v[3][1]==v[2][1])continue;const all=new Set(v.map(x=>x[0]));let t=0;
    if(!all.has(c.pc[0]))t+=40;if(!all.has(c.pc[1]))t+=60;if(c.pc[3]!==undefined&&!all.has(c.pc[3]))t+=40;if(!all.has(c.pc[2]))t+=c.q[0]=='o'?25:8;
    const th=v.filter(x=>x[0]==c.pc[1]).length,se=v.filter(x=>x[0]==c.pc[3]&&c.pc[3]!==undefined).length;if(th>1)t+=c.q=='7'?40:7;if(se>1)t+=40;t+=Math.abs(v[3][1]-65)*.3;op.push([v,t])}
  const nx=[];for(const s of beam){const p=s.v.at(-1);for(const[v,t0]of op){let t=t0;if(p){for(let i=1;i<4;i++)t+=Math.abs(v[i][1]-p[i][1]);t+=Math.abs(v[0][1]-p[0][1])*.5;if(para(p,v))t+=80}else t+=Math.abs(v[0][1]-46)*.4;nx.push({c:s.c+t,v:[...s.v,v]})}}
  nx.sort((a,b)=>a.c-b.c);beam=nx.slice(0,25)}return beam[0].v}
function para(p,v){for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){const a=Math.abs(p[j][1]-p[i][1])%12,b=Math.abs(v[j][1]-v[i][1])%12;if(a==b&&(a==0||a==7)&&p[i][1]!=v[i][1]&&(v[i][1]-p[i][1])*(v[j][1]-p[j][1])>0)return true}return false}
// 独唱の旋律: 和音の音から、アクセントの上下に従う道筋を選ぶ
function melody(p,cs,ats,last,start,rnd){const N=p.k.length;let beam=[{c:0,n:[]}];
 for(let i=0;i<N;i++){let ci=0;ats.forEach((a,j)=>{if(a<=i&&a<N)ci=j});const c=cs[ci],nw=ats.includes(i),op=[];for(let m=60;m<=78;m++)for(const x of c.pc)if(m%12==pcL(x))op.push([x,m]);
  const nx=[];for(const s of beam){const q=s.n.at(-1);for(const o of op){const goal=p.a[i]=='H'?73-i*.45:67-i*.35;let t=Math.abs(o[1]-goal)*.55+rnd()*1.2;
    if(q){const d=o[1]-q[1],w=p.a[i-1]+p.a[i];if(w=='LH')t+=d<=0?60:Math.max(0,d-7)*2;else if(w=='HL')t+=d>=0?60:Math.max(0,-d-8)*2;else t+=Math.abs(d)*(nw?1:1.9)+Math.max(0,Math.abs(d)-4)*5;if(Math.abs(d)>12)t+=40;if(!d&&!nw&&s.n.length>1&&s.n.at(-2)[1]==q[1])t+=2;if(Math.abs(d)==11||Math.abs(d)==10)t+=6}
    else if(start)t+=Math.abs(o[1]-start)*.3;nx.push({c:s.c+t,n:[...s.n,o]})}}
  nx.sort((a,b)=>a.c-b.c);beam=nx.slice(0,40)}return beam[0].n}
function buildWork(w,wi){const all=[],pos=[];w[5].forEach((q,j)=>q[1].split(' ').forEach(x=>{const[a,s]=x.split(':');all.push({...sym(s),at:+a});pos.push(j)}));const vs=voicings(all),rnd=rng(wi*97+13);let st=null;
 return w[5].map((q,j)=>{const p=parse(q[0]),N=p.k.length,cs=all.map((c,i)=>({...c,v:vs[i],j:pos[i]})).filter(c=>c.j==j),mel=melody(p,cs,cs.map(c=>c.at),j==4,st,rnd);st=mel.at(-1)[1];
  return{k:p.k,a:p.a,wb:p.wb,gap:p.gap,n:mel.map(o=>atMidi(...o)),d:durs(p,j==4),f:j==4?1.12:1,r:timing(p,j==4,cs.some(c=>c.at>=N&&c.tx=='hit'),cs[0].tx=='trem'),t:q[2],c:cs.map(c=>{const b=atMidi(...c.v[0]),u=c.v.slice(1).map(x=>atMidi(...x));return{at:c.at,b,u,nm:c.nm,fig:figs(b,u),tx:c.tx}})}})}
// ---------- コラール ----------
const VOC={M:{I:[0,'','ANY'],ii:[2,'m','V V7 vii VV'],IV:[-1,'','V V7 I ii vii dV'],V:[1,'','I vi V7 Vvi'],vi:[3,'m','ii IV VV ii7 V dV'],V7:[1,'7','I vi'],ii7:[2,'m7','V V7'],vii:[5,'o','I'],VV:[2,'7','V V7'],Vvi:[4,'7','vi'],Vii:[3,'7','ii ii7'],VIV:[0,'7','IV'],dV:[6,'o7','V'],dvi:[8,'o7','vi']},
 m:{I:[0,'m','ANY'],ii:[2,'h7','V V7'],III:[-3,'','iv VI ii'],iv:[-1,'m','V V7 I ii vii dV'],V:[1,'','I VI V7'],V7:[1,'7','I VI'],VI:[-4,'','ii iv dV N V7'],VII:[-2,'','III'],vii:[5,'o7','I'],VIII:[-2,'7','III'],Viv:[0,'7','iv'],dV:[6,'o7','V'],N:[-5,'','V V7 vii']}};
const RANGE=[[60,79],[55,72],[48,67],[40,60]];
const vcache={};
function satb(key,id,root,q,min){const K=key+id;if(vcache[K])return vcache[K];const pc=Q[q].map(i=>root+i),O=[],at=(lo,hi)=>{const r=[];for(let m=lo;m<=hi;m++)for(const x of pc)if(m%12==pcL(x))r.push([x,m]);return r};
 const S=at(...RANGE[0]),A=at(...RANGE[1]),T=at(...RANGE[2]),B=at(...RANGE[3]);const lead=q=='7'||q[0]=='o'||id=='V';
 for(const s of S)for(const a of A){if(a[1]>s[1]||s[1]-a[1]>12)continue;for(const t of T){if(t[1]>a[1]||a[1]-t[1]>12)continue;for(const b of B){if(b[1]>t[1]||t[1]-b[1]>19)continue;const inv=pc.indexOf(b[0]);
  if(inv==2&&q!='7'&&q[0]!='o'&&q!='h7'&&q!='m7')continue;if((id=='N'||q=='o')&&inv!=1)continue;const v=[s,a,t,b],n=pc.map(x=>v.filter(y=>y[0]==x).length);if(!n[0]||!n[1]||pc.length==4&&!n[3])continue;if(!n[2]&&(q[0]=='o'||q=='h7'||inv))continue;if(n[1]>1&&lead||pc.length==4&&n[3]>1||q[0]=='o'&&q!='o'&&n.some(x=>x>1))continue;
  O.push({v,inv,pc,c:(n[1]>1?2.5:0)+(!n[2]?2:0)+(n[2]>1?1:0)+(inv==2?2.5:inv==3?1.5:0)+Math.max(0,s[1]-a[1]-9)*.5+Math.abs(t[1]-57)*.08})}}}return vcache[K]=O}
function chorale(phs,plan,seed=1){const rnd=rng(seed*331+7);let prev=null,out=[];
 phs.forEach((p,pi)=>{const[ks,cad]=plan[pi].split(':'),mi=ks.endsWith('m'),t=lof(ks.replace('m','')),V=VOC[mi?'m':'M'],N=p.k.length,sl=x=>x.split(' ');
  const pat={P:['V7 V','I'],H:[mi?'iv ii VI dV I':'IV ii VV I dV','V'],D:['V7',mi?'VI':'vi'],S:['iv','V'],I:['IV','I'],T:['V7 V','I']}[cad];
  let beam=[{c:0,h:[],id:[]}];if(prev)beam[0].p=prev;
  for(let i=0;i<N;i++){const nx=[],pool={};for(const s of beam){const q=s.h.at(-1),pid=s.id.at(-1);let ids=!i?['I','I','V','vi','VI'].filter(x=>V[x]):V[pid][2]=='ANY'?Object.keys(V):[...sl(V[pid][2]),pid];ids=[...new Set(ids)];
    if(i==N-1)ids=ids.filter(x=>sl(pat[1]).includes(x));else if(i==N-2)ids=ids.filter(x=>sl(pat[0]).includes(x));
    for(const id of ids){const pic=cad=='T'&&i==N-1,[r,qq]=V[id],opt=satb(ks+(pic?'T':''),id,t+r,pic?'':qq);
     for(const o of opt){const v=o.v;let c=s.c+o.c;if(i>=N-2&&!(cad=='S'&&i==N-2)&&(cad!='H'||i==N-1)&&o.inv)continue;if(cad=='S'&&i==N-2&&o.inv!=1)continue;
      if(i==N-1&&(cad=='P'||cad=='T')&&v[0][0]!=t)c+=4;
      const goal=p.a[i]=='H'?72.5-i*.3:67.5-i*.2;c+=Math.abs(v[0][1]-goal)*.35;
      const e=q||s.p;if(e){const u=e.v;let bad=0;if(q){if(para(u,v))continue;const d=v[0][1]-u[0][1],w=p.a[i-1]+p.a[i];if(w=='LH'){if(d<=0)c+=45}else if(w=='HL'){if(d>=0)c+=45}else c+=Math.abs(d)*.8;
         if(id==pid){c+=o.inv==q.inv?7:3}
         const dir=(v[0][1]-u[0][1])*(v[3][1]-u[3][1]);if(dir>0){const iv=(v[0][1]-v[3][1])%12;if((iv==0||iv==7)&&Math.abs(d)>2)c+=8}else if(dir<0)c-=1;
         for(let z=0;z<4;z++){const f=u[z][0],mv=v[z][1]-u[z][1];if(q.pc.length==4&&f==q.pc[3]&&id!=pid&&!(mv<=0&&mv>=-2))c+=14;if((pid=='V'||pid=='V7'||pid=='vii')&&(f==t+5)&&id!=pid&&id[0]!='V'&&!(mv==1)&&!(mv==0))c+=z==0?14:4;if(Math.abs(mv)==6||Math.abs(mv)==10||Math.abs(mv)==11)c+=6}
         if(v[1][1]>u[0][1]||v[2][1]>u[1][1]||v[3][1]>u[2][1])c+=3}
       for(let z=0;z<4;z++){const m=Math.abs(v[z][1]-u[z][1]);c+=(z==3?m*.25:z?m*.7:m*.35)*(q?1:.5)+(m>(z==3?12:7)?12:0)+(z==1||z==2?Math.max(0,m-4)*1.5:0)}}
      else c+=Math.abs(v[3][1]-50)*.1;
      if(/^(VV|Vvi|Vii|VIV|dV|dvi|Viv|N|vii)$/.test(id))c-=1.6;c+=rnd()*1.6;nx.push([c,s,o,id])}}}
   nx.sort((a,b)=>a[0]-b[0]);const kp=[],cnt={};for(const x of nx){const k=x[3]+x[2].inv+x[2].v[0][1];if((cnt[k]=(cnt[k]||0)+1)>3)continue;kp.push(x);if(kp.length>=70)break}
   beam=kp.map(([c,s,o,id])=>({c,h:[...s.h,o],id:[...s.id,id]}))}
  const b=beam[0];if(!b){out.push(null);return}prev=b.h.at(-1);
  const scale=new Set((mi?[-4,-3,-2,-1,0,1,2]:[-1,0,1,2,3,4,5]).map(x=>nameL(t+x)));
  const g=b.h.map((o,i)=>({v:o.v.map(x=>atMidi(...x)),nm:pretty(nameL(t+V[b.id[i]][0])+(cad=='T'&&i==N-1?'':V[b.id[i]][1])+(o.inv?'/'+nameL(o.v[3][0]):'')),p:[]}));
  // 装飾: 三度の跳躍を経過音で埋め、終止の属和音に4-3の掛留を置く
  const pass=(i,z)=>{const x=g[i].v[z],y=g[i+1].v[z];if(Math.abs(y.st-x.st)!=2)return;const st=(x.st+y.st)/2,l=st%7,nm=[...scale].find(n=>LT.indexOf(n[0])==l)+Math.floor(st/7),q=pn(nm);if(!(Math.abs(q.m-x.m)<=2&&Math.abs(q.m-y.m)<=2&&q.m!=x.m&&q.m!=y.m))return;
   const m=g[i].v.map((n,w)=>[0,(w==z?q:g[i].p[w]||n).m]),e=g[i+1].v.map(n=>[0,n.m]);if(para(m,e))return;for(let w=0;w<4;w++)if(w!=z&&[1,11].includes((Math.abs(m[w][1]-q.m))%12))return;if(z&&q.m>m[z-1][1]||z<3&&q.m<m[z+1][1])return;g[i].p[z]=q};
  if(/[PDT]/.test(cad)){const i=N-2;for(let z=1;z<3;z++){const a=g[i-1].v[z],y=g[i].v[z];if(a.m%12==pcL(t)&&a.st-y.st==1&&b.h[i].v[z][0]==t+5){const v1=g[i].v.map((n,w)=>[0,(w==z?a:n).m]),v0=g[i-1].v.map(n=>[0,n.m]);if(para(v0,v1))continue;g[i].p[z]=y;g[i].v[z]=a;g[i].sus=1;break}}}
  for(let i=0;i<N-1;i++){let c=0;for(const z of[3,2,1])if(c<2&&!g[i].p[z]&&!(g[i+1].sus)){pass(i,z);if(g[i].p[z])c++}}
  out.push({k:p.k,a:p.a,wb:p.wb,g,key:ks,cad,cost:b.c})});return out}
const JK={C:'ハ',D:'ニ',E:'ホ',F:'ヘ',G:'ト',A:'イ',B:'ロ'},keyJ=k=>(k[1]=='#'?'嬰':k[1]=='b'?'変':'')+JK[k[0]]+(k.endsWith('m')?'短調':'長調');
const CADJ={P:'完全終止',H:'半終止。問いを残して止まります',D:'偽終止。主和音に帰る直前でそれます',S:'フリギア終止。低音が半音降りて止まります',I:'変終止。祈りの「アーメン」と同じ閉じ方です',T:'ピカルディ終止。短調を最後の一和音だけ長調で閉じます'};

const DUR={h:.5,'1':1,'.':1.5,'2':2,'3':3};
const tm=x=>{const w=[],g=[];for(const q of x.split(' '))q[0]=='|'?g[w.length-1]=q=='|'?.1:.3:w.push(+q);return{w,g,z:w.pop()}};
const comp=(p,r)=>({k:p[0].split(' '),a:p[1],n:p[2].split(' ').map(pn),d:[...p[3]].map(c=>DUR[c]),f:p[6]||1,c:p[4].map(c=>({at:c[0],b:pn(c[1]),u:c[2].split(' ').map(pn),nm:c[3],fig:c[4]?c[4].split(' '):[],tx:c[5]})),t:p[5],r,wb:[...r.g.keys()].filter(i=>r.g[i]).concat(p[0].split(' ').length-1)});
const PH=P.map((p,i)=>p.ph.map((q,j)=>comp(q,tm(TM[i][j]))));
P.forEach(p=>p.ch=CH[p.id]);
NEW.forEach((w,i)=>{P.push({id:w[0],tab:w[1],by:w[2],lines:w[3],intro:w[4],ch:w[6]});PH.push(buildWork(w,i))});

const BAKED=[["D,A4 D4 F#3 D3|Bm,B4 D4 F#3 B2-A2|E7/G♯,B4 D4 E3 G#2|A,A4 D4-C#4 E3 A2|D,A4 D4 F#3 D3","F♯m,A4 C#4 F#3 F#3|E,B4 E4 G#3 E3|E7/D,B4 E4 G#3 D3|A/C♯,A4 E4 A3 C#3|E,B4 E4 G#3 E2|E7,B4 D4 G#3 E2|A,A4 C#4 A3 A2","Bm,B4 D4 B3 B2|G,G4 D4 B3 G3|Em,G4 E4-D4 B3 E3|C♯m7♭5/E,G4 C#4 B3 E3|F♯,F#4 C#4 A#3 F#3","G,G4 D4 B3 G3|E7/D,G#4 E4 B3 D3|Am/C,A4 E4 A3 C3|A7/C♯,G4 E4 A3 C#3|D,F#4 D4 A3 D3|D7,A4 C4 F#3 D3|Em,E4 B3 G3 E3","D,A4 D4 F#3 D3|Bm,B4 D4 F#3 B2-A2|E♯°7/G♯,B4 D4 E#3 G#2|F♯m/A,F#4 C#4 F#3 A2|C♯,G#4 C#4 E#3 C#3|C♯7,G#4 B3 E#3 C#3|F♯,F#4 A#3 F#3 F#2"],
["D,A4 F#4 A3 D3|B7/D♯,B4 F#4 A3 D#3|Em,B4 E4 G3-A3 E3-D3|C♯°7,G4 E4 Bb3 C#3|D,A4 F#4 A3 D3|G,G4 G4 B3 G3","A♭,Ab4 Eb4 C4 Ab3|F♯°7,A4 Eb4 C4 F#3|G,G4 D4 B3 G3|Cm,G4 Eb4 C4 C3-Bb2|A♭,Ab4 Eb4 C4 Ab2|F♯°7/A,F#4 Eb4 C4 A2|G,G4 D4 B3 G2","E♭,G4 Eb4 Bb3 Eb3|A♭/C,Ab4 Eb4 Ab3 C3|D,A4 D4 F#3 D3|D7,A4 C4 F#3 D3|E♭,G4 Bb3 Eb3 Eb3","F♯,A#4 C#4 F#3 F#3|Bm,B4 D4 F#3 B2-A2|G,B4 D4 G3 G2|E♯°7,B4 D4 G#3 E#2|F♯,A#4 C#4 F#3 F#2|Bm,B4 D4 F#3 B2|F♯,A#4 C#4 F#3 F#3","F♯,A#4 C#4 F#3 F#3|Bm,B4 D4 F#3 B2-A2|G,B4 D4 G3-A3 G2|E♯°7,G#4 D4 B3 E#2|F♯,F#4 C#4-D4 A#3 F#2|F♯7,C#5 E4 A#3 F#2|B,B4 D#4 B3 B2"],
["Dm,A4 D4 F3 D3-C3|B♭,Bb4 D4 F3 Bb2|Em7♭5/G,Bb4 D4 E3 G2|A,A4 D4-C#4 E3 A2|Dm,A4 D4 F3 D3","Dm,A4 D4 F3 D3-C3|B♭,Bb4 D4 F3 Bb2|B°7,Ab4 D4 F3 B2|C,G4 E4 G3 C3|C7/B♭,C5 E4 G3 Bb2|F/A,C5 F4 F3 A2|C,C5 E4 G3 C3","E♭,Bb4 Eb4 G3 Eb3|Cm,C5 Eb4 G3 C3|Am7♭5/C,G4 Eb4 A3 C3|D,F#4 D4 A3 D3|Gm,G4 D4 Bb3 G2","F♯m,F#4 C#4 A3 F#2|C♯/E♯,G#4 C#4 G#3 E#2|C♯7/E♯,G#4 C#4 B3 E#2|F♯m,F#4 C#4 A3 F#2|E♯°7,B4 D4 G#3 E#2|F♯m,F#4 C#4 A3 F#2|C♯,E#4 C#4 G#3 C#3","A/C♯,A4 E4 A3 C#3|Dm,F4 D4 A3 D3|D7/C,F#4 D4 A3 C3|Gm/B♭,G4 D4 G3 Bb2|G♯°7/B,G#4 D4 F3 B2|A,A4 D4-C#4 E3 A2|D,D4 D4 F#3 D3"],
["G,B4 D4 G3 G2|Cm,C5 Eb4 G3 C3-Bb2|A♭,C5 Eb4 Ab3 Ab2|F♯°7,C5 Eb4 A3 F#2|G,B4 D4 G3 G2","C♯m,C#5 E4 G#3 C#3|A/C♯,A4 E4 A3 C#3|E,G#4 E4 B3 E3|A/C♯,A4 E4 A3 C#3|A♯°7/C♯,A#4 E4 G3 C#3|B,B4 E4-D#4 F#3 B2|E,B4 E4 G#3 E3","E,B4 E4 G#3 E3|B♯°7/D♯,B#4 F#4 A3 D#3|C♯m,C#5 E4 G#3 C#3-B2|A♯°7,C#5 E4 G3 A#2|B,B4 D#4 F#3 B2","Cm,C5 Eb4 G3 C3|B°7/D,Ab4 F4 B3 D3|Cm/E♭,G4 G4 C4 Eb3|C7/E,Bb4 G4 C4 E3|Fm,Ab4 F4 C4 F3|Fm/A♭,F4 F4 C4 Ab3|G,G4 D4 B3 G3","Cm,G4 Eb4 C4 C4-Bb3|A♭,Ab4 Eb4 C4 Ab3|F♯°7,A4 Eb4 C4 F#3|G,G4 D4 B3 G3|Cm,C5 Eb4 C4 C3|G7,D5 F4 C4-B3 G2|Cm,C5 Eb4 C4 C3"],
["D,A4 D4 F#3 D3|Bm,B4 D4 F#3 B2-A2|E7/G♯,B4 D4 E3 G#2|A,A4 D4-C#4 E3 A2|D,D4 D4 F#3 D3","B/D♯,F#4 B3 F#3 D#3|Em,E4 B3 G3 E3|B/D♯,F#4 B3 F#3 D#3|Em,G4 B3 E3 E3-D3|C,G4 C4 E3 C3|Am,A4 C4 E3 A2|B,F#4 B3 D#3 B2","Em,G4 B3 E3 E3-D3|Am/C,A4 A3 E3 C3|A7/C♯,G4 A3 E3 C#3|D,F#4 A3 D3 D3|G,G4 B3 D3 G2","F♯m,A4 C#4-D4 F#3 F#2|F♯7/A♯,C#5 E4 F#3 A#2|Bm,B4 D4 F#3 B2-A2|E♯°7/G♯,B4 D4 E#3 G#2|F♯m/A,F#4 C#4 F#3 A2|G♯m7♭5/B,F#4 D4 G#3 B2|C♯,E#4 C#4 G#3 C#3","A/C♯,E4 E4 A3 C#3|A7/C♯,G4 E4 A3 C#3|D,F#4 D4 A3 D3|A/C♯,A4 E4 A3 C#3|B7,A4 D#4 B3 B2|E,G#4 E4 B3 E3|A,A4 E4 C#4 A3"],
["G,B4 G4 D4 G3-F3|Cm/E♭,C5 G4 C4 Eb3|Dm7♭5/F,C5 Ab4 D4 F3|G,B4 G4 D4 G3|Cm,C5 G4 Eb4 C4","B♭,Bb4 F4 D4 Bb3|G7/B,G4 F4 D4 B3|Cm,G4 Eb4 C4 C4-Bb3|A♭,Ab4 Eb4 C4 Ab3|A°7/G♭,A4 Eb4 C4 Gb3|A°7,Gb4 Eb4 C4 A3|B♭,F4 D4 Bb3 Bb3","Am,C5 E4 A3 A3-G3|Dm/F,A4 D4 A3 F3|D7/F♯,C5 D4 A3 F#3|G,B4 D4 G3 G3|C,C5 E4 G3 C3","Fm,C5 F4 Ab3 F3-Eb3|D♭,Db5 F4 Ab3 Db3|B♭m,Db5 F4 Bb3 Bb2|Fm,Ab4 F4 C4 F3|F7/E♭,A4 F4 C4 Eb3|B♭m/D♭,Bb4 F4 Bb3 Db3|C,G4 E4 C4 C3","Cm,G4 Eb4 C4 C3|B°7,Ab4 F4 D4 B2|Cm,G4 Eb4 C4 C3-Bb2|A♭,Ab4 Eb4 C4 Ab2|F♯°7,A4 Eb4 C4 F#2|G,G4 D4 C4-B3 G2|Cm,G4 Eb4 C4 C3"],
["D,D5 F#4 A3 D3|B7/D♯,A4 F#4 B3 D#3|Em,G4 E4 B3 E3-D3|C♯°7,G4 E4 Bb3 C#3|D,A4 F#4 A3 D3|G,G4 G4 B3 G3","Bm,F#4 F#4 D4 B3-A3|E7/G♯,B4 E4 D4 G#3|A,A4 E4 C#4 A3|F♯7/A♯,F#4 E4 C#4 A#3|Bm,F#4 D4 B3 B3|E7,G#4 D4 B3 E3|A,E4 D4-C#4 A3 A3|D,F#4 D4 A3 D3","E,G#4 E4 B3 E3|B7/D♯,A4 F#4 B3 D#3|E,G#4 E4 B3 E3|A♯°7/C♯,G4 E4 A#3 C#3|B,F#4 D#4 B3 B2","A,A4 E4 C#4 A2|A7,G4 E4 C#4-B3 A2-B2|A7/C♯,G4 E4 A3 C#3|D,F#4 D4 A3 D3|A/C♯,A4 E4 A3 C#3|E,G#4 E4 B3 E3|A,A4 E4 C#4 A3","G,G4 D4 B3 G3|D7/F♯,A4 D4 C4 F#3|G,G4 D4 B3 G3|D♯°7/F♯,A4 D#4 C4 F#3|Em,G4 E4 B3 E3-D3|C,G4 E4 C4 C3|G,G4 D4 B3 G3"],
["Fm,Ab4 F4 C4 F3|F7/E♭,A4 F4 C4 Eb3|B♭m/D♭,Bb4 F4 Bb3 Db3|B°7/D,Ab4 F4 B3 D3|C,G4 E4 C4 C3","E♭,G4 Eb4 Bb3 Eb3-Db3|A♭/C,Ab4 Eb4 Ab3 C3|A♭7/C,Ab4 Eb4 Gb3 C3|D♭,Ab4 Db4 F3 Db3|D°7,Ab4 Cb4 F3 D3|E♭,G4 Bb3 Eb3 Eb3|A♭,Ab4 C4 Eb3 Ab2","E/G♯,B4 E4 E3 G#2|G♯7/B♯,G#4 D#4 F#3 B#2|C♯m,G#4 C#4 E3 C#3-B2|A♯°7,G4 C#4 E3 A#2|B,F#4 B3 D#3 B2","C♯m,G#4 C#4 E3 C#3-B2|F𝄪°7/A♯,F##4 C#4 E3 A#2|G♯,G#4 B#3 D#3 G#2|C♯m,G#4 C#4 E3 C#3|C♯7/B,G#4 C#4 E#3 B2|F♯m/A,C#5 C#4 F#3 A2|G♯,B#4 D#4 D#3 G#2","Fm,Ab4 C4 F3 F3|C/E,G4 C4 G3 E3|Fm,F4 C4 Ab3 F3-Eb3|D♭,F4 Db4 Ab3 Db3|G♭/B♭,Gb4 Db4 Gb3 Bb2|C,E4 C4 G3 C3|F,F4 C4 A3 F2"],
["Am/C,A4 E4 A3 C3|E,G#4 E4 B3 E3-D3|Am/C,A4 E4 A3 C3|E,G#4 E4 B3 E3|Am,A4 E4 C4 A2","G,B4 G4 D4 G2-A2|G7/B,G4 F4 D4 B2|C,G4 E4 C4 C3|Am,A4 E4 C4 A2|F♯°7/A,F#4 Eb4 C4 A2|G,G4 D4 C4-B3 G2|C,G4 E4 C4 C3","Dm,A4 F4 D4 D3-C3|B♭,Bb4 F4 D4 Bb2|B°7/A♭,B4 F4 D4 Ab2|B°7,Ab4 F4 D4 B2|C,G4 E4 C4 C3","Dm,A4 F4 D4 D3-C3|B♭,Bb4 F4 D4 Bb2|G♯°7,B4 F4 D4 G#2|A/C♯,A4 E4 E4 C#3|B♭,Bb4 F4 D4 Bb2|G♯°7/B,G#4 F4 D4 B2|A,A4 E4 C#4 A2","Am,A4 E4 C4-B3 A2-G2|F,C5 F4 A3 F2|D♯°7/F♯,C5 D#4 A3 F#2|E/G♯,B4 E4 B3 G#2|Am,A4 E4 C4 A2|E,G#4 E4 B3 E3|A,A4 E4 C#4 A2"],
["D,A4 D4 F#3 D3|Bm,B4 D4 F#3 B2-A2|E7/G♯,B4 D4 E3 G#2|A,A4 D4-C#4 E3 A2|D,A4 D4 F#3 D3","A,A4 C#4 A3 A3|E♯°7,B4 D4 G#3 E#3|F♯m,F#4 C#4 A3 F#3-E3|D,F#4 D4 A3 D3|A/C♯,A4 E4 A3 C#3|D♯°7,F#4 C4 A3 D#3|E,E4 B3 G#3 E3","A♭,Ab4 Eb4 C4 Ab2|F♯°7/A,F#4 Eb4 C4 A2|G,G4 D4-Eb4 B3 G2|G7,G4 F4 B3 G2|Cm,G4 Eb4 C4 C3","E♭,G4 Eb4 Bb3 Eb3-F3|Am7♭5/G,C5 Eb4 A3 G3|D7/F♯,C5 D4 A3 F#3|Gm,Bb4 D4 G3 G3|G7/F,B4 D4 G3 F3|Cm/E♭,C5 Eb4 G3 Eb3|D,D5 F#4 A3 D3","B♭/D,Bb4 F4 Bb3 D3|Em7♭5/D,G4 E4 Bb3 D3|A/C♯,A4 E4 A3 C#3|Dm,A4 F4 A3 D3-C3|G♯°7/B,D5 F4 G#3 B2|A,C#5 E4 A3 A2|Dm,D5 F4 A3 D3"],
["A,C#5 E4 A3 A2|Dm,D5 F4 A3 D3-C3|G♯°7/B,D5 F4 G#3 B2|A,C#5 E4 A3 A2|Dm,D5 F4 A3 D3","Dm,A4 F4 A3 D3|B°7/D,B4 F4 Ab3 D3|C,C5 E4 G3 C3-Bb2|F/A,C5 F4 F3 A2|G7/B,F4 D4 G3 B2|C,E4 C4 G3 C3|F,F4 C4 A3 F2","Gm,G4 D4 Bb3 G2|F♯°7,C5 Eb4 A3 F#2|Gm,Bb4 D4 G3 G2|Am7♭5/C,A4 Eb4 G3 C3|D,A4 D4 F#3 D3","Am/C,A4 E4 A3 C3-B2|F/A,C5 F4 A3 A2|B♭/D,Bb4 F4 Bb3 D3|E,G#4 E4 B3 E3-D3|Am/C,A4 E4 A3 C3|E,G#4 E4 B3 E3|Am,A4 E4 C4 A2","B♭,Bb4 F4 D4 Bb2|G♯°7,B4 F4 D4 G#2|A,A4 E4 C#4 A2|Dm,A4 F4 D4 D3-C3|G♯°7/B,G#4 F4 D4 B2|A,A4 E4 D4-C#4 A2|D,F#4 D4 D4 D3"],
["F♯,A#4 C#4 F#3 F#3|Bm,B4 D4 F#3 B2-A2|G,B4 D4 G3 G2|E♯°7,B4 D4 G#3 E#2|F♯,A#4 C#4 F#3 F#2","D,A4 D4 F#3 D3|Bm,B4 D4 F#3 B2|G/B,G4 D4 G3 B2|G♯°7/B,G#4 D4 F3 B2|A,A4 C#4 E3-F#3 A2|A7,A4 C#4 G3 A2|D,D4 D4 F#3 D3","G/B,G4 D4 G3 B2|C♯°7/E,Bb4 C#4 G3 E3|D,A4 D4 F#3 D3|D7,C5 D4 F#3 D3|G,B4 D4 G3 G2","Em/G,B4 E4 B3 G2|Am,A4 E4 C4 A2|D♯°7/F♯,A4 D#4 C4 F#3|Em/G,B4 E4 B3 G3|Am,A4 E4 C4 A3|Em/G,B4 E4 B3 G3-A3|B,F#4 D#4 B3 B3","Bm/D,B4 F#4 B3 D3|B7/D♯,A4 F#4 B3 D#3|Em,G4 E4 B3 E3|Bm/D,F#4 F#4 B3 D3|F♯,C#5 F#4 A#3 F#2|F♯7,C#5 E4 A#3 F#2|Bm,B4 D4 B3 B2"],
["E♭,Bb4 Eb4 G3 Eb3|Cm,C5 Eb4 G3 C3-Bb2|F7/A,C5 Eb4 F3 A2|B♭,Bb4 Eb4-D4 F3 Bb2|E♭,Bb4 Eb4 G3 Eb3","Cm,G4 Eb4 G3 C3-Bb2|A♭,C5 Eb4 Ab3 Ab2|F♯°7/A,C5 Eb4 F#3 A2|G/B,G4 D4 G3 B2|Cm,G4 Eb4 G3 C3-Bb2|F♯°7/A,C5 Eb4 F#3 A2|G,B4 D4 G3 G2","Gm/B♭,G4 D4 G3 Bb2-A2|Gm,Bb4 D4 G3 G2-F2|C7/E,Bb4 C4 G3 E2|F,A4 C4 F3 F2|B♭,Bb4 D4 F3 Bb2","D♭,Ab4 Db4 F3 Db3|B♭m,Bb4 Db4 F3 Bb2-Ab2|E°7/G,Bb4 Db4 E3 G2|Fm,Ab4 C4 F3 F2|B♭m,Bb4 Db4 F3 Bb2|B°7,Ab4 D4 F3 B2|C,G4 C4 E3 C3","E♭,Bb4 Eb4 G3 Eb3|Cm,C5 Eb4 G3 C3-Bb2|A♭,C5 Eb4 Ab3 Ab2|A°7,C5 Eb4 Gb3 A2-Bb2|A°7/C,A4 Eb4 Gb3 C3|B♭,Bb4 Eb4-D4 F3 Bb2|E♭,Bb4 Eb4 G3 Eb3"],
["Em,G4 E4 B3 E3|E7/D,G#4 E4 B3 D3|Am/C,A4 E4 A3 C3|A♯°7/C♯,G4 E4 A#3 C#3|B,F#4 D#4 B3 B2","G,G4 D4 B3 G3|D7/F♯,C5 D4 A3 F#3|G,B4 D4 G3 G3|Em,B4 E4 G3 E3-D3|A7/C♯,G4 E4 A3 C#3|D,F#4 D4 A3 D3|G,G4 D4 B3 G2","F,A4 F4 C4 F2|G7,G4 F4 B3 G2|C,G4 E4 C4 C3|C7,Bb4 E4 C4 C3|F,A4 F4 C4 F3","Bm,B4 F#4 D4 B2|G♯°7/B,G#4 F4 D4 B2|A,A4 E4 C#4 A2-G2|F♯7,A#4 E4 C#4 F#2|Bm,F#4 D4 B3 B2-A2|G♯°7,F4 D4 B3 G#2|A,E4 C#4 A3 A2","Em,G4 E4 B3 E3|E7/D,G#4 E4 B3 D3|Am/C,A4 E4 A3 C3|Em,G4 E4 B3 E3|E7/D,G#4 E4 B3 D3|Am/C,A4 E4 A3 C3|B,F#4 D#4 B3 B2"],
["Em,G4 E4 B3 E3-D3|Am/C,A4 E4 A3 C3|A7/C♯,G4 E4 A3 C#3|D,F#4 D4 A3 D3|G,G4 D4 B3 G2","G,G4 D4 B3 G2|E7/G♯,E4 D4 B3 G#2|Am,E4 C4 A3 A2-G2|F,F4 C4-D4 A3 F2|F♯°7,C5 Eb4 A3 F#2|G,B4 D4 G3 G2|C,C5 E4 G3 C3","Em,B4 E4 G3 E3-D3|C,C5 E4 G3 C3|Am,C5 E4 A3 A2|A7,C#5 E4 G3 A2|D,A4 D4 F#3 D3","C,C5 E4 G3 C3|A♯°7/C♯,A#4 E4 G3 C#3|A♯°7/C♯,A#4 E4 G3 C#3|B,B4 D#4 F#3 B2-A2|Em/G,B4 E4 E3 G2|Am/C,A4 E4 E3 C3|B,B4 D#4 F#3 B2","G,B4 D4 G3 G3|D♯°7/F♯,C5 D#4 A3 F#3|Em,B4 E4 G3 E3-D3|C,C5 E4 G3 C3|C♯°7,Bb4 E4 G3 C#3|D,A4 F#4 A3 D3|G,G4 G4 B3 G3"],
["Dm,A4 D4 F3 D3|Gm,Bb4 D4 G3 G2|G7/B,F4 D4 G3 B2|C,E4 C4 G3 C3|F,F4 C4 A3 F2","Dm/F,A4 D4 A3 F2|D7/F♯,C5 D4 A3 F#2|Gm,Bb4 D4 G3 G2|Dm,A4 D4 F3 D3-C3|B♭,Bb4 D4 F3 Bb2|G♯°7,B4 D4 F3 G#2|A,A4 C#4 E3 A2","Gm,Bb4 D4 G3 G3-F3|Cm/E♭,C5 C4 G3 Eb3|C7/E,Bb4 C4 G3 E3|F,A4 C4 F3 F3|B♭,Bb4 D4 F3 Bb2","E♭,Bb4 Eb4 G3 Eb3|Cm,C5 Eb4 G3 C3-Bb2|F♯°7/A,C5 Eb4 F#3 A2|Gm,Bb4 D4 G3 G2|E♭,Bb4 Eb4 G3 Eb3|Cm,C5 Eb4 G3 C3|C♯°7,Bb4 E4 G3 C#3|D,A4 D4 F#3 D3","C,C5 E4 G3 C3|A7/C♯,A4 E4 G3 C#3|Dm,A4 D4 F3 D3-C3|B♭,Bb4 D4 F3 Bb2|B°7,Ab4 D4 F3 B2|C,G4 C4 F3-E3 C3|F,A4 C4 F3 F2"]];
const unbake=(i)=>BAKED[i].map((s,j)=>{const[ks,cad]=P[i].ch[j].split(':'),p=PH[i][j];return{k:p.k,a:p.a,wb:p.wb,key:ks,cad,g:s.split('|').map(x=>{const[nm,v]=x.split(','),n=v.split(' ').map(y=>y.split('-'));return{nm,v:n.map(y=>pn(y[0])),p:n.map(y=>y[1]&&pn(y[1]))}})}});
