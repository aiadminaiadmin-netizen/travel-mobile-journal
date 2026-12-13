/* 旅の余白：2026年12月作成の編集サンプル記事。実訪問体験談ではありません。 */
const POSTS = [
{
 id:'kyoto',region:'関西',city:'京都',tag:'街歩き',emoji:'🍵',date:'2026-12-13',minutes:5,
 title:'京都の朝に、少しだけ早起きする理由。',
 lead:'石畳の路地、お茶の香り、静かな寺社。いつもの京都を、少し違う速度で歩いてみる。',
 image:'https://images.unsplash.com/photo-1717496376319-ee3d354ac2d8?auto=format&fit=crop&w=1100&q=80',
 credit:'Photo: Filipe Freitas / Unsplash',photoUrl:'https://unsplash.com/photos/yQvYgnh9XEg',
 intro:'朝の京都には、昼間とは違う表情があります。街が少しずつ目を覚ます時間、観光スポットを急いで巡るのではなく、景色と空気を味わう旅はいかがでしょう。',
 sections:[
 {h:'東山の路地は、歩くだけで楽しい。',p:['清水寺の周辺から産寧坂、二年坂へ。坂道と町家が続く東山エリアは、建物の細部や軒先の風景まで眺めながら歩きたい場所です。','写真を撮るときは人の往来を妨げず、私有地や撮影禁止の場所には入らないことも、気持ちのよい街歩きの大切なマナー。']},
 {h:'祇園では、小さな発見を重ねて。',p:['白川沿いの道や花見小路周辺には、京都らしい風情が残ります。お茶や和菓子を楽しめるお店を見つけたら、予定を少し変えて休憩するのも旅の楽しさ。','観光名所だけに目を向けず、通りの表情や季節の光を見つけてみると、同じ街でも新鮮に感じられます。']},
 {h:'こんな順番で歩くのがおすすめ。',points:['午前：東山周辺の街並みをのんびり散歩','昼：気になった飲食店で京都らしい味を楽しむ','午後：祇園・白川周辺で喫茶と路地歩き']}
 ],
 tip:'人気エリアは混雑状況が日によって変わります。参拝時間や交通案内、撮影マナーは出発前に公式情報を確認しましょう。',
 sources:[{name:'京都市公式 京都観光Navi',url:'https://ja.kyoto.travel/area/area06.php'}]
},
{
 id:'kamakura',region:'関東',city:'鎌倉',tag:'週末旅',emoji:'🌊',date:'2026-12-12',minutes:4,
 title:'海と古都をつなぐ、鎌倉の小さな一日旅。',
 lead:'江ノ電に揺られて、古いお寺と海辺の景色をゆっくりつなぐ休日。',
 image:'https://images.unsplash.com/photo-1758754092064-96446afb0f13?auto=format&fit=crop&w=1100&q=80',
 credit:"Photo: Marco D'Abramo / Unsplash",photoUrl:'https://unsplash.com/photos/mXVm31Owiys',
 intro:'鎌倉は、歴史のある寺社と海沿いの景色を一度に楽しめる街。予定を詰め込みすぎず、歩く時間そのものを目的にしてみると、旅の満足度がぐっと上がります。',
 sections:[
 {h:'鎌倉駅から、ゆるやかにスタート。',p:['鎌倉駅周辺で最初に歩きたいのが小町通り。食事処や雑貨店などが並び、店先を眺めるだけでも旅の気分が高まります。','そこから鶴岡八幡宮へ向かえば、賑やかな通りと歴史ある空間の両方に触れることができます。']},
 {h:'江ノ電に乗ったら、海のほうへ。',p:['長谷周辺では、長谷寺や鎌倉大仏などの名所を組み合わせて散策。さらに江ノ電で海側に足を延ばせば、景色の雰囲気ががらりと変わります。','海岸線を眺めながら何もしない時間をつくるのも、週末の旅らしい贅沢です。']},
 {h:'無理のない半日モデル。',points:['鎌倉駅周辺：小町通りと鶴岡八幡宮','長谷エリア：寺社と街並みを散策','海辺：カフェや夕景を楽しんで帰路へ']}
 ],
 tip:'人気の江ノ電沿線は混雑しやすい場所もあります。踏切付近や車道での撮影は避け、安全と地域の暮らしを優先して楽しみましょう。',
 sources:[{name:'鎌倉市観光協会 公式ガイド',url:'https://www.trip-kamakura.com/'},{name:'観光かながわNOW 鎌倉モデルコース',url:'https://www.kanagawa-kankou.or.jp/courses/14'}]
},
{
 id:'hakone',region:'関東',city:'箱根',tag:'自然',emoji:'♨️',date:'2026-12-11',minutes:4,
 title:'湯けむりと湖の色に癒やされる、箱根の休日。',
 lead:'山の空気を深く吸い込んで。温泉と湖をめぐる、心のリセット旅。',
 image:'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=1100&q=80',
 credit:'Photo: Tianshu Liu / Unsplash',photoUrl:'https://unsplash.com/photos/SBK40fdKbAg',
 intro:'都会から少し離れて、山と湖の風景に包まれたいとき。箱根は温泉だけでなく、移動する時間まで旅の楽しみにできるエリアです。',
 sections:[
 {h:'芦ノ湖で、景色を眺める。',p:['芦ノ湖の湖畔は、山の緑と水面の広がりを感じられる場所。天気や季節によって景色が変わるので、特別な予定がなくてもゆっくり歩く価値があります。','船で湖をめぐる体験や、湖畔のカフェでの休憩を組み合わせるのもおすすめです。']},
 {h:'乗り物をつないで、山の景色へ。',p:['箱根登山電車、ケーブルカー、ロープウェイなど、移動そのものが観光になるのも箱根ならでは。大涌谷では火山の地形を間近に感じられます。','運行状況は天候や点検で変わることがあります。無理のないルートを組み、最新情報を事前に確認しておくと安心です。']},
 {h:'一日を心地よく過ごすなら。',points:['朝：箱根湯本からゆったりスタート','昼：ロープウェイや芦ノ湖周辺で景色を楽しむ','夕方：温泉で休み、余裕を持って帰路へ']}
 ],
 tip:'大涌谷では火山ガスが発生しており、健康状態によって立ち入りに注意が必要です。現地の掲示と公式案内を必ず確認してください。',
 sources:[{name:'箱根ナビ 観光案内',url:'https://www.hakonenavi.jp/guide/sightseeing/'},{name:'箱根町観光協会 大涌谷',url:'https://www.hakone.or.jp/6318'}]
},
{
 id:'kanazawa',region:'北陸',city:'金沢',tag:'街歩き',emoji:'🏮',date:'2026-12-10',minutes:5,
 title:'金沢では、古い街並みと美しいものを探して。',
 lead:'茶屋街の格子、庭園の緑、市場の活気。小さな感動を集める旅。',
 image:'https://images.unsplash.com/photo-1755247148627-af6dd30f7513?auto=format&fit=crop&w=1100&q=80',
 credit:'Photo: marisuu / Unsplash',photoUrl:'https://unsplash.com/photos/DUVv9W2mfSI',
 intro:'金沢の魅力は、歴史ある街並みと現代の文化が近い距離にあること。歩く場所を少し変えるだけで、次々と違う表情に出会えます。',
 sections:[
 {h:'ひがし茶屋街で、街の時間を感じる。',p:['格子戸の町家が続くひがし茶屋街は、金沢らしい景観を感じられるエリア。和菓子や工芸品など、土地の文化に触れながら散策できます。','観光の場所であると同時に、今も暮らしや商いのある街。静かな歩き方を心がけたいところです。']},
 {h:'庭園と市場で、違う金沢に出会う。',p:['兼六園では、季節によって表情を変える庭園の景色を楽しめます。そこから近江町市場の方面へ足を延ばすと、街の活気が一気に近づいてきます。','食事は決め打ちせず、その日の気分や混雑に合わせて選ぶと、発見が増えるかもしれません。']},
 {h:'のんびり巡る一日コース。',points:['午前：ひがし茶屋街と浅野川周辺を散歩','昼：近江町市場周辺で食事','午後：兼六園や美術館で静かな時間']}
 ],
 tip:'庭園や美術館の開館状況、展覧会情報は変更されることがあります。最新の案内を確認してから予定を立てましょう。',
 sources:[{name:'金沢市観光公式サイト 金沢旅物語',url:'https://www.kanazawa-kankoukyoukai.or.jp/'}]
},
{
 id:'onomichi',region:'中国',city:'尾道',tag:'週末旅',emoji:'⛴️',date:'2026-12-09',minutes:4,
 title:'坂道の先に、海が見える。尾道で過ごす午後。',
 lead:'路地の向こうに広がる瀬戸内の景色。寄り道が似合う港町へ。',
 image:'https://images.unsplash.com/photo-1767529518833-4b4e723de13a?auto=format&fit=crop&w=1100&q=80',
 credit:'Photo: Ashton Christiansen / Unsplash',photoUrl:'https://unsplash.com/photos/2UeRXCPW7rw',
 intro:'尾道の旅は、目的地をひとつに絞らなくても楽しい。坂道を上がったり、海辺へ降りたり、その途中で見つけた景色が一日の記憶になる街です。',
 sections:[
 {h:'坂の街を、急がず歩く。',p:['尾道の坂道や細い路地には、古い建物と港町ならではの生活風景が残ります。千光寺公園の周辺は、瀬戸内の風景を眺めたいときに足を運びたいエリアです。','階段や坂が多いので、歩きやすい靴で。気になる小径を見つけても、住宅の敷地には入らずに楽しみましょう。']},
 {h:'海を眺めながら、ひと休み。',p:['坂を下りたら海沿いへ。海と街の距離が近く、散歩の途中にカフェなどで休憩を入れるのもいい過ごし方です。','時間に余裕があるなら、しまなみ海道の島々を訪れる旅につなげるのも魅力的です。']},
 {h:'尾道で過ごすなら。',points:['午前：千光寺公園周辺で景色を楽しむ','昼：路地のカフェや食事処を探す','午後：海沿いを歩いて、港町の時間に浸る']}
 ],
 tip:'坂道の散策は天候や体力に合わせて。ロープウェイなどの運行状況は公式情報で確認しましょう。',
 sources:[{name:'広島県観光公式 Dive! Hiroshima',url:'https://dive-hiroshima.com/feature/feature-117415/'}]
},
{
 id:'fukuoka',region:'九州',city:'福岡',tag:'グルメ',emoji:'🌃',date:'2026-12-08',minutes:4,
 title:'食べて、歩いて、夜の福岡にときめく旅。',
 lead:'公園の緑も、夜の街の明かりも。福岡は一日で何度も表情が変わる。',
 image:'https://images.unsplash.com/photo-1777555526537-57ad1286fa99?auto=format&fit=crop&w=1100&q=80',
 credit:'Photo: Jayjayli / Unsplash',photoUrl:'https://unsplash.com/photos/cAKKzIgOKEQ',
 intro:'福岡市内の旅なら、自然を感じる時間と街のにぎわいを組み合わせてみたいところ。昼と夜で違う街の楽しさが待っています。',
 sections:[
 {h:'昼は、大濠公園でリズムを整える。',p:['水辺の散歩を楽しめる大濠公園は、街の真ん中でゆっくり過ごしたい人におすすめ。周辺の文化施設などを組み合わせて、のんびりした時間をつくれます。','カフェで一息ついたり、水面を眺めたり。移動を急がず過ごすのが似合う場所です。']},
 {h:'夜は、福岡らしい食の時間へ。',p:['夕方からは博多や天神方面へ。福岡らしい屋台文化や、個性豊かな飲食店を巡る楽しみがあります。','屋台は営業日や天候によって状況が変わることもあるため、気になるお店は事前に確認しておくと安心です。']},
 {h:'休日を満喫するコース。',points:['午前：大濠公園でゆったり散歩','午後：街歩きとショッピング、喫茶','夜：屋台や飲食店で福岡の食を楽しむ']}
 ],
 tip:'飲食店や屋台の営業時間は変わることがあります。混雑時は周囲への配慮を忘れず、無理のないスケジュールを。',
 sources:[{name:'福岡市観光情報サイト よかなび',url:'https://yokanavi.com/'}]
}
];

