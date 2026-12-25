// "Understand your body" animated stories: each scene zooms into part of an accurate medical illustration,
// shows Arabic labels and reads a short sentence aloud.
// Images: Blausen Medical / BruceBlaus via Wikimedia Commons (CC BY 3.0 / CC BY-SA 4.0), credited under the player.
(function(){
const W=n=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width=1200';
const IMG={
 sci:{u:W('Sciatica.png'),a:768/1024},
 her:{u:W('Herniated Disc.png'),a:768/1024},
 whip:{u:W('Whiplash.png'),a:960/768},
 sten:{u:W('Spinal Stenosis.png'),a:768/1024},
 spondy:{u:W('Spondylolisthesis.png'),a:768/1024}
};
// scene: [image, cx%, cy%, zoom, sentence, labels [[x%,y%,text,labelX%,labelY%]]]
const S={
 sciatica:[
  ['her',45,25,1.6,'العمود الفقري فقرات فوق بعض، وبين كل فقرتين وسادة اسمها الديسك. ومن بين الفقرات تطلع الأعصاب من الحبل الشوكي.',[[24,23,'الديسك',10,12],[52,28,'العصب',70,12],[45,12,'الفقرة',40,4]]],
  ['her',45,70,1.6,'لما الديسك ينزلق لورا، يضغط على العصب اللي جنبه ويلتهب.',[[30,72,'ديسك منزلق',12,88],[55,67,'العصب مضغوط',75,55]]],
  ['sci',14,22,3,'هذا مكانه في أسفل الظهر، غالباً بين الفقرة الرابعة والخامسة، يعني L4 و L5.',[[12,21,'L4-L5',26,12]]],
  ['sci',62,37,1.5,'هنا مكبّر: الديسك الأزرق طالع وضاغط على جذر العصب، والأحمر هو مكان الالتهاب.',[[38,46,'الديسك',22,62],[60,47,'جذر العصب ملتهب',82,30]]],
  ['sci',24,55,1.15,'ومن هناك العصب ينزل: المقعدة، ورا الفخذ، الساق، لين القدم. علشان كذا الألم والتنميل ينزلون للرجل.',[[14,30,'عصب النسا',38,32],[22,62,'الألم ينزل هنا',42,58],[24,90,'تنميل القدم',44,80]]]
 ],
 'lumbar-disc':[
  ['her',45,25,1.6,'الديسك وسادة بين الفقرات، من برا حلقات قوية ومن داخل مادة مثل الجل، تمتص الصدمات.',[[24,23,'ديسك سليم',10,12],[45,12,'الفقرة',40,4]]],
  ['her',40,70,1.6,'مع الحمل والانحناء المتكرر، الحلقات تتشقق والجل يطلع لورا.',[[22,70,'ضغط',8,58],[30,72,'الجل طالع',14,88]]],
  ['her',55,68,2,'والجزء الطالع يضغط على العصب، فيجي ألم الظهر والرجل. والخبر الزين: الجسم يمتص الجزء الطالع مع الوقت عند أغلب الناس.',[[55,67,'العصب',75,55]]]
 ],
 whiplash:[
  ['whip',40,20,1.5,'تخيل إنك واقف بالسيارة وجاك صدم من ورا.',[[10,27,'الصدمة من ورا',14,40]]],
  ['whip',40,20,1.9,'الراس ينرمي لورا بسرعة، وبعدها لقدام بقوة، مثل السوط. علشان كذا اسمها «ويبلاش».',[[24,18,'لورا',22,6],[72,22,'لقدام',78,8]]],
  ['whip',22,48,2.2,'في الحركة لورا تتمدد الأربطة والعضلات اللي قدام الرقبة.',[[19,47,'أربطة قدام الرقبة تمددت',40,52]]],
  ['whip',75,52,2.2,'وفي الحركة لقدام تتمدد الأربطة والعضلات اللي ورا الرقبة، فيجي الألم والتيبس في أول يوم أو يومين.',[[75,52,'أربطة ورا الرقبة',48,56]]]
 ],
 stenosis:[
  ['sten',14,62,2,'في أسفل الظهر يمر الحبل الشوكي والأعصاب داخل قناة في وسط الفقرات.',[[14,64,'أسفل الظهر',32,72]]],
  ['sten',52,72,1.6,'هذي فقرة طبيعية من فوق: القناة واسعة والأعصاب مرتاحة.',[[46,64,'القناة واسعة',72,86]]],
  ['sten',78,18,1.6,'ومع العمر تتضخم الأربطة والمفاصل وتضيق القناة، فتنضغط الأعصاب ويجي ثقل وتنميل في الرجلين مع المشي، ويخف لما تجلس أو تنحني لقدام.',[[70,17,'القناة ضاقت',50,36]]]
 ],
 spondylolisthesis:[
  ['spondy',18,70,1.8,'العمود الفقري فقرات مرصوصة فوق بعض بالضبط.',[[18,72,'أسفل الظهر',36,80]]],
  ['spondy',72,26,1.6,'في انزلاق الفقرات، فقرة تتقدم لقدام على اللي تحتها.',[[60,40,'الفقرة انزلقت لقدام',40,52]]],
  ['spondy',70,22,2,'والانزلاق يضيق المكان على الأعصاب الطالعة، فيجي ألم الظهر وأحياناً الرجل. تقوية البطن والظهر تثبت المنطقة.',[[70,20,'العصب',86,6]]]
 ]
};
window.EXST={IMG,S,credit:'الرسوم: Blausen Medical و BruceBlaus عبر ويكيميديا (CC BY 3.0 / CC BY-SA 4.0)، والكتابة العربية منّا.'};
})();
// Recorded Arabic narration (ElevenLabs multilingual v2, Saudi male voice), one file per scene.
window.EXST.AU={
 sciatica:['F:0ab7d17d/cDNLjxjXlgeIkYE0wCJVl_output.mp3','F:0ab7d17d/N5uzO7KgGTImAGh6lQEqN_output.mp3','F:0ab7d17e/gtr4YnDx8MCkORC3wJHYy_output.mp3','F:0ab7d17e/iJrFeO-yiSf7nVWXz6GXr_output.mp3','F:0ab7d17e/T26Cg6ueWYgTGBSjdJk6T_output.mp3'],
 'lumbar-disc':['F:0ab7d17f/Bw1vKwEsOTIZcVl4sq0O3_output.mp3','F:0ab7d17f/hUAO449NKx2arHx7ces5f_output.mp3','F:0ab7d180/ixH16RCP48aITw49y_m49_output.mp3'],
 whiplash:['F:0ab7d180/eH2S189bWWe3WUhSeTCre_output.mp3','F:0ab7d181/iAofqsrc-QJ5Bw-dUYum-_output.mp3','F:0ab7d181/Npc6L-RQs_Gz2BNfixkOk_output.mp3','F:0ab7d182/LIv3czL5LLkkY5YMx3Q5z_output.mp3'],
 stenosis:['F:0ab7d182/KfQUEilu2hmjVMhZMFfT0_output.mp3','F:0ab7d183/rUcCZGagp_HAXu_JLBzRY_output.mp3','F:0ab7d183/iLBzq6Gz9YakcW3h6Ui9y_output.mp3'],
 spondylolisthesis:['F:0ab7d184/IDd-ksAFyKCWOrm4AgNVP_output.mp3','F:0ab7d184/8qDxNIs72lapsVxd2dyW4_output.mp3','F:0ab7d185/9aKsiqVfXIQ7lIcNmQ0Lw_output.mp3']
};
