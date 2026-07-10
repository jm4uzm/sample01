function generate() {
   const input = document.getElementById("input").value;
  
   const patterns = [
     `99年に1度の『 ${input} 』`,
     `愛と『 ${input} 』の物語`,
     `日本よ！これが真の『 ${input} 』だ！！`,
     `ワンコインショップにあるもので『 ${input} 』を作る`,
     `宇宙は『 ${input} 』で出来ている`,
     `衝撃！『 ${input} 』だけで１年生活`,
     `あなたの知らない『 ${input} 』のオマーンの世界`,
     `あの懐かしい『 ${input} 』をもう一度`,
     `明日からはじめる『 ${input} 』`
   ];
  
   const random = patterns[Math.floor(Math.random() * patterns.length)];
  
   document.getElementById("output").textContent = random;
 }