// 画像広告。ユーザー提供画像とユーザー指定の遷移先を使用。A8.net計測コードは使いません。
const SPONSORS=[
 {id:'promise',name:'プロミスVisaカード',img:'assets/ad-promise.webp',url:'https://www.smbc-card.com/nyukai/affiliate/promise/index.jsp'},
 {id:'acom',name:'アコム',img:'assets/ad-acom.webp',url:'https://www.acom.co.jp/'},
 {id:'sbi',name:'SBI証券',img:'assets/ad-sbi.webp',url:'https://www.sbisec.co.jp/visitor/'},
 {id:'aiful',name:'アイフル',img:'assets/ad-aiful.webp',url:'https://www.aiful.co.jp/cashing/ld7/?aff=11011787&utm_source=google&utm_medium=display&utm_campaign=RTG_A&argument=2ly1jm5u&dmai=G03_PMAX_isg&gclsrc=aw.ds&&saf_src=google_x&saf_pt=&saf_kw=&saf_dv=&saf_cam=20685731209&saf_grp=&saf_ad=&saf_acc=8737478174&gad_source=1&gad_campaignid=20682186917&gbraid=0AAAAADwoHZQIurCWegfZm0zthBMwxd0Ub&gclid=Cj0KCQiAofnYBhCxARIsANRuMWunNBuj-qZBS2Op98Ge8YeSLn_4EjBM8xE073qjb_OZmoE64WWRQ74aAqrWEALw_wcB'},
 {id:'mufg',name:'三菱UFJ銀行 Biz LENDING',img:'assets/ad-mufg.webp',url:'https://lending.corporate.bk.mufg.jp/'}
];
