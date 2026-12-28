/* Case Detective: which sentences put themselves together (stage.js). Only those whose picture has been looked at, one by
   one: each has its mark in the list below, made from its Latin and its English, so a sentence that is changed later goes
   back to its lines alone until somebody has looked at it again.
     Acts.find(words, english)   as in host.js; the scenes written by hand come first */
(function (root) {
"use strict";
var A = root.Acts, SEEN = "nyh6u6ion26tjytd544qqgv992v8gtk869y6ftvr4seyz701nf15q70bbrvujmi3nl7icx356glbeqb6dy25lnuhnlw46fgs9ec4tf2mq1nzl14c63vzjl55a6c3ldd6qe3tk3di0t8i" +
  "u25kpqi8oyem27quby0399eauweu0v31acucchpjm5msrg6n1of53hn0lzpzx6z4dajl1uvyb86in85h2do9fo7v11zz9uvmvvwxcsbdl8xyvjidpzh9gublxxi2wxlq7ga0y0v6eucw" +
  "cemwhz66u9ob6mkbn7jkpt0d1c276fignwg3et62j8ybcmyb7nzkzzb6efr4m21dkg0bg5aou4s8yqs7z63sno62c5b6hbr8xmcefcizjj7krimba4f32qpao59lgwrxoyv1gzhi0sn1" +
  "14gg5ztmn1ukai8dqfme9xi3vz7ss3ldlacttb99gep2oz4506fjyxqmjqpzao7bm63cej7s0088grlobwb8m6rc0ptiihy87ylzbqj0v1itzfnxiogh70nosehr7jsdfcyc2olaqeve" +
  "23uy50ynd9onq4zy7bctows40ssu74vj2putpcxqo0d1sipcs1n9pj0v5f2dpmqm6hqsk8dj162dvd72qz4n4ltswynncef4r26w9vakgfad590cufaofw7ztuq1wtm79m47x66qj4wu" +
  "5i0r9uay5diuusuomc4s9wktpt7zf2iha5hjwuxpqyjs7lleixbac50obc86zz57zohb87ptw20jfksclep3tmx1dcsp4prhe5u7e29jik7eiqe1cg6ck6t3xeuymt612r5xzkyqe55t" +
  "z79crd2bb8cm96k0kdhoitysq5k7uwzifyf5pcfkntzxlq5b11mw0w0iktv6yjfj1ogze2d41zvpb2en56luk7xt5k3i0kk5n81dk6lh4qawks0yx9fyplmxo6v7jcrdo85s9eq37ts4" +
  "c15037t8akbsd0r3i3jhksd2oul2sleisvnex7514bdhx7xshbfwcwiyzt29ldtvjv1thoj21n2177boa0at8oky4zbely8gqp0op4f4ufujnf7fx328foswmkkxc0rowimr2gc8ghyj" +
  "jsgqmvfyy6id5m5shqe9nx8lf2fnujn8m8a7x86jxoga3ez1pdzadcxhf1rydr4ea6exfkwmes38qt9jn1ng7qsqxpobxsvimetnxavewwcj089ho2rw9kglyglnzr061gkutp15c899" +
  "73jo8evbgyccwt905btg8w1ncbpqqok8vi3arts4885z5lrug0z3jch7nlvc09znwbfx4jqwz4blz1cv4u5qp123daqggufcmh3edgojg0rfhh0l8aydts9v25et1yg03me5zb19fbjo" +
  "p7czhlm61jlnhud0x48rpp3qrq6xuk5zje6psnuj9vplwnduqe2336lf8f0cm0g561q7oo15eygwkuy7zk5p924330n65rvm8nwanngy9hi2sa07krybuj6bzk9650qna7an0bkkl4w1" +
  "icpse683utnqarb1xcybh97jua95kua5kom6ajcap39pbw5kq2g223bznm69ryi797vcty18xwu2afggf4j9safes024rf7tv6c7v1o3kbxt05i0k3r3wcb6kfucq4vs06n3tfsgolzl" +
  "wrxtcq9ppekfcmovnivlbeeu0w6d4tzp4rpwcjszsxpnj92lu8akhapgcypubxstam09nzofzbl34vg1e7gw12n5yrmptq0xzdohqnh60poka4c9ifbyitfq61za3xps44tei34pbg7e" +
  "w57ktrdhes3wm4rutpjqyoxbjr5iusn38xao6pc24514snpu3vn6ea0abxkz0ou54fheqvn949xwg8yaa2m3joklgssukw6hwdiwazbtzu6a40avwrry28ky7b29vad9b8wh76j50kyf" +
  "l6yg3kfbttikng09v4e19u38djjkqbm36rpz791xbvl9n8hhnedveeve3x8x22fhudkp19ll2q1nhbxqe79s221loc2fdn2m89w91mr0dbz8hj9yg7tcv3rys5e5abt2wq6qdt8sc9gk" +
  "3cd0h2wb0ace9tg16jhfweolp56ampjmcwta3igbac6em8jjj77afpi4tscj3lxjivvajec3ymzzi8jckx08a1sq361qqn2yynup02yuvz37goz02jgk4zbjkhg12hiq0dhaz627p5rc" +
  "xj4cxe6t4no37c9d4aem8n0xwr0ounkghpphosh6r4etjw0mcvqbwoxkokdyhtlq1vg0gcbblytv1c007kpwbq0c8ldjyau69krpsyrvxgv21j8vaj26wy75fhwjcva4tiznb4rr2ngl" +
  "yv4uaxe1ttgzltxnwz32iyhx8oykzf0lmpjiuhw29dcxcbi9lglekc7qbc02f9nfhuy3h1t89s4t6a1q31kb75q458peepgkdmxqay9k6bu01kt090q6a4kejcmqr7mb4vyuxalqsgpt" +
  "ahhmzgdfv3e0f794l2m66goor7h0pi3drzwyntjgjig638gmyz0mvs8sg31lr8857kx42qctq2xewmua2nc0yyl1r17wht94m039icj9yhq17gm8j67y9gpnsl7p3xuip40b9alzden9" +
  "c68ktrfkpe24czkpy1f786bdm6k6qdh9735p545j1em7y9umpv2xuxhgrkkxr5arrhf2sjq5p0mbjrv8tfejyd7eyv83xkz4o85hi6jp424mitfd7h6v9lfx7u784wimal5rgknt03sz" +
  "26o0265fudv6e7d71qt0qslvgjfn2xslod1lqyg2ssr6a1malthtotgs9iee6zvmzzi2mkvhyu768cdly01dfje6wwtx4ytmyto622h7aurfupp71hb9j65guu47os0lecnszh125evm" +
  "ixzwqv7rnkf6ha8aoqokyrof5bytxhy27vch86p8hqhs0goyfcsnue9mzg5vquusx523kci7sk3m45i0wxvim76o6hbdc46fkd3f6rbrhka2kyknob4eqn9up9g3d1atsnxed4r6l049" +
  "bxu6jwtn7hdle9pqpm1jmarv0f8t8ugljl6ddhw2v94bjgjke63jvtfbl74npkcmxxtpbrqamsrb2zaxsi7p05n0x7y0ne58z3y480d5zddixm1dpbpxm7uz9b9qzvzdejusvr9g6twp" +
  "pl9aiy3kw2lb03w6fgnhtkz9t23ojnnopdh0w4qzrad3pdkee7rr1n9ddjzgbicpfd7hfgvp57khob7pj0tvlzl0wffhc8p1rqpdik7c3vytze6t1stfpw0jo2w4xwurxbvfbnzf0qvt" +
  "ccj927s79vw9lbltxd6zs3o4n6xb2rwg0ghf7eii0qgzbjif0uz02nbenwcdw5ugrljlibj50uggllsw5azmj9eew0gz8j3fq2de7dqabka09ebqyknr42ts3xnqo5mn3u4x6zoy4a6a" +
  "l9iawhbarmkqmtq3inuplav5gacmqmxl54y6i643wbd3k5nzrx083escl2mbyg37gux58h6h19skeptvyozygbutd08m9jeld0zugqn8zo4sq144n95ddhmq1tmyq2gepe1mpinl9mvv" +
  "asg1j6jg97pro9mntmgs4jjif5m5g3vc0ql7q16e8g9ya7uc2877cxq1li5tco26pbg1ld6mpx77ij4k45syr3vxgf5flf0xx7qxmri5rbx0p6o29k4ad22i9hy4rergbzjs8817wnul" +
  "rt7xnj40hbu5b7jx6wfxp220pb6ed3u5c0h3e7bkcxxwyp1nrdwpcju3maiv242ndt8t58ghq6g6l1i7gumcyqbafd2601slwtbgsfqlrfvgjbj05yribwwdxn6fl5ewlzkit2zj4kl9" +
  "6k97g2aylcdzonk7li0kpabt2tta2a5vgxwnsdn9iwb18k7v561nyqjueh9mr10f1y2y4rez90q4t1woooqz79zxtmf60awbueurw5ad0bmn5h8dpwsg58xsbtw6qvrszecnqigh8m7u" +
  "jefl4cu4u426dlh5enevopi7pf481qcuh95arj78i3j37cdlp5vhit3d4nfk8vpqo2p61essix073g3pqz41gkv8zu1aqg7oai07t0a22xe3hndt9dkks6g3lr54emn4xqgznc2v363s" +
  "np1fp1izgr9igintky3jvz1mo9its2r8dvvwxyhxlbrvqkzil1ttyf02kkkzbjfiz67tlttiwr42zz62ayfhaswun87w102ujyuiz461f38n36z52z2mawrwiteicmolep1n676ookkb" +
  "d7ksby6vx3v1wwohs8miebdmcdfgcho7gdkw2fmnmqq2h2fje7gky31usrb2t7xy9l4yxfiny32fod2grsneozudcph97phiysp32yqzy1o0b7zggbfqbv48g7eoucrn5bliupnbson8" +
  "2ounodkzw2tbwia8ymmsl0t1pxapb9nhf4fl5g4pl88cs106f0mw9f6zsohrv2d5a4wjtw9asiqmvqioqs806knerjttuuwvsh5m68pzbgwoivazgx580mz2ge3hkvjltkea9cy149tb" +
  "bx5r52kk6zh9gpniz81uk86umea8ldemfbe5frqr2zo5wxk5pxawb24c3otr9127ipfqwrqia0coodfpj4b7ac4dsifxoszvoj0ggg31wun1hua22gj7r5jh39hj9ul719kj7weom2tf" +
  "02ljgjoroez5zzm998s6zzf4imd6uk8452oxbtto2fgxqdqobiwotqr3hut2yvuj6ffz32rhqn1nh5a8l20f2oess0zdn77s0kb8y6g69yuj93zef3kq7g4sh163ilt6p1jkaxvoqqpr" +
  "oiwziy3axw9ps3rz4c6r0849xwhi6nvislm2oy44ofoab0a6l7cf043khz23oyskmds11xifjytnjcg1j03cxi44g56kjx7d72x6o0rmozqsspebiehe9zexng8kzjx0357vbwgntw2h" +
  "qz21jnddfmnekh62e3ctrr47qv03x7l5sqp2ni4w9mz1l1p0icsg54vs640evx1ldkxw85g47roe0mbq3csem3fyurai14hqgs699unbq9470c2pz48vl8hs59rjllc4vwdaautj0lp7" +
  "50ny3le4giyz4by242qx6l4s6fuuv38kgjyjjgx0x6buyu8bpqkeuip7lbslgn6beruzb1kynigzies3tqn8la6zdu7xxhj84sfxbtesql03gskez4su4gm5atb0strv5vex026h0i8c" +
  "ruaan8ckjd1lt116tkhwpt2vg5cu80j577n5tchvqepxkpgp2tqkbfk06lel8pnzt6rs1bhxv1x2ptfgv40ljkyty0gaapijvkudaz7mx17ictvimycp5titwnx5tx2kru9u5nja7x6w" +
  "873fj5wd1retjs5y7rw0eqta9iayq5doutc6k7jge3t9lac7lu72npu34wn2zwh383chpsedlx9ntqxigzqiwmrkoevjt3l582sv3vlmmiyga1gq5dwbrb4qzwpk3g66zob5c13zeeot" +
  "r3vhquwg8bwxm1gjnxynuvtyofovan5q0vrw0c0oihl9s7dw6h4gdjia3ssptzm8jtgz1j7trwoxc3yfwiriujjdg4n5tdv5uo2owamcneidvdlzpa4p4dc4k1e3mw92t56w3f98hyzf" +
  "dloaxw9sv3jue25nhz8dbvtlswowupn5xn0n5vjzc6axwtza8r1l81u7gdmav9jp32yvoyoxmdkg2jo99a0bs4vntxyuazc03ptjnhptpq80ed9coudmeflnv9mhg6tqryyc9vpklg0r" +
  "yei46soi48gqq7x0xf8s0vcherm6q2almk089i0ehi69f9ttf4ok2on77akrmk07y3tngwlae3ukee51qcmk5o9umkp6vscl666jfpw43ke0r1zi2hc1dpu24x7tmfl7xu05j1v02r6q" +
  "091otpaadjpq8gy4v0u7fspxe1sb5m55yvsaaivfceaj8dtcr0kdbvj5ltyljjbakzrurcpu2ad9h7o4osr4bw4hx5gnhuayakynieb93gs46xpcmbhurjbd8b0dabl5w00bo41yjgws" +
  "5oidzwr36g126brco7tt0hogevsye3bl332r6kbtmbjo6thfakaxwwulhvdoc90kddr85bcypayphgikabcbfwgk9xki09346ku371ymemc0sn38uwjdvzesznbh8t9upfx9it2aspb6" +
  "yi9sd2jvxd5bkgx0vypapuwek4kprg51ufi1mwd0dmo4tmaql923j0grcmpi3as351p53vuc37r1gxzvu6u0zh247hv65yaiad5cgjtr77wpwr4u8qsf67sxqz0gijbvves1etquvxqo" +
  "cm3nq9v5fdq6aexedsbfbb91vtkgcrmkttgn0cd7gxkbya5h63q9g5z7ggj553oap31tmomld6l5gcs7doyqo58h72tpjf611m9megz6m3b4uu3is44gcyj1affbkeoa07qkx13fhnoe" +
  "hf49x0s2znmb6d19yzcic140y2as6ay5qh5v6lqxjw7nf8krrrssjbfy01ocagsaaki0smksx18jfj81bkdfq0hftm13c0vl7c0y5xc9esdulhte9zhvuy4gbdsi0mtzgb31oan5arsu" +
  "mkwehl08jxw80fzj9g7vv0dqygphc2qwd408tfu6x8uyvuzr0rsqqiz238pc875pvbvgjvpcbfegww7z0ztze7hahqsyh7thqk7veaap70f7gf2ibrq7zluzyrwrn5ksyes60hukz5a8" +
  "5iyo41ar4c0gvbzm29dsp5rgeecqjxqhy3yy7u22w9igxsrh8vtprn5q8qraq6btdl4jmmyyei9nzwskld25y78xido12yc8dfzmp4fmx5r9fx2kvcf8p0hkh6xxnqj5qe7tlyu0qwsa" +
  "xvddx8wj87ukkfdd2znbzv8afe83krewu2e8t2ubcbi4w65cgbous68347fbdr2kc1qng4llv3yxnbulmfdj21ybz966dds98yfdh5u5t2uy76ei9m6e94r0b4t8tebzdpepp09ym1ul" +
  "488c59q5rckgek6gd7xdgzy5i4f0te7wbjiwj079g17sf95vqh90ssbyyg7zsl5ugb50s51izfuw9u0jjinqvrk94sax4lnh6uens87c8ck2vzfb8yq0yab1sl8jxvewsf1hbzn2uqlu" +
  "b4glogao8spat8ws6o2xadpyylq04od21faacfuay8dlx1byxr6vz9nnhxsbua90upz5urvbccetasfnvjoh12znjeqy7dm8hu5awtkupp351x4p8mwh5e1nrlofbstnqps62248uizu" +
  "498nomdqf9mej2l94el6olx9v0aaw3i45bzsln28q3lyo2mq72i84x4qpduwayux67unc6yguuodypr5cut1s7snxy3bfw63nivl2bqs7ymqkcoejzsdmydosm178elkyf8fs2v5oget" +
  "nxi5ffpe27imnxipicnb2k1brj4evi7y6pim7fuzsgvuy9aimd9k51b4uh242y8jlmpul4oxg4u63a01iwe29kr3bzx5wraek7stvud0q51zsl7prvf940011o211xsjp6tn0uqyhpr4" +
  "pmb5gxww2fc7m4th933wi8vdgje1zqo4h89gfgap2ucfj1ffkjuwu44axbt3cqzl5ceo8w", hand, last = "", got = null;
if (!A || !A.stage || !A.find) { return; }
hand = A.find;
function plain(s) { return String(s || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().toLowerCase(); }
A.mark = function (words, en) {
  var t = words.map(function (w) { return w.w; }).join(" ").toLowerCase() + "|" + plain(en), a = 5381, i;
  for (i = 0; i < t.length; i++) { a = (a * 31 + t.charCodeAt(i)) % 60466176; }
  return ("00000" + a.toString(36)).slice(-5);
};
A.seen = function (m) { var i = SEEN.indexOf(m); while (i >= 0 && i % 5) { i = SEEN.indexOf(m, i + 1); } return i >= 0; };
A.find = function (words, en) {
  var a = hand(words), m, L = root.Lines, s;
  if (a || !words || !words.length || !L || !L.links) { return a; }
  m = A.mark(words, en); if (!A.seen(m)) { return null; }
  if (last !== m) { last = m; s = A.stage(words, L.links(words), en); got = s ? { s: s, i: 0 } : null; }
  return got;
};
})(typeof window === "undefined" ? global : window);
