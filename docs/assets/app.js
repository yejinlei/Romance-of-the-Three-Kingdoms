/**
 * 《三国演义》共享库（所有页面共用）
 * 整合数据、工具函数、showView 分发、所有渲染函数
 * UMD 兼容：浏览器里挂 window 全局
 */
(function(global){
  'use strict';

  /* ======================== 全局数据整合 ======================== */
  const data = (typeof SANGUO_DATA !== 'undefined') ? SANGUO_DATA : {};
  const TOP = (typeof SANGUO_TOPICS !== 'undefined') ? SANGUO_TOPICS : { relationsExtra:[], historical:[], commentsExtra:[], variantsExtra:[], events:[], stratagems:[], artifacts:[], poems:[], prophecies:[], factions:[], editionsExtra:[] };
  const ANN = (typeof SANGUO_ANNOTATIONS !== 'undefined') ? SANGUO_ANNOTATIONS : null;
  const ONT = (typeof SANGUO_ONTOLOGY !== 'undefined') ? SANGUO_ONTOLOGY : null;

  // 核心人物关系数据
  const relations = [
    {subject:"p1", predicate:"swornBrotherOf", object:"p2"},
    {subject:"p1", predicate:"swornBrotherOf", object:"p3"},
    {subject:"p2", predicate:"swornBrotherOf", object:"p3"},
    {subject:"p4", predicate:"lordOf", object:"p1"},
    {subject:"p5", predicate:"vassalOf", object:"p1"},
    {subject:"p6", predicate:"vassalOf", object:"p1"},
    {subject:"p7", predicate:"vassalOf", object:"p1"},
    {subject:"p8", predicate:"vassalOf", object:"p1"},
    {subject:"p9", predicate:"vassalOf", object:"p1"},
    {subject:"p10", predicate:"vassalOf", object:"p11"},
    {subject:"p11", predicate:"sonOf", object:"p1"},
    {subject:"p20", predicate:"sonOf", object:"p2"},
    {subject:"p21", predicate:"sonOf", object:"p2"},
    {subject:"p22", predicate:"sonOf", object:"p3"},
    {subject:"p23", predicate:"adoptedSonOf", object:"p1"},
    {subject:"p34", predicate:"marriedTo", object:"p1"},
    {subject:"p135", predicate:"marriedTo", object:"p1"},
    {subject:"p136", predicate:"marriedTo", object:"p1"},
    {subject:"p134", predicate:"marriedTo", object:"p4"},
    {subject:"p31", predicate:"lordOf", object:"p36"},
    {subject:"p31", predicate:"lordOf", object:"p40"},
    {subject:"p31", predicate:"lordOf", object:"p41"},
    {subject:"p31", predicate:"lordOf", object:"p42"},
    {subject:"p31", predicate:"lordOf", object:"p47"},
    {subject:"p31", predicate:"lordOf", object:"p48"},
    {subject:"p31", predicate:"lordOf", object:"p50"},
    {subject:"p32", predicate:"sonOf", object:"p31"},
    {subject:"p33", predicate:"sonOf", object:"p31"},
    {subject:"p34", predicate:"sonOf", object:"p32"},
    {subject:"p35", predicate:"vassalOf", object:"p31"},
    {subject:"p35", predicate:"vassalOf", object:"p32"},
    {subject:"p59", predicate:"sonOf", object:"p35"},
    {subject:"p60", predicate:"sonOf", object:"p35"},
    {subject:"p133", predicate:"marriedTo", object:"p32"},
    {subject:"p31", predicate:"fatherOf", object:"p32"},
    {subject:"p31", predicate:"fatherOf", object:"p33"},
    {subject:"p71", predicate:"lordOf", object:"p74"},
    {subject:"p71", predicate:"lordOf", object:"p75"},
    {subject:"p71", predicate:"lordOf", object:"p76"},
    {subject:"p71", predicate:"lordOf", object:"p77"},
    {subject:"p71", predicate:"lordOf", object:"p82"},
    {subject:"p72", predicate:"fatherOf", object:"p73"},
    {subject:"p72", predicate:"fatherOf", object:"p71"},
    {subject:"p73", predicate:"elderBrotherOf", object:"p71"},
    {subject:"p74", predicate:"swornBrotherOf", object:"p73"},
    {subject:"p98", predicate:"marriedTo", object:"p73"},
    {subject:"p99", predicate:"marriedTo", object:"p74"},
    {subject:"p100", predicate:"sisterOf", object:"p71"},
    {subject:"p100", predicate:"marriedTo", object:"p1"},
    {subject:"p137", predicate:"motherOf", object:"p71"},
    {subject:"p137", predicate:"motherOf", object:"p73"},
    {subject:"p138", predicate:"fatherOf", object:"p98"},
    {subject:"p138", predicate:"fatherOf", object:"p99"},
    {subject:"p93", predicate:"sonOf", object:"p77"},
    {subject:"p94", predicate:"grandsonOf", object:"p71"},
    {subject:"p101", predicate:"lordOf", object:"p102"},
    {subject:"p101", predicate:"lordOf", object:"p139"},
    {subject:"p101", predicate:"lordOf", object:"p142"},
    {subject:"p102", predicate:"adoptedSonOf", object:"p101"},
    {subject:"p120", predicate:"usedBy", object:"p119"},
    {subject:"p119", predicate:"opponentOf", object:"p101"},
    {subject:"p102", predicate:"lordOf", object:"p143"},
    {subject:"p102", predicate:"lordOf", object:"p144"},
    {subject:"p102", predicate:"marriedTo", object:"p120"},
    {subject:"p31", predicate:"opponentOf", object:"p1"},
    {subject:"p31", predicate:"opponentOf", object:"p71"},
    {subject:"p1", predicate:"opponentOf", object:"p71"},
    {subject:"p4", predicate:"opponentOf", object:"p35"},
    {subject:"p10", predicate:"opponentOf", object:"p58"},
    {subject:"p10", predicate:"opponentOf", object:"p57"}
  ];

  // 虚实对照数据（先用原数据，再与 annotation.js 的 plotAssessments 合并去重）
  const historicalContrast = [
    {chapter:1, plot:"桃园三结义", history:"史无明确记载刘关张结为兄弟，仅载「先主与二人寝则同床，恩若兄弟」", level:"史实加工", status:"embellished"},
    {chapter:5, plot:"温酒斩华雄", history:"华雄为孙坚所斩，非关羽", level:"移花接木", status:"transposed"},
    {chapter:5, plot:"三英战吕布", history:"孙坚击退吕布，刘关张并未参与虎牢关之战", level:"虚构", status:"fictional"},
    {chapter:21, plot:"煮酒论英雄", history:"史有曹操论刘备为英雄记载，但细节多为文学加工", level:"史实加工", status:"embellished"},
    {chapter:27, plot:"过五关斩六将", history:"关羽辞曹归刘为史实，但五关六将均为虚构，路线也不符合地理", level:"虚构", status:"fictional"},
    {chapter:46, plot:"草船借箭", history:"原型为孙权濡须口借箭，非诸葛亮", level:"移花接木", status:"transposed"},
    {chapter:49, plot:"借东风", history:"东风为长江流域冬季常见天气现象，非诸葛亮法术", level:"虚构", status:"fictional"},
    {chapter:50, plot:"华容道义释曹操", history:"刘备率兵追曹操不及，关羽并未在华容道守候", level:"虚构", status:"fictional"},
    {chapter:56, plot:"三气周瑜", history:"周瑜气量宽宏，并非被诸葛亮气死，病逝于西征途中", level:"虚构", status:"fictional"},
    {chapter:95, plot:"空城计", history:"诸葛亮未对司马懿使用空城计，原型为赵云偃旗息鼓退曹兵", level:"移花接木", status:"transposed"},
    {chapter:74, plot:"关羽水淹七军", history:"汉水泛滥自然天灾，非关羽人工决堤", level:"史实加工", status:"embellished"},
    {chapter:84, plot:"八阵图困陆逊", history:"诸葛亮有作八阵图记载，但并未困住陆逊", level:"虚构", status:"fictional"},
    {chapter:90, plot:"七擒孟获", history:"史载诸葛亮南征「攻心为上」，但七擒七纵无明确史料记载", level:"史实加工", status:"embellished"}
  ];

  // 汇评精选
  const comments = [
    {chapter:1, commenter:"毛宗岗", text:"人谓魏得天时、吴得地理、蜀得人和，乃三大国将兴，先有天公、地公、人公三小寇以引之……以三寇引出三国，是全部中宾主；以张角兄弟三人引出桃园兄弟三人，此又一回中宾主。"},
    {chapter:21, commenter:"毛宗岗", text:"孟德煮酒论英雄，其语咄咄逼人，云长乘间斩车胄，其气凛凛如生。英雄相遇，自是不同。"},
    {chapter:37, commenter:"李贽", text:"三顾茅庐，千古佳话。玄德之求贤，孔明之择主，两得之矣。非玄德无以成孔明，非孔明无以成玄德。"},
    {chapter:49, commenter:"毛宗岗", text:"赤壁之战，孙刘同心，周郎妙计，孔明神算，遂成千古第一火攻。"},
    {chapter:50, commenter:"李渔", text:"关公义释曹操，非独报旧恩也，亦见其胸襟磊落，不似世人趋炎附势。"},
    {chapter:85, commenter:"毛宗岗", text:"白帝城托孤，君臣至公，古今盛轨。玄德之知人，孔明之尽忠，千载之下犹令人泪下。"},
    {chapter:95, commenter:"钟惺", text:"空城计只可偶一用之，若再用必败。孔明唯其不得已而用，故成奇谋。"},
    {chapter:104, commenter:"毛宗岗", text:"「出师未捷身先死，长使英雄泪满襟」，千载下读武侯遗表，犹有余痛。"}
  ];

  // 异文数据
  const variants = [
    {chapter:1, item:"张角出身", mao:"那张角本是个不第秀才", jiajing:"角，初是个不第秀才", note:"两版一致，早期版本张角有秀才身份，汉代无秀才科，为后世说话人附会"},
    {chapter:5, item:"关公出战", mao:"(曹操)教酾热酒一杯，与关公饮了上马", jiajing:"操令酾热酒一盃，与关公饮了上马", note:"文字差异极小，毛本仅修饰语气"},
    {chapter:21, item:"刘备失箸", mao:"手中所执匙筯，不觉落于地下……从容俯首拾筯曰：「一震之威，乃至于此。」", jiajing:"玄德以手中匙筯尽落于地……玄德答曰：「圣人云『迅雷风烈必变』，一震之威，乃至于此。」", note:"毛本修改为更从容掩饰，符合刘备韬光养晦性格，为毛宗岗重要改笔"},
    {chapter:25, item:"汉寿亭侯", mao:"表奏朝廷，封云长为汉寿亭侯", jiajing:"铸印送与关公，印之曰「寿亭侯印」，关公推辞不受，后改「汉寿亭侯之印」方受", note:"毛本纠正了嘉靖本的常识错误：汉寿为地名，亭侯为爵名，并非「汉朝的寿亭侯」"},
    {chapter:50, item:"华容道", mao:"云长义释曹操", jiajing:"关公放曹操一行过去", note:"毛本强化关公「义绝」形象，增加大量心理描写与诗词赞颂"}
  ];

  // 计谋列表
  const stratagems = [
    {id:"s1", name:"连环计", user:"王允、庞统", usedIn:["b6","b18"], description:"王允以貂蝉离间董卓吕布；庞统献连环计让曹操锁战船", type:"离间"},
    {id:"s2", name:"苦肉计", user:"黄盖、周瑜", usedIn:["b18"], description:"黄盖故意被周瑜责打，诈降曹操", type:"诈降"},
    {id:"s3", name:"空城计", user:"诸葛亮", usedIn:["b31"], description:"城门大开，抚琴退司马懿大军", type:"疑兵"},
    {id:"s4", name:"反间计", user:"曹操、周瑜", usedIn:["b22","b18"], description:"曹操抹书间韩遂；周瑜假书骗蒋干杀蔡瑁张允", type:"离间"},
    {id:"s5", name:"火攻计", user:"周瑜、陆逊", usedIn:["b18","b28"], description:"火烧赤壁；火烧连营七百里", type:"火攻"},
    {id:"s6", name:"借刀杀人", user:"曹操", usedIn:[], description:"借黄祖之手杀祢衡", type:"借势"},
    {id:"s7", name:"声东击西", user:"贾诩、诸葛亮", usedIn:["b9"], description:"贾诩屡破曹操；诸葛亮北伐声东击西", type:"疑兵"},
    {id:"s8", name:"走为上计", user:"刘备", usedIn:["b31"], description:"刘备屡败屡走，终成帝业", type:"撤退"}
  ];

  // 诗词列表
  const poems = [
    {title:"临江仙·滚滚长江东逝水", author:"杨慎", chapter:0, content:"滚滚长江东逝水，浪花淘尽英雄。是非成败转头空。青山依旧在，几度夕阳红。白发渔樵江渚上，惯看秋月春风。一壶浊酒喜相逢。古今多少事，都付笑谈中。"},
    {title:"七步诗", author:"曹植", chapter:79, content:"煮豆燃豆萁，豆在釜中泣。本是同根生，相煎何太急。"},
    {title:"出师表（节选）", author:"诸葛亮", chapter:91, content:"臣本布衣，躬耕于南阳，苟全性命于乱世，不求闻达于诸侯。先帝不以臣卑鄙，猥自枉屈，三顾臣于草庐之中……"},
    {title:"赤壁怀古", author:"杜牧（引）", chapter:49, content:"东风不与周郎便，铜雀春深锁二乔。"},
    {title:"蜀相（引）", author:"杜甫（引）", chapter:104, content:"出师未捷身先死，长使英雄泪满襟。"}
  ];

  // 谶纬预言
  const prophecies = [
    {content:"苍天已死，黄天当立；岁在甲子，天下大吉", prophet:"张角", fulfilled:["黄巾起义"], chapter:1},
    {content:"千里草，何青青，十日卜，不得生", prophet:"童谣", fulfilled:["董卓之死"], chapter:9},
    {content:"三马同槽", prophet:"曹操梦中", fulfilled:["司马懿父子专权"], chapter:78},
    {content:"伏龙凤雏，二人得一，可安天下", prophet:"司马徽", fulfilled:["刘备得诸葛亮庞统"], chapter:35}
  ];

  /* ======================== 合并扩充数据 ======================== */
  const T2S = (typeof global.t2s === 'function') ? global.t2s : (typeof globalThis.t2s === 'function' ? globalThis.t2s : null);
  const T2S_MAP_INLINE = {'關':'关','張':'张','劉':'刘','諸':'诸','趙':'赵','馬':'马','黃':'黄','龐':'庞','孫':'孙','權':'权','魯':'鲁','呂':'吕','陸':'陆','顧':'顾','寧':'宁','統':'统','蓋':'盖','韓':'韩','蔣':'蒋','費':'费','禕':'祎','鄧':'邓','鍾':'钟','顏':'颜','醜':'丑','遼':'辽','詡':'诩','維':'维','會':'会','師':'师','騰':'腾','岱':'岱','遂':'遂','琦':'琦','琮':'琮','瑁':'瑁','越':'越','璋':'璋','嚴':'严','寶':'宝','進':'进','紹':'绍','術':'术','紀':'纪','靈':'灵','勳':'勋','楊':'杨','傕':'傕','儒':'儒','雄':'雄','濟':'济','宮':'宫','順':'顺','霸':'霸','蟬':'蝉','祖':'祖','蔡':'蔡','蒯':'蒯','禪':'禅','讖':'谶','譙':'谯','遜':'逊','堅':'坚','策':'策','皓':'皓','叡':'睿','奐':'奂','邕':'邕','衡':'衡','禰':'祢','許':'许','攸':'攸','郃':'郃','瓊':'琼','惇':'惇','淵':'渊','晃':'晃','緒':'绪','誕':'诞','欽':'钦','儉':'俭','表':'表','松':'松','正':'正','顏':'颜','良':'良','覽':'览','配':'配','圖':'图','豐':'丰','授':'授','譚':'谭','尚':'尚','熙':'熙','幹':'干',
  // 补充：t2s.js 未收录的生僻字（生僻人名、谶语来源等），作为兜底
  '璚':'瓒','協':'协','辯':'辩','嚴':'严','肅':'肃','儀':'仪','濬':'浚','闞':'阚','宮':'宫','習':'习',
  '語':'语','詩':'诗','讖':'谶','虛':'虚','長':'长','童':'童','謠':'谣','夢':'梦','獲':'获','孟':'孟',
  '肅':'肃','瓚':'瓒','闞':'阚','濬':'浚','宮':'宫','習':'习'};
  function simpleT2S(s){ if(!s) return s; if(typeof T2S==='function') return T2S(s); return String(s).split('').map(c=>T2S_MAP_INLINE[c]||c).join(''); }
  function normName(s){ return simpleT2S(s); }
  function personIdByName(name){ const n=normName(name); const p=(data.persons||[]).find(x=>normName(x.name)===n); return p?p.id:null; }

  if(TOP.relationsExtra){
    for(const r of TOP.relationsExtra){
      const s=personIdByName(r.subjectName), o=personIdByName(r.objectName);
      if(s&&o) relations.push({subject:s, predicate:r.predicate, object:o});
    }
  }
  if(TOP.historical) historicalContrast.push(...TOP.historical);
  if(ANN && ANN.plotAssessments){
    for(const h of ANN.plotAssessments){
      const exists = historicalContrast.find(x=>x.chapter===h.chapter && x.plot===h.plot);
      if(!exists) historicalContrast.push({chapter:h.chapter, plot:h.plot, history:h.history, level: ({fact:'史实',embellished:'史实加工',transposed:'移花接木',fictional:'虚构'})[h.status]||'史实加工', status:h.status});
    }
  }
  if(TOP.commentsExtra) comments.push(...TOP.commentsExtra);
  if(TOP.variantsExtra) variants.push(...TOP.variantsExtra);
  if(TOP.stratagems) stratagems.push(...TOP.stratagems);
  if(TOP.poems) poems.push(...TOP.poems);
  if(TOP.prophecies) prophecies.push(...TOP.prophecies);
  const eventsData = (TOP.events||[]);
  const artifactsData = (TOP.artifacts||[]);
  const factionsData = (TOP.factions||[]);
  const editionsExtra = (TOP.editionsExtra||[]);

  function uniqInPlace(arr, keyFn){
    const map=new Map();
    for(const x of arr) map.set(keyFn(x), x);
    arr.length=0; arr.push(...map.values());
  }
  uniqInPlace(stratagems, s=>s.name);
  uniqInPlace(poems, p=>p.title);
  uniqInPlace(prophecies, p=>p.content);
  uniqInPlace(comments, c=>c.commenter+'|'+c.chapter+'|'+String(c.text).slice(0,24));
  uniqInPlace(variants, v=>v.chapter+'|'+v.item);
  uniqInPlace(historicalContrast, h=>h.chapter+'|'+h.plot);

  /* ======================== 工具函数 ======================== */
  // 虚实徽章（统一渲染）
  const STATUS_META = {
    fact:       { label:'史实',      cls:'badge-fact',       color:'#006400' },
    embellished:{ label:'史实加工',   cls:'badge-embellished',color:'#8b6914' },
    transposed: { label:'移花接木',   cls:'badge-transposed', color:'#e65100' },
    fictional:  { label:'虚构',      cls:'badge-fictional',  color:'#8b0000' }
  };
  function virtualBadge(status){
    if(!status) return '';
    const meta = STATUS_META[status] || STATUS_META.embellished;
    return `<span class="badge ${meta.cls}">${meta.label}</span>`;
  }
  function statusFromLevel(level){
    const m = {'史实':'fact','史实加工':'embellished','移花接木':'transposed','虚构':'fictional'};
    return m[level] || 'embellished';
  }
  function levelFromStatus(status){
    const m = {'fact':'史实','embellished':'史实加工','transposed':'移花接木','fictional':'虚构'};
    return m[status] || '史实加工';
  }

  function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  // LCS 比对算法
  function lcsDiffFn(a, b){
    if(!a||!b) return { onlyA:'', onlyB:'' };
    const m=a.length, n=b.length;
    const dp = Array(m+1).fill(0).map(()=>Array(n+1).fill(0));
    for(let i=1;i<=m;i++)for(let j=1;j<=n;j++) dp[i][j] = a[i-1]===b[j-1]?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
    let i=m,j=n; const common=[];
    while(i>0&&j>0){ if(a[i-1]===b[j-1]){common.push(a[i-1]);i--;j--;} else if(dp[i-1][j]>dp[i][j-1]) i--; else j--; }
    const commonStr=common.reverse().join('');
    const strip=(s)=>{ let out='',k=0; for(const ch of s){ if(k<commonStr.length&&ch===commonStr[k]){k++;continue;} out+=ch; } return out; };
    return { onlyA:strip(a), onlyB:strip(b) };
  }

  /* ======================== 状态 ======================== */
  let currentView = 'home';
  let currentChapter = 1;
  let currentEdition = 'mao';

  /* ======================== showView 分发 ======================== */
  function showView(viewName, contentEl){
    currentView = viewName;
    const content = contentEl || document.getElementById('main-content');
    if(!content) return;
    switch(viewName) {
      case 'home':          renderHome(content); break;
      case 'reader':        renderReader(content); break;
      case 'heros':         renderHeros(content); break;
      case 'persons':       renderPersons(content); break;
      case 'factions':      renderFactions(content); break;
      case 'places':        renderPlaces(content); break;
      case 'battles':       renderBattles(content); break;
      case 'events':        renderEvents(content); break;
      case 'stratagems':    renderStratagems(content); break;
      case 'artifacts':     renderArtifacts(content); break;
      case 'poems':         renderPoems(content); break;
      case 'versions':      renderVersions(content); break;
      case 'variants':      renderVariants(content); break;
      case 'compare':       renderMultiCompare(content); break;
      case 'comments':      renderComments(content); break;
      case 'historical':    renderHistorical(content); break;
      case 'prophecy':      renderProphecy(content); break;
      case 'scholars':      renderScholars(content); break;
      case 'readmethod':    renderReadMethod(content); break;
      case 'academic':      renderAcademic(content); break;
      case 'adaptations':   renderAdaptations(content); break;
      case 'relation-graph': renderRelationGraph(content); break;
      case 'map':           renderMap(content); break;
      case 'query':         renderQuery(content); break;
      case 'statistics':    renderStatistics(content); break;
      case 'ontology':      renderOntology(content); break;
      case 'about':         renderAbout(content); break;
      case 'topic-doctrines':  renderTopicDoctrines(content); break;
      case 'topic-battles':    renderTopicBattles(content); break;
      case 'topic-prophecies': renderTopicProphecies(content); break;
      case 'topic-factions':   renderTopicFactions(content); break;
      case 'topic-imagery':   renderTopicImagery(content); break;
      case 'topic-techniques': renderTopicTechniques(content); break;
      case 'topic-drift':      renderTopicDoctrineDrift(content); break;
      case 'topic-compare':    renderTopicComparison(content); break;
      case 'topic-density':    renderTopicDensityHeatmap(content); break;
      case 'topic-autorev':    renderTopicAutoRevisions(content); break;
      case 'topic-bodyrev':    renderTopicBodyRevisions(content); break;
      case 'topic-headsim':    renderTopicHeadSimilarity(content); break;
      case 'topic-bodydensity': renderTopicBodyDensity(content); break;
      case 'topic-narrative':   renderTopicNarrativeDensity(content); break;
      case 'topic-geomap':      renderTopicGeomap(content); break;
      case 'topic-battlemap':   renderTopicBattleMap(content); break;
      case 'topic-relnet':      renderTopicRelNet(content); break;
      case 'topic-poemtime':    renderTopicPoemTime(content); break;
      case 'topic-stratheat':   renderTopicStratHeat(content); break;
      case 'topic-prophecytimeline': renderTopicProphecyTimeline(content); break;
      case 'topic-factfiction':   renderTopicFactFiction(content); break;
      case 'topic-lifespan':      renderTopicLifespan(content); break;
      case 'topic-overview':      renderTopicOverview(content); break;
      case 'topic-factiontimeline': renderTopicFactionTimeline(content); break;
      case 'topic-officerank':    renderTopicOfficerank(content); break;
      case 'topic-couplet':       renderTopicCouplet(content); break;
      case 'topic-fingerprint':   renderTopicFingerprint(content); break;
      case 'topic-criticnet':     renderTopicCriticNet(content); break;
      case 'topic-pacespeed':     renderTopicPaceSpeed(content); break;
      default: renderHome(content);
    }
    content.scrollTop = 0;
  }

  /* ======================== 渲染函数 ======================== */

  function renderHome(el){
    const annCount = ANN && ANN.editionAssertions ? ANN.editionAssertions.length : 0;
    const plotCount = ANN && ANN.plotAssessments ? ANN.plotAssessments.length : 0;
    const commIdx = ANN && ANN.commentaryIndex ? ANN.commentaryIndex.length : 0;
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold ink-title pb-4 mb-4">三国演义深度本体论</h1>
        <p class="text-xl text-[#5a3a1a]">一部书 · 十九版本 · 二〇〇人物 · 五十大战役 · 四一家评点 · 虚实有据</p>
        <p class="text-sm text-[#8b6914] mt-2">OWL 2 DL 本体 · 公版结论 · 名家评注 · 纯前端静态站</p>
      </div>

      <div class="ancient-border p-6 rounded-lg mb-6">
        <h2 class="text-xl font-bold text-[#8b0000] mb-4">📖 项目定位</h2>
        <p class="mb-3">本项目以本库 19 种古本/评本/史书为文献基础，构建《三国演义》深度本体论。全书分四层：文献层（版本·单元·异文）、叙事层（人物·战役·计谋）、评注层（毛宗岗/李卓吾/钟伯敬/笠翁四家评点）、结论层（公版学术论断·名家结论·虚实断语）。</p>
        <p class="mb-3">核心设计：虚构实体（貂蝉、关索）与史实实体（关羽、诸葛亮）同为一等公民，挂"史实/史实加工/移花接木/虚构"四级标签。章学诚"七分实事，三分虚构"——虚虚实实皆入图谱。</p>
        <p>收录毛宗岗本 120 回完整原文，繁/简/白话三态切换；嘉靖壬午本、周曰校、余象斗、叶逢春、黄正甫、钟伯敬、李卓吾、笠翁、七家汇评、三国志裴注、三国志平话、花关索传等版本语料与断语。</p>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="ancient-border p-4 rounded">
          <h3 class="font-bold text-[#8b0000] mb-2">📚 文献层 · 已收录</h3>
          <ul class="text-sm space-y-1">
            <li>• 毛宗岗评本（120 回 · 清康熙）</li>
            <li>• 嘉靖壬午本（240 则 · 明嘉靖）</li>
            <li>• 周曰校、余象斗、黄正甫、叶逢春、熊清波、夏振宇、朱鼎臣、郑少垣、刘龙田</li>
            <li>• 李卓吾、钟伯敬、笠翁、七家汇评本</li>
            <li>• 三国志平话、花关索传、三国志裴松之注</li>
            <li class="text-[#006400]">• 公版版本结论 ${annCount} 条 · 情节虚实 ${plotCount} 条</li>
          </ul>
        </div>
        <div class="ancient-border p-4 rounded">
          <h3 class="font-bold text-[#8b0000] mb-2">🗂️ 叙事层 · 实体</h3>
          <ul class="text-sm space-y-1">
            <li>• 核心人物 ${(data.persons||[]).length} 人（蜀魏吴群雄）</li>
            <li>• 地理要地 ${(data.places||[]).length} 处</li>
            <li>• 经典战役 ${(data.battles||[]).length} 场</li>
            <li>• 事件 ${eventsData.length} 件 · 计谋 ${stratagems.length} 条</li>
            <li>• 器物 ${artifactsData.length} 件 · 诗词 ${poems.length} 篇</li>
            <li>• 评点精选 ${comments.length} 条 · 重点回目评注挂接 ${commIdx} 条</li>
          </ul>
        </div>
      </div>

      <div class="ancient-border p-6 rounded-lg mb-6">
        <h2 class="text-xl font-bold text-[#8b0000] mb-4">🎯 五板块导航</h2>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm text-center">
          <a class="card" href="index.html#home"><h3>导论·总览</h3><p>项目定位与收藏统计</p></a>
          <a class="card" href="read.html"><h3>版本阅读</h3><p>阅读器 · 版本谱 · 异文对勘</p></a>
          <a class="card" href="graph.html"><h3>本体图谱</h3><p>实体八志 · 关系网 · 地图 · 查询</p></a>
          <a class="card" href="research.html"><h3>学术研究</h3><p>评点汇 · 虚实辨 · 天命谶 · 名家</p></a>
          <a class="card" href="topics.html"><h3>专题深研</h3><p>英雄谱 · 演义外</p></a>
        </div>
      </div>

      <div class="text-center text-sm text-[#8b6914]">
        <p>开篇词曰：滚滚长江东逝水，浪花淘尽英雄。是非成败转头空。青山依旧在，几度夕阳红。</p>
      </div>
    </div>`;
  }

  /* ---- 阅读器（多版本 + 繁/简/白三体 + 批注显隐 + URL 深链） ---- */
  // 评点家四家（批注分栏显隐）
  const ANNOT_CRITICS = [
    { id:'maozigang', name:'毛宗岗' },
    { id:'lizhi', name:'李卓吾' },
    { id:'zhongxing', name:'钟伯敬' },
    { id:'liyuweng', name:'李渔' }
  ];
  // 阅读状态（edition / unit / unit2 / lang / annot，写入 URL 支持深链复现）
  const readerState = {
    edition: 'mao',
    lang: 'traditional',
    // 批注分栏显隐（四家）
    annot: { maozigang:true, lizhi:true, zhongxing:true, liyuweng:true },
    // 批注内联 filter 显隐（四家，与侧栏 annot 双向联动）
    inlineCritic: { maozigang:true, lizhi:true, zhongxing:true, liyuweng:true },
    // 正文内联显隐（5 项）
    inline: { phonetic:false, entity:true, commInline:true, gloss:false, crossRef:false }
  };
  // 用户点选侧栏的「版本单元号」（单元制版本）。非空时侧栏高亮该单元、工具栏按其显示，
  // 保证 侧栏条目 ↔ 工具栏计数 ↔ 正文 三者口径一致；翻页/切版本后清空回退到回→单元映射
  let clickedUnitN = null;
  let readerUrlParsed = false;
  // 当前渲染的批注锚点章节号（供 syncCriticBidir 过滤时重建锚点）
  let ciChapterNum = null;

  // textStatus 受控词表标签（与 ontology-schema.js Vocab_textStatus 一致）
  const TEXT_STATUS_LABEL = {
    full:'全文入库', partial:'部分入库', absent:'未获',
    readable:'全文入库',            // 非毛本整理本：texts 目录已按单元接入阅读
    ocr:'仅检索（未整理）',       // 未接入阅读、仅检索
    ocrReadable:'可读（未校勘）',    // 本：已接入阅读，未校勘
    catalog:'仅存目次',            // 目录本：仅存卷目次，无正文
    facsimile:'仅影印'
  };
  // 可读状态集：凡可展示正文（full=毛本 CHAPTER_TEXT，readable=整理本，ocrReadable=OCR 本）
  const TEXT_STATUS_READABLE = ['full','readable','ocrReadable'];

  // 由 corpus-manifest 清单字段 + VERSION_ONTOLOGY 可读性派生 textStatus。
  // 关键：有 texts 文件且可接入阅读的版本，无论整理本还是 OCR 本，都是「全文入库/可读」，
  // 不再一律标 partial（部分入库）——那是「未获抓取网上版本」时的旧派生逻辑。
  function deriveItemTextStatus(it, ont){
    if(!it) return 'absent';
    if(it.id === 'mao') return 'full';      // text.js 120 回全文已接入站内阅读
    if(it.chars > 0){
      if(ont && ont.catalogOnly) return 'catalog'; // 目录本：仅存目次，无正文
      if(ont && ont.file) return it.ocr ? 'ocrReadable' : 'readable';
      return 'partial';                           // 无版本配置，未接入阅读
    }
    return 'absent';                        // 文本未入库
  }
  function deriveGapTextStatus(g){
    const s = g.status || '';
    if(/OCR/.test(s) && /、未校勘/.test(s)) return 'ocrReadable'; // OCR 本已接入阅读
    if(/OCR/.test(s)) return 'ocr';                                  // 未接入阅读、仅检索
    if(/部分可得/.test(s)) return 'partial';
    if(/不收錄|不收录|拿不到|無可抓取|无可抓取/.test(s + (g.tier || ''))) return 'absent';
    return 'facsimile';                     // 未獲文本而有影印 → 仅影印
  }
  // 下拉/对照选项的完整显示文本。title 已不含 OCR 括号，直接拼状态后缀。
  function versionLabel(v){
    const st = TEXT_STATUS_LABEL[v.status] || v.status;
    const t = String(v.title || '');
    return t + '（' + st + '）';
  }

  // 版本单元缓存（文件级）：fileName → units 数组
  const edUnitCacheAll = {};
  // 按 VERSION_ONTOLOGY 配置切分指定版本全部单元（用 unitsplit.js，替换旧 splitZeText）
  async function getEditionUnits(fileName, meta){
    const key = fileName + '|' + meta.id + '|' + JSON.stringify(meta.splitOpts||{});
    if(edUnitCacheAll[key]) return edUnitCacheAll[key];
    const res = await fetch('texts/' + encodeURIComponent(fileName));
    if(!res.ok) throw new Error(fileName + ' HTTP ' + res.status);
    let units = (typeof UNITSplit !== 'undefined') ? UNITSplit.splitByKind(await res.text(), meta.splitKind, meta.splitOpts) : [];
    units = normalizeUnits(units, meta);
    edUnitCacheAll[key] = units;
    return units;
  }
  // 版本单元归一化：按配置修正 n、去重、过滤标题
  function normalizeUnits(units, meta){
    let arr = (units || []).slice();
    // 过滤标题（如裴注只取「魏書/蜀書/吳書」卷）
    if(meta && meta.filterTitle){
      arr = arr.filter(u => meta.filterTitle.test(u.title || ''));
    }
    // 夏振宇等乱序残本：按则号去重（目录污染重复），保留原则号（按文件出现序）
    if(meta && meta.unordered){
      const st = new Set(); const dd = [];
      for(const u of arr){
        if(u.n === undefined){ dd.push(u); continue; }
        if(st.has(u.n)) continue;
        st.add(u.n); dd.push(u);
      }
      return dd;
    }
    // reindex：以文件出现序为权威编号（1..N），并清掉与旧 n 相关的重号/跳号。
    // 必须早于下面的去重——按序重编号时出现序即权威，重号单元是 OCR 误字而非目录污染，
    // 若先 dedup 会误删整回。适用整本按序、仅个别回号因 OCR 误字而重号/跳号者：
    // 如七家汇评本「第一百五零回」被 cn2num 读成 100（与真第100回重号），按序重编号即还原 1..120。
    // 注意：不适用于残本跳号（如叶逢春缺卷），那些必须保留原则号以便跨版本映射。
    if(meta && meta.reindex){
      arr = arr.map((u,i) => ({ ...u, n: i+1 }));
      return arr;
    }
    // 依 n 去重（保序）：同一则号出现多次（目录污染）只留首个；无 n 的正文段一律保留
    const seen = new Set(); const dedup = [];
    for(const u of arr){
      if(u.n === undefined){ dedup.push(u); continue; }
      if(seen.has(u.n)) continue;
      seen.add(u.n); dedup.push(u);
    }
    arr = dedup;
    // 全无编号单元（如裴注卷、黄正甫则题名）：按文件出现顺序编 1..N
    if(arr.length && arr.every(u => u.n === undefined) && !(meta && meta.splitKind === 'volume')){
      arr = arr.map((u,i) => ({ ...u, n: i+1 }));
      return arr;
    }
    // 嘉靖系：卷内则无编号（splitKind=volume），按「卷序×perVolume+卷内序」生成则号
    if(meta && meta.splitKind === 'volume' && meta.perVolume){
      const numbered = [];
      let volIdx = 0, inner = 0;
      for(const u of arr){
        if(u.title && /^卷之/.test(u.title)){
          volIdx = u.n || (volIdx+1); inner = 0;
        } else {
          inner += 1;
          const zeN = (volIdx-1) * meta.perVolume + inner;
          numbered.push({ ...u, n: zeN, volume: u.volume || ('卷之' + cnNum(volIdx)) });
        }
      }
      arr = numbered;
    }
    return arr;
  }
  // 十进制 → 中文（仅用于卷号显示，≤24）
  function cnNum(n){
    const d=['零','一','二','三','四','五','六','七','八','九','十'];
    if(n<=10) return d[n]||String(n);
    if(n<20) return '十'+(n%10?d[n%10]:'');
    return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'');
  }
  // 该毛本回 → 版本单元号数组（映射规则运行时推导）
  function computeUnitNsForChapter(meta, chapterNum){
    if(!meta) return null;
    if(meta.kind === 'hui') return [chapterNum];                 // 回=回恒等
    if(meta.kind === 'jiajing'){                                 // 每回2则
      return [chapterNum*2-1, chapterNum*2];
    }
    if(meta.kind === 'ze'){                                      // 按比例近似，返回区间
      const total = meta.unitCount || 180;
      const n = Math.round(chapterNum * total / 120);
      const c = Math.max(1, Math.min(total, n));
      const prev = Math.max(1, Math.min(total, Math.round((chapterNum-1) * total / 120)));
      const ns = [];
      for(let k = prev; k <= c; k++) ns.push(k);
      return ns.length ? ns : [c];
    }
    if(meta.kind === 'juan'){                                   // 卷·篇制：按叙事进度比例映射
      const total = meta.unitCount || 1;
      const c = Math.max(1, Math.min(total, Math.round(chapterNum * total / 120)));
      const prev = Math.max(1, Math.min(total, Math.round((chapterNum-1) * total / 120)));
      const ns = [];
      for(let k = prev; k <= c; k++) ns.push(k);
      return ns.length ? ns : [c];
    }
    return null;
  }

  // 按「第N則」切分 OCR 志传系文本（委托 unitsplit.js，保留兼容导出）
  function splitZeText(txt){
    if(typeof UNITSplit !== 'undefined') return UNITSplit.splitZeText(txt);
    const lines = String(txt || '').split('\n');
    const marks = [];
    let volume = '';
    for(let i = 0; i < lines.length; i++){
      const line = lines[i].replace(/\r$/, '');
      const vm = line.match(/^===\s*(.+?)\s*===\s*$/);
      if(vm){ volume = vm[1]; continue; }
      const m = line.match(/^###\s*第([0-9０-９一二三四五六七八九十百零〇]{1,6})則[　\s]*(.*)$/);
      if(m) marks.push({ num: cmpCnNum(m[1]), title: String(m[2]||'').trim(), line: i, volume: volume });
    }
    return marks.map((mk, k) => {
      const end = (k + 1 < marks.length) ? marks[k+1].line : lines.length;
      const paras = lines.slice(mk.line + 1, end)
        .filter(l => l.trim() && !/^>/.test(l.trim()) && !/^---+$/.test(l.trim()))
        .map(l => l.replace(/\*\*/g, '').trim());
      return { n: mk.num, title: mk.title, volume: mk.volume, paras: paras };
    });
  }
  const ocrZeCache = {};
  // 取指定 OCR 版本的某一则正文（按卷/则切分后按编号定位）
  async function getOcrZeByNum(fileName, zeNum){
    if(ocrZeCache[fileName + '#' + zeNum]) return ocrZeCache[fileName + '#' + zeNum];
    if(!ocrZeCache[fileName]){
      const res = await fetch('texts/' + encodeURIComponent(fileName));
      if(!res.ok) throw new Error(fileName + ' HTTP ' + res.status);
      ocrZeCache[fileName] = splitZeText(await res.text());
    }
    const unit = (ocrZeCache[fileName] || []).find(u => u.n === zeNum);
    const out = unit ? { n: unit.n, title: unit.title, volume: unit.volume, paras: unit.paras } : null;
    ocrZeCache[fileName + '#' + zeNum] = out;
    return out;
  }

  // 版本清单（corpus items + gaps 合并去重），含派生 textStatus
  function buildVersionRows(){
    const corpus = (typeof SANGUO_CORPUS !== 'undefined') ? SANGUO_CORPUS : null;
    const rows = [];
    const norm = s => String(s || '').replace(/[（(][^)）]*[)）]/g, '').replace(/[/／\s·、]/g, '');
    const seenTitles = {};
    if(corpus && Array.isArray(corpus.items)){
      const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
      corpus.items.forEach(it => {
        if(/^cmt-/.test(it.id) || /-front$/.test(it.id) || it.id === 'mao-dufa') return; // 卷首/评语辑录不作阅读版本
        seenTitles[norm(it.title)] = true;
        const ont = (VONT && VONT.editions) ? VONT.editions[it.id] : null;
        rows.push({ id: it.id, title: it.title, status: deriveItemTextStatus(it, ont), chars: it.chars || 0, units: it.units || null });
      });
    }
    if(corpus && Array.isArray(corpus.gaps)){
      corpus.gaps.forEach(g => {
        if(seenTitles[norm(g.edition)]) return;
        rows.push({ id: 'gap:' + g.edition, title: g.edition, status: deriveGapTextStatus(g), chars: 0, units: null, gapNote: (g.status || '') + '；' + (g.tier || '') });
      });
    }
    return rows;
  }

  /* ---- 左侧「回目列表」随所选版本联动 ---- */
  // 版本侧栏数据：毛本/回制版本=120 回题名；非回制（則/卷/篇）=该版本切分出的真实单元
  let readerToc = null; // { id, kind: 'chapter'|'unit', items: [{n, title}] }
  // 侧栏条目 HTML：回制高亮当前回；单元制（則/卷/篇）优先高亮用户点选的单元号，
  // 未点选时回退到「当前毛本回 → 该版本单元」的映射区间（ze 系按比例近似为一小区间）
  function tocItemsHTML(){
    const t = readerToc;
    if(!t || !Array.isArray(t.items) || !t.items.length) return '';
    let hitSet = null;
    if(t.kind === 'unit'){
      let ns = null;
      if(clickedUnitN != null){
        ns = [clickedUnitN];
      } else {
        const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
        const meta = (VONT && VONT.editions) ? VONT.editions[t.id] : null;
        ns = computeUnitNsForChapter(meta, currentChapter);
      }
      hitSet = new Set(ns || []);
    }
    return t.items.map(it => `
      <div class="reader-toc-item ${(t.kind === 'chapter' ? it.n===currentChapter : (hitSet && hitSet.has(it.n)))?'active':''}" onclick="appGoEditionUnit('${t.id}', ${it.n})">
        ${esc(t.kind === 'chapter' ? ('第' + it.n + '回') : ('' + it.n))}${it.title ? ' ' + esc(it.title) : ''}
      </div>`).join('');
  }
  // 构建侧栏数据：回制版本同步给 120 回题名；非回制需切分该版本文件取真实单元题名
  function buildReaderToc(editionId){
    const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
    const meta = (VONT && VONT.editions) ? VONT.editions[editionId] : null;
    const isChapterMode = !meta || meta.unitKind === '回' || !meta.file;
    // 目录本（catalogOnly，仅存目次无正文）：用本体 unitCount 生成「卷之N」条目，
    // 不依赖切分结果（文件只有目次，切分只得 1 条「全文」）
    if(meta && meta.catalogOnly && meta.unitCount){
      const n = meta.unitCount;
      readerToc = { id: editionId, kind: 'unit', items: Array.from({length:n}, (_,i) => ({ n: i+1, title: (meta.unitKind === '卷' ? '卷之' : '') + cnNum(i+1) })) };
      const el = document.getElementById('edition-toc');
      if(el) el.innerHTML = tocItemsHTML();
      return;
    }
    // 回制：用毛本 120 回题名；若该版本回号缺失（如 sankuo-en 114 回），
    // 按该版本真实单元切分出真实回号序列，使侧栏条数/回号与工具栏「共 N 回」口径一致
    if(isChapterMode){
      if(meta && meta.file && meta.unitCount && meta.unitCount < 120){
        const cachedKey = Object.keys(edUnitCacheAll).find(k => k.indexOf(meta.file) === 0 && k.indexOf('|' + editionId + '|') > 0);
        if(cachedKey){
          applyChapterToc(editionId, meta, edUnitCacheAll[cachedKey]);
          return;
        }
        if(typeof UNITSplit !== 'undefined'){
          getEditionUnits(meta.file, meta).then(units => applyChapterToc(editionId, meta, units)).catch(() => {});
        }
        return;
      }
      readerToc = { id: editionId, kind: 'chapter', items: (data.chapters || []).map(c => ({ n: c.id, title: c.title })) };
      const el = document.getElementById('edition-toc');
      if(el) el.innerHTML = tocItemsHTML();
      return;
    }
    // 非回制：命中缓存同步更新，否则异步切分后更新
    const cachedKey = Object.keys(edUnitCacheAll).find(k => k.indexOf(meta.file) === 0 && k.indexOf('|' + editionId + '|') > 0);
    if(cachedKey){
      applyUnitToc(editionId, meta, edUnitCacheAll[cachedKey]);
      return;
    }
    if(typeof UNITSplit !== 'undefined'){
      getEditionUnits(meta.file, meta).then(units => applyUnitToc(editionId, meta, units)).catch(() => {});
    }
  }
  function applyUnitToc(editionId, meta, units){
    const arr = (units || []).filter(u => u.title && !/^(卷首|目錄|目次|凡例|讀法)/.test(String(u.title)));
    if(!arr.length) return;
    readerToc = { id: editionId, kind: 'unit', items: arr.slice(0, 500).map(u => ({ n: u.n, title: u.title })) };
    const el = document.getElementById('edition-toc');
    if(el) el.innerHTML = tocItemsHTML();
  }
  // 回制但回号缺失的版本（如 sankuo-en 114 回）：用该版本真实单元回号序列构建侧栏
  function applyChapterToc(editionId, meta, units){
    const arr = (units || []).filter(u => u.title);
    if(!arr.length) return;
    readerToc = { id: editionId, kind: 'chapter', items: arr.slice(0, 500).map(u => ({ n: u.n, title: u.title })) };
    const el = document.getElementById('edition-toc');
    if(el) el.innerHTML = tocItemsHTML();
  }
  // 单元制版本（則/卷/篇）：单元号 → 毛本回（比例反算，与正向 computeUnitNsForChapter 对称）
  function chapterFromUnit(meta, unitN){
    if(!meta || !unitN) return 1;
    const total = meta.unitCount || 120;
    return Math.max(1, Math.min(120, Math.round(unitN * 120 / total)));
  }
  // 点击侧栏条目：记录点选单元号（回制即回号），单元制再反算毛本回；
  // 侧栏高亮、工具栏计数、正文单元三者口径由此保持统一。
  global.appGoEditionUnit = function(editionId, unitN){
    if(editionId) readerState.edition = editionId;
    const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
    const meta = (VONT && VONT.editions) ? VONT.editions[editionId] : null;
    clickedUnitN = unitN != null ? unitN : null;
    currentChapter = meta && meta.unitKind !== '回'
      ? chapterFromUnit(meta, unitN)
      : Math.max(1, unitN || 1);
    if(typeof showView === 'function') showView('reader');
  };

  // URL 深链：解析 ?edition=&unit=&unit2=&lang=&annot=（兼容旧 ?chapter= / ?c=）
  function parseReaderUrl(){
    if(readerUrlParsed) return;
    readerUrlParsed = true;
    const qs = new URLSearchParams(location.search);
    const ed = qs.get('edition');
    if(ed) readerState.edition = ed;
    let u = parseInt(qs.get('unit') != null ? qs.get('unit') : (qs.get('chapter') != null ? qs.get('chapter') : qs.get('c')), 10);
    const isUnitParam = qs.get('unit') != null;   // 仅 ?unit= 是「单元号」语义；旧 ?chapter=/?c= 是毛本回号
    if(!isNaN(u)){
      const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
      const meta = (VONT && VONT.editions) ? VONT.editions[ed] : null;
      // 单元制版本（则/卷/篇）：?unit=N 是「单元号」而非毛本回号——
      // 点侧栏条目与手输 URL 同口径。若按回号处理会被 chapterFromUnit 比例反算
      // （如叶逢春 240 则版本里 unit=49 被当第49回→反算成第25回），落点错位。
      if(isUnitParam && meta && meta.unitKind && meta.unitKind !== '回'){
        const total = meta.unitCount || 120;
        clickedUnitN = Math.max(1, Math.min(total, u));
        currentChapter = Math.max(1, Math.min(120, Math.round(u * 120 / total)));
      } else {
        currentChapter = Math.max(1, Math.min(120, u));
      }
    } else {
      const u2 = qs.get('unit2');
      if(u2){
        const ch = (data.chapters || []).find(c => String(c.jiajingId) === String(u2));
        if(ch) currentChapter = ch.id;
      }
    }
    const lang = qs.get('lang');
    if(lang && ['traditional','simplified','vernacular'].includes(lang)){
      readerState.lang = lang;
    } else {
      const saved = localStorage.getItem('sanguo-reader-mode');
      readerState.lang = ['traditional','simplified','vernacular'].includes(saved) ? saved : 'traditional';
    }
    const annot = qs.get('annot');
    if(annot != null){
      ANNOT_CRITICS.forEach(c => { readerState.annot[c.id] = false; });
      if(annot === 'all'){
        ANNOT_CRITICS.forEach(c => { readerState.annot[c.id] = true; });
      } else if(annot !== 'none'){
        const ids = annot.replace(/^off:/, '').split(',').map(s => s.trim()).filter(Boolean);
        ids.forEach(id => { if(Object.prototype.hasOwnProperty.call(readerState.annot, id)) readerState.annot[id] = true; });
      }
    }
    // 正文内联显隐（5 项）：qs key=inline，值为逗号分隔的 flag 名；缺省默认值保持初始态
    const inline = qs.get('inline');
    if(inline != null){
      ['phonetic','entity','commInline','gloss','crossRef'].forEach(k=>{ readerState.inline[k] = false; });
      inline.split(',').map(s=>s.trim()).filter(Boolean).forEach(k=>{
        if(Object.prototype.hasOwnProperty.call(readerState.inline, k)) readerState.inline[k] = true;
      });
    }
    // 批注内联 filter（四家）：qs key=ci，默认全 true；none=全清；逗号分隔=保留的家
    const ci = qs.get('ci');
    if(ci != null){
      ANNOT_CRITICS.forEach(c => { readerState.inlineCritic[c.id] = false; });
      if(ci === 'all'){
        ANNOT_CRITICS.forEach(c => { readerState.inlineCritic[c.id] = true; });
      } else if(ci !== 'none'){
        ci.split(',').map(s=>s.trim()).filter(Boolean).forEach(id=>{
          if(Object.prototype.hasOwnProperty.call(readerState.inlineCritic, id)) readerState.inlineCritic[id] = true;
        });
      }
    }
  }

  // 阅读状态写回 URL（replaceState，避免历史栈膨胀）
  function syncReaderUrl(){
    const qs = new URLSearchParams();
    qs.set('edition', readerState.edition);
    qs.set('unit', String(currentChapter));
    const chMeta = (data.chapters || []).find(c => c.id === currentChapter);
    if(chMeta && chMeta.jiajingId) qs.set('unit2', String(chMeta.jiajingId));
    qs.set('lang', readerState.lang);
    // 编码与 applyAnnotVisibility 同源：可见集合 = readerState.annot 中为真的家
    const visibleIds = ANNOT_CRITICS.filter(c => readerState.annot[c.id]).map(c => c.id);
    let annotVal;
    if(visibleIds.length === ANNOT_CRITICS.length) annotVal = 'all';
    else if(visibleIds.length === 0) annotVal = 'none';
    else annotVal = visibleIds.join(',');
    qs.set('annot', annotVal);
    // 正文内联显隐：仅编码「非默认」项（默认 entity=true, commInline=true, 其余 false）
    const inlineDefaults = { phonetic:false, entity:true, commInline:true, gloss:false, crossRef:false };
    const inlineIds = Object.keys(readerState.inline).filter(k=> readerState.inline[k] !== inlineDefaults[k]);
    if(inlineIds.length > 0){
      qs.set('inline', inlineIds.join(','));
    } else {
      qs.delete('inline');
    }
    // 批注内联 filter（四家）：编码可见集合
    const ciIds = ANNOT_CRITICS.filter(c => readerState.inlineCritic[c.id]).map(c => c.id);
    let ciVal;
    if(ciIds.length === ANNOT_CRITICS.length) ciVal = 'all';
    else if(ciIds.length === 0) ciVal = 'none';
    else ciVal = ciIds.join(',');
    qs.set('ci', ciVal);
    history.replaceState(null, '', location.pathname + '?' + qs.toString() + location.hash);
  }

  function renderReader(el){
    parseReaderUrl();
    const chapterNum = currentChapter;
    const chapter = (data.chapters||[]).find(c => c.id === chapterNum) || { title: '' };
    const chapterText = (typeof CHAPTER_TEXT !== 'undefined' && CHAPTER_TEXT[chapterNum]) ? CHAPTER_TEXT[chapterNum] : { title:'', text:'', preComment:'' };
    const mode = readerState.lang;

    // 版本行（corpus-manifest 派生 textStatus）
    const vrows = buildVersionRows();
    const vrow = vrows.find(v => v.id === readerState.edition) || null;
    // 版本元信息（切分配置 + 映射规则）：先于可读性判定声明
    const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
    const edMeta = (VONT && VONT.editions) ? VONT.editions[readerState.edition] : null;
    // 目录本（仅存目次无正文，如钱氏藏书本）：不进阅读，明确说明
    const catalogOnly = !!(edMeta && edMeta.catalogOnly);
    // 左侧「回目列表」随所选版本联动（须先于 el.innerHTML 求值，模板内调用 tocItemsHTML）
    buildReaderToc(readerState.edition);
    // 可读性：full / readable / ocrReadable 均展示正文（full 走 CHAPTER_TEXT，其余按版本单元异步取文）
    const readable = !!(vrow && ['full','readable','ocrReadable'].includes(vrow.status)) && !catalogOnly;
    const ocrReadable = readable; // 兼容：凡可读版本按单元取章
    // 通用版本单元定位：非毛本且有版本配置 → 返回该版本文本元信息（file + editionId）
    const ocrInfo = (function(){
      if(!vrow || vrow.status === 'full') return null; // 毛本走 CHAPTER_TEXT
      if(!edMeta || !edMeta.file) return null;
      if(edMeta.catalogOnly) return null; // 目录本（仅存目次无正文），不进阅读
      return { file: edMeta.file, editionId: vrow.id, meta: edMeta };
    })();
    // 该毛本回对应的版本单元号（数组，嘉靖每回 2 则；ze 系按比例近似）
    const ocrZeForChapter = (function(){
      if(!ocrInfo) return null;
      const meta = edMeta;
      // 显式映射优先：余象斗等（YXD_ONTOLOGY.unitMappings → 'mao-chN'）
      if(meta && meta.explicitMapping === 'YXD_ONTOLOGY'){
        const yxd = (typeof YXD_ONTOLOGY !== 'undefined') ? YXD_ONTOLOGY : null;
        if(yxd){
          const map = (yxd.unitMappings || []).find(m => m.to === 'mao-ch' + chapterNum);
          if(map){
            const zm = String(map.from).match(/第([0-9]+)則/);
            if(zm) return [parseInt(zm[1],10)];
          }
        }
      }
      return computeUnitNsForChapter(meta, chapterNum);
    })();
    // 版本单元缓存（文件级）
    const edUnitCache = edUnitCacheAll;
    // 该版本全部单元（异步获取，供正文层取文；含 normalizeUnits 后的 n 连续化）
    const edUnitsPromise = ocrInfo ? getEditionUnits(ocrInfo.file, edMeta) : null;

    // 三体处理：繁=原文原样 / 简=t2s.js 转换 / 白=编者自撰导读
    let bodyHTML = '';
    let viewLabel = '';
    let viewDesc = '';
    let sourceLayer = '';
    // 白话导读层由站内元数据（events/stratagems/persons 等）派生，与所选版本是否全文入库无关，
    // 因此白话模式不因版本 partial/absent 短路——始终显示导读层；原文层按可读性追加。
    if(mode==='vernacular'){
      // 白话：导读层在上、原文正文在下并存，不替换正文（切走后再切回不丢原文）
      const simplifiedBody = chapterText.text ? simpleT2S(chapterText.text) : '';
      let lowerNote = '';
      // OCR 版本：导读层 + 该则 OCR 正文（按则取章），不再给「无可读全文」提示
      if(ocrInfo && ocrZeForChapter){
        bodyHTML = renderVernacularGuide(chapterNum)
          + `<div class="guide-body-sep mt-4 pt-3 border-t border-[#c9b896]"></div>`
          + `<div class="guide-backlink mb-3"><button class="btn btn-sm" onclick="appSetReaderMode('traditional')">↑ 只看原文（繁体）</button></div>`
          + `<div class="ocr-ze-wrap" id="ocr-ze-body"><div class="text-sm text-[#8b6914]">正在载入该则正文…</div></div>`;
        viewLabel = '白话导读 + 原文（按单元）';
        viewDesc = '编者所撰导读在上，该版本文本（' + (edMeta && edMeta.ocr ? '未校勘文本' : '整理本') + '）在下；仅作浏览。';
        sourceLayer = '编者导读层 + 原文层 · ' + esc(vrow.title) + '（按版本单元取章）';
      } else {
        // 非 OCR 白话：导读层 +（可读 ? 简化正文 : 版本说明），不再被上支覆盖
        if(!readable){
          const st = vrow ? vrow.status : 'absent';
          lowerNote = `<div class="empty-state mt-4">
            <p class="text-sm">所选版本「${esc(vrow ? vrow.title : readerState.edition)}」文本状态：<strong>${TEXT_STATUS_LABEL[st] || st}</strong>${vrow && vrow.gapNote ? `（${esc(vrow.gapNote)}）` : ''}，下方不附原文；${st === 'partial' ? '本版本已入库语料库，' : '本版本无入库可读文本，'}可至「多版本语料库」查看该版正文。</p>
          </div>`;
        }
        bodyHTML = renderVernacularGuide(chapterNum)
          + `<div class="guide-body-sep mt-4 pt-3 border-t border-[#c9b896]"></div>`
          + `<div class="guide-backlink mb-3"><button class="btn btn-sm" onclick="appSetReaderMode('traditional')">↑ 只看原文（繁体）</button></div>`
          + (readable ? simplifiedBody : lowerNote);
        viewLabel = '白话导读' + (readable ? ' + 原文' : '');
        viewDesc = '编者所撰导读在上' + (readable ? '，毛宗岗本原文（简体）在下，两层并存' : '，原文层依版本可读性而定') + '。';
        sourceLayer = '编者导读层' + (readable ? ' + 原文层 · 毛宗岗本正文（t2s.js 繁转简）' : '（版本未全文入库，无原文层）');
      }
    } else if(ocrInfo && ocrZeForChapter){
      // 非毛本版本传统/简体：按版本单元取正文显示（繁体原样 / t2s 转简体）
      bodyHTML = `<div class="ocr-ze-wrap" id="ocr-ze-body"><div class="text-sm text-[#8b6914]">正在载入该版本单元正文…</div></div>`;
      viewLabel = (mode === 'simplified') ? '简体（版本原文）' : '繁体原文（版本原文）';
      viewDesc = '该版本文本（' + (edMeta && edMeta.ocr ? '未校勘文本' : '整理本') + '）按版本单元显示；仅作浏览。';
      sourceLayer = '原文层 · ' + esc(vrow.title) + '（按版本单元取章' + (mode === 'simplified' ? '，t2s.js 繁转简' : '，繁体原样') + '）';
    } else if(!readable){
      const st = vrow ? vrow.status : 'absent';
      const catNote = catalogOnly
        ? '。本文件为钱氏藏书电子本，仅存卷目次（24 卷 × 10 则题名），正文另见「嘉靖壬午本（维基文库转录本）」'
        : '';
      bodyHTML = `<div class="empty-state">
        <h3 class="text-lg font-bold mb-2">本版本无可读全文</h3>
        <p class="text-sm">版本「${esc(vrow ? vrow.title : readerState.edition)}」文本状态：<strong>${TEXT_STATUS_LABEL[st] || st}</strong>${vrow && vrow.gapNote ? `（${esc(vrow.gapNote)}）` : ''}${esc(catNote)}。</p>
        <p class="text-sm mt-2">docs/texts 下各版本已按单元接入阅读（按回/则/卷自动取章）；${catalogOnly ? '本目录本不含正文，不可作阅读底本。' : '本版本无入库可读正文，'}可至「多版本语料库」「影印本阅读」查看相关材料。</p>
      </div>`;
      viewLabel = '版本说明';
      viewDesc = catalogOnly ? '所选版本仅存目次，未接入站内全文阅读。' : '所选版本未接入站内全文阅读。';
      sourceLayer = '无正文层（版本状态说明）';
    } else if(mode==='traditional'){
      bodyHTML = chapterText.text || '';
      viewLabel = '繁体原文';
      viewDesc = '古籍原貌，未作现代标点改动。';
      sourceLayer = '原文层 · 毛宗岗本正文（繁体原样）';
    } else if(mode==='simplified'){
      bodyHTML = simpleT2S(chapterText.text || '');
      viewLabel = '简体';
      viewDesc = '以 t2s.js 繁→简逐字转换，仅供现代读者快速浏览。';
      sourceLayer = '原文层 · 毛宗岗本正文（t2s.js 繁转简）';
    }

    // 正文内联标注管线（仅对纯文本正文分支 + OCR 单元分支生效）
    const inlineAnyFlag = readerState.inline && Object.values(readerState.inline).some(x=>x);
    const annotPure = (mode==='traditional' || mode==='simplified') && bodyHTML && !bodyHTML.includes('<div');
    if(inlineAnyFlag && annotPure){
      bodyHTML = annotateReaderBody(bodyHTML, readerState.inline, chapterNum);
    }

    const prevChapter = chapterNum - 1;
    const nextChapter = chapterNum + 1;
    // 工具栏「第 N 则/卷/篇 · 共 M」：点选侧栏单元时按其号显示，否则按毛本回正向映射；
    // 回制版本按本体 unitCount 显示总量（sankuo-en 114 回、jiajing-ws 240 则等），
    // 使 侧栏条目数 ↔ 工具栏计数 ↔ 正文单元 三者口径一致
    const displayUnitN = (function(){
      if(!edMeta || !edMeta.unitKind) return chapterNum;
      if(edMeta.unitKind === '回') return chapterNum;
      if(clickedUnitN != null) return clickedUnitN;
      const ns = computeUnitNsForChapter(edMeta, chapterNum);
      return ns && ns.length ? ns[0] : chapterNum;
    })();
    const displayTotal = edMeta ? (edMeta.unitCount || 120) : 120;

    // 批注块（annotations.js commentaryIndex 评注 + text.js 回前评归毛宗岗栏），按评点家分栏
    const critName = id => {
      const c = ANNOT_CRITICS.find(x => x.id === id);
      return c ? c.name : id;
    };
    const idx = (ANN && Array.isArray(ANN.commentaryIndex)) ? ANN.commentaryIndex : [];
    const chapAnnots = idx.filter(a => a.unit === chapterNum);
    // 本回各评点家批注条数（含毛宗岗回前评），供工具栏提示「本回 N 条 / 本回无」
    const criticCount = {};
    chapAnnots.forEach(a => { criticCount[a.criticId] = (criticCount[a.criticId] || 0) + 1; });
    if(chapterText.preComment) criticCount['maozigang'] = (criticCount['maozigang'] || 0) + 1;
    const allAnnotOn = ANNOT_CRITICS.every(c => readerState.annot[c.id]);
    const annotBlocksHTML = chapAnnots.map(a => `
              <div class="mb-3 p-3 bg-[#faf6ec] rounded text-sm border-l-4 border-[#8b6914]" data-annot-critic="${a.criticId}">
                <span class="comment-text font-bold">【${critName(a.criticId)}评】</span>
                ${esc(a.summary || '')}
                ${a.excerpt ? `<div class="mt-1 text-xs text-[#8b6914]">摘句：${esc(a.excerpt)}</div>` : ''}
              </div>`).join('');
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-4">版本阅读</h1>

      <div class="reader-layout">
        <!-- 回目侧栏 -->
        <div class="reader-toc">
          <h3 class="font-bold text-[#8b0000] mb-2 text-center">回目列表</h3>
          <div id="edition-toc">${tocItemsHTML()}</div>
        </div>

        <!-- 正文 -->
        <div class="reader-body">
          <div class="reader-toolbar">
            <div class="flex gap-2 items-center">
              <label class="font-bold">版本：</label>
              <select id="edition-select" class="border border-[#c9b896] rounded px-2 py-1 bg-white"
                onchange="appSetEdition(this.value)">
                ${vrows.map(v=>{
                  const dis = (v.status!=='full' && v.status!=='readable' && v.status!=='ocrReadable');
                  const ont = (VONT && VONT.editions && VONT.editions[v.id]);
                  // 无版本本体配置的版本（如卷首/辑录类）仍不可读；目录本（仅目次）不可读
                  const dis2 = dis || (!ont && v.status!=='full') || (ont && ont.catalogOnly);
                  return `<option value="${esc(v.id)}" ${v.id===readerState.edition?'selected':''} ${dis2?'disabled':''}>${esc(versionLabel(v))}</option>`;
                }).join('')}
              </select>
            </div>
            <div class="flex gap-1 items-center">
              <span class="font-bold mr-1">语体：</span>
              <button class="btn btn-sm ${mode==='traditional'?'active':''}" onclick="appSetReaderMode('traditional')">繁体</button>
              <button class="btn btn-sm ${mode==='simplified'?'active':''}" onclick="appSetReaderMode('simplified')">简体</button>
              <button class="btn btn-sm ${mode==='vernacular'?'active':''}" onclick="appSetReaderMode('vernacular')">白话</button>
            </div>
            <div class="text-sm text-[#8b6914]">
              ${edMeta && edMeta.unitKind && edMeta.unitKind !== '回'
                ? ('第 ' + displayUnitN + ' ' + edMeta.unitKind + ' / 共 ' + displayTotal + ' ' + edMeta.unitKind)
                : ('第 ' + chapterNum + ' 回 / 共 ' + displayTotal + ' 回')}
              ${vrow ? ` · ${esc(versionLabel(vrow))}` : ''}
            </div>
            <a class="text-sm text-[#8b0000] underline ml-auto" href="corpus.html#ed=${encodeURIComponent(readerState.edition)}&c=${chapterNum}">多版本对读 →</a>
          </div>

          <!-- 批注显隐：总开关 + 按评点家（毛宗岗/李卓吾/钟伯敬/李渔）分栏 -->
          <div class="annot-toolbar text-sm flex flex-wrap gap-3 items-center border-b border-[#c9b896] pb-2 mb-3">
            <span class="font-bold">批注：</span>
            <label class="flex items-center gap-1" title="全选 / 全清四家批注"><input type="checkbox" id="annot-toggle-all" ${allAnnotOn?'checked':''} onchange="appSetAnnot('all', this.checked)"> 总开关</label>
            ${ANNOT_CRITICS.map(c=>{
              const n = criticCount[c.id] || 0;
              return `
              <label class="flex items-center gap-1" title="${n?'本回 '+c.name+' 批注 '+n+' 条':'本回无 '+c.name+' 批注'}"><input type="checkbox" data-annot-toggle="${c.id}" ${readerState.annot[c.id]?'checked':''} onchange="appSetAnnot('${c.id}', this.checked)"> ${c.name}<span class="text-xs ${n?'text-[#8b6914]':'text-[#aaa]'} ml-0.5">（${n?n+'条':'本回无'}）</span></label>`;
            }).join('')}
          </div>

          <!-- 正文内联标注：5 类视觉增强 -->
          <div class="inline-toolbar text-sm flex flex-wrap gap-3 items-center border-b border-[#c9b896] pb-2 mb-3">
            <span class="font-bold">正文标注：</span>
            <label class="flex items-center gap-1" title="人物名（蓝）/地名（绿）/事件（橙）三色高亮，悬停看类别"><input type="checkbox" ${readerState.inline.entity?'checked':''} onchange="appSetInline('entity', this.checked)"> 本体标注</label>
            <label class="flex items-center gap-1" title="汇评本正文中的【毛夹批】【贽眉批】等批注标记彩色显示"><input type="checkbox" ${readerState.inline.commInline?'checked':''} onchange="appSetInline('commInline', this.checked)"> 批注内联</label>
            <label class="flex items-center gap-1" title="异体字后附简体对照（ruby 格式）"><input type="checkbox" ${readerState.inline.phonetic?'checked':''} onchange="appSetInline('phonetic', this.checked)"> 异体字注音</label>
            <label class="flex items-center gap-1" title="隆中对/赤壁之战/三顾茅庐等典故悬停显示注释"><input type="checkbox" ${readerState.inline.gloss?'checked':''} onchange="appSetInline('gloss', this.checked)"> 典故注解</label>
            <label class="flex items-center gap-1" title="人物首次出现加 🔗 图标，点击跳转本体实体页"><input type="checkbox" ${readerState.inline.crossRef?'checked':''} onchange="appSetInline('crossRef', this.checked)"> 前后文引用</label>
            <span class="text-xs text-[#8b6914] ml-auto">点击勾选项即时切换，URL 深链可复现</span>
          </div>

          <div class="reader-content">
            <h2 id="reader-chap-h">第${chapterNum}回 ${chapterText.title}</h2>
            <p class="text-center text-sm text-[#8b6914] mb-1">当前视图：${viewLabel} · ${viewDesc}</p>
            <p class="text-center text-xs text-[#8b0000] mb-4" id="source-layer">来源层级：${sourceLayer}</p>
            ${chapterText.preComment ? `
              <div class="mb-4 p-3 bg-[#f5f0e6] rounded text-sm border-l-4 border-[#8b0000]" data-annot-critic="maozigang">
                <span class="comment-text font-bold">【毛宗岗回前评】</span>
                ${chapterText.preComment}
              </div>` : ''}
            <div class="ancient-text" id="reader-text-body">${bodyHTML}</div>
            ${annotBlocksHTML ? `
            <div class="mt-6 pt-4 border-t border-[#c9b896]" id="annot-section">
              <h3 class="font-bold text-[#8b0000] mb-2">评点批注（按评点家分栏）</h3>
              ${annotBlocksHTML}
            </div>` : ''}

            <div class="flex justify-between mt-8 pt-4 border-t border-[#c9b896]">
              <button class="btn" ${chapterNum===1?'disabled style="opacity:0.5;cursor:not-allowed"':''} onclick="appGoChapter(${prevChapter})">← 上一回</button>
              <span class="text-sm text-[#8b6914] pt-2">毛宗岗评本 · 第一才子书</span>
              <button class="btn" ${chapterNum===120?'disabled style="opacity:0.5;cursor:not-allowed"':''} onclick="appGoChapter(${nextChapter})">下一回 →</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  applyAnnotVisibility();
    // 正文内联批语块：仅纯文本毛本正文分支（繁体/简体）且 commInline 开启时，按 pos 插入正文流
    ciChapterNum = chapterNum;
    if(readerState.inline.commInline && annotPure){
      embedCommAnnoBlocks(el, chapterNum, readerState.inlineCritic);
    }
    // 本体标签悬停卡：鼠标放上去就地弹出详情（不跳转）
    if(readerState.inline.entity) bindEntityHover(el);
    syncReaderUrl();
    // 非毛本版本：异步取该版本单元正文，填充 #ocr-ze-body（渲染占位后加载）
    if(ocrInfo && ocrZeForChapter){
      const bodyEl = el.querySelector('#ocr-ze-body');
      if(bodyEl){
        fillEditionUnits(bodyEl, ocrInfo.file, edMeta, ocrZeForChapter, mode);
      }
    }
  }

  // 按单元号填充版本正文（支持多则，如嘉靖每回2则）
  async function fillEditionUnits(bodyEl, fileName, meta, unitNs, mode){
    try{
      const units = await getEditionUnits(fileName, meta);
      const picked = unitNs.map(n => units.find(u => u.n === n)).filter(Boolean);
      if(!picked.length){
        bodyEl.innerHTML = `<div class="text-sm text-[#a33]">该版本无对应单元正文（第 ${unitNs.join('、')} 单元未找到，可能为残本缺卷）。</div>`;
        // 兜底：缺则时顶部 h2 也按版本单元口径提示，避免残留毛本回标题误导
        const h = document.getElementById('reader-chap-h');
        if(h){
          const uk = meta && meta.unitKind ? meta.unitKind : '单元';
          h.innerHTML = `第${unitNs[0]} ${uk}（残本缺卷 · 无对应正文）`;
        }
        return;
      }
      // 已有对应正文：若顶部 h2 仍是毛本回标题，改为版本单元口径（与正文层一致）
      {
        const h = document.getElementById('reader-chap-h');
        if(h && meta && meta.unitKind && meta.unitKind !== '回'){
          const head = picked.map(ze => `${ze.volume ? ze.volume + ' · ' : ''}${ze.title}`).join(' / ');
          h.innerHTML = `第${unitNs.join('、')} ${meta.unitKind} ${head}`;
        }
      }
      const parts = picked.map(ze => {
        const raw = (ze.paras || []).map(p => `<p>${esc(mode === 'simplified' ? simpleT2S(p) : p)}</p>`).join('');
        const head = `<div class="text-sm text-[#8b6914] mb-2">${esc(ze.volume ? ze.volume + ' · ' : '')}${esc(ze.title)}${meta && meta.ocr ? '（未校勘 · 仅作浏览）' : ''}</div>`;
        return head + raw;
      });
      bodyEl.innerHTML = parts.join('<div class="border-t border-[#c9b896] my-3"></div>');
      // 批注：正文内联【】高亮（评点本）；parts 用 <p> 直接渲染，选择器为 bodyEl 内 p
      if(meta && meta.hasAnno && typeof UNITSplit !== 'undefined'){
        bodyEl.querySelectorAll('p').forEach(p => {
          const t = p.textContent;
          if(/【/.test(t)){
            p.innerHTML = UNITSplit.fmtAnnoHtml(esc(p.textContent));
          }
        });
      }
    }catch(e){
      bodyEl.innerHTML = `<div class="text-sm text-[#a33]">载入失败：${esc(e && e.message ? e.message : e)}</div>`;
    }
  }

  // 批注显隐：单一真相源 = readerState.annot 四家标志；总开关为全选/全清便利开关
  function applyAnnotVisibility(){
    document.querySelectorAll('[data-annot-critic]').forEach(node => {
      const cid = node.getAttribute('data-annot-critic');
      node.hidden = !readerState.annot[cid];
    });
  }

  // 白话导读（编者所撰 · 非原文）：逐字取材于站内元数据的既有字段（含 desc/outcome/note 等成文描述），
  // 仅做分组、排序与繁→简转换，不新增史实细节、不改写事实。
  function renderVernacularGuide(chapterNum){
    const st = s => esc(simpleT2S(s == null ? '' : String(s)));
    const meta = (data.chapters || []).find(c => c.id === chapterNum) || {};
    const title = meta.title || (typeof CHAPTER_TEXT !== 'undefined' && CHAPTER_TEXT[chapterNum] ? CHAPTER_TEXT[chapterNum].title : '');
    const evNames = meta.events || [];
    const virtuals = meta.isVirtual || [];

    const personById = {}; (data.persons || []).forEach(p => { personById[p.name] = p; });
    const placeById = {};  (data.places || []).forEach(p => { placeById[p.id] = p; placeById[p.name] = p; });
    const evList0 = (TOP.events || []).filter(e => e.chapter === chapterNum);
    // 战役记录不挂 chapter 字段：以「本章事件名 / 本章地名」与战役名、战役地名做归一化交集匹配
    const nv = s => normName(s || '');
    const chEvNames = (meta.events || []).map(nv);
    const chPlaces = (meta.keyPlaces || []).concat(evList0.map(e => e.place)).map(nv).filter(Boolean);
    const battles = (data.battles || []).filter(b => {
      const bn = nv(b.name);
      const bPlaces = (b.placeIds || []).map(id => { const p = (data.places||[]).find(x => x.id === id); return p ? p.name : ''; }).map(nv);
      return chEvNames.indexOf(bn) >= 0 || bPlaces.some(x => x && chPlaces.indexOf(x) >= 0);
    });
    const evList = evList0;
    const sgList = (TOP.stratagems || []).filter(s => s.chapter === chapterNum);
    const arList = (TOP.artifacts || []).filter(a => a.chapter === chapterNum);
    const pmList = (TOP.poems || []).filter(p => p.chapter === chapterNum || (chapterNum === 1 && p.chapter === 0));
    const prList = (TOP.prophecies || []).filter(p => p.chapter === chapterNum);

    // 本回涉及人物：优先 keyPersons，其次事件 persons；补入人物表已注册的简介
    const nameSet = [];
    [meta.keyPersons || [], [].concat(...evList.map(e => e.persons || []))].flat().forEach(n => {
      if(n && nameSet.indexOf(n) < 0) nameSet.push(n);
    });
    const personCards = nameSet.map(n => {
      const p = personById[n] || personById[simpleT2S(n)] || {};
      const bits = [];
      if(p.style) bits.push('字' + p.style);
      if(p.faction) bits.push(p.faction);
      if(p.birth || p.death) bits.push((p.birth||'?') + '–' + (p.death||'?'));
      if(p.title) bits.push('称' + p.title);
      if(p.nativePlace) bits.push(p.nativePlace);
      if(p.mentionCount) bits.push('全书提及 ' + p.mentionCount + ' 次');
      return `<li><b>${st(n)}</b>${bits.length ? '（' + st(bits.join(' · ')) + '）' : ''}</li>`;
    }).join('');

    // 地理：回目 keyPlaces + 事件 place + 战役 placeIds
    const placeSet = [];
    [meta.keyPlaces || [], evList.map(e => e.place)].flat().forEach(n => {
      if(n && placeSet.indexOf(n) < 0) placeSet.push(n);
    });
    battles.forEach(b => (b.placeIds || []).forEach(id => {
      const p = placeById[id]; if(p && placeSet.indexOf(p.name) < 0) placeSet.push(p.name);
    }));
    const placeCards = placeSet.map(n => {
      const p = placeById[n] || placeById[simpleT2S(n)] || {};
      const bits = [];
      if(p.level) bits.push(p.level);
      if(p.modernLocation) bits.push('今' + p.modernLocation);
      return `<li><b>${st(n)}</b>${bits.length ? '（' + st(bits.join(' · ')) + '）' : ''}</li>`;
    }).join('');

    const evCards = evList.map(e => `
      <li class="mb-2">
        <b>${st(e.name)}</b>
        <span class="text-xs text-[#4a6741]">（${e.year === 0 || !e.year ? '年代不详' : e.year + ' 年'}${e.place ? ' · ' + st(e.place) : ''}${e.type ? ' · ' + st(e.type) : ''}${e.virtual ? ' · 小说虚构' : ''}）</span>
        ${e.desc ? `<div class="mt-1">${st(e.desc)}</div>` : ''}
      </li>`).join('');

    const sgCards = sgList.map(s => `
      <li class="mb-2">
        <b>${st(s.name)}</b>
        <span class="text-xs text-[#4a6741]">（献计：${st(s.user)}；针对：${st(s.target)}${s.type ? '；类型：' + st(s.type) : ''}）</span>
        ${s.desc ? `<div class="mt-1">${st(s.desc)}</div>` : ''}
        ${s.outcome ? `<div class="mt-1"><b class="text-[#006400]">结果：</b>${st(s.outcome)}</div>` : ''}
      </li>`).join('');

    const arCards = arList.map(a => `
      <li class="mb-1"><b>${st(a.name)}</b>
        <span class="text-xs text-[#4a6741]">（${st(a.type)}${a.owner ? ' · 主：' + st(a.owner) : ''}${a.virtual ? ' · 小说虚构' : ''}）</span>
        ${a.desc ? `<span class="text-sm"> ${st(a.desc)}</span>` : ''}</li>`).join('');

    const pmCards = pmList.map(p => `
      <li class="mb-2">
        <div><b>${st(p.title)}</b><span class="text-xs text-[#4a6741]">（${st(p.author)}${p.type ? ' · ' + st(p.type) : ''}${p.chapter === 0 ? ' · 卷首词' : ''}）</span></div>
        <div class="mt-1 pl-3 border-l-2 border-[#8fbc8f] whitespace-pre-wrap">${st(p.content)}</div>
        ${p.note ? `<div class="mt-1 text-xs text-[#4a6741]">${st(p.note)}</div>` : ''}
      </li>`).join('');

    const prCards = prList.map(p => `
      <li class="mb-2">
        <div class="font-bold">「${st(p.content)}」</div>
        <div class="text-sm mt-1">${p.prophet ? '预言者：<b>' + st(p.prophet) + '</b>。' : ''}${p.fulfilled ? '应验：' + st(p.fulfilled) : ''}${p.note ? '<span class="text-xs text-[#4a6741]"> 按：' + st(p.note) + '</span>' : ''}</div>
      </li>`).join('');

    const btCards = battles.map(b => {
      const names = (b.keyPersonIds || []).map(id => {
        const p = (data.persons || []).find(x => x.id === id); return p ? p.name : '';
      }).filter(Boolean);
      const pname = (b.placeIds || []).map(id => { const p = placeById[id]; return p ? p.name : ''; }).filter(Boolean).join('、');
      return `<li class="mb-2"><b>${st(b.name)}</b><span class="text-xs text-[#4a6741]">（${b.year || '年代不详'}${pname ? ' · ' + st(pname) : ''}${names.length ? ' · ' + st(names.join('、')) : ''}）</span>
        ${b.result ? `<div class="mt-1"><b class="text-[#006400]">结局：</b>${st(b.result)}</div>` : ''}</li>`;
    }).join('');

    const sec = (h, body) => `
      <div class="guide-sec mt-3">
        <div class="font-bold text-[#006400] border-b border-[#d8e8d8] pb-1 mb-2">${h}</div>
        ${body}
      </div>`;

    const covered = !!(evCards || sgCards || arCards || pmCards || prCards || btCards);
    return `
      <div class="vernacular-guide p-3 bg-[#f0f4ea] rounded border border-[#8fbc8f]">
        <div class="guide-banner text-sm mb-3 pb-2 border-b border-[#8fbc8f]">
          <strong class="text-[#006400]">编者所撰 · 非原文</strong>
          <div class="mt-1">本层为<strong>编者导读层</strong>，是编者自撰的本回导读，非毛宗岗本原文、亦非原文翻译。</div>
          <div class="text-xs text-[#4a6741] mt-1">所据材料：站内 <code>data/sanguo-data.js</code>（chapters、persons、places、battles）与 <code>data/sanguo-topics.js</code>（events、stratagems、artifacts、poems、prophecies）中 <b>已录入</b>的字段，逐字转录、仅繁转简，不引原文、不新增史实。</div>
        </div>
        <h3 class="font-bold mb-2">第${chapterNum}回 导读（编者所撰）</h3>
        <p class="mb-1">本回回目作《${st(title)}》。</p>
        ${evNames.length ? `<p class="mb-0">回目点出关目：${st(evNames.join('、'))}。</p>` : ''}
        ${covered ? '' : `
        <div class="text-sm mt-2 p-2 bg-[#fdf3e7] rounded border-l-4 border-[#d8a24a]">
          <b class="text-[#8b4513]">元数据覆盖说明：</b>站内结构化元数据尚未覆盖本回的事件 / 计谋 / 器物 / 诗词 / 谶语条目，故本回导读仅含回目与出场人物、地理、虚实注记。阅读内容请以下方原文为准。
        </div>`}
        ${btCards ? sec('本回战役', `<ul class="list-disc ml-5">${btCards}</ul>`) : ''}
        ${evCards ? sec('本回事件', `<ul class="list-disc ml-5">${evCards}</ul>`) : ''}
        ${sgCards ? sec('本回计谋', `<ul class="list-disc ml-5">${sgCards}</ul>`) : ''}
        ${personCards ? sec('出场要角', `<ul class="list-disc ml-5 text-sm">${personCards}</ul>`) : ''}
        ${placeCards ? sec('地理所涉', `<ul class="list-disc ml-5 text-sm">${placeCards}</ul>`) : ''}
        ${arCards ? sec('器物', `<ul class="list-disc ml-5 text-sm">${arCards}</ul>`) : ''}
        ${pmCards ? sec('诗词', `<ul class="list-disc ml-5 text-sm">${pmCards}</ul>`) : ''}
        ${prCards ? sec('谶纬童谣', `<ul class="list-disc ml-5 text-sm">${prCards}</ul>`) : ''}
        ${virtuals.length ? `
        <div class="guide-virtual text-sm mt-3 p-2 bg-[#fdf3e7] rounded border-l-4 border-[#d8a24a]">
          <strong class="text-[#8b4513]">虚实提示（据站内注记）：</strong>
          <ul class="list-disc ml-5 mt-1">${virtuals.map(v => `<li>${st(v)}</li>`).join('')}</ul>
        </div>` : ''}
        <p class="guide-foot text-xs text-[#4a6741] mt-3 pt-2 border-t border-[#8fbc8f]">以上导读由编者依据上述站内元数据自撰（编者所撰 · 非原文），仅供快速把握本回梗概；欲观文学原貌，请切回「繁体」或「简体」视图阅读原文层。</p>
      </div>`;
  }

  /* ---- 统计条形卡（Task 7：数字全部来自 SANGUO_STATS 聚合，禁止硬编码） ---- */
  function statBarList(title, note, rows, color){
    if(!rows || !rows.length) return '';
    const max = rows.reduce((m,r)=>Math.max(m, r.value), 0) || 1;
    return `
        <div class="stat-block">
          <h4 class="stat-title">${title}${note?`<span class="stat-note">${note}</span>`:''}</h4>
          ${rows.map(r=>`
          <div class="stat-row">
            <span class="stat-label">${esc(r.label)}</span>
            <span class="stat-track"><span class="stat-bar" style="width:${Math.round(r.value/max*100)}%;background:${r.color||color||'#8b0000'}"></span></span>
            <span class="stat-value">${esc(String(r.display != null ? r.display : r.value))}</span>
          </div>`).join('')}
        </div>`;
  }

  /* ---- 其余渲染 ---- */
  function renderHeros(el){
    const groups = [
      {name:"桃园结义", members:["刘备","关羽","张飞"]},
      {name:"五虎上将", members:["关羽","张飞","赵云","马超","黄忠"]},
      {name:"蜀汉丞相", members:["诸葛亮","庞统","蒋琬","费祎"]},
      {name:"曹魏五谋", members:["郭嘉","荀彧","荀攸","贾诩","程昱"]},
      {name:"五子良将", members:["张辽","张郃","徐晃","于禁","乐进"]},
      {name:"东吴四都督", members:["周瑜","鲁肃","吕蒙","陆逊"]},
      {name:"卧龙凤雏", members:["诸葛亮","庞统"]},
      {name:"四大美人", members:["貂蝉","大乔","小乔","甄宓"]}
    ];
    const st = global.SANGUO_STATS;
    const mentionRows = st ? st.personMentionTop(10).map(x=>({label:x.name, value:x.mentionCount})) : [];
    const yearRows = st ? st.battleYearDist().map(x=>({label:x.year+' 年', value:x.count})) : [];
    const geoRows = st ? st.battleGeoTop(8).map(x=>({label:x.name, value:x.count})) : [];
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">英雄谱</h1>
      ${st ? `
      <div class="ancient-border p-4 rounded mb-6">
        <h3 class="text-lg font-bold text-[#8b0000] mb-1">统计速览</h3>
        <p class="text-xs text-[#8b6914] mb-3">以下数字全部由 <code>data/stats.js</code>（SANGUO_STATS）对本体实例集合实时聚合，随数据变更自动更新。</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${statBarList('人物提及分布 TOP10', 'persons · mentionCount', mentionRows)}
          ${statBarList('战役年份分布', 'battles · year', yearRows)}
          ${statBarList('战役地理分布 TOP8', 'battles · placeIds → places', geoRows)}
        </div>
      </div>` : ''}
      <div class="grid grid-cols-2 gap-4">
        ${groups.map(g=>`
          <div class="ancient-border p-4 rounded">
            <h3 class="text-lg font-bold text-[#8b0000] mb-3 text-center border-b border-[#c9b896] pb-2">${g.name}</h3>
            <div class="flex flex-wrap gap-2 justify-center">
              ${g.members.map(m=>`<span class="entity-tag text-base">${m}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  function renderPersons(el){
    const factions = ["蜀汉","曹魏","东吴","群雄","汉室"];
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">人物志</h1>
      <div class="text-sm text-[#8b6914] mb-4">共收录核心人物 ${(data.persons||[]).length} 人，按势力分类。虚实徽章标注史实状态（如貂蝉/关索为虚构，关羽为史实）。</div>
      ${factions.map(f=>`
        <div class="mb-6">
          <h3 class="text-lg font-bold text-[#8b0000] mb-3 border-b border-[#c9b896] pb-1">${f}</h3>
          <table>
            <thead><tr><th>姓名</th><th>字</th><th>生卒年</th><th>爵位/官职</th><th>籍贯</th><th>提及次数</th><th>虚实</th></tr></thead>
            <tbody>
              ${(data.persons||[]).filter(p=>(p.faction||'').startsWith(f)).map(p=>`
                <tr>
                  <td class="font-bold">${p.name}</td>
                  <td>${p.style||'-'}</td>
                  <td>${p.birth||'?'} - ${p.death||'?'}</td>
                  <td>${p.title||'-'}</td>
                  <td>${p.nativePlace||'-'}</td>
                  <td>${p.mentionCount||0}+</td>
                  <td>${virtualBadge(p.virtual?'fictional':(p.faction==='群雄'?'transposed':'fact'))}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      `).join('')}
    </div>`;
  }

  function renderFactions(el){
    const list = factionsData.length ? factionsData : [];
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">势力志</h1>
      <p class="text-sm text-[#8b6914] mb-5">共 ${list.length} 个势力集团。</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${list.map(f=>`
          <div class="ancient-border p-5 rounded" style="border-left:6px solid ${f.color||'#8b4513'}">
            <div class="flex items-baseline justify-between mb-2">
              <h3 class="text-xl font-bold" style="color:${f.color||'#8b0000'}">${f.name}</h3>
              <span class="text-xs text-[#8b6914]">${f.period||''}</span>
            </div>
            <div class="grid grid-cols-2 gap-2 text-sm mb-3">
              <div><span class="font-bold">君主：</span>${f.leader||'-'}</div>
              <div><span class="font-bold">都城：</span>${f.capital||'-'}</div>
              <div><span class="font-bold">疆域：</span>${f.peak||'-'}</div>
              <div><span class="font-bold">兵力：</span>${f.army||'-'}</div>
            </div>
            <p class="text-sm mb-3">${f.desc||''}</p>
            <div class="flex flex-wrap gap-1">${(f.members||[]).map(n=>`<span class="entity-tag text-xs">${n}</span>`).join('')}</div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }

  function renderPlaces(el){
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">地理志</h1>
      <p class="mb-4 text-sm text-[#8b6914]">共收录三国时期重要地理据点 ${(data.places||[]).length} 处，含都城、州郡、关隘、战场、古迹。</p>
      <table>
        <thead><tr><th>名称</th><th>等级</th><th>今地</th><th>坐标</th></tr></thead>
        <tbody>
          ${(data.places||[]).map(p=>`
            <tr>
              <td class="font-bold">${p.name}</td>
              <td>${p.level||'-'}</td>
              <td>${p.modernLocation||p.modernName||'-'}</td>
              <td>${(p.coord&&p.coord.length)?p.coord.join(','):'-'}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  }

  function renderBattles(el){
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">战役录</h1>
      <p class="mb-4 text-sm text-[#8b6914]">共收录三国时期经典战役 ${(data.battles||[]).length} 场，从黄巾起义到三分归一统。</p>
      <div class="space-y-3">
        ${(data.battles||[]).map(b=>{
          const places = (b.placeIds||[]).map(pid=>(data.places||[]).find(p=>p.id===pid)?.name).filter(n=>n).join('、');
          const status = b.historicalStatus || 'embellished';
          return `
          <div class="ancient-border p-4 rounded">
            <div class="flex justify-between items-center mb-2">
              <h3 class="text-lg font-bold text-[#8b0000]">${b.name}</h3>
              <span class="text-sm text-[#8b6914]">公元 ${b.year||'?'} 年</span>
            </div>
            <div class="text-sm mb-2"><span class="font-bold">地点：</span>${places||'-'}</div>
            <div class="flex justify-between items-center">
              <div><span class="font-bold">结果：</span>${b.result||'-'}</div>
              ${virtualBadge(status)}
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }

  function renderEvents(el){
    const list = eventsData.slice().sort((a,b)=>a.year-b.year);
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">事件谱</h1>
      <p class="text-sm text-[#8b6914] mb-4">共 ${list.length} 件大事，自黄巾起义至三国归晋，按年份排列。虚实徽章统一标注史实状态。</p>
      <div class="flex flex-wrap gap-2 mb-4 text-sm">
        <button class="btn btn-sm" onclick="appFilterEvents('')">全部</button>
        ${[...new Set(list.map(e=>e.type).filter(Boolean))].map(t=>`<button class="btn btn-sm" onclick="appFilterEvents('${t}')">${t}</button>`).join('')}
      </div>
      <div class="relative border-l-2 border-[#c9b896] ml-3 pl-6 space-y-4" id="event-list">
        ${list.map(e=>{
          const status = e.historicalStatus || (e.virtual?'fictional':'embellished');
          return `
          <div class="event-item" data-type="${e.type||''}">
            <div class="flex items-baseline gap-3 flex-wrap">
              <span class="text-[#8b0000] font-bold">${e.year}年</span>
              <span class="font-bold text-lg">${e.name}</span>
              <span class="text-xs text-[#8b6914]">第${e.chapter||'?'}回 · ${e.place||''}</span>
              ${virtualBadge(status)}
            </div>
            <p class="text-sm mt-1">${e.desc||''}</p>
            <p class="text-xs text-[#9a7050] mt-1">出處：${e.source || `毛宗崗評本第${e.chapter||'?'}回`}</p>
            <div class="flex flex-wrap gap-1 mt-1">${(e.persons||[]).map(n=>`<span class="entity-tag text-xs">${n}</span>`).join('')}</div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
    global.appFilterEvents = function(type){
      document.querySelectorAll('.event-item').forEach(x=>x.style.display=(!type||x.dataset.type===type)?'':'none');
    };
  }

  function renderStratagems(el){
    const list = stratagems.slice();
    const types = [...new Set(list.map(s=>s.type||'其他'))];
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">计谋谱</h1>
      <p class="text-sm text-[#8b6914] mb-4">共 ${list.length} 条计谋，涵盖三十六计与三国经典权谋。</p>
      <div class="flex flex-wrap gap-2 mb-4 text-sm">
        <button class="btn btn-sm" onclick="appFilterStrat('')">全部</button>
        ${types.map(t=>`<button class="btn btn-sm" onclick="appFilterStrat('${t}')">${t}</button>`).join('')}
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4" id="strat-list">
        ${list.map(s=>`
          <div class="ancient-border p-4 rounded strat-item" data-type="${s.type||'其他'}">
            <div class="flex items-baseline justify-between mb-1">
              <h3 class="font-bold text-[#8b0000] text-lg">${s.name}</h3>
              <span class="text-xs text-[#8b6914]">${s.chapter?('第'+s.chapter+'回'):''}</span>
            </div>
            <p class="text-sm mb-1"><span class="font-bold">使用者：</span>${s.user||'—'}</p>
            ${s.target?`<p class="text-sm mb-1"><span class="font-bold">对象：</span>${s.target}</p>`:''}
            <p class="text-sm">${s.description||s.desc||''}</p>
            ${s.outcome?`<p class="text-xs text-[#8b6914] mt-1">结果：${s.outcome}</p>`:''}
          </div>`).join('')}
      </div>
    </div>`;
    global.appFilterStrat = function(type){ document.querySelectorAll('.strat-item').forEach(x=>x.style.display=(!type||x.dataset.type===type)?'':'none'); };
  }

  function renderArtifacts(el){
    const list = artifactsData;
    const types = [...new Set(list.map(a=>a.type))];
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">器物谱</h1>
      <p class="text-sm text-[#8b6914] mb-4">共 ${list.length} 件兵器、坐骑、印玺、器械与文书。部分为演义虚构或文学夸张。</p>
      <div class="flex flex-wrap gap-2 mb-4 text-sm">
        <button class="btn btn-sm" onclick="appFilterArtifact('')">全部</button>
        ${types.map(t=>`<button class="btn btn-sm" onclick="appFilterArtifact('${t}')">${t}</button>`).join('')}
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="artifact-list">
        ${list.map(a=>`
          <div class="ancient-border p-4 rounded artifact-item" data-type="${a.type}">
            <div class="flex items-baseline justify-between mb-1">
              <h3 class="font-bold text-[#8b0000] text-lg">${a.name}</h3>
              ${virtualBadge(a.virtual?'fictional':'fact')}
            </div>
            <p class="text-sm mb-1"><span class="font-bold">持有者：</span>${a.owner||'-'}${a.chapter?` · 第${a.chapter}回`:''}</p>
            <p class="text-sm">${a.desc||a.description||''}</p>
          </div>`).join('')}
      </div>
    </div>`;
    global.appFilterArtifact = function(type){ document.querySelectorAll('.artifact-item').forEach(x=>x.style.display=(!type||x.dataset.type===type)?'':'none'); };
  }

  function renderPoems(el){
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">诗词钞</h1>
      <p class="text-sm text-[#8b6914] mb-4">共 ${poems.length} 篇：卷首词、乐府、唐诗、表文、家训。</p>
      <div class="space-y-4">
        ${poems.map(p=>`
          <div class="ancient-border p-5 rounded ancient-text">
            <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 class="font-bold text-[#8b0000] text-lg">${p.title} <span class="text-sm font-normal">—— ${p.author}</span></h3>
              <span class="text-xs text-[#8b6914]">${p.type||''}${p.chapter?` · 第${p.chapter}回`:''}</span>
            </div>
            <pre>${p.content}</pre>
            ${p.note?`<p class="text-xs text-[#8b6914] mt-2">${p.note}</p>`:''}
          </div>`).join('')}
      </div>
    </div>`;
  }

  function renderVersions(el){
    const inLib = editionsExtra.filter(e=>e.status==='已入库'||e.status==='部分');
    const gaps = editionsExtra.filter(e=>e.status.startsWith('缺口'));
    const annEditions = ANN && ANN.editionAssertions ? ANN.editionAssertions : [];
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">版本谱</h1>
      <p class="mb-4 text-sm text-[#8b6914]">《三国演义》版本分"演义系统""志传系统""评本/汇评"三支。下表同时收录公版结论、名家结论与评注挂接情况。</p>
      <div class="grid grid-cols-3 gap-3 mb-5 text-center text-sm">
        <div class="ancient-border p-3 rounded"><div class="text-2xl font-bold text-[#8b0000]">${inLib.length}</div>已入库</div>
        <div class="ancient-border p-3 rounded"><div class="text-2xl font-bold text-[#8b0000]">${gaps.length}</div>缺口·仅影印</div>
        <div class="ancient-border p-3 rounded"><div class="text-2xl font-bold text-[#8b0000]">${annEditions.length}</div>版本公版结论</div>
      </div>

      <div class="space-y-3 mb-6">
        ${editionsExtra.map(ed=>{
          const ann = annEditions.find(a=>a.name===ed.name);
          return `
          <div class="ancient-border p-4 rounded" style="border-left:5px solid ${ed.status.startsWith('缺口')?'#b0a08a':ed.status==='部分'?'#b08d57':'#2f6b4f'}">
            <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <h3 class="text-lg font-bold text-[#8b0000]">${ed.name}</h3>
              <span class="text-xs px-2 py-0.5 rounded ${ed.status.startsWith('缺口')?'bg-[#eee7d8] text-[#6b5a3f]':ed.status==='部分'?'bg-[#fff3e0] text-[#a05a00]':'bg-[#e6f7e6] text-[#006400]'}">${ed.status}</span>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm my-2">
              <div><span class="font-bold">年代：</span>${ed.era}</div>
              <div><span class="font-bold">系统：</span>${ed.system}</div>
              <div><span class="font-bold">规模：</span>${ed.units}</div>
              <div><span class="font-bold">文本：</span>${ed.file?`<a class="underline" href="corpus.html">站内阅读</a>`:'—'}</div>
            </div>
            <p class="text-sm">${ed.note}</p>
            ${ann?`
              <div class="mt-3 pt-3 border-t border-dashed border-[#c9b896] text-sm">
                ${ann.consensus?.length?`<div class="text-[#006400] font-bold">公版结论</div>${ann.consensus.map(c=>`<div class="pl-3">· ${c.text} <span class="text-[#8b6914] text-xs">（${ANN.sources?.find(s=>s.id===c.source)?.work||c.source}）</span></div>`).join('')}`:''}
                ${ann.criticViews?.length?`<div class="text-[#8b0000] font-bold mt-2">名家结论</div>${ann.criticViews.map(c=>`<div class="pl-3">· ${c.text}</div>`).join('')}`:''}
                ${ann.commentary?.available?`<div class="text-[#8b4513] mt-2">✓ ${ann.commentary.chars} 字评注已挂接</div>`:''}
              </div>`:''}
          </div>`;
        }).join('')}
      </div>

      <div class="ancient-border p-4 rounded">
        <h3 class="font-bold text-[#8b0000] mb-2">版本演化脉络</h3>
        <p class="text-sm leading-relaxed">元《三国志平话》 → 明嘉靖壬午本（1522，现存最早完整刊本）→ 周曰校、余象斗、黄正甫等志传/演义刻本 → 李卓吾评本（合并为 120 回）→ 钟伯敬、笠翁评本 → 毛宗岗评本（1679，通行定本）→ 现代整理本。志传系统保留关索故事等早期民间传说。</p>
        <div class="mt-3 text-sm space-y-1">
          <p><span class="font-bold text-[#8b0000]">章学诚《丙辰札记》</span>："三国演义为演义之祖，七分实事，三分虚构。"</p>
          <p><span class="font-bold text-[#8b0000]">胡适《三国志演义序》</span>："毛宗岗是有胆力的改作家。"</p>
          <p><span class="font-bold text-[#8b0000]">郑振铎</span>：演义系统（240 则）与志传系统（多存关索故事）为两大源流。</p>
        </div>
      </div>
    </div>`;
  }

  /* ======================== 多版本对照（Task 8 · AC） ========================
     同回并排对照最多 4 个版本：回次选择 + 版本多选（checkbox≤4） + 繁/简切换 +
     CSS grid 并排。每列按 VERSION_ONTOLOGY 切分并映射到毛本回。 */
  const COMPARE_DEFAULT_IDS = ['mao','jiajing-ws','huiping','huang'];
  let compareState = { ids: COMPARE_DEFAULT_IDS.slice(), lang: 'traditional' };
  function renderMultiCompare(el){
    const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
    const vrows = buildVersionRows().filter(r => TEXT_STATUS_READABLE.includes(r.status));
    // 可对照版本 = 有 VERSION_ONTOLOGY 配置（毛本走 CHAPTER_TEXT）
    const selectable = vrows.filter(r => r.id === 'mao' || (VONT && VONT.editions && VONT.editions[r.id]));
    el.innerHTML = `
    <div class="max-w-7xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">多版本对照</h1>
      <p class="mb-4 text-sm text-[#8b6914]">同回并排对照最多 4 个版本；映射以毛本 120 回为枢纽，嘉靖系每回 2 则、志传系按则目近似对应。可切换繁/简。</p>
      <div class="ancient-border p-4 rounded mb-4">
        <div class="flex flex-wrap gap-3 items-center mb-3">
          <label class="text-sm font-bold">回次：<input id="mc-unit" type="number" min="1" max="120" value="${currentChapter||1}" style="width:70px;border:1px solid #c9b896;border-radius:4px;padding:3px 8px"></label>
          <button class="btn btn-sm" onclick="appMcRun()">对照</button>
          <div class="flex gap-2 items-center text-sm">
            <span class="font-bold">语体：</span>
            <button class="btn btn-sm ${compareState.lang==='traditional'?'active':''}" onclick="appMcLang('traditional')">繁体</button>
            <button class="btn btn-sm ${compareState.lang==='simplified'?'active':''}" onclick="appMcLang('simplified')">简体</button>
          </div>
        </div>
        <div class="text-sm mb-1 font-bold text-[#8b0000]">选择版本（最多 4 个）：</div>
        <div class="flex flex-wrap gap-2 text-sm" id="mc-picks">
          ${selectable.map(r=>`
            <label class="flex items-center gap-1 mc-pick-label" data-id="${esc(r.id)}">
              <input type="checkbox" class="mc-pick" value="${esc(r.id)}" ${compareState.ids.includes(r.id)?'checked':''} ${compareState.ids.length>=4 && !compareState.ids.includes(r.id)?'disabled':''}>
              ${esc(r.title)}
            </label>`).join('')}
        </div>
      </div>
      <div id="mc-result"><div class="empty-state">请选择版本与回次后点击「对照」。</div></div>
    </div>`;
    // 版本勾选事件（受 ≤4 约束）
    el.querySelectorAll('.mc-pick').forEach(cb => {
      cb.addEventListener('change', () => {
        const checked = Array.from(el.querySelectorAll('.mc-pick:checked')).map(x => x.value);
        if(cb.checked && checked.length > 4){
          cb.checked = false;
          alert('最多同时对照 4 个版本。');
        }
        // 未勾选时重新启用所有被禁用的（只要未达上限）
        const cur = Array.from(el.querySelectorAll('.mc-pick:checked')).map(x => x.value);
        compareState.ids = cur;
        el.querySelectorAll('.mc-pick').forEach(x => x.disabled = cur.length >= 4 && !x.checked);
        if(global.appMcRun) global.appMcRun();
      });
    });
    setTimeout(()=>{ if(global.appMcRun) global.appMcRun(); }, 0);
  }
  global.appMcLang = function(m){
    if(m === 'traditional' || m === 'simplified'){
      compareState.lang = m;
      // 只更新按钮态并重跑，不重建视图（保留回次输入）
      const btns = document.querySelectorAll('button[onclick^="appMcLang"]');
      btns.forEach(b => b.classList.toggle('active', (b.getAttribute('onclick')||'').indexOf("'"+m+"'") >= 0));
      if(global.appMcRun) global.appMcRun();
    }
  };
  global.appMcRun = async function(){
    const result = document.getElementById('mc-result');
    if(!result) return;
    const unitEl = document.getElementById('mc-unit');
    let unit = parseInt(unitEl ? unitEl.value : '1', 10);
    if(!unit || unit < 1 || unit > 120){ unit = Math.max(1, Math.min(120, currentChapter || 1)); if(unitEl) unitEl.value = unit; }
    const checked = Array.from(document.querySelectorAll('.mc-pick:checked')).map(x => x.value);
    if(!checked.length){ result.innerHTML = '<div class="empty-state">请至少勾选 1 个版本。</div>'; return; }
    result.innerHTML = '<div class="text-sm text-[#8b6914]">正在载入对照文本……</div>';
    const VONT = (typeof VERSION_ONTOLOGY !== 'undefined' && VERSION_ONTOLOGY) ? VERSION_ONTOLOGY : null;
    const CH_TXT = (typeof CHAPTER_TEXT !== 'undefined') ? CHAPTER_TEXT : null;
    const cols = [];
    for(const id of checked){
      let title = '';
      const vrow = buildVersionRows().find(v => v.id === id);
      title = vrow ? vrow.title : id;
      const meta = (VONT && VONT.editions) ? VONT.editions[id] : null;
      cols.push({ id, title, meta });
    }
    const results = await Promise.all(cols.map(async col => {
      let paras = [];
      let unitLabel = '';
      if(col.id === 'mao'){
        const t = (CH_TXT && CH_TXT[unit]) ? CH_TXT[unit] : null;
        paras = t ? t.text.split(/\n+/).map(s => s.trim()).filter(Boolean) : [];
        unitLabel = '第' + unit + '回 ' + ((CH_TXT && CH_TXT[unit] && CH_TXT[unit].title) || '');
      } else if(col.meta){
        const units = await getEditionUnits(col.meta.file, col.meta);
        const ns = computeUnitNsForChapter(col.meta, unit);
        const picked = (ns||[]).map(n => units.find(u => u.n === n)).filter(Boolean);
        paras = picked.reduce((acc, z) => acc.concat(z.paras || []), []);
        unitLabel = picked.map(z => (z.volume ? z.volume + ' · ' : '') + z.title).join('；') || (ns ? '第' + ns.join('、') + '单元' : '');
      }
      const lang = compareState.lang;
      return { ...col, paras: paras.map(p => lang === 'simplified' ? simpleT2S(p) : p), unitLabel };
    }));
    result.innerHTML = `
      <div class="mc-grid">
        ${results.map(c => `
          <div class="mc-col ancient-border">
            <div class="mc-head"><strong>${esc(c.title)}</strong><div class="text-xs text-[#8b6914]">${esc(c.unitLabel)}</div></div>
            <div class="mc-text">${c.paras.length ? c.paras.map(p => `<p>${esc(p)}</p>`).join('') : '<div class="text-sm text-[#a33]">该版本无此回对应单元（可能为残本缺卷）。</div>'}</div>
          </div>`).join('')}
      </div>
      <style>
        .mc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
        .mc-col{border:1px solid #c9b896;border-radius:6px;overflow:hidden;background:#fffdf8}
        .mc-head{background:#f5ecd8;font-weight:bold;color:#8b0000;padding:6px 10px;font-size:13px;border-bottom:1px solid #c9b896}
        .mc-text{padding:10px;max-height:600px;overflow:auto;font-size:14px;line-height:1.9}
        .mc-text p{margin:0 0 8px;text-indent:2em}
        @media(max-width:800px){.mc-grid{grid-template-columns:1fr}}
      </style>`;
  }

  function renderVariants(el){
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">异文对勘</h1>
      <p class="mb-4 text-sm text-[#8b6914]">共 ${variants.length} 组毛本与嘉靖本代表性异文；下方可粘贴任意两段文本做 LCS 对勘。</p>
      <div class="ancient-border p-4 rounded mb-6">
        <h3 class="font-bold text-[#8b0000] mb-2">版本异文对照 · 两版本同一叙事单元并列</h3>
        <style>
          .cmp-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
          .cmp-row select,.cmp-row input{border:1px solid #c9b896;border-radius:4px;padding:4px 8px;font-size:13px;background:#fffdf8}
          .cmp-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
          .cmp-col{border:1px solid #c9b896;border-radius:6px;overflow:hidden;background:#fffdf8}
          .cmp-head{background:#f5ecd8;font-weight:bold;color:#8b0000;padding:6px 10px;font-size:13px;border-bottom:1px solid #c9b896}
          .cmp-text{padding:10px;max-height:560px;overflow:auto;font-size:14px;line-height:1.9}
          .d-del{background:#f8d7da;color:#7c1c1c}
          .d-ins{background:#d6f0dc;color:#175c2c}
          .d-chg{background:#fde9c9;color:#7a4a00}
          .cmp-empty{padding:14px;color:#8b6914;font-size:13px;background:#faf6ec}
          .cmp-warn{background:#fff3e0;border:1px solid #e0b070;color:#a05a00;font-size:12.5px;padding:6px 10px;border-radius:4px;margin-bottom:8px}
          @media(max-width:800px){.cmp-cols{grid-template-columns:1fr}}
        </style>
        <div class="cmp-row">
          <label class="text-sm">甲本：<select id="cmp-a" onchange="appCmpRun()">${cmpOptions('mao')}</select></label>
          <label class="text-sm">乙本：<select id="cmp-b" onchange="appCmpRun()">${cmpOptions('jiajing')}</select></label>
          <label class="text-sm">叙事单元（毛本回次）：<input id="cmp-unit" type="number" min="1" max="120" value="${currentChapter||1}" style="width:76px"></label>
          <button class="btn btn-sm" onclick="appCmpRun()">开始对照</button>
        </div>
        <div class="text-xs text-[#8b6914] mb-2">对齐依据：以毛本 120 回为叙事单元枢纽——回目系统（七家汇评/李卓吾/鍾伯敬/笠翁）按回次对齐；嘉靖系 240 则经 jiajingId 对齐；志传系 180/245 则（黄正甫/朱鼎臣/鄭少垣/熊清波/周曰校）按则目题名匹配；对不齐者如实说明，不作强配。图例：<span class="d-del">红＝甲本独有（删除）</span> <span class="d-ins">绿＝乙本独有（新增）</span> <span class="d-chg">橙＝改写对应</span>。</div>
        <div id="cmp-result"><div class="cmp-empty">请选择版本与叙事单元后点击「开始对照」，切换版本/单元会自动重算。</div></div>
      </div>
      <div class="space-y-5">
        ${variants.map(v=>`
          <div class="ancient-border p-4 rounded">
            <h3 class="font-bold text-[#8b0000] mb-2">第${v.chapter}回 · ${v.item}</h3>
            <div class="mb-2 p-3 bg-[#fff5f5] rounded">
              <div class="text-sm font-bold text-[#8b0000] mb-1">【毛宗岗本】</div>
              <div>${v.mao}</div>
            </div>
            <div class="mb-2 p-3 bg-[#f5fff5] rounded">
              <div class="text-sm font-bold text-[#006400] mb-1">【嘉靖壬午本】</div>
              <div>${v.jiajing}</div>
            </div>
            <div class="comment-text text-sm">【考证】${v.note}</div>
          </div>`).join('')}
      </div>
      <div class="ancient-border p-4 rounded mt-6">
        <h3 class="font-bold text-[#8b0000] mb-2">自助对勘（LCS）</h3>
        <p class="text-sm mb-2">粘贴两段文本，自动进行最长公共子序列比对：</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <textarea id="textA" class="w-full border border-[#c9b896] rounded p-2 h-24 text-sm" placeholder="毛本段落"></textarea>
          <textarea id="textB" class="w-full border border-[#c9b896] rounded p-2 h-24 text-sm" placeholder="嘉靖本段落"></textarea>
        </div>
        <button class="btn" onclick="appLcsDiff()">开始对勘</button>
        <div id="diff-result" class="mt-4 p-3 bg-[#f5f0e6] rounded hidden"></div>
      </div>
      <div class="ancient-border p-4 rounded mt-4 text-sm">
        <p class="font-bold text-[#8b0000] mb-1">在线对读</p>
        <p>可前往 <a class="underline" href="corpus.html#ed=mao&c=1">多版本语料库</a> 切换毛本、嘉靖本、七家汇评本与黄正甫本，按回对照阅读。</p>
      </div>
    </div>`;
    setTimeout(()=>{ if(global.appCmpRun) global.appCmpRun(); }, 0);
  }

  /* ======================== 版本异文对照（Task 6 · AC10） ========================
     双版本同一叙事单元并列对照：字符级 LCS diff（公共前后缀剪裁 + 公共子串锚定分段 +
     段内 LCS DP，自实现、不引库），新增/删除/改写三色高亮。单元对齐以毛本 120 回为枢纽：
     回目系统（七家汇评/李卓吾/鍾伯敬/笠翁）按回次对齐；嘉靖系 240 则经 jiajingId 对齐；
     志传系 180/245 则（黄正甫/朱鼎臣/鄭少垣/熊清波/周曰校）按则目题名匹配，对不齐如实说明。 */

  const CMP_PUNCT = {'，':',','、':',','；':';','：':':','？':'?','！':'!','。':'.','．':'.','｡':'.','·':'.','“':'"','”':'"','「':'"','」':'"','『':"'",'』':"'",'‘':"'",'’':"'",'（':'(','）':')','〔':'(','〕':')','【':'[','】':']','《':'<','》':'>','～':'~','—':'-','－':'-','─':'-','…':'…','‥':'…'};
  function cmpT2sChar(ch){ return (global.T2S_MAP && global.T2S_MAP[ch]) || ch; }
  function cmpCnNum(s){
    s = String(s||'').trim().replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
    if(/^\d+$/.test(s)) return parseInt(s, 10);
    const D = {'零':0,'〇':0,'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};
    let n = 0;
    if(s.indexOf('百') >= 0){
      const parts = s.split('百');
      n += (parts[0] ? (D[parts[0]] !== undefined ? D[parts[0]] : 1) : 1) * 100;
      s = parts.slice(1).join('');
    }
    if(s.indexOf('十') >= 0){
      const parts = s.split('十');
      n += (parts[0] ? (D[parts[0]] !== undefined ? D[parts[0]] : 1) : 1) * 10;
      s = parts.slice(1).join('');
    }
    if(s) n += (D[s] !== undefined ? D[s] : 0);
    return n;
  }
  function cmpStripHtml(html){
    return String(html||'').replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<[^>]+>/g,'')
      .replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
  }
  function cmpNormTitle(s){
    return String(s||'').split('').map(cmpT2sChar).join('')
      .replace(/[（(]\s*[續续]\s*[)）]/g, '')
      .replace(/[\s　]/g, '')
      .replace(/[：:，,。、《》「」“”‘’（）()·—\-？?！!．.…\[\]【】]/g, '')
      .replace(/[續续]$/, '');
  }
  function cmpLcsRatio(a, b){
    const m = a.length, n = b.length;
    if(!m || !n) return 0;
    const w = n + 1;
    const dp = new Uint16Array((m + 1) * w);
    for(let i = m - 1; i >= 0; i--)
      for(let j = n - 1; j >= 0; j--)
        dp[i*w + j] = a[i] === b[j] ? dp[(i+1)*w + j + 1] + 1 : Math.max(dp[(i+1)*w + j], dp[i*w + j + 1]);
    return 2 * dp[0] / (m + n);
  }

  // —— 语料切分 ——
  const cmpParsed = {};
  function cmpChapters(){ return data.chapters || []; }
  function cmpJiajingRange(unit){
    const ch = cmpChapters()[unit - 1];
    const m = ch && ch.jiajingId && String(ch.jiajingId).match(/(\d+)\s*[-–—]?\s*(\d+)?/);
    if(!m) return null;
    const s = parseInt(m[1], 10);
    return { s: s, e: m[2] ? parseInt(m[2], 10) : s };
  }
  function cmpFileOf(id){
    const corpus = (typeof SANGUO_CORPUS !== 'undefined') ? SANGUO_CORPUS : null;
    const it = corpus && Array.isArray(corpus.items) ? corpus.items.find(x => x.id === id) : null;
    return (it && it.file) || '';
  }
  async function cmpLoadText(fileName){
    const res = await fetch('texts/' + encodeURIComponent(fileName));
    if(!res.ok) throw new Error(fileName + ' HTTP ' + res.status);
    return res.text();
  }
  function cmpSplitByHeading(txt, headRe, def){
    const marks = [];
    let m;
    headRe.lastIndex = 0;
    while((m = headRe.exec(txt)))
      marks.push({ num: cmpCnNum(m[1]), title: String(m[2]||'').trim(), body: headRe.lastIndex, start: m.index });
    return marks.map((mk, i) => {
      let body = txt.slice(mk.body, i + 1 < marks.length ? marks[i+1].start : txt.length);
      body = body.replace(/^>.*$/gm, '').replace(/^---+$/gm, '').replace(/\*\*/g, '');
      if(def.stripComment) body = body.replace(def.stripComment, '');
      return { num: mk.num, title: mk.title, text: body.trim() };
    });
  }
  function cmpParseJiajing(txt){
    const lines = txt.split('\n');
    let b0 = 0;
    for(let i = 0; i < lines.length; i++) if(lines[i].trim() === '祭天地桃园结义') b0 = i;
    const junk = /钱氏藏书|白酒|黄金|钱建文|制作|目录页|PIXTEL|上一页|后记|QQ/;
    const cands = [];
    for(let i = 16; i < b0; i++){
      const l = lines[i], s = l.trim();
      if(s && l[0] !== ' ' && l[0] !== '　' && s.length <= 24 && s.indexOf('卷之') !== 0 && !junk.test(s)) cands.push(s);
    }
    const hits = [];
    let pos = b0;
    for(let k = 0; k < cands.length && hits.length < 240; k++){
      const title = cands[k];
      let j = pos;
      while(j < lines.length){
        const s = lines[j].trim();
        if(s === title || s.indexOf(title) === 0) break;
        j++;
      }
      if(j >= lines.length) continue;
      hits.push({ title: title, line: j });
      pos = j + 1;
    }
    return hits.map((h, k) => ({
      num: k + 1,
      title: h.title,
      text: lines.slice(h.line + 1, k + 1 < hits.length ? hits[k+1].line : lines.length).join('\n').trim()
    }));
  }
  function cmpParseHuang(txt){
    const lines = txt.split('\n');
    const marks = [];
    const re = /^[　 ]*●(.*)$/;
    for(let i = 0; i < lines.length; i++){
      const m = lines[i].match(re);
      if(m) marks.push({ title: m[1].trim(), line: i });
    }
    return marks.map((h, k) => ({
      num: k + 1,
      title: h.title,
      text: lines.slice(h.line + 1, k + 1 < marks.length ? marks[k+1].line : lines.length).join('\n').trim()
    }));
  }
  function cmpParseMao(){
    const CH = (typeof CHAPTER_TEXT !== 'undefined') ? CHAPTER_TEXT : (global.CHAPTER_TEXT || {});
    const units = [];
    for(let n = 1; n <= 120; n++){
      const t = CH[n];
      units.push({ num: n, title: (t && t.title) || '', text: t ? cmpStripHtml(t.text).trim() : '' });
    }
    return units;
  }

  const CMP_DEFS = {
    '毛宗岗评本.txt':              { kind:'mao', ocr:false },
    '嘉靖壬午本.txt':              { kind:'jiajing', ocr:false },
    '嘉靖壬午本_维基文库转录.txt':  { kind:'jiajingWs', ocr:false, headRe:/^### 第([一二三四五六七八九十百零]+)回[　 ]*(.*)$/gm },
    '七家汇评本.txt':              { kind:'hui120', ocr:false, headRe:/^第([一二三四五六七八九十百零]+)回[　 ]+(.*)$/gm, stripComment:/【[^】]*】/g },
    '李卓吾評本_OCR.txt':          { kind:'hui120', ocr:true, headRe:/^### 第([0-9０-９一二三四五六七八九十百零]+)回[　 ]*(.*)$/gm },
    '鍾伯敬評本_OCR.txt':          { kind:'hui120', ocr:true, headRe:/^### 第([0-9０-９一二三四五六七八九十百零]+)回[　 ]*(.*)$/gm },
    '笠翁評閱本_OCR.txt':          { kind:'hui120', ocr:true, headRe:/^### 第([0-9０-９一二三四五六七八九十百零]+)回[　 ]*(.*)$/gm },
    '黄正甫本.txt':                { kind:'zeTitle', ocr:false, parse:'huang' },
    '朱鼎臣刊本_OCR.txt':          { kind:'zeTitle', ocr:true, headRe:/^### 第([0-9０-９一二三四五六七八九十百零]+)則[　 ]*(.*)$/gm },
    '鄭少垣刊本_OCR.txt':          { kind:'zeTitle', ocr:true, headRe:/^### 第([一二三四五六七八九十百零]+)則[　 ]*(.*)$/gm },
    '熊清波藜光堂本_OCR.txt':      { kind:'zeTitle', ocr:true, headRe:/^### 第([0-9０-９一二三四五六七八九十百零]+)則[　 ]*(.*)$/gm },
    '周曰校刊本_OCR.txt':          { kind:'zeTitle', ocr:true, headRe:/^=== 第([一二三四五六七八九十百零]+)則：?(.*?) ===$/gm }
  };

  async function cmpGetParsed(fileName){
    if(cmpParsed[fileName]) return cmpParsed[fileName];
    const def = CMP_DEFS[fileName];
    if(!def) return null;
    let units;
    if(def.kind === 'mao') units = cmpParseMao();
    else {
      const raw = await cmpLoadText(fileName);
      if(def.kind === 'jiajing') units = cmpParseJiajing(raw);
      else if(def.parse === 'huang') units = cmpParseHuang(raw);
      else units = cmpSplitByHeading(raw, def.headRe, def);
    }
    const byTitle = new Map();
    units.forEach((u, idx) => {
      const key = cmpNormTitle(u.title);
      if(!key) return;
      if(!byTitle.has(key)) byTitle.set(key, []);
      byTitle.get(key).push(idx);
    });
    cmpParsed[fileName] = { units: units, byTitle: byTitle };
    return cmpParsed[fileName];
  }
  function cmpMatchTitle(parsed, title){
    const key = cmpNormTitle(title);
    if(!key) return [];
    if(parsed.byTitle.has(key)) return parsed.byTitle.get(key);
    let best = -1, bestScore = 0;
    parsed.units.forEach((u, i) => {
      const s = cmpLcsRatio(key, cmpNormTitle(u.title));
      if(s > bestScore){ bestScore = s; best = i; }
    });
    return bestScore >= 0.6 ? [best] : [];
  }

  async function cmpUnitText(fileName, unit){
    const def = CMP_DEFS[fileName];
    if(!def) return { reason: '该版本未提供可按叙事单元切分的对读文本（仅版本说明/影印件或非演义分回系统），与毛本 120 回叙事单元对不齐，暂不作对照。' };
    const parsed = await cmpGetParsed(fileName);
    if(!parsed || !parsed.units.length) return { reason: '该版本文本未能按单元切分，暂不作对照。' };
    const range = cmpJiajingRange(unit);
    if(def.kind === 'mao' || def.kind === 'hui120'){
      const u = parsed.units.find(x => x.num === unit);
      if(!u || !u.text) return { reason: '该单元暂无对照文本（文本未覆盖第 ' + unit + ' 回）。' };
      return {
        text: u.text,
        alignNote: def.kind === 'mao'
          ? '毛本第 ' + unit + ' 回（叙事单元基准）'
          : '按回次对齐：毛本第 ' + unit + ' 回 ↔ 本版第 ' + unit + ' 回'
      };
    }
    if(!range) return { reason: '毛本第 ' + unit + ' 回缺少 jiajingId 则目对齐数据，无法定位该单元。' };
    if(def.kind === 'jiajing' || def.kind === 'jiajingWs'){
      const parts = [];
      for(let z = range.s; z <= range.e; z++){
        const u = parsed.units.find(x => x.num === z);
        if(u && u.text) parts.push(u.text);
      }
      if(!parts.length) return { reason: '该单元暂无对照文本（未获得第 ' + range.s + '–' + range.e + ' 则文本）。' };
      return { text: parts.join('\n'), alignNote: '据 jiajingId：毛本第 ' + unit + ' 回 ↔ 嘉靖本第 ' + range.s + '–' + range.e + ' 则' };
    }
    // zeTitle：志传系 180/245 则，按则目题名匹配
    const jt = await cmpGetParsed('嘉靖壬午本.txt');
    const matched = [];
    const miss = [];
    for(let z = range.s; z <= range.e; z++){
      const ju = jt.units.find(x => x.num === z);
      if(!ju){ miss.push('则' + z); continue; }
      const idxs = cmpMatchTitle(parsed, ju.title);
      if(!idxs.length){ miss.push(ju.title); continue; }
      idxs.forEach(i => { const u = parsed.units[i]; if(u && u.text) matched.push(u.text); });
    }
    if(!matched.length)
      return { reason: '该单元暂无对照文本：' + (miss.length ? '则目「' + esc(miss.join('、')) + '」在本版未匹配到对应分则。' : '') + '（志传系统分则与嘉靖本则目对不齐时以对不齐论，不作强配）' };
    return {
      text: matched.join('\n'),
      alignNote: '据嘉靖本则目题名匹配（志传系分则）：毛本第 ' + unit + ' 回 ↔ 嘉靖本第 ' + range.s + '–' + range.e + ' 则 ↔ 本版 ' + matched.length + ' 则'
        + (miss.length ? '（未匹配：' + miss.join('、') + '）' : '')
    };
  }

  // —— 字符级 LCS diff ——
  function cmpKeyEntries(text){
    const entries = [];
    for(const ch of String(text||'')){
      if(ch === '\n' || ch === '\r'){ if(entries.length) entries[entries.length-1].brAfter = true; continue; }
      if(/\s/.test(ch) || ch === '　') continue;
      const k = cmpT2sChar(ch);
      entries.push({ k: CMP_PUNCT[k] || k, ch: ch });
    }
    return entries;
  }
  function cmpLcsOps(ak, bk){
    const m = ak.length, n = bk.length, w = n + 1;
    const dp = new Uint16Array((m + 1) * w);
    for(let i = m - 1; i >= 0; i--)
      for(let j = n - 1; j >= 0; j--)
        dp[i*w + j] = ak[i].k === bk[j].k ? dp[(i+1)*w + j + 1] + 1 : Math.max(dp[(i+1)*w + j], dp[i*w + j + 1]);
    const ops = [];
    const push = (t, i0, i1, j0, j1) => {
      const last = ops[ops.length - 1];
      if(last && last[0] === t){ last[2] = i1; last[4] = j1; }
      else ops.push([t, i0, i1, j0, j1]);
    };
    let i = 0, j = 0;
    while(i < m && j < n){
      if(ak[i].k === bk[j].k){ push('eq', i, i+1, j, j+1); i++; j++; }
      else if(dp[(i+1)*w + j] >= dp[i*w + j + 1]){ push('del', i, i+1, j, j); i++; }
      else { push('ins', i, i, j, j+1); j++; }
    }
    if(i < m) push('del', i, m, j, j);
    if(j < n) push('ins', i, i, j, n);
    return ops;
  }
  function cmpOpsToSegs(ops, a, b){
    const segs = [];
    for(const op of ops){
      const t = op[0], sa = a.slice(op[1], op[2]), sb = b.slice(op[3], op[4]);
      const last = segs[segs.length - 1];
      if(t === 'eq') segs.push({ type:'eq', a: sa, b: sb });
      else if(t === 'del'){
        if(last && last.type === 'ins'){ last.type = 'chg'; last.a = sa; }
        else segs.push({ type:'del', a: sa, b: [] });
      } else {
        if(last && last.type === 'del'){ last.type = 'chg'; last.b = sb; }
        else segs.push({ type:'ins', a: [], b: sb });
      }
    }
    return segs;
  }
  function cmpFindAnchors(a, b){
    const astr = a.map(e => e.k).join(''), bstr = b.map(e => e.k).join('');
    // 多档锚点窗口：两版异文措辞常隔数字即异，先取 10 字锚，找不到再退 6 字、4 字密探针
    for(const cfg of [[10, 30], [6, 150], [4, 300]]){
      const WIN = cfg[0];
      const step = Math.max(1, Math.floor(a.length / cfg[1]));
      const anchors = [];
      let lastA = 0, lastB = 0;
      for(let i = 0; i + WIN <= a.length; i += step){
        if(i < lastA) continue;
        const j = bstr.indexOf(astr.substr(i, WIN), lastB);
        if(j < 0) continue;
        let len = WIN;
        while(i + len < a.length && j + len < b.length && a[i+len].k === b[j+len].k) len++;
        if(j >= lastB){ anchors.push([i, j, len]); lastA = i + len; lastB = j + len; }
      }
      if(anchors.length) return anchors;
    }
    return [];
  }
  function cmpDiffMid(a, b, depth){
    if(!a.length && !b.length) return [];
    if(!a.length) return [{ type:'ins', a: [], b: b }];
    if(!b.length) return [{ type:'del', a: a, b: [] }];
    if(a.length * b.length <= 1500000) return cmpOpsToSegs(cmpLcsOps(a, b), a, b);
    if(depth > 3) return [{ type:'chg', a: a, b: b }];
    const anchors = cmpFindAnchors(a, b);
    if(!anchors.length) return [{ type:'chg', a: a, b: b }];
    const out = [];
    let ia = 0, ib = 0;
    for(const an of anchors){
      out.push.apply(out, cmpDiffMid(a.slice(ia, an[0]), b.slice(ib, an[1]), depth + 1));
      out.push({ type:'eq', a: a.slice(an[0], an[0] + an[2]), b: b.slice(an[1], an[1] + an[2]) });
      ia = an[0] + an[2]; ib = an[1] + an[2];
    }
    out.push.apply(out, cmpDiffMid(a.slice(ia), b.slice(ib), depth + 1));
    return out;
  }
  function cmpDiffSegs(aText, bText){
    const ak = cmpKeyEntries(aText), bk = cmpKeyEntries(bText);
    const segs = [];
    let p = 0;
    while(p < ak.length && p < bk.length && ak[p].k === bk[p].k) p++;
    let s = 0;
    while(s < ak.length - p && s < bk.length - p && ak[ak.length-1-s].k === bk[bk.length-1-s].k) s++;
    if(p) segs.push({ type:'eq', a: ak.slice(0, p), b: bk.slice(0, p) });
    segs.push.apply(segs, cmpDiffMid(ak.slice(p, ak.length - s), bk.slice(p, bk.length - s), 0));
    if(s) segs.push({ type:'eq', a: ak.slice(ak.length - s), b: bk.slice(bk.length - s) });
    return segs;
  }
  function cmpRenderEntries(entries){
    let out = '';
    for(const e of entries) out += esc(e.ch) + (e.brAfter ? '<br>' : '');
    return out;
  }

  function cmpRowMap(){
    const map = {};
    buildVersionRows().forEach(r => map[r.id] = r);
    return map;
  }
  function cmpOptions(sel){
    return buildVersionRows()
      .filter(r => TEXT_STATUS_READABLE.includes(r.status))
      .map(r => '<option value="' + esc(r.id) + '"' + (r.id === sel ? ' selected' : '') + '>'
        + esc(versionLabel(r)) + '</option>')
      .join('');
  }

  global.appCmpRun = async function(){
    const result = document.getElementById('cmp-result');
    const selA = document.getElementById('cmp-a'), selB = document.getElementById('cmp-b'), unitEl = document.getElementById('cmp-unit');
    if(!result || !selA || !selB || !unitEl) return;
    let unit = parseInt(unitEl.value, 10);
    if(!unit || unit < 1 || unit > 120){ unit = Math.max(1, Math.min(120, currentChapter || 1)); unitEl.value = unit; }
    const rows = cmpRowMap();
    const fileOf = id => cmpFileOf(id);
    result.innerHTML = '<div class="cmp-empty">正在载入对照文本……</div>';
    try{
      const [ra, rb] = await Promise.all([cmpUnitText(fileOf(selA.value), unit), cmpUnitText(fileOf(selB.value), unit)]);
      const chs = cmpChapters();
      const chTitle = chs[unit - 1] ? chs[unit - 1].title : '';
      const range = cmpJiajingRange(unit);
      const unitNote = '叙事单元：毛本第 ' + unit + ' 回「' + esc(chTitle) + '」'
        + (range ? '（jiajingId：嘉靖本第 ' + range.s + '–' + range.e + ' 则）' : '');
      const warn = [];
      if(rows[selA.value] && rows[selA.value].status === 'ocrReadable')
        warn.push('甲本「' + esc(rows[selA.value].title) + '」为未校勘可读文本：逐行录入、未经校勘，未达 97% 验收线，不作对勘底本，仅作参照。');
      if(rows[selB.value] && rows[selB.value].status === 'ocrReadable')
        warn.push('乙本「' + esc(rows[selB.value].title) + '」为未校勘可读文本：逐行录入、未经校勘，未达 97% 验收线，不作对勘底本，仅作参照。');

      function colHtml(side, id, res){
        const row = rows[id] || { title: id, status: '' };
        const head = (side === 'a' ? '甲本' : '乙本') + '：' + esc(row.title)
          + (row.status ? '（' + (TEXT_STATUS_LABEL[row.status] || row.status) + '）' : '')
          + (res.alignNote ? '<div class="text-xs font-normal text-[#8b6914] mt-1">对齐依据：' + esc(res.alignNote) + '</div>' : '');
        let body;
        if(!res.text){
          body = '<div class="cmp-empty"><b>该单元暂无对照文本</b><br>' + (res.reason || '') + '</div>';
        } else {
          body = '<div class="cmp-text" id="cmp-text-' + side + '">' + res.html + '</div>';
        }
        return '<div class="cmp-col"><div class="cmp-head">' + head + '</div>' + body + '</div>';
      }

      let statNote = '';
      ra.html = ''; rb.html = '';
      if(ra.text && rb.text){
        const segs = cmpDiffSegs(ra.text, rb.text);
        let onlyA = 0, onlyB = 0, chgA = 0;
        const htmlA = [], htmlB = [];
        for(const sg of segs){
          const cls = sg.type === 'eq' ? '' : (sg.type === 'del' ? 'd-del' : (sg.type === 'ins' ? 'd-ins' : 'd-chg'));
          if(sg.type !== 'ins') htmlA.push(cls ? '<span class="' + cls + '">' + cmpRenderEntries(sg.a) + '</span>' : cmpRenderEntries(sg.a));
          if(sg.type !== 'del') htmlB.push(cls ? '<span class="' + cls + '">' + cmpRenderEntries(sg.b) + '</span>' : cmpRenderEntries(sg.b));
          if(sg.type === 'del') onlyA += sg.a.length;
          if(sg.type === 'ins') onlyB += sg.b.length;
          if(sg.type === 'chg') chgA += sg.a.length;
        }
        ra.html = htmlA.join('');
        rb.html = htmlB.join('');
        statNote = '<div class="text-xs text-[#8b6914] mt-2">差异统计（字符级 LCS）：甲本独有（乙本删落）' + onlyA + ' 字 · 乙本独有（新增）' + onlyB + ' 字 · 改写对应' + chgA + ' 字。</div>';
      } else if(ra.text){
        ra.html = cmpRenderEntries(cmpKeyEntries(ra.text));
        statNote = '<div class="text-xs text-[#8b6914] mt-2">乙本无该单元文本，未作差异计算。</div>';
      } else if(rb.text){
        rb.html = cmpRenderEntries(cmpKeyEntries(rb.text));
        statNote = '<div class="text-xs text-[#8b6914] mt-2">甲本无该单元文本，未作差异计算。</div>';
      }

      result.innerHTML =
        (warn.length ? '<div class="cmp-warn">' + warn.join('<br>') + '</div>' : '') +
        '<div class="text-sm text-[#5a3a1a] mb-2">' + unitNote + '</div>' +
        '<div class="cmp-cols">' + colHtml('a', selA.value, ra) + colHtml('b', selB.value, rb) + '</div>' +
        statNote;
    }catch(e){
      result.innerHTML = '<div class="cmp-empty">载入失败：' + esc(e.message) + '（请确认经本地 HTTP 服务或线上地址访问本页）</div>';
    }
  };

  function renderComments(el){
    const list = comments.slice();
    const people = [...new Set(list.map(c=>c.commenter))];
    const st = global.SANGUO_STATS;
    const byChapter = st ? st.annotationByChapter(10) : [];
    const byCritic = st ? st.annotationByCritic() : [];
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">评点汇</h1>
      <p class="mb-4 text-sm text-[#8b6914]">共 ${list.length} 条精选批语，另有 ${byCritic.length} 家评注挂接索引（${ANN?.commentaryIndex?.length||0} 条重点回目）。</p>
      <div class="flex flex-wrap gap-2 mb-4 text-sm">
        <button class="btn btn-sm" onclick="appFilterComment('')">全部</button>
        ${people.map(p=>`<button class="btn btn-sm" onclick="appFilterComment('${p}')">${p}</button>`).join('')}
      </div>
      ${st ? `
      <div class="ancient-border p-4 rounded mb-6">
        <h3 class="text-lg font-bold text-[#8b0000] mb-1">评点密度</h3>
        <p class="text-xs text-[#8b6914] mb-3">对评注挂接索引（commentaryIndex）按回目与评点家实时聚合，数字由 SANGUO_STATS 计算。</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${statBarList('按回集中 TOP10', 'commentaryIndex · unit', byChapter.map(x=>({label:'第'+x.unit+'回', value:x.count})))}
          ${statBarList('按评点家分布', 'commentaryIndex · criticId', byCritic.map(x=>({label:x.name, value:x.count})))}
        </div>
      </div>` : ''}
      <div class="space-y-4">
        ${list.map(c=>`
          <div class="ancient-border p-4 rounded comment-item" data-person="${c.commenter}">
            <div class="flex justify-between mb-2">
              <span class="font-bold text-[#8b0000]">【${c.commenter}批】第${c.chapter}回</span>
              <a class="text-xs underline text-[#8b6914]" href="corpus.html#ed=mao&c=${c.chapter}">对读正文 →</a>
            </div>
            <p class="text-[#3a1c00] italic">「${c.text}」</p>
          </div>`).join('')}
      </div>
    </div>`;
    global.appFilterComment = function(p){ document.querySelectorAll('.comment-item').forEach(x=>x.style.display=(!p||x.dataset.person===p)?'':'none'); };
  }

  function renderHistorical(el){
    const list = historicalContrast.slice().sort((a,b)=>a.chapter-b.chapter);
    const statusCounts = { fact:0, embellished:0, transposed:0, fictional:0 };
    list.forEach(h=>{ const s=h.status||statusFromLevel(h.level); if(statusCounts[s]!==undefined) statusCounts[s]++; });
    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">虚实辨</h1>
      <p class="mb-4 text-sm text-[#8b6914]">章学诚《丙辰札记》评《三国演义》"七分实事，三分虚构"。共 ${list.length} 条情节虚实断语，依据《三国志》及裴松之注为正史基准。</p>
      <div class="flex flex-wrap gap-2 mb-4 text-sm">
        ${Object.entries(statusCounts).map(([k,v])=>`<span class="badge ${STATUS_META[k]?.cls||'badge-default'}">${STATUS_META[k]?.label||k} ${v}</span>`).join('')}
      </div>
      ${global.SANGUO_STATS ? `
      <div class="ancient-border p-4 rounded mb-4">
        <h3 class="text-lg font-bold text-[#8b0000] mb-1">虚实比例（四源合并）</h3>
        <p class="text-xs text-[#8b6914] mb-3">口径：情节虚实断语 + 战役虚实标注 + 人物/事件/器物虚实布尔 + 回目虚实注记，按本体 historicalStatus 四级词表实时聚合（SANGUO_STATS.virtualRatio）。</p>
        ${statBarList('四级分布', 'historicalStatus 词表', global.SANGUO_STATS.virtualRatio().map(r=>({label:r.label, value:r.count, display:r.count+'（'+r.pct+'%）', color:r.color})))}
      </div>` : ''}
      <table>
        <thead><tr><th>回目</th><th>演义情节</th><th>正史记载</th><th>虚实</th></tr></thead>
        <tbody>${list.map(h=>{ const s=h.status||statusFromLevel(h.level); return `<tr><td>第${h.chapter}回</td><td class="font-bold">${h.plot}</td><td>${h.history}</td><td>${virtualBadge(s)}</td></tr>`; }).join('')}</tbody>
      </table>
      <div class="mt-6 text-sm text-[#8b6914]">
        <p><span class="font-bold">说明：</span>"史实"为正史所载；"史实加工"为有史书依凭但细节文学化；"移花接木"为史有其事但张冠李戴、时空挪移；"虚构"为史所未载。</p>
      </div>
    </div>`;
  }

  function renderProphecy(el){
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">天命谶</h1>
      <p class="mb-4 text-sm text-[#8b6914]">共 ${prophecies.length} 条童谣、谶语、梦兆与卷首总纲，多于后文应验。</p>
      <div class="space-y-4">
        ${prophecies.map(p=>`
          <div class="ancient-border p-5 rounded ancient-text">
            <h3 class="font-bold text-[#8b0000] text-xl mb-2 text-center">「${p.content}」</h3>
            <p class="text-center text-sm">—— ${p.prophet}${p.chapter?` · 第${p.chapter}回`:''}</p>
            <p class="text-center text-sm mt-1">应验：${Array.isArray(p.fulfilled)?p.fulfilled.join('、'):p.fulfilled||'—'}</p>
            ${p.note?`<p class="text-xs text-[#8b6914] text-center mt-1">${p.note}</p>`:''}
          </div>`).join('')}
      </div>
    </div>`;
  }

  function renderScholars(el){
    const scholars = [
      {name:"毛宗岗",desc:"清初评点家，字序始，号孑庵，长洲人。与父毛纶共同评改《三国演义》，成通行定本。其评点继承金圣叹文法，提出「正衬反衬」「关目照应」等小说理论，著《读三国志法》。"},
      {name:"李贽（卓吾）",desc:"明代思想家，评点风格泼辣犀利，嬉笑怒骂，开小说评点「童心说」一派。现存李评本多为叶昼托名。"},
      {name:"金圣叹",desc:"明末清初评点大家，毛宗岗评点多效仿其《水浒传》评法，毛本伪托金圣叹序。"},
      {name:"李渔（笠翁）",desc:"清初文学家，号笠翁，戏曲家兼小说家，其评本承袭毛评而多有新见，尤重情节关目。"},
      {name:"陈寿",desc:"西晋史学家，《三国志》作者，三国史实原始来源。叙事简洁谨严。"},
      {name:"裴松之",desc:"南朝宋史学家，为《三国志》作注，引书二百余种，注文字数三倍于原文，保存大量散佚史料。"},
      {name:"章学诚",desc:"清乾嘉学者，论演义「七分实事，三分虚构」，见《丙辰札记》。"},
      {name:"鲁迅",desc:"论三国人物「描写过实，以致失真」，见《中国小说史略》。"},
      {name:"胡适",desc:"《三国志演义序》系统论版本演化，评毛宗岗「不是批评家，乃是改作家」。"},
      {name:"郑振铎",desc:"《三国志演义的演化》梳理版本两系（演义/志传），为现代版本学奠基。"}
    ];
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">评点家与学者</h1>
      <div class="space-y-4">
        ${scholars.map(s=>`
          <div class="ancient-border p-4 rounded">
            <h3 class="font-bold text-[#8b0000] text-lg mb-2">${s.name}</h3>
            <p>${s.desc}</p>
          </div>`).join('')}
      </div>
    </div>`;
  }

  function renderReadMethod(el){
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">读三国法</h1>
      <div class="ancient-border p-6 rounded ancient-text">
        <h3 class="font-bold text-[#8b0000] text-lg mb-3">毛宗岗《读三国志法》（节选）</h3>
        <p class="mb-3">三国一书，有总起总结，有伏线有照应，有横云断岭，有桥锁溪连，叙事之妙，古今来无逾此者。</p>
        <p class="mb-3">读三国者，当知有正衬反衬之法。写关公之勇，而以颜良文丑衬之，不足；又以华雄、五关六将衬之。写孔明之智，而以周瑜、司马懿衬之，不足；又以曹操、陆逊衬之。</p>
        <p class="mb-3">古史甚多，而人独贪看《三国演义》者，无他，古今人才之聚，未有盛于三国者也。三国之才，诚一一足为帝王师，一一足为宰相友。</p>
      </div>
    </div>`;
  }

  function renderAcademic(el){
    const st = global.SANGUO_STATS;
    const sysDist = st ? st.editionSystemDist() : [];
    const variantTop = st ? st.variantConcentration(6) : [];
    const ver = (ONT && ONT.meta && ONT.meta.version) ? ONT.meta.version : '';
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">学术研究</h1>
      <div class="ancient-border p-4 rounded mb-4">
        <p class="text-center text-[#8b6914]">学术研究论文索引模块，可补充历代三国研究文献、版本考证成果、学术观点摘要。</p>
        <p class="mt-3 text-sm text-center">核心研究方向：版本演化研究、作者成书考证、人物形象研究、叙事艺术研究、传播影响研究、史实与虚构关系研究。</p>
      </div>
      ${st ? `
      <div class="ancient-border p-4 rounded mb-4">
        <h3 class="text-lg font-bold text-[#8b0000] mb-1">版本系统差异集中度</h3>
        <p class="text-xs text-[#8b6914] mb-3">口径：语料清单 gaps 按版本系统映射 + items 按标题/备注关键词归类（对齐本体 editionSystem 词表）；异文集中度取 variantsExtra 按回计数。全部由 SANGUO_STATS 实时聚合。</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${statBarList('版本系统分布', 'corpus-manifest · gaps + items', sysDist.map(x=>({label:x.label, value:x.count})))}
          ${statBarList('异文按回集中度 TOP6', 'variantsExtra · chapter', variantTop.map(x=>({label:'第'+x.chapter+'回', value:x.count})))}
        </div>
      </div>` : ''}
      <div class="ancient-border p-4 rounded">
        <h3 class="text-lg font-bold text-[#8b0000] mb-2">本体数据导出</h3>
        <p class="text-sm mb-3">导出本体结构化数据 JSON，内容与 <code>data/ontology-schema.js</code> 的 SANGUO_ONTOLOGY 严格一致${ver?`（sanguo-ontology-v${ver}.json）`:''}，可直接导入 Protégé、Jena 等工具或作二次开发数据源。</p>
        <button class="btn" onclick="appExportOntology()">导出本体 JSON${ver?`（v${ver}）`:''}</button>
      </div>
    </div>`;
  }

  function renderAdaptations(el){
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">演义外</h1>
      <div class="grid grid-cols-2 gap-4">
        <div class="ancient-border p-4 rounded">
          <h3 class="font-bold text-[#8b0000] mb-2">戏曲</h3>
          <p>《群英会》《借东风》《华容道》《空城计》《走麦城》等京剧与地方戏曲经典剧目。</p>
        </div>
        <div class="ancient-border p-4 rounded">
          <h3 class="font-bold text-[#8b0000] mb-2">评书</h3>
          <p>袁阔成、连丽如等评书名家的《三国演义》评书。</p>
        </div>
        <div class="ancient-border p-4 rounded">
          <h3 class="font-bold text-[#8b0000] mb-2">影视</h3>
          <p>1994 年央视版《三国演义》、2010 年新版《三国》、电影《赤壁》《见龙卸甲》等。</p>
        </div>
        <div class="ancient-border p-4 rounded">
          <h3 class="font-bold text-[#8b0000] mb-2">游戏</h3>
          <p>《三国志》系列、《真三国无双》系列、《三国杀》等各类三国题材游戏。</p>
        </div>
      </div>
    </div>`;
  }

  // echarts 尺寸守卫：容器宽高为 0 时 echarts.init 会内部崩溃（graph series dataIndex 未定义）。
  // 用 requestAnimationFrame 等待布局稳定并检查 clientWidth/Height>0，0 尺寸时重试，最多约 12 帧。
  function initEchartsContainer(domId, cb){
    if(typeof echarts === 'undefined') return;
    let tries = 0;
    function attempt(){
      const dom = document.getElementById(domId);
      if(!dom) return;
      if(dom.clientWidth > 0 && dom.clientHeight > 0){
        try{
          const chart = echarts.init(dom);
          cb(chart);
        }catch(e){
          if(++tries < 12) requestAnimationFrame(attempt);
        }
        return;
      }
      if(++tries < 12) requestAnimationFrame(attempt);
    }
    requestAnimationFrame(attempt);
  }

  function renderRelationGraph(el){
    el.innerHTML = `
    <div class="max-w-6xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-2">人物关系网</h1>
      <p class="text-sm text-[#8b6914] mb-2">共 ${(data.persons||[]).length} 人、${relations.length} 条关系。蓝色蜀汉、红色曹魏、绿色东吴、灰色群雄；可拖动、缩放。</p>
      <div id="graph-container" class="ancient-border rounded w-full" style="height: 72vh"></div>
    </div>`;
    initEchartsContainer('graph-container', (chart) => {
      const persons = data.persons||[];
      // 节点带唯一 id（person.id），边 source/target 直接用该 id：
      // 避免重名（如法正/严颜各有两条记录）导致 echarts graph 按 name 解析边端点时
      // dataIndex 映射被破坏而抛「Cannot set properties of undefined (setting 'dataIndex')」。
      const colorMap = {"蜀汉":"#2563eb","曹魏":"#dc2626","东吴":"#16a34a","群雄":"#6b7280","汉室":"#9333ea","黄巾":"#ca8a04"};
      const catNames = Object.keys(colorMap);
      const nodes = persons.map(p=>{ const c=(p.faction||'').split('→')[0]; return {id:p.id, name:p.name, symbolSize: Math.min(34, (p.mentionCount||0)/60 + 10), itemStyle:{color:colorMap[c]||'#6b7280'}, category: Math.max(0, catNames.indexOf(c))}; });
      const idName = {};
      persons.forEach(p => idName[p.id] = p.name);
      const links = relations.filter(r=>persons.some(p=>p.id===r.subject) && persons.some(p=>p.id===r.object)).map(r=>({source:r.subject, target:r.object, value:r.predicate, label:{show:false}}));
      chart.setOption({
        tooltip:{formatter:p=>p.dataType==='edge'?((idName[p.data.source]||p.data.source)+' — '+p.data.value+' → '+(idName[p.data.target]||p.data.target)):(p.name+'（'+(catNames[p.category]||'')+'）')},
        series:[{type:'graph', layout:'force', roam:true, data:nodes, links:links, categories:catNames.map(n=>({name:n})), force:{repulsion:220, edgeLength:[50,160]}, label:{show:true, position:'right', fontSize:11}, lineStyle:{opacity:0.45}}]
      });
      chart.resize();
      window.addEventListener('resize',()=>chart.resize());
    });
  }

  function renderMap(el){
    el.innerHTML = `
    <div class="max-w-6xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-4">三国舆地图</h1>
      <p class="text-sm text-[#8b6914] mb-4">三国时期重要城邑与战场分布示意图（经纬度投影，x 103-122 / y 25-42）。</p>
      <div id="map-container" class="ancient-border rounded w-full" style="height: 70vh"></div>
    </div>`;
    setTimeout(()=>{
      if(typeof echarts==='undefined') return;
      const chart = echarts.init(document.getElementById('map-container'));
      const points = (data.places||[]).filter(p=>(p.coord||[]).length===2).map(p=>({name:p.name, value:p.coord.concat(p.level||'')}));
      chart.setOption({ tooltip:{formatter:p=>p.name+'<br>'+p.value[2]}, xAxis:{min:103,max:122,show:false}, yAxis:{min:25,max:42,show:false}, series:[{type:'scatter', coordinateSystem:'cartesian2d', data:points.map(p=>({name:p.name,value:[p.value[0],p.value[1]]})), symbolSize:10, label:{show:true,formatter:'{b}',position:'right',fontSize:10}, itemStyle:{color:'#8b0000'}}]});
      window.addEventListener('resize',()=>chart.resize());
    },100);
  }

  function renderQuery(el){
    el.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-4">本体查询</h1>
      <p class="text-sm text-[#8b6914] mb-4">选择实体类型与属性进行过滤查询。</p>
      <div class="ancient-border p-4 rounded mb-4 flex gap-3 items-center flex-wrap">
        <label class="font-bold">查询类：</label>
        <select id="query-class" class="border border-[#c9b896] rounded px-2 py-1" onchange="appRunQuery()">
          <option value="persons">人物</option><option value="places">地理</option><option value="battles">战役</option>
        </select>
        <label class="font-bold">按势力：</label>
        <select id="query-faction" class="border border-[#c9b896] rounded px-2 py-1" onchange="appRunQuery()">
          <option value="">全部</option><option value="蜀汉">蜀汉</option><option value="曹魏">曹魏</option><option value="东吴">东吴</option><option value="群雄">群雄</option>
        </select>
      </div>
      <div id="query-result"></div>
    </div>`;
    setTimeout(()=>appRunQuery(), 100);
  }

  global.appRunQuery = function(){
    const cls = document.getElementById('query-class').value;
    const faction = document.getElementById('query-faction').value;
    let items = data[cls]||[];
    if(faction && cls==='persons') items = items.filter(p=>(p.faction||'').startsWith(faction));
    document.getElementById('query-result').innerHTML = `<table><thead><tr><th>名称</th><th>属性1</th><th>属性2</th><th>属性3</th></tr></thead><tbody>${items.slice(0,50).map(item=>`<tr><td class="font-bold">${item.name}</td><td>${item.style||item.level||item.year||'-'}</td><td>${item.faction||item.modernLocation||item.result||'-'}</td><td>${item.title||(item.coord?.join?.(',')||'')||((item.keyPersons||[]).slice?.(0,3).join('、'))||'-'}</td></tr>`).join('')}</tbody></table>`;
  };

  function renderStatistics(el){
    el.innerHTML = `
    <div class="max-w-6xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-4">统计谱</h1>
      <div class="grid grid-cols-2 gap-4">
        <div class="ancient-border p-4 rounded"><div id="chart1" style="height:350px"></div></div>
        <div class="ancient-border p-4 rounded"><div id="chart2" style="height:350px"></div></div>
        <div class="ancient-border p-4 rounded col-span-2"><div id="chart3" style="height:300px"></div></div>
      </div>
    </div>`;
    setTimeout(()=>{
      if(typeof echarts==='undefined') return;
      const factionCounts = {"蜀汉":0,"曹魏":0,"东吴":0,"群雄/其他":0};
      (data.persons||[]).forEach(p=>(p.faction||'').startsWith('蜀汉')?factionCounts['蜀汉']++:(p.faction||'').startsWith('曹魏')?factionCounts['曹魏']++:(p.faction||'').startsWith('东吴')?factionCounts['东吴']++:factionCounts['群雄/其他']++);
      echarts.init(document.getElementById('chart1')).setOption({title:{text:'人物势力分布',left:'center'},series:[{type:'pie',radius:['40%','70%'],data:Object.entries(factionCounts).map(([k,v])=>({name:k,value:v})),label:{formatter:'{b}: {c}人'}}]});
      const topPersons = [...(data.persons||[])].sort((a,b)=>(b.mentionCount||0)-(a.mentionCount||0)).slice(0,10);
      echarts.init(document.getElementById('chart2')).setOption({title:{text:'人物提及次数 TOP10',left:'center'},xAxis:{type:'category',data:topPersons.map(p=>p.name),axisLabel:{rotate:30}},yAxis:{type:'value'},series:[{type:'bar',data:topPersons.map(p=>p.mentionCount||0),itemStyle:{color:'#8b0000'}}]});
      const battleYears = {};
      (data.battles||[]).forEach(b=>{const y=parseInt(b.year);if(y>=184&&y<=280)battleYears[y]=(battleYears[y]||0)+1;});
      const yearData = Object.entries(battleYears).sort((a,b)=>a[0]-b[0]);
      echarts.init(document.getElementById('chart3')).setOption({title:{text:'重大战役时间分布（公元年）',left:'center'},xAxis:{type:'category',data:yearData.map(d=>d[0])},yAxis:{type:'value',name:'战役数'},series:[{type:'line',data:yearData.map(d=>d[1]),smooth:true,itemStyle:{color:'#8b4513'},areaStyle:{color:'#f0e6d2'}}]});
    },100);
  }

  /* ======== T1 义理五维（DoctrineConcept × 12） ======== */
  function renderTopicDoctrines(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const doctrines = topics.doctrines || [];
    if(!doctrines.length){ el.innerHTML = '<p class="p3 text-gray-500">义理数据未加载。</p>'; return; }
    const events = topics.events || [];
    const comments = TOP.commentsExtra || [];
    const prophecies = topics.prophecies || [];
    const eventsByCh = {}; events.forEach(e=>{ (eventsByCh[e.chapter]=eventsByCh[e.chapter]||[]).push(e); });
    const commentsByCh = {}; comments.forEach(c=>{ (commentsByCh[c.chapter]=commentsByCh[c.chapter]||[]).push(c); });

    const outer = doctrines.filter(d=>d.ring==='outer');
    const inner = doctrines.filter(d=>d.ring==='inner');

    // SVG 五瓣放射图（手写，不引新库）
    const W=360, H=360, CX=W/2, CY=H/2;
    const R_OUT=155, R_IN=85;
    function polar(cx,cy,r,deg){ const a=(deg-90)*Math.PI/180; return [cx+r*Math.cos(a), cy+r*Math.sin(a)]; }
    function sector(cx,cy,r1,r2,deg1,deg2){
      const [x1,y1]=polar(cx,cy,r2,deg1), [x2,y2]=polar(cx,cy,r2,deg2), [x3,y3]=polar(cx,cy,r1,deg2), [x4,y4]=polar(cx,cy,r1,deg1);
      const large = (deg2-deg1>180)?1:0;
      return `M ${x4.toFixed(1)} ${y4.toFixed(1)} A ${r1} ${r1} 0 ${large} 1 ${x3.toFixed(1)} ${y3.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${r2} ${r2} 0 ${large} 0 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
    }
    // 5 outer 扇形（72° 等分）
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="360" height="360" class="mx-auto">`;
    outer.forEach((d,i)=>{
      const d1=i*72-36, d2=(i+1)*72-36;
      svg += `<path data-id="${d.id}" d="${sector(CX,CY,R_IN,R_OUT,d1,d2)}" fill="${d.color}" fill-opacity="0.75" stroke="#fff" stroke-width="2" class="doctrine-sector cursor-pointer hover:opacity-100 transition-opacity"/>`;
      const [tx,ty]=polar(CX,CY,(R_IN+R_OUT)/2, (d1+d2)/2);
      svg += `<text data-id="${d.id}" x="${tx.toFixed(0)}" y="${ty.toFixed(0)}" font-size="14" font-weight="600" fill="#fff" text-anchor="middle" dominant-baseline="middle" class="doctrine-label pointer-events-none select-none">${d.label}</text>`;
    });
    // 7 inner 小圆（散布）
    inner.forEach((d,i)=>{
      const deg=360/inner.length*i-90;
      const [x,y]=polar(CX,CY,R_IN*0.62, deg);
      svg += `<circle data-id="${d.id}" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="22" fill="${d.color}" fill-opacity="0.8" stroke="#fff" stroke-width="1.5" class="doctrine-sector cursor-pointer hover:opacity-100 transition-opacity"/>`;
      svg += `<text data-id="${d.id}" x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-size="11" font-weight="500" fill="#fff" text-anchor="middle" dominant-baseline="middle" class="pointer-events-none select-none">${d.label}</text>`;
    });
    // 中心圆
    svg += `<circle cx="${CX}" cy="${CY}" r="50" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>`;
    svg += `<text x="${CX}" y="${CY-4}" font-size="14" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="middle">义理</text>`;
    svg += `<text x="${CX}" y="${CY+14}" font-size="10" fill="#64748b" text-anchor="middle">DoctrineConcept · 12</text>`;
    svg += `</svg>`;

    // 默认选中第一个 outer
    const initial = outer[0] || doctrines[0];

    el.innerHTML = `
      <div class="flex flex-col md:flex-row gap-6 items-start">
        <div class="flex-1 min-w-0">
          <h3 class="sub-h mb-2">义理五维 · DoctrineConcept</h3>
          <p class="text-sm text-gray-600 mb-4">
            天命、正統、忠義、智謀、勇烈——全書最深層的歷史觀、道德觀、審美觀皆從此五維輻射。
            外圈五瓣為核心義理，內圈七點為輔助維度。點擊圖形可讀該義理的落點事件、評點引述與相关谶纬。
          </p>
          <div class="doctrines-svg-wrap">${svg}</div>
          <div class="flex flex-wrap gap-2 mt-4 px-2">
            ${doctrines.map(d=>`<button data-btn="${d.id}" class="doctrine-btn px-3 py-1 rounded-full text-xs border border-gray-300 hover:border-gray-500 transition-colors" style="--dot:${d.color}">${d.label}</button>`).join('')}
          </div>
        </div>
        <div class="w-full md:w-[420px] shrink-0">
          <div id="doctrine-detail" class="border border-gray-200 rounded-lg p-5 bg-white shadow-sm min-h-[480px]">
            <!-- 动态填充 -->
          </div>
        </div>
      </div>
    `;

    function renderDetail(d){
      const $ = sel => document.querySelector(sel);
      const box = el.querySelector('#doctrine-detail');
      const evs = (d.events||[]).map(n => eventsByCh[n]).filter(Boolean).flat();
      const cmts = (d.comments||[]).map(n => commentsByCh[n]).filter(Boolean).flat();
      const prs = (d.prophecies||[]).map(c => prophecies.find(p => p.content.includes(c) || (c && p.content && c.length>0 && p.content.indexOf(c)>=0))).filter(Boolean);
      box.innerHTML = `
        <div class="flex items-center gap-3 mb-3">
          <span class="inline-block w-3 h-3 rounded-full" style="background:${d.color}"></span>
          <h4 class="text-xl font-bold">${d.label}</h4>
          <span class="text-sm text-gray-500">${d.ring==='outer'?'主軸':'輔助'}</span>
        </div>
        <p class="text-sm italic text-gray-600 mb-3">「${d.tagline}」</p>
        <p class="text-sm leading-relaxed mb-5 text-gray-700">${d.desc}</p>

        <div class="mb-4">
          <h5 class="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">落點事件（${evs.length}）</h5>
          ${evs.length?`<div class="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-2">${evs.map(e=>`<a href="read.html?edition=mao&unit=${e.chapter}" class="event-item flex items-center gap-2 text-sm hover:bg-gray-50 rounded px-2 py-1">
            <span class="text-xs bg-gray-200 text-gray-700 rounded px-1.5 py-0.5 font-mono">第${e.chapter}回</span>
            <span class="font-medium">${e.name||e.plot}</span>
            <span class="text-xs text-gray-400 ml-auto">${e.type||''}${e.virtual?' · 虛構':''}</span>
          </a>`).join('')}</div>`:'<p class="text-sm text-gray-400">暂无落点事件</p>'}
        </div>

        <div class="mb-4">
          <h5 class="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">評點引述（${cmts.length}）</h5>
          ${cmts.length?`<div class="space-y-2">${cmts.map(c=>`<div class="comment-quote border-l-4 pl-3 py-1" style="border-color:${d.color}">
            <p class="text-sm leading-relaxed text-gray-700">"${c.text}"</p>
            <p class="text-xs text-gray-500 mt-1">—— ${c.commenter}（第${c.chapter}回）</p>
          </div>`).join('')}</div>`:'<p class="text-sm text-gray-400">暂无相关评点</p>'}
        </div>

        ${prs.length?`<div>
          <h5 class="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">相关谶纬（${prs.length}）</h5>
          <div class="space-y-1">${prs.map(p=>`<p class="text-sm italic text-gray-600">"${p.content}"</p>`).join('')}</div>
        </div>`:''}
      `;
    }

    // 事件绑定
    el.querySelectorAll('.doctrine-sector, .doctrine-label').forEach(n=>{
      n.addEventListener('click', e=>{ const id=e.currentTarget.dataset.id; const d=doctrines.find(x=>x.id===id); if(d){ renderDetail(d); highlight(id); } });
    });
    el.querySelectorAll('.doctrine-btn').forEach(n=>{
      n.addEventListener('click', e=>{ const id=e.currentTarget.dataset.btn; const d=doctrines.find(x=>x.id===id); if(d){ renderDetail(d); highlight(id); } });
    });
    function highlight(id){
      el.querySelectorAll('.doctrine-btn').forEach(b=>{ b.classList.toggle('ring-2', b.dataset.btn===id); b.classList.toggle('ring-offset-1', b.dataset.btn===id); });
    }
    // 默认选中
    renderDetail(initial);
    highlight(initial.id);
  }

  /* ======== T2 36 战役时空（Battles Timeline） ======== */
  function renderTopicBattles(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const events = topics.events || [];
    const factions = topics.factions || [];
    // 识别战役：events 里 type ∈ {决战, 攻城, 戰鬥, 水戰, 圍殲}
    const battleTypes = new Set(['決戰','攻城','戰鬥','水戰','圍殲','伏击','突袭','火攻']);
    const battles = events.filter(e=> battleTypes.has(e.type) || (e.place && /關|城|戰|陣|寨/.test(e.place)));

    // 年度聚合
    const byYear = {};
    battles.forEach(b=>{ const y=b.year||0; if(y<150||y>300) return; (byYear[y]=byYear[y]||[]).push(b); });
    const years = Object.keys(byYear).sort((a,b)=>a-b);

    // 势力颜色映射（取参战人物匹配 factions.members）
    const factionColorMap = {};
    factions.forEach(f=>{ f.members.forEach(m=>factionColorMap[m]=f.color); });
    function battleColor(b){
      const pers = (b.persons||[]).map(p=>factionColorMap[p]).filter(Boolean);
      if(pers.length===0) return '#999';
      // 取首个颜色
      return pers[0];
    }

    el.innerHTML = `
      <h3 class="sub-h mb-2">三十六役 · 時間地理</h3>
      <p class="text-sm text-gray-600 mb-4">
        從黃巾起義（184）到三分歸晉（280），百年之間主要戰役的年度分布。
        柱圖按參戰主力势力着色（魏=紅、蜀=綠、吳=藍、董/袁/呂=灰褐）。
        點擊柱體可跳轉阅读器對應回目。
      </p>
      <div class="flex flex-wrap gap-2 mb-4 text-xs">
        ${factions.slice(0,8).map(f=>`<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:${f.color}"></span>${f.name}</span>`).join('')}
      </div>
      <div id="battles-chart" style="height:360px"></div>
      <div class="mt-4">
        <h4 class="text-sm font-bold mb-2">全部戰役列表</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-2">
          ${battles.sort((a,b)=>(a.year||0)-(b.year||0)).map(b=>`
            <a href="read.html?edition=mao&unit=${b.chapter}" class="battle-item flex items-center gap-2 text-sm hover:bg-gray-50 rounded px-2 py-1.5 border border-gray-100">
              <span class="text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded w-10 text-center">${b.year||'?'}</span>
              <span class="w-3 h-3 rounded-full shrink-0" style="background:${battleColor(b)}"></span>
              <span class="font-medium">${b.name}</span>
              <span class="text-xs text-gray-400 ml-auto">${b.place||''}</span>
              <span class="text-xs bg-gray-200 text-gray-600 rounded px-1.5 py-0.5">第${b.chapter}回</span>
            </a>
          `).join('')}
        </div>
      </div>
    `;

    // ECharts 柱图（年度聚合，按势力色分段太复杂，简化为单柱 + tooltip 详情）
    const yearData = years.map(y=> byYear[y].length);
    const battleColorByYear = years.map(y=>{
      const arr = byYear[y];
      const first = arr[0];
      return battleColor(first);
    });
    setTimeout(()=>{
      const el2 = document.getElementById('battles-chart');
      if(!el2) return;
      const chart = echarts.init(el2);
      chart.setOption({
        title:{ text:'主要戰役年度分布（184–280）', left:'center', textStyle:{fontSize:14, fontWeight:'normal', color:'#475569'} },
        tooltip:{ trigger:'axis', axisPointer:{type:'shadow'}, formatter: p=>{
          const y = p[0].name;
          const arr = byYear[y];
          return `<b>${y} 年（${arr.length} 役）</b><br/>`+arr.map(b=>`${b.name} · 第${b.chapter}回`).join('<br/>');
        } },
        grid:{ left:60, right:30, top:50, bottom:40 },
        xAxis:{ type:'category', data: years, name:'年', nameLocation:'end', nameGap:10 },
        yAxis:{ type:'value', name:'役數' },
        series:[{
          type:'bar',
          data: years.map((y,i)=>({ value: byYear[y].length, itemStyle:{ color: battleColorByYear[i] } })),
          barMaxWidth:28
        }]
      });
      chart.on('click', params=>{
        const y = params.name;
        const arr = byYear[y];
        if(arr && arr[0]){ window.open('read.html?edition=mao&unit='+arr[0].chapter, '_blank'); }
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======== T3 谶纬应验链（Prophecy Chain） ======== */
  function renderTopicProphecies(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const prophecies = topics.prophecies || [];

    function classify(p){
      const pr = (p.prophet||'').toString();
      if(/童謠|童谣/.test(pr)) return { cat:'童謠', cls:'bg-amber-50 border-amber-300', dot:'#d97706' };
      if(/夢|梦/.test(pr)) return { cat:'夢兆', cls:'bg-indigo-50 border-indigo-300', dot:'#4f46e5' };
      if(/讖|谶|緯/.test(pr)) return { cat:'讖語', cls:'bg-purple-50 border-purple-300', dot:'#7c3aed' };
      if(/詩|卷首語|卷首/.test(pr)) return { cat:'詩語', cls:'bg-emerald-50 border-emerald-300', dot:'#059669' };
      if(/卷首語/.test(pr)) return { cat:'詩語', cls:'bg-emerald-50 border-emerald-300', dot:'#059669' };
      return { cat:'人物語', cls:'bg-gray-50 border-gray-300', dot:'#6b7280' };
    }

    el.innerHTML = `
      <h3 class="sub-h mb-2">谶纬应验链 · Prophecy Chain</h3>
      <p class="text-sm text-gray-600 mb-4">
        《三國》開篇即以「歲在甲子」為口號，預示漢室衰微；其後童謠、夢兆、讖語層出不窮。
        毛宗崗評點尤重「應驗」——每條讖緯皆有對應事件或人物結局，形成一條條命運鏈。
        點擊卡片可跳轉阅读器對應回目。
      </p>
      <div class="flex gap-3 text-xs mb-4">
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 border border-amber-300 rounded-full"><span class="w-2 h-2 rounded-full bg-amber-600"></span>童謠</span>
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-50 border border-indigo-300 rounded-full"><span class="w-2 h-2 rounded-full bg-indigo-600"></span>夢兆</span>
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-50 border border-purple-300 rounded-full"><span class="w-2 h-2 rounded-full bg-purple-600"></span>讖語</span>
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-300 rounded-full"><span class="w-2 h-2 rounded-full bg-emerald-600"></span>詩語</span>
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-50 border border-gray-300 rounded-full"><span class="w-2 h-2 rounded-full bg-gray-600"></span>人物語</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        ${prophecies.map(p=>{
          const cl = classify(p);
          const ch = p.chapter||0;
          return `<a href="${ch>0?('read.html?edition=mao&unit='+ch):'#'}" class="prophecy-card block border rounded-lg p-4 ${cl.cls} hover:shadow-md transition-shadow">
            <div class="flex items-center gap-2 mb-2">
              <span class="w-2 h-2 rounded-full" style="background:${cl.dot}"></span>
              <span class="text-xs font-bold uppercase tracking-wide" style="color:${cl.dot}">${cl.cat}</span>
              <span class="ml-auto text-xs text-gray-500">${ch>0?('第'+ch+'回'):'—'}</span>
            </div>
            <p class="text-base font-medium italic leading-snug mb-2">"${p.content}"</p>
            <p class="text-xs text-gray-500 mb-2">—— ${p.prophet}</p>
            <div class="border-t border-gray-200/50 pt-2 mt-2">
              <p class="text-xs text-gray-700"><b>應驗：</b>${p.fulfilled||'（未明言）'}</p>
              ${p.note?`<p class="text-xs text-gray-500 mt-1">${p.note}</p>`:''}
            </div>
          </a>`;
        }).join('')}
      </div>
    `;
  }

  /* ======== T4 势力网络 Faction Network（ECharts 力导向图） ======== */
  function renderTopicFactions(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const factions = topics.factions || [];
    const relations = topics.factionRelations || [];
    if(!factions.length){ el.innerHTML = '<p class="p3 text-gray-500">势力数据未加载。</p>'; return; }

    // ECharts force graph：势力为中心节点，成员为外围
    const colorMap = {}; factions.forEach(f=> colorMap[f.id]=f.color );
    const nodes = [];
    // 势力节点
    factions.forEach(f=>{
      nodes.push({ id:f.id, name:f.name, category:'faction', symbolSize: Math.max(50, Math.min(80, f.members.length*6)), itemStyle:{ color:f.color, borderColor:'#fff', borderWidth:2 }, label:{ show:true, fontSize:11, fontWeight:'bold' } });
    });
    // 成员节点（去重，最多 60 个）
    const seen = new Set();
    const memberLimit = 60;
    factions.forEach(f=>{
      (f.members||[]).slice(0, Math.ceil(memberLimit/factions.length)).forEach(m=>{
        if(seen.has(m)) return; seen.add(m);
        nodes.push({ id:'m-'+m, name:m, category:'member', symbolSize:18, itemStyle:{ color:f.color, opacity:0.85 }, label:{ show:true, fontSize:9 } });
      });
    });
    const links = [];
    // 成员→势力
    factions.forEach(f=>{
      f.members.forEach(m=>{
        if(nodes.find(n=>n.id==='m-'+m)) links.push({ source:'m-'+m, target:f.id, value:'隸屬', lineStyle:{ color:f.color, opacity:0.35, type:'solid' } });
      });
    });
    // 势力间关系（去重）
    const seenRel = new Set();
    const edgeTypeColor = {'敵對':'#dc2626','同盟':'#16a34a','破裂':'#f59e0b','篡奪':'#a855f7','滅亡':'#991b1b','交接':'#0891b2','主從':'#78350f','被併':'#be185d','鎮壓':'#475569','同族':'#7c3aed','無關':'#cbd5e1'};
    relations.forEach(r=>{
      const key = [r.from, r.to].sort().join('|')+'|'+r.type;
      if(seenRel.has(key)) return; seenRel.add(key);
      const c = edgeTypeColor[r.type] || '#94a3b8';
      links.push({ source:r.from, target:r.to, value:r.type, note:r.note, lineStyle:{ color:c, opacity:0.85, width:2, curveness:0.08 } });
    });

    el.innerHTML = `
      <h3 class="sub-h mb-2">势力网络 · Faction Network</h3>
      <p class="text-sm text-gray-600 mb-3">
        十二家势力與核心人物的隸屬關係 + 势力间的敵對·同盟·篡奪·滅亡。
        點擊势力节点可見其人物；拖動節點可視化調整佈局。
      </p>
      <div class="flex flex-wrap gap-2 mb-3 text-xs">
        <span class="text-gray-500 mr-1">邊色：</span>
        ${Object.entries(edgeTypeColor).slice(0,8).map(([k,v])=>`<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-3 h-0.5 rounded-full" style="background:${v}"></span>${k}</span>`).join('')}
      </div>
      <div id="factions-chart" style="height:600px"></div>
      <div class="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 text-xs">
        ${factions.map(f=>`<a href="read.html?edition=mao&unit=1" class="flex items-center gap-2 border border-gray-100 rounded px-2 py-1 hover:bg-gray-50"><span class="w-2 h-2 rounded-full" style="background:${f.color}"></span>${f.name}<span class="text-gray-400 ml-auto">${f.period}</span></a>`).join('')}
      </div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('factions-chart'); if(!c) return;
      const chart = echarts.init(c);
      chart.setOption({
        tooltip:{
          formatter: p=>{
            if(p.dataType==='node'){
              const f = factions.find(x=>x.id===p.data.id);
              if(f) return `<b>${f.name}</b><br/>${f.period}<br/>領袖：${f.leader}<br/>規模：${f.army||'—'}`;
              return `<b>${p.data.name}</b>`;
            }
            return `<b>${p.data.source}</b> → <b>${p.data.target}</b><br/>關係：${p.data.value||''}<br/>${p.data.note||''}`;
          }
        },
        legend:{ show:false },
        series:[{
          type:'graph',
          layout:'force',
          roam:true,
          draggable:true,
          data:nodes,
          links:links,
          categories:[ {name:'faction'}, {name:'member'} ],
          force:{ repulsion:300, edgeLength:[40,140], gravity:0.08, friction:0.2 },
          emphasis:{ focus:'adjacency', lineStyle:{ width:4 } },
          lineStyle:{ opacity:0.6, curveness:0.08 },
          edgeSymbol:['none','arrow'],
          edgeSymbolSize:6,
          label:{ show:true, position:'right', fontSize:10 },
          animationDuration:800
        }]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======== T5 意象图谱 Imagery Heatmap ======== */
  function renderTopicImagery(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const imgs = topics.imagery || [];
    if(!imgs.length){ el.innerHTML = '<p class="p3 text-gray-500">意象数据未加载。</p>'; return; }

    // 120 列 × 15 行 SVG 热力图
    const COLS=120, ROWS=imgs.length, CELL_W=7, CELL_H=22, PAD_L=80, PAD_T=50, W=PAD_L+COLS*CELL_W+30, H=PAD_T+ROWS*CELL_H+30;

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="mx-auto">`;
    // 顶部章号刻度（每 20 回标一次）
    for(let c=1;c<=COLS;c++){
      const x=PAD_L+(c-1)*CELL_W+CELL_W/2;
      if(c%20===0 || c===1){ svg += `<text x="${x}" y="${PAD_T-6}" font-size="10" fill="#64748b" text-anchor="middle">${c}</text>`; }
      svg += `<line x1="${x}" y1="${PAD_T}" x2="${x}" y2="${PAD_T+ROWS*CELL_H}" stroke="#f1f5f9" stroke-width="1"/>`;
    }
    // 左标签 + 单元格
    imgs.forEach((img,r)=>{
      const y=PAD_T+r*CELL_H;
      svg += `<text x="${PAD_L-8}" y="${y+CELL_H/2+4}" font-size="12" text-anchor="end" dominant-baseline="middle">${img.symbol} ${img.label}</text>`;
      for(let c=1;c<=COLS;c++){
        const hit = img.chapters.includes(c);
        const x=PAD_L+(c-1)*CELL_W;
        const cls = hit ? `fill="${img.color}" fill-opacity="0.9" stroke="#fff" stroke-width="0.5"` : `fill="#f1f5f9"`;
        if(hit){
          svg += `<rect x="${x}" y="${y}" width="${CELL_W}" height="${CELL_H}" ${cls} data-img="${img.label}" data-ch="${c}" class="img-cell cursor-pointer hover:stroke-gray-700"/>`;
        } else {
          svg += `<rect x="${x}" y="${y}" width="${CELL_W}" height="${CELL_H}" ${cls}/>`;
        }
      }
    });
    svg += `</svg>`;

    // 右侧详情卡
    el.innerHTML = `
      <h3 class="sub-h mb-2">意象图谱 · Imagery Matrix</h3>
      <p class="text-sm text-gray-600 mb-3">
        十五種意象（桃/馬/劍/玉璽/火/風/龍/鳳/山/水…）在一百二十回的分布热图。
        點擊格子可跳轉阅读器對應回目；點擊意象名稱看全部落點。
      </p>
      <div class="flex flex-wrap gap-2 mb-3 text-xs">
        ${imgs.map(i=>`<button data-img="${i.label}" class="img-btn px-2 py-0.5 rounded-full border text-xs hover:border-gray-500 transition-colors" style="--ic:${i.color};border-color:${i.color}40;color:${i.color}">${i.symbol}${i.label}(${i.chapters.length})</button>`).join('')}
      </div>
      <div class="overflow-x-auto">${svg}</div>
      <div id="img-detail" class="mt-4 border border-gray-200 rounded-lg p-4 bg-white min-h-[120px] text-sm text-gray-500">
        點擊上方意象或热图格子查看詳情。
      </div>
    `;

    const detail = el.querySelector('#img-detail');
    function showImg(img){
      const chs = img.chapters.slice().sort((a,b)=>a-b);
      detail.innerHTML = `
        <div class="flex items-center gap-2 mb-2">
          <span class="text-2xl">${img.symbol}</span>
          <h4 class="text-lg font-bold">${img.label}</h4>
          <span class="text-xs text-gray-500">對應義理：${img.doctrine}</span>
        </div>
        <p class="text-sm text-gray-700 mb-2">${img.note}</p>
        <div class="flex flex-wrap gap-1">
          ${chs.map(c=>`<a href="read.html?edition=mao&unit=${c}" class="text-xs px-2 py-0.5 bg-gray-100 rounded hover:bg-gray-200">第${c}回</a>`).join('')}
        </div>
      `;
    }
    // cell 点击
    el.querySelectorAll('.img-cell').forEach(cell=>{
      cell.addEventListener('click', ()=>{
        const ch = +cell.dataset.ch;
        const imgName = cell.dataset.img;
        const img = imgs.find(i=>i.label===imgName);
        if(img){ showImg(img); window.open('read.html?edition=mao&unit='+ch, '_blank'); }
      });
    });
    // btn 点击
    el.querySelectorAll('.img-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const img = imgs.find(i=>i.label===btn.dataset.img);
        if(img) showImg(img);
      });
    });
  }

  /* ======== T6 叙事技法 Narrative Technique Heatmap ======== */
  function renderTopicTechniques(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const techs = topics.narrativeTechniques || [];
    if(!techs.length){ el.innerHTML = '<p class="p3 text-gray-500">技法数据未加载。</p>'; return; }

    const COLS=120, ROWS=techs.length, CELL_W=7, CELL_H=26, PAD_L=90, PAD_T=50, W=PAD_L+COLS*CELL_W+30, H=PAD_T+ROWS*CELL_H+30;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" class="mx-auto">`;
    for(let c=1;c<=COLS;c++){
      const x=PAD_L+(c-1)*CELL_W+CELL_W/2;
      if(c%20===0 || c===1){ svg += `<text x="${x}" y="${PAD_T-6}" font-size="10" fill="#64748b" text-anchor="middle">${c}</text>`; }
      svg += `<line x1="${x}" y1="${PAD_T}" x2="${x}" y2="${PAD_T+ROWS*CELL_H}" stroke="#f1f5f9" stroke-width="1"/>`;
    }
    techs.forEach((t,r)=>{
      const y=PAD_T+r*CELL_H;
      svg += `<text x="${PAD_L-8}" y="${y+CELL_H/2+4}" font-size="12" text-anchor="end" dominant-baseline="middle" fill="${t.color}" font-weight="600">${t.label}</text>`;
      for(let c=1;c<=COLS;c++){
        const hit = t.chapters.includes(c);
        const x=PAD_L+(c-1)*CELL_W;
        const cls = hit ? `fill="${t.color}" fill-opacity="0.85" stroke="#fff" stroke-width="0.5"` : `fill="#f8fafc"`;
        if(hit){ svg += `<rect x="${x}" y="${y}" width="${CELL_W}" height="${CELL_H}" ${cls} data-tech="${t.label}" data-ch="${c}" class="tech-cell cursor-pointer hover:stroke-gray-700"/>`; }
        else { svg += `<rect x="${x}" y="${y}" width="${CELL_W}" height="${CELL_H}" ${cls}/>`; }
      }
    });
    svg += `</svg>`;

    el.innerHTML = `
      <h3 class="sub-h mb-2">叙事技法 · Narrative Technique × 120 回</h3>
      <p class="text-sm text-gray-600 mb-3">
        十種叙事技法在一百二十回的落點热图（毛宗崗評點体系）。
        深色格 = 該回明顯使用此技法。點擊查看該技法說明 + 跳轉阅读器。
      </p>
      <div class="overflow-x-auto">${svg}</div>
      <div id="tech-detail" class="mt-4 border border-gray-200 rounded-lg p-4 bg-white min-h-[120px] text-sm text-gray-500">
        點擊上方热图格子查看技法說明與落點回目。
      </div>
    `;

    const detail = el.querySelector('#tech-detail');
    function showTech(t){
      const chs = t.chapters.slice().sort((a,b)=>a-b);
      detail.innerHTML = `
        <div class="flex items-center gap-2 mb-2">
          <span class="inline-block w-3 h-3 rounded-full" style="background:${t.color}"></span>
          <h4 class="text-lg font-bold">${t.label}</h4>
          <span class="text-xs text-gray-500">${t.note||''}</span>
        </div>
        <p class="text-sm text-gray-700 mb-2">${t.desc}</p>
        <div class="flex flex-wrap gap-1">
          ${chs.map(c=>`<a href="read.html?edition=mao&unit=${c}" class="text-xs px-2 py-0.5 rounded" style="background:${t.color}20;color:${t.color}">第${c}回</a>`).join('')}
        </div>
      `;
    }
    el.querySelectorAll('.tech-cell').forEach(cell=>{
      cell.addEventListener('click', ()=>{
        const ch = +cell.dataset.ch;
        const label = cell.dataset.tech;
        const t = techs.find(x=>x.label===label);
        if(t){ showTech(t); window.open('read.html?edition=mao&unit='+ch, '_blank'); }
      });
    });
  }

  /* ======== T7 义理漂移 Doctrine Drift ======== */
  function renderTopicDoctrineDrift(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const drift = topics.doctrineDrifts || {};
    const doctrines = topics.doctrines || [];
    const density = drift.density || {};
    const narratives = drift.narratives || [];
    const revisions = drift.revisions || [];
    const editionMeta = {
      mao:{name:'毛宗崗评本', color:'#dc2626', era:'1679', system:'评本'},
      jiajing:{name:'嘉靖壬午本', color:'#2563eb', era:'1522', system:'志傳'},
      jiajingWs:{name:'嘉靖维基轉錄', color:'#60a5fa', era:'1522', system:'志傳'},
      huiping:{name:'七家汇评本', color:'#9333ea', era:'清', system:'汇评'},
      yuxiangdou:{name:'余象斗評林', color:'#059669', era:'1598', system:'志傳'},
      zhouyue:{name:'周曰校本', color:'#14b8a6', era:'1591', system:'志傳'},
      lizhuowu:{name:'李卓吾评本', color:'#ea580c', era:'萬曆', system:'评本'},
      zhongbojing:{name:'钟伯敬评本', color:'#64748b', era:'明末', system:'评本'}
    };
    const edIds = Object.keys(density).filter(id=> density[id] && density[id].length===12);
    if(!edIds.length || !doctrines.length){ el.innerHTML = '<p class="p3 text-gray-500">义理漂移数据未加载。</p>'; return; }

    const doctLabels = doctrines.map(d=>d.label);
    const doctColors = doctrines.map(d=>d.color);

    el.innerHTML = `
      <div class="mb-6">
        <h3 class="sub-h mb-2">义理漂移 · Doctrine Drift</h3>
        <p class="text-sm text-gray-600 mb-4">
          同一部《三國演義》，八種版本對十二種义理概念的強度分佈完全不同。
          毛宗崗把「正統」提升為纲领，嘉靖本把「勇烈」放在首位，志傳評林重情節輕義理，
          評點家則在嘉靖與毛本之間找到了屬於自己的道德坐標。
          這不是誰改誰的問題——這是一部小說如何隨著阅读史被不斷重寫的故事。
        </p>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- 雷达图 -->
          <div class="border border-gray-200 rounded-lg p-4 bg-white">
            <h4 class="text-sm font-bold mb-2">多版本义理密度雷達圖</h4>
            <div id="drift-radar" style="height:320px"></div>
            <div class="flex flex-wrap gap-1.5 mt-2 text-[11px]">
              ${edIds.map(id=>{ const m=editionMeta[id]; return `<span data-ed="${id}" class="ed-legend inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-gray-200 cursor-pointer hover:border-gray-500" style="border-left-color:${m.color};border-left-width:3px">${m.name}</span>`; }).join('')}
            </div>
          </div>
          <!-- 堆叠条形图 -->
          <div class="border border-gray-200 rounded-lg p-4 bg-white">
            <h4 class="text-sm font-bold mb-2">各版本义理分布堆疊</h4>
            <div id="drift-bar" style="height:320px"></div>
          </div>
        </div>
      </div>

      <!-- 漂移叙事切换 -->
      <div class="border border-gray-200 rounded-lg p-5 bg-white mb-6">
        <h4 class="text-sm font-bold mb-3">三段漂移敘事</h4>
        <div class="flex gap-2 flex-wrap mb-4">
          ${narratives.map((n,i)=>`<button data-nid="${n.id}" class="narr-btn px-3 py-1.5 rounded text-sm border hover:bg-gray-50 transition-colors ${i===0?'border-gray-700 bg-gray-100 font-bold':'border-gray-300'}">${n.title.split('：')[0]}</button>`).join('')}
        </div>
        <div id="narr-detail" class="min-h-[180px]">${renderNarr(narratives[0])}</div>
      </div>

      <!-- 改笔案例 -->
      <div>
        <h4 class="text-sm font-bold mb-3">毛宗崗改筆四案</h4>
        <p class="text-xs text-gray-500 mb-3">嘉靖壬午本原文 vs 毛宗崗改後 · 一字之差重塑義理</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${revisions.map(r=>`
            <div class="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-sm transition-shadow">
              <div class="flex items-center gap-2 mb-2">
                <span class="text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded">第${r.chapter}回</span>
                <span class="text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">${r.doctrine}</span>
              </div>
              <div class="space-y-1.5 text-xs">
                <div class="flex gap-2">
                  <span class="shrink-0 text-gray-400 w-14">嘉靖本：</span>
                  <span class="italic text-gray-600">"${r.jiajing}"</span>
                </div>
                <div class="flex gap-2">
                  <span class="shrink-0 text-red-500 w-14">毛宗崗：</span>
                  <span class="italic font-bold text-gray-800">"${r.mao}"</span>
                </div>
              </div>
              <p class="mt-2 text-sm text-gray-700 leading-relaxed">${r.impact}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    function renderNarr(n){
      const vers = (n.versions||[]).map(id=> editionMeta[id]?.name || id);
      return `
        <div class="mb-2">
          <h5 class="text-lg font-bold mb-1">${n.title}</h5>
          <p class="text-xs text-gray-500">涉及版本：${vers.join(' · ')}</p>
        </div>
        <div class="space-y-2">
          ${(n.text||[]).map((p,i)=>`<p class="text-sm leading-relaxed text-gray-700">
            <span class="inline-block w-6 h-6 rounded-full bg-gray-200 text-gray-700 text-xs font-bold leading-6 text-center mr-2">${i+1}</span>
            ${p}
          </p>`).join('')}
        </div>
        <p class="mt-3 text-sm font-bold border-l-4 border-amber-400 pl-3 py-1 bg-amber-50 text-amber-900">結語：${n.verdict}</p>
      `;
    }

    // 雷达图
    setTimeout(()=>{
      const r = document.getElementById('drift-radar'); if(!r) return;
      const chart = echarts.init(r);
      const series = edIds.map(id=>{
        const m = editionMeta[id];
        return {
          name:m.name,
          type:'radar',
          data:[{ value:density[id], name:m.name, areaStyle:{ opacity:0.15, color:m.color }, lineStyle:{ color:m.color }, itemStyle:{ color:m.color } }]
        };
      });
      chart.setOption({
        tooltip:{},
        legend:{ show:false },
        radar:{
          indicator: doctLabels.map((l,i)=>({ name:l, max:5 })),
          shape:'polygon',
          splitNumber:5,
          axisName:{ color:'#475569', fontSize:11 },
          splitArea:{ areaStyle:{ color:['#f8fafc','#f1f5f9'] } }
        },
        series
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 100);

    // 堆叠条形图
    setTimeout(()=>{
      const b = document.getElementById('drift-bar'); if(!b) return;
      const chart = echarts.init(b);
      // 只取前 5 核心概念（outer ring）用于堆叠，更可读
      const outerDoctIdx = doctrines.filter(d=>d.ring==='outer').map(d=> doctrines.indexOf(d));
      const stackedSeries = outerDoctIdx.map((di,si)=>({
        name: doctLabels[di],
        type:'bar',
        stack:'total',
        emphasis:{ focus:'series' },
        itemStyle:{ color: doctColors[di] },
        data: edIds.map(id=> density[id][di])
      }));
      chart.setOption({
        tooltip:{ trigger:'axis', axisPointer:{ type:'shadow' } },
        legend:{ top:26, textStyle:{ fontSize:11 } },
        grid:{ left:80, right:20, top:70, bottom:20 },
        xAxis:{ type:'value', max:25 },
        yAxis:{ type:'category', data: edIds.map(id=> editionMeta[id].name), axisLabel:{ fontSize:11 } },
        series: stackedSeries
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 200);

    // 叙事切换
    el.querySelectorAll('.narr-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.nid;
        const n = narratives.find(x=>x.id===id);
        if(n){
          document.querySelectorAll('.narr-btn').forEach(b=>{
            b.classList.remove('border-gray-700','bg-gray-100','font-bold');
            b.classList.add('border-gray-300');
          });
          btn.classList.add('border-gray-700','bg-gray-100','font-bold');
          btn.classList.remove('border-gray-300');
          el.querySelector('#narr-detail').innerHTML = renderNarr(n);
        }
      });
    });
  }

  /* ======== T10 多版本回目比对 Edition Head Comparison ======== */
  function renderTopicComparison(el){
    const EH = (typeof window !== 'undefined') ? window.EDITION_HEADS : null;
    if(!EH){ el.innerHTML = '<p class="p3 text-gray-500">edition-heads.js 未加载。</p>'; return; }
    const drift = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS.doctrineDrifts : null;
    const mao2yxd = (drift && EH.mao2yxd) ? EH.mao2yxd : null;
    const mao2jj  = (drift && EH.mao2jj)  ? EH.mao2jj  : null;

    const edMeta = {
      mao:         { name:'毛宗崗评本',       color:'#dc2626', kind:'回制' },
      jiajing:     { name:'嘉靖壬午本',       color:'#2563eb', kind:'則制' },
      huiping:     { name:'七家汇评本',       color:'#9333ea', kind:'回制' },
      lizhuowu:    { name:'李卓吾评本',       color:'#ea580c', kind:'回制' },
      zhongbojing: { name:'钟伯敬评本',       color:'#64748b', kind:'回制' },
      liyu:        { name:'笠翁评阅本',       color:'#0891b2', kind:'回制' },
      yuxiangdou:  { name:'余象斗評林',       color:'#059669', kind:'則制' },
      zhouyue:     { name:'周曰校刊本',       color:'#14b8a6', kind:'則制' }
    };
    const allIds = Object.keys(edMeta);
    const defaultSel = ['mao','jiajing','yuxiangdou','huiping','lizhuowu'];

    // 映射：毛本回 N → 版本 ed 的单元区间 [s,e] 或 单元号（回制）
    function mapMao2(N, ed){
      const eh = EH[ed];
      if(!eh) return null;
      if(eh.unitCount === 0) return null;
      const mk = edMeta[ed].kind;
      if(mk === '回制'){
        if(N <= eh.unitCount) return { s:N, e:N };
        return null;
      }
      if(mk === '則制'){
        // 用预计算映射
        if(ed === 'yuxiangdou' && mao2yxd){ const m=mao2yxd[N-1]; return m?{s:m.start,e:m.end}:null; }
        if(ed === 'jiajing' && mao2jj){ const m=mao2jj[N-1]; return m?{s:m.start,e:m.end}:null; }
        // 其他则制：等比换算
        const tot = eh.unitCount;
        const s = Math.max(1, Math.round((N-1)/120*tot)+1);
        const e = Math.min(tot, Math.round(N/120*tot));
        return { s, e };
      }
      return null;
    }

    function getUnitsRange(ed, s, e){
      const eh = EH[ed];
      if(!eh) return [];
      return eh.units.filter(u => u.n >= s && u.n <= e);
    }

    el.innerHTML = `
      <div class="mb-4">
        <h3 class="sub-h mb-2">多版本回目比对 · Edition Head-to-Head</h3>
        <p class="text-sm text-gray-600 mb-3">
          以毛宗崗评本一百二十回為錨，横向对比嘉靖壬午本（244 则）、志傳評林（180 则）、
          汇评本與三家评本（各 120 回）的回目文字差異。
          則制版本按 UnitMapping 锚点插值對齊（近似對齊，非精確）。
          點擊任一條目可跳轉對應版本阅读器。
        </p>
        <div class="flex flex-wrap gap-2 mb-2">
          <span class="text-xs text-gray-500 py-1">選定版本：</span>
          ${allIds.map(id=>{
            const m = edMeta[id];
            const isDef = defaultSel.includes(id);
            return `<button data-ed="${id}" class="cmp-ed px-3 py-1 rounded-full border text-xs transition-colors ${isDef?'font-bold':'bg-white'}" style="border-color:${m.color};${isDef?'background:'+m.color+'15':'background:white'};color:${isDef?m.color:'#64748b'}">${m.name}</button>`;
          }).join('')}
          <button data-ed="__all" class="cmp-ed px-3 py-1 rounded-full border border-gray-400 text-xs hover:bg-gray-100">全選</button>
          <button data-ed="__core" class="cmp-ed px-3 py-1 rounded-full border border-gray-400 text-xs hover:bg-gray-100">核心 5 版</button>
        </div>
        <div id="cmp-table-wrap" class="border border-gray-200 rounded-lg overflow-hidden">
          <!-- 动态填充 -->
        </div>
      </div>
    `;

    function renderTable(selectedIds){
      const wrap = el.querySelector('#cmp-table-wrap');
      const heads = selectedIds.map(id=> edMeta[id]);
      // 表头
      let html = `<div class="overflow-x-auto max-h-[640px]">`;
      html += `<table class="w-full text-sm border-collapse"><thead class="sticky top-0 z-10 bg-gray-50"><tr>
        <th class="w-16 px-2 py-2 text-left border-b border-gray-200 bg-white">毛本回</th>
        ${heads.map(h=>`<th class="px-3 py-2 text-left border-b border-gray-200 min-w-[200px] bg-white" style="border-top:3px solid ${h.color}">
          <div class="font-bold text-gray-800">${h.name}</div>
          <div class="text-xs text-gray-500">${h.kind} · ${EH[Object.keys(edMeta).find(k=>edMeta[k]===h)]?.unitCount||'?'}</div>
        </th>`).join('')}
      </tr></thead><tbody>`;

      const maoEh = EH.mao;
      for(let N=1; N<=120; N++){
        const maoUnit = maoEh.units.find(u=>u.n===N);
        html += `<tr class="${N%2?'bg-white':'bg-gray-50/50'} hover:bg-amber-50/50">`;
        html += `<td class="px-2 py-2 align-top border-b border-gray-100"><a href="read.html?edition=mao&unit=${N}" class="text-xs font-mono bg-red-50 text-red-700 px-1.5 py-0.5 rounded hover:bg-red-100">${N}</a></td>`;
        for(const eid of selectedIds){
          const eh = EH[eid];
          const m = mapMao2(N, eid);
          if(!m){ html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs text-gray-400">—</td>`; continue; }
          const units = getUnitsRange(eid, m.s, m.e);
          const color = edMeta[eid].color;
          if(edMeta[eid].kind === '回制'){
            const u = units[0];
            if(!u){ html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs text-gray-400">—</td>`; continue; }
            html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs">
              <a href="read.html?edition=${eid}&unit=${u.n}" class="block hover:underline">
                <span class="font-mono text-[10px] text-gray-400">${u.n}</span>
                <span style="color:${color}" class="font-medium">${(u.title||'').replace(/^第[0-9零一二三四五六七八九十百]+[回則]\s*/,'')}</span>
              </a>
            </td>`;
          } else {
            if(units.length===0){ html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs text-gray-400">—</td>`; continue; }
            html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs">
              <div class="flex flex-col gap-0.5">
                ${units.slice(0,4).map(u=>`<a href="read.html?edition=${eid}&unit=${u.n}" class="block hover:underline">
                  <span class="font-mono text-[10px] text-gray-400">${u.n}</span>
                  <span class="text-gray-700">${(u.title||'').replace(/^第[0-9零一二三四五六七八九十百]+則\s*/,'').slice(0,18)}</span>
                </a>`).join('')}
                ${units.length>4?`<span class="text-[10px] text-gray-400">…另有 ${units.length-4} 則</span>`:''}
              </div>
            </td>`;
          }
        }
        html += `</tr>`;
      }
      html += `</tbody></table></div>`;
      wrap.innerHTML = html;
    }

    let curSel = [...defaultSel];
    let diffOn = true;       // 默认开
    let diffBase = 'mao';    // 基准版本（毛本）

    // --- Diff helper（inline LCS，O(n*m)，单元题名均 <40 字）---
    // 归一化：去掉「第N回/則」前缀 + 全角空格/换行
    function normalizeTitle(s){
      return String(s||'')
        .replace(/^第[0-9零一二三四五六七八九十百]+[回則]\s*/,'')
        .replace(/\s+/g,'')
        .replace(/\u3000/g,'');
    }
    function lcsDiff(aRaw, bRaw){
      const a = normalizeTitle(aRaw);
      const b = normalizeTitle(bRaw);
      if(!a && !b) return [];
      if(!a) return [...b].map(ch=>({op:'+',ch}));
      if(!b) return [...a].map(ch=>({op:'-',ch}));
      const m = a.length, n = b.length;
      // DP 表
      const dp = new Array(m+1);
      for(let i=0;i<=m;i++) dp[i] = new Array(n+1).fill(0);
      for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){
        if(a[i-1]===b[j-1]) dp[i][j] = dp[i-1][j-1]+1;
        else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
      }
      // 回溯产生编辑脚本
      const ops = [];
      let i=m, j=n;
      while(i>0 || j>0){
        if(i>0 && j>0 && a[i-1]===b[j-1]){ ops.unshift({op:'=',ch:a[i-1]}); i--; j--; }
        else if(j>0 && (i===0 || dp[i][j-1] >= dp[i-1][j])){ ops.unshift({op:'+',ch:b[j-1]}); j--; }
        else { ops.unshift({op:'-',ch:a[i-1]}); i--; }
      }
      return ops;
    }
    // 渲染 diff 到 HTML；只高亮 target 版本里「不同于 base」的部分
    // 规则：删除（base 有 target 无）= 红底灰字删除线；新增（target 有 base 无）= 绿底
    function renderDiffCell(baseRaw, targetRaw, color){
      const ops = lcsDiff(baseRaw, targetRaw);
      if(ops.length===0) return `<span style="color:${color}" class="font-medium">${normalizeTitle(targetRaw)}</span>`;
      // 如果全相同（无 + - ops），直接返回
      const hasDiff = ops.some(o=>o.op!=='=');
      if(!hasDiff) return `<span style="color:${color}" class="font-medium">${normalizeTitle(targetRaw)}</span>`;
      let html = `<span style="color:${color}" class="font-medium">`;
      for(const op of ops){
        if(op.op==='=') html += escapeHtml(op.ch);
        else if(op.op==='+') html += `<span class="diff-add" title="新增">${escapeHtml(op.ch)}</span>`;
        else if(op.op==='-') html += `<span class="diff-del" title="毛本有此字，本版删">${escapeHtml(op.ch)}</span>`;
      }
      html += `</span>`;
      return html;
    }
    function escapeHtml(s){ return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

    // 表头加 Diff 控件
    function renderHeader(){
      return `
        <div class="flex items-center gap-3 mb-2">
          <span class="text-xs text-gray-500 font-bold">文字 Diff：</span>
          <label class="inline-flex items-center gap-1 text-xs cursor-pointer">
            <input type="checkbox" id="diff-toggle" ${diffOn?'checked':''} class="rounded"> 开启
          </label>
          <span class="text-xs text-gray-400 ml-1">基准：</span>
          <select id="diff-base" class="text-xs border border-gray-300 rounded px-1.5 py-0.5 bg-white">
            ${Object.entries(edMeta).map(([id,m])=>`<option value="${id}" ${id===diffBase?'selected':''}>${m.name}</option>`).join('')}
          </select>
          <span class="flex items-center gap-2 text-xs ml-2">
            <span class="inline-flex items-center gap-1"><span class="w-2 h-4 bg-red-100 border border-red-300 rounded-sm"></span><span class="text-gray-500">本版删字</span></span>
            <span class="inline-flex items-center gap-1"><span class="w-2 h-4 bg-green-100 border border-green-300 rounded-sm"></span><span class="text-gray-500">本版增字</span></span>
          </span>
        </div>
      `;
    }

    function renderTable(selectedIds){
      const wrap = el.querySelector('#cmp-table-wrap');
      const heads = selectedIds.map(id=> edMeta[id]);
      const baseEh = EH[diffBase] || EH.mao;
      let html = renderHeader();
      html += `<div class="overflow-x-auto max-h-[640px]">`;
      html += `<table class="w-full text-sm border-collapse"><thead class="sticky top-0 z-10 bg-gray-50"><tr>
        <th class="w-16 px-2 py-2 text-left border-b border-gray-200 bg-white">毛本回</th>
        ${heads.map(h=>`<th class="px-3 py-2 text-left border-b border-gray-200 min-w-[200px] bg-white" style="border-top:3px solid ${h.color}">
          <div class="font-bold text-gray-800">${h.name}</div>
          <div class="text-xs text-gray-500">${h.kind} · ${EH[Object.keys(edMeta).find(k=>edMeta[k]===h)]?.unitCount||'?'}</div>
          ${Object.keys(edMeta).find(k=>edMeta[k]===h)===diffBase ? `<span class="text-[10px] text-amber-700 bg-amber-50 px-1 rounded border border-amber-200 ml-1">基準</span>` : ''}
        </th>`).join('')}
      </tr></thead><tbody>`;

      const maoEh = EH.mao;
      for(let N=1; N<=120; N++){
        const maoUnit = maoEh.units.find(u=>u.n===N);
        // 基准版本的 title（用于 diff 其他列）
        const baseEhRow = EH[diffBase];
        let baseUnitTitle = '';
        const baseMap = mapMao2(N, diffBase);
        if(baseMap){
          const baseUnits = getUnitsRange(diffBase, baseMap.s, baseMap.e);
          // 取第一个单元做基准（回制），或取整个拼接（则制）
          baseUnitTitle = baseUnits.map(u=>u.title).join(' · ');
        }
        html += `<tr class="${N%2?'bg-white':'bg-gray-50/50'} hover:bg-amber-50/50">`;
        html += `<td class="px-2 py-2 align-top border-b border-gray-100"><a href="read.html?edition=mao&unit=${N}" class="text-xs font-mono bg-red-50 text-red-700 px-1.5 py-0.5 rounded hover:bg-red-100">${N}</a></td>`;
        for(const eid of selectedIds){
          const eh = EH[eid];
          const m = mapMao2(N, eid);
          if(!m){ html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs text-gray-400">—</td>`; continue; }
          const units = getUnitsRange(eid, m.s, m.e);
          const color = edMeta[eid].color;
          if(units.length===0){ html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs text-gray-400">—</td>`; continue; }

          if(edMeta[eid].kind === '回制'){
            const u = units[0];
            const displayTitle = normalizeTitle(u.title);
            const diffHt = diffOn ? renderDiffCell(baseUnitTitle, u.title, color) :
              `<span style="color:${color}" class="font-medium">${displayTitle}</span>`;
            html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs">
              <a href="read.html?edition=${eid}&unit=${u.n}" class="block hover:underline">
                <span class="font-mono text-[10px] text-gray-400">${u.n}</span>
                ${diffHt}
              </a>
            </td>`;
          } else {
            // 则制：取前 3 则做拼接比较
            const slice = units.slice(0, 3);
            const targetTitleJoin = slice.map(u=>u.title).join(' · ');
            const diffHt = diffOn ? renderDiffCell(baseUnitTitle, targetTitleJoin, color) :
              slice.map(u=>`<div>${u.n} ${normalizeTitle(u.title).slice(0,18)}</div>`).join('');
            html += `<td class="px-3 py-2 align-top border-b border-gray-100 text-xs">
              <div class="flex flex-col gap-0.5">
                ${slice.map(u=>`<a href="read.html?edition=${eid}&unit=${u.n}" class="block hover:underline">
                  <span class="font-mono text-[10px] text-gray-400">${u.n}</span>
                  ${diffOn ? '' : `<span class="text-gray-700">${normalizeTitle(u.title).slice(0,18)}</span>`}
                </a>`).join('')}
                ${diffOn ? `<div style="color:${color}">${diffHt}</div>` : ''}
                ${units.length>3?`<span class="text-[10px] text-gray-400">…另有 ${units.length-3} 則</span>`:''}
              </div>
            </td>`;
          }
        }
        html += `</tr>`;
      }
      html += `</tbody></table></div>`;
      wrap.innerHTML = html;
      // 重新绑定 diff 控件
      const tog = el.querySelector('#diff-toggle');
      if(tog){ tog.addEventListener('change', ()=>{ diffOn = tog.checked; renderTable(curSel); }); }
      const baseSel = el.querySelector('#diff-base');
      if(baseSel){ baseSel.addEventListener('change', ()=>{ diffBase = baseSel.value; renderTable(curSel); }); }
    }
    renderTable(curSel);

    el.querySelectorAll('.cmp-ed').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const id = btn.dataset.ed;
        if(id==='__all'){ curSel=[...allIds]; }
        else if(id==='__core'){ curSel=[...defaultSel]; }
        else {
          if(curSel.includes(id)){
            if(curSel.length>1) curSel = curSel.filter(x=>x!==id);
          } else { curSel.push(id); }
        }
        // 更新按钮视觉
        el.querySelectorAll('.cmp-ed').forEach(b=>{
          const bid = b.dataset.ed;
          if(bid==='__all'||bid==='__core') return;
          const m = edMeta[bid];
          const on = curSel.includes(bid);
          b.classList.toggle('font-bold', on);
          b.style.background = on ? m.color+'15' : 'white';
          b.style.color = on ? m.color : '#64748b';
        });
        renderTable(curSel);
      });
    });
  }

  /* ======== T12 版本密度热图 Edition Density Heatmap ======== */
  function renderTopicDensityHeatmap(el){
    const EH = (typeof window !== 'undefined') ? window.EDITION_HEADS : null;
    if(!EH){ el.innerHTML = '<p class="p3 text-gray-500">edition-heads.js 未加载。</p>'; return; }
    // 选择密度 = 该版本在毛本第 N 回对应的单元数量（则制版本：则数 / 回：1）
    // 先复用 renderTopicComparison 的 mapMao2 思路：内联简化
    const edOrder = ['mao','jiajing','huiping','lizhuowu','zhongbojing','liyu','yuxiangdou','zhouyue'];
    const edLabel = { mao:'毛宗岗120回', jiajing:'嘉靖壬午244则', huiping:'七家汇评120回',
      lizhuowu:'李卓吾120回', zhongbojing:'钟伯敬120回', liyu:'笠翁120回',
      yuxiangdou:'余象斗180则', zhouyue:'周曰校245则' };
    const edColor = { mao:'#dc2626', jiajing:'#2563eb', huiping:'#9333ea', lizhuowu:'#ea580c',
      zhongbojing:'#64748b', liyu:'#0891b2', yuxiangdou:'#059669', zhouyue:'#14b8a6' };
    const edKind = { mao:'回制', jiajing:'則制', huiping:'回制', lizhuowu:'回制',
      zhongbojing:'回制', liyu:'回制', yuxiangdou:'則制', zhouyue:'則制' };

    // 构建密度矩阵：density[N-1][ei] = 该版本在毛本第 N 回的单元数
    const mao2yxd = EH.mao2yxd;
    const mao2jj  = EH.mao2jj;
    function mapTo(N, ed){
      const eh = EH[ed]; if(!eh || eh.unitCount===0) return null;
      if(edKind[ed]==='回制') return {s:N, e:N};
      // 则制：用预计算
      if(ed==='yuxiangdou' && mao2yxd){ const m=mao2yxd[N-1]; return m?{s:m.start,e:m.end}:null; }
      if(ed==='jiajing' && mao2jj){ const m=mao2jj[N-1]; return m?{s:m.start,e:m.end}:null; }
      const tot = eh.unitCount;
      return { s: Math.max(1, Math.round((N-1)/120*tot)+1), e: Math.min(tot, Math.round(N/120*tot)) };
    }

    // ECharts heatmap data
    const heatData = []; // [col(回), row(版本idx), density/单元数]
    for(let ei=0; ei<edOrder.length; ei++){
      const ed = edOrder[ei];
      for(let N=1; N<=120; N++){
        const m = mapTo(N, ed);
        if(!m){ heatData.push([N-1, ei, 0]); continue; }
        const units = EH[ed].units.filter(u=> u.n>=m.s && u.n<=m.e);
        heatData.push([N-1, ei, units.length || 0]);
      }
    }
    // 毛本自身密度恒 1（每回 1 单元），设为 null 让图上显示为纯色参考列
    for(let N=1; N<=120; N++){ heatData[(N-1)*edOrder.length][2] = null; }

    el.innerHTML = `
      <h3 class="sub-h mb-2">版本密度热图 · Edition Density Heatmap</h3>
      <p class="text-sm text-gray-600 mb-3">
        以毛宗崗评本 120 回為毛細管横轴，8 版本為纵轴。
        格子顏色越深 = 該版本在毛本对應回的單元越多（則制版本按 UnitMapping 锚点插值對齊，近似）。
        毛本自身為基準（每回 1 單元，色值 1）。
      </p>
      <div id="density-chart" style="height:360px"></div>
      <div class="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
        ${edOrder.map(ed=>{
          const eh = EH[ed];
          return `<div class="border border-gray-200 rounded p-2 bg-white">
            <div class="font-bold" style="color:${edColor[ed]}">${edLabel[ed]}</div>
            <div class="text-gray-500">${edKind[ed]} · 總 ${eh.unitCount} 單元</div>
          </div>`;
        }).join('')}
      </div>
    `;

    setTimeout(()=>{
      const el2 = document.getElementById('density-chart'); if(!el2) return;
      const chart = echarts.init(el2);
      // 回号轴（每 20 回一个刻度）
      const xLabels = new Array(120).fill(0).map((_,i)=> (i+1)%20===0 || i===0 ? (i+1)+'回' : '');
      // 版本轴
      const yLabels = edOrder.map(id=> edLabel[id]);
      // 数值：为了让毛本显示为浅绿（值 1），则制版本（2-6 单元）显示为更深的渐变色
      chart.setOption({
        title:{ text:'八版本 · 毛本 120 回對應單元數', left:'center', textStyle:{ fontSize:13, fontWeight:'normal', color:'#475569' } },
        tooltip:{
          formatter: p=>{
            const ed = edOrder[p.data[1]];
            const eh = EH[ed];
            const m = mapTo(p.data[0]+1, ed);
            let txt = `<b>${edLabel[ed]} · 毛本第${p.data[0]+1}回</b><br/>單元數：<b>${p.data[2]}</b>`;
            if(m){
              txt += `<br/>範圍：${m.s} – ${m.e}；共 ${m.e-m.s+1} 個單元`;
              const units = eh.units.filter(u=> u.n>=m.s && u.n<=m.e);
              txt += '<br/>'+units.slice(0,3).map(u=> `${u.n}. ${(u.title||'').replace(/^第[0-9零一二三四五六七八九十百]+[回則]\s*/,'').slice(0,14)}`).join('<br/>');
              if(units.length>3) txt += `<br/>…另有 ${units.length-3} 個`;
            }
            return txt;
          }
        },
        grid:{ left:140, right:20, top:40, bottom:30 },
        xAxis:{
          type:'category', data:xLabels, name:'毛本回', nameLocation:'end', nameGap:10,
          axisLabel:{ interval:0, fontSize:10 }, splitArea:{ show:false }
        },
        yAxis:{ type:'category', data:yLabels, axisLabel:{ fontSize:11 } },
        visualMap:{
          min:0, max:6, calculable:true, orient:'horizontal', left:'center', bottom:0,
          inRange:{ color:['#ffffff','#ecfdf5','#86efac','#22c55e','#15803d','#064e3b'] },
          textStyle:{ fontSize:10 }
        },
        series:[{
          type:'heatmap', data:heatData,
          emphasis:{ itemStyle:{ shadowBlur:10, shadowColor:'rgba(0,0,0,0.4)' } }
        }]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======== T13 自动提取毛宗岗改笔 Auto Revision Extractor ======== */
  function renderTopicAutoRevisions(el){
    const EH = (typeof window !== 'undefined') ? window.EDITION_HEADS : null;
    if(!EH){ el.innerHTML = '<p class="p3 text-gray-500">edition-heads.js 未加载。</p>'; return; }
    // --- 内联 LCS helper（与 T11 同构）---
    function norm(s){ return String(s||'').replace(/^第[0-9零一二三四五六七八九十百]+[回則]\s*/,'').replace(/\s+/g,'').replace(/\u3000/g,''); }
    function lcsDiff(aRaw, bRaw){
      const a = norm(aRaw), b = norm(bRaw);
      if(!a && !b) return [];
      if(!a) return [...b].map(ch=>({op:'+',ch}));
      if(!b) return [...a].map(ch=>({op:'-',ch}));
      const m=a.length, n=b.length;
      const dp = new Array(m+1); for(let i=0;i<=m;i++) dp[i] = new Array(n+1).fill(0);
      for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){
        if(a[i-1]===b[j-1]) dp[i][j] = dp[i-1][j-1]+1;
        else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
      }
      const ops = []; let i=m, j=n;
      while(i>0||j>0){
        if(i>0&&j>0&&a[i-1]===b[j-1]){ ops.unshift({op:'=',ch:a[i-1]}); i--; j--; }
        else if(j>0&&(i===0||dp[i][j-1]>=dp[i-1][j])){ ops.unshift({op:'+',ch:b[j-1]}); j--; }
        else { ops.unshift({op:'-',ch:a[i-1]}); i--; }
      }
      return ops;
    }
    function escapeHtml(s){ return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
    function scoreOps(ops){
      let del=0, add=0;
      for(const o of ops){ if(o.op==='-') del++; else if(o.op==='+') add++; }
      return { del, add, total: del+add };
    }
    function renderDiffHtml(baseRaw, targetRaw, color='#0f172a'){
      const ops = lcsDiff(baseRaw, targetRaw);
      let html = `<span style="color:${color}" class="font-medium">`;
      for(const op of ops){
        if(op.op==='=') html += escapeHtml(op.ch);
        else if(op.op==='+') html += `<span class="diff-add">${escapeHtml(op.ch)}</span>`;
        else html += `<span class="diff-del">${escapeHtml(op.ch)}</span>`;
      }
      html += `</span>`;
      return html;
    }

    // --- 映射 ---
    const mao2yxd = EH.mao2yxd, mao2jj = EH.mao2jj;
    function mapTo(N, ed){
      const eh = EH[ed]; if(!eh || eh.unitCount===0) return null;
      if(['mao','huiping','lizhuowu','zhongbojing','liyu'].includes(ed)) return {s:N, e:N};
      if(ed==='yuxiangdou' && mao2yxd){ const m=mao2yxd[N-1]; return m?{s:m.start,e:m.end}:null; }
      if(ed==='jiajing' && mao2jj){ const m=mao2jj[N-1]; return m?{s:m.start,e:m.end}:null; }
      if(ed==='zhouyue'){
        const tot = eh.unitCount; const s = Math.max(1, Math.round((N-1)/120*tot)+1); const e = Math.min(tot, Math.round(N/120*tot));
        return {s,e};
      }
      const tot = eh.unitCount; return {s:Math.max(1, Math.round((N-1)/120*tot)+1), e:Math.min(tot, Math.round(N/120*tot))};
    }

    // --- 元数据 ---
    const edMeta = {
      mao:{name:'毛宗崗评本',color:'#dc2626'}, jiajing:{name:'嘉靖壬午本',color:'#2563eb'},
      huiping:{name:'七家汇评本',color:'#9333ea'}, lizhuowu:{name:'李卓吾评本',color:'#ea580c'},
      zhongbojing:{name:'钟伯敬评本',color:'#64748b'}, liyu:{name:'笠翁评阅本',color:'#0891b2'},
      yuxiangdou:{name:'余象斗評林',color:'#059669'}, zhouyue:{name:'周曰校刊本',color:'#14b8a6'}
    };
    // 对比对：base（毛本）vs target（嘉靖）自动生成改笔
    let baseEd = 'jiajing'; let targetEd = 'mao';

    // --- 生成 120 回 diff 数据 ---
    function buildScores(){
      const rows = [];
      for(let N=1; N<=120; N++){
        const baseM = mapTo(N, baseEd);
        const tgtM = mapTo(N, targetEd);
        if(!baseM || !tgtM) continue;
        const baseEh = EH[baseEd];
        const tgtEh = EH[targetEd];
        const baseTitle = baseEh.units.filter(u=> u.n>=baseM.s && u.n<=baseM.e).map(u=>u.title).join(' · ');
        const tgtTitle  = tgtEh.units.filter(u=> u.n>=tgtM.s && u.n<=tgtM.e).map(u=>u.title).join(' · ');
        const ops = lcsDiff(baseTitle, tgtTitle);
        const sc = scoreOps(ops);
        rows.push({ N, baseTitle, tgtTitle, ops, ...sc, scTotal:sc.total });
      }
      return rows;
    }
    let rows = buildScores();
    // 排序：按 scTotal 降序
    rows.sort((a,b)=> b.scTotal - a.scTotal);

    // --- impact 模板 ---
    function autoImpact(r){
      const sc = scoreOps(r.ops);
      // 取 top 3 / 最小片段
      const addChs = []; const delChs = [];
      for(const o of r.ops){
        if(o.op==='+') addChs.push(o.ch);
        else if(o.op==='-') delChs.push(o.ch);
      }
      const addSnippet = addChs.join('').slice(0, 12);
      const delSnippet = delChs.join('').slice(0, 12);
      const maxLen = Math.max(norm(r.baseTitle).length, norm(r.tgtTitle).length) || 1;
      const pct = (sc.total / maxLen * 100).toFixed(0);
      const baseKind = ['mao','huiping','lizhuowu','zhongbojing','liyu'].includes(baseEd) ? '回' : '則';
      if(sc.del===0 && sc.add>0){
        return `毛本在${edMeta[baseEd].name}${baseKind}第${r.N}回基礎上**增飾**了 ${sc.add} 字（增字率 ${pct}%）：「${addSnippet}」。`;
      } else if(sc.add===0 && sc.del>0){
        return `毛本从${edMeta[baseEd].name}${baseKind}第${r.N}回**刪去**了 ${sc.del} 字（刪字率 ${pct}%）：「${delSnippet}」。`;
      } else {
        return `毛本对${edMeta[baseEd].name}${baseKind}第${r.N}回进行了**重寫**——刪 ${sc.del} 字、增 ${sc.add} 字（总改动率 ${pct}%）。`;
      }
    }

    // --- 渲染 ---
    function renderTopCards(topN){
      const top = rows.slice(0, topN);
      return top.map(r=>{
        const baseColor = edMeta[baseEd].color, tgtColor = edMeta[targetEd].color;
        return `
          <div class="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-sm transition-shadow">
            <div class="flex items-center gap-2 mb-2">
              <span class="text-xs font-mono bg-red-50 text-red-700 px-1.5 py-0.5 rounded">第${r.N}回</span>
              <span class="text-xs font-bold" style="color:${tgtColor}">${edMeta[targetEd].name}</span>
              <span class="text-xs text-gray-400">vs</span>
              <span class="text-xs font-bold" style="color:${baseColor}">${edMeta[baseEd].name}</span>
              <span class="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                改动 ${r.scTotal} 字 · 刪 ${r.del} / 增 ${r.add}
              </span>
            </div>
            <div class="space-y-1.5 text-xs mb-2">
              <div class="flex gap-2">
                <span class="shrink-0 w-16 text-gray-500">${edMeta[baseEd].name}：</span>
                <span class="italic" style="color:${baseColor}">${norm(r.baseTitle)||'—'}</span>
              </div>
              <div class="flex gap-2">
                <span class="shrink-0 w-16 font-bold text-gray-700">${edMeta[targetEd].name}：</span>
                ${renderDiffHtml(r.baseTitle, r.tgtTitle, tgtColor)}
              </div>
            </div>
            <p class="text-sm text-gray-700 leading-relaxed border-l-4 border-amber-400 pl-3 py-1 bg-amber-50">${autoImpact(r)}</p>
          </div>
        `;
      }).join('');
    }

    el.innerHTML = `
      <div class="mb-4">
        <h3 class="sub-h mb-2">自动提取毛宗岗改笔 · Auto Revision Extractor</h3>
        <p class="text-sm text-gray-600 mb-3">
          对比两版本 120 回回目，逐回做 LCS 差异分析，按改动量排序。
          下面是 **${edMeta[baseEd].name} vs ${edMeta[targetEd].name}** 差異最大的前 20 回。
          切换「对比版本」可重跑全量分析——所有改笔案例均由此页自动生成，模板化输出。
        </p>
        <div class="flex flex-wrap items-center gap-3 mb-3 p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs">
          <span class="font-bold text-gray-700">对比版本：</span>
          <label>基准：
            <select id="ar-base" class="border border-gray-300 rounded px-1.5 py-0.5 bg-white">
              ${Object.entries(edMeta).map(([id,m])=>`<option value="${id}" ${id===baseEd?'selected':''}>${m.name}</option>`).join('')}
            </select>
          </label>
          <span class="text-gray-400">→</span>
          <label>目标：
            <select id="ar-target" class="border border-gray-300 rounded px-1.5 py-0.5 bg-white">
              ${Object.entries(edMeta).map(([id,m])=>`<option value="${id}" ${id===targetEd?'selected':''}>${m.name}</option>`).join('')}
            </select>
          </label>
          <label class="ml-2">Top：
            <select id="ar-top" class="border border-gray-300 rounded px-1.5 py-0.5 bg-white">
              <option value="10">前 10 回</option>
              <option value="20" selected>前 20 回</option>
              <option value="30">前 30 回</option>
              <option value="50">前 50 回</option>
            </select>
          </label>
          <label class="ml-2">
            <input type="checkbox" id="ar-only-diff" checked class="rounded"> 只显示有改动的章回
          </label>
        </div>
        <div id="ar-bar" style="height:140px"></div>
      </div>
      <div id="ar-cards" class="grid grid-cols-1 md:grid-cols-2 gap-3"></div>
    `;

    function redraw(){
      // 控件当前值
      const bs = el.querySelector('#ar-base');
      const ts = el.querySelector('#ar-target');
      const topsel = el.querySelector('#ar-top');
      const only = el.querySelector('#ar-only-diff');
      baseEd = bs.value; targetEd = ts.value;
      rows = buildScores();
      rows.sort((a,b)=> b.scTotal - a.scTotal);
      let shown = rows;
      if(only.checked) shown = shown.filter(r=> r.scTotal > 0);
      const topN = parseInt(topsel.value, 10);
      el.querySelector('#ar-cards').innerHTML = renderTopCards(topN);
      // 重绘 ECharts 条形图
      setTimeout(drawBar, 50);
    }

    function drawBar(){
      const br = document.getElementById('ar-bar'); if(!br) return;
      const chart = echarts.init(br);
      // 取 Top 50 做柱状（120 太多太密）
      const hist = rows.slice(0, 50);
      chart.setOption({
        tooltip:{ formatter:p=> `第${p.data[0]+1}回 · 改动 ${p.data[2]} 字` },
        grid:{ left:50, right:20, top:20, bottom:30 },
        xAxis:{ type:'category', data:hist.map(r=> r.N), axisLabel:{ interval:4, fontSize:10 } },
        yAxis:{ type:'value', name:'改动字数', nameTextStyle:{ fontSize:10 } },
        series:[{
          type:'bar',
          data:hist.map(r=> [r.N-1, r.scTotal, r.N]),
          itemStyle:{ color: p=> {
            const v = p.data[1];
            if(v >= 10) return '#dc2626';
            if(v >= 5) return '#f59e0b';
            return '#22c55e';
          }},
          barMaxWidth: 14
        }]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }

    el.querySelector('#ar-base').addEventListener('change', redraw);
    el.querySelector('#ar-target').addEventListener('change', redraw);
    el.querySelector('#ar-top').addEventListener('change', redraw);
    el.querySelector('#ar-only-diff').addEventListener('change', redraw);

    setTimeout(()=>{ drawBar(); el.querySelector('#ar-cards').innerHTML = renderTopCards(parseInt(el.querySelector('#ar-top').value,10)); }, 150);
  }

  /* ======== T14 正文段落级改笔提取 Body-level Revisions ======== */
  function renderTopicBodyRevisions(el){
    const EB = (typeof window !== 'undefined') ? window.EDITION_BODIES : null;
    if(!EB){ el.innerHTML = '<p class="p3 text-gray-500">edition-bodies.js 未加载。</p>'; return; }

    // --- inline LCS helper（T11/T13 同构，独立副本，不跨 render 函数共享）---
    function normBody(s){ return String(s||'').replace(/\s+/g,'').replace(/\u3000/g,''); }
    function lcsBody(aRaw, bRaw){
      const a = normBody(aRaw), b = normBody(bRaw);
      if(!a && !b) return [];
      if(!a) return [...b].map(ch=>({op:'+',ch}));
      if(!b) return [...a].map(ch=>({op:'-',ch}));
      const m=a.length, n=b.length;
      const dp = new Array(m+1); for(let i=0;i<=m;i++) dp[i] = new Array(n+1).fill(0);
      for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){
        if(a[i-1]===b[j-1]) dp[i][j] = dp[i-1][j-1]+1;
        else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
      }
      const ops = []; let i=m, j=n;
      while(i>0||j>0){
        if(i>0&&j>0&&a[i-1]===b[j-1]){ ops.unshift({op:'=',ch:a[i-1]}); i--; j--; }
        else if(j>0&&(i===0||dp[i][j-1]>=dp[i-1][j])){ ops.unshift({op:'+',ch:b[j-1]}); j--; }
        else { ops.unshift({op:'-',ch:a[i-1]}); i--; }
      }
      return ops;
    }
    function scoreOps(ops){
      let del=0, add=0;
      for(const o of ops){ if(o.op==='-') del++; else if(o.op==='+') add++; }
      return { del, add, total: del+add };
    }
    function escapeHtml(s){ return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
    function renderDiffHtml(baseRaw, targetRaw, color='#0f172a'){
      const ops = lcsBody(baseRaw, targetRaw);
      let html = `<span style="color:${color}" class="font-medium">`;
      for(const op of ops){
        if(op.op==='=') html += escapeHtml(op.ch);
        else if(op.op==='+') html += `<span class="diff-add">${escapeHtml(op.ch)}</span>`;
        else if(op.op==='-') html += `<span class="diff-del">${escapeHtml(op.ch)}</span>`;
      }
      html += `</span>`;
      return html;
    }

    const edMeta = {
      mao:{name:'毛宗崗评本',color:'#dc2626'}, jiajing:{name:'嘉靖壬午本',color:'#2563eb'},
      huiping:{name:'七家汇评本',color:'#9333ea'}, lizhuowu:{name:'李卓吾评本',color:'#ea580c'},
      zhongbojing:{name:'钟伯敬评本',color:'#64748b'}, liyu:{name:'笠翁评阅本',color:'#0891b2'},
      yuxiangdou:{name:'余象斗評林',color:'#059669'}, zhouyue:{name:'周曰校刊本',color:'#14b8a6'}
    };
    let baseEd = 'jiajing'; let targetEd = 'mao';

    // --- 构建所有段落 diff ---
    function buildAllRows(){
      const rows = [];
      const baseEB = EB[baseEd] || {};
      const tgtEB = EB[targetEd] || {};
      for(let N=1; N<=120; N++){
        const baseParas = baseEB[String(N)] || [];
        const tgtParas  = tgtEB[String(N)] || [];
        if(baseParas.length===0 || tgtParas.length===0) continue;
        const pairCount = Math.min(baseParas.length, tgtParas.length);
        for(let pi=0; pi<pairCount; pi++){
          const ops = lcsBody(baseParas[pi], tgtParas[pi]);
          const sc = scoreOps(ops);
          if(sc.total === 0) continue;  // 无差异跳过
          rows.push({
            N, pi: pi+1,
            basePara: baseParas[pi], tgtPara: tgtParas[pi],
            ops, ...sc, scTotal: sc.total
          });
        }
      }
      return rows;
    }
    let rows = buildAllRows();
    rows.sort((a,b)=> b.scTotal - a.scTotal);

    // --- autoImpact 模板 ---
    function autoImpact(r){
      const sc = scoreOps(r.ops);
      const addSnippet = r.ops.filter(o=>o.op==='+').map(o=>o.ch).join('').slice(0, 16);
      const delSnippet = r.ops.filter(o=>o.op==='-').map(o=>o.ch).join('').slice(0, 16);
      const baseKind = ['mao','huiping','lizhuowu','zhongbojing','liyu'].includes(baseEd) ? '回' : '則';
      if(sc.del===0 && sc.add>0){
        return `${edMeta[targetEd].name} 在第${r.N}回第${r.pi}段，**增寫**了 ${sc.add} 字：「${addSnippet}」。`;
      } else if(sc.add===0 && sc.del>0){
        return `${edMeta[targetEd].name} 從第${r.N}回第${r.pi}段，**刪去**了 ${sc.del} 字：「${delSnippet}」。`;
      } else {
        return `${edMeta[targetEd].name} 在第${r.N}回第${r.pi}段，**重寫**——删 ${sc.del} 字、增 ${sc.add} 字（共動 ${sc.total} 字）。`;
      }
    }

    // --- 渲染卡片 ---
    function renderTopCards(topN){
      const top = rows.slice(0, topN);
      return top.map(r=>{
        const baseColor = edMeta[baseEd].color, tgtColor = edMeta[targetEd].color;
        return `
          <div class="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-sm transition-shadow">
            <div class="flex items-center gap-2 mb-2 flex-wrap">
              <a href="read.html?edition=${targetEd}&unit=${r.N}" class="text-xs font-mono bg-red-50 text-red-700 px-1.5 py-0.5 rounded hover:bg-red-100">第${r.N}回</a>
              <span class="text-[10px] text-gray-400">第 ${r.pi} 段</span>
              <span class="text-xs font-bold" style="color:${tgtColor}">${edMeta[targetEd].name}</span>
              <span class="text-xs text-gray-400">vs</span>
              <span class="text-xs font-bold" style="color:${baseColor}">${edMeta[baseEd].name}</span>
              <span class="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                共動 ${r.scTotal} 字 · 删 ${r.del} / 增 ${r.add}
              </span>
            </div>
            <div class="space-y-2 text-xs mb-2">
              <div class="flex gap-2">
                <span class="shrink-0 w-20 text-gray-500">${edMeta[baseEd].name}：</span>
                <span class="italic text-gray-600 leading-relaxed">${escapeHtml(normBody(r.basePara))}</span>
              </div>
              <div class="flex gap-2">
                <span class="shrink-0 w-20 font-bold text-gray-700">${edMeta[targetEd].name}：</span>
                <div class="leading-relaxed">${renderDiffHtml(r.basePara, r.tgtPara, tgtColor)}</div>
              </div>
            </div>
            <p class="text-sm text-gray-700 leading-relaxed border-l-4 border-amber-400 pl-3 py-1 bg-amber-50">${autoImpact(r)}</p>
          </div>
        `;
      }).join('');
    }

    el.innerHTML = `
      <div class="mb-4">
        <h3 class="sub-h mb-2">正文段落级改笔提取 · Body-level Revision Extractor</h3>
        <p class="text-sm text-gray-600 mb-3">
          对比两版本 120 回 × 每回 8 个正文锚点段落（首4+中4+尾0？实际取首4+中8+尾4），
          逐段做 LCS 差异分析。下面是 **${edMeta[baseEd].name} vs ${edMeta[targetEd].name}**
          改动量最大的前 N 段——毛宗岗改笔不只是回目文字，正文细节更见功力。
        </p>
        <div class="flex flex-wrap items-center gap-3 mb-3 p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs">
          <span class="font-bold text-gray-700">对比版本：</span>
          <label>基准：
            <select id="bb-base" class="border border-gray-300 rounded px-1.5 py-0.5 bg-white">
              ${Object.entries(edMeta).map(([id,m])=>`<option value="${id}" ${id===baseEd?'selected':''}>${m.name}</option>`).join('')}
            </select>
          </label>
          <span class="text-gray-400">→</span>
          <label>目标：
            <select id="bb-target" class="border border-gray-300 rounded px-1.5 py-0.5 bg-white">
              ${Object.entries(edMeta).map(([id,m])=>`<option value="${id}" ${id===targetEd?'selected':''}>${m.name}</option>`).join('')}
            </select>
          </label>
          <label class="ml-2">Top：
            <select id="bb-top" class="border border-gray-300 rounded px-1.5 py-0.5 bg-white">
              <option value="20">前 20 段</option>
              <option value="50" selected>前 50 段</option>
              <option value="100">前 100 段</option>
              <option value="200">前 200 段</option>
            </select>
          </label>
          <span class="ml-auto text-[10px] text-gray-500 count-span">共 ${rows.length} 段有改动</span>
        </div>
        <div id="bb-bar" style="height:140px"></div>
      </div>
      <div id="bb-cards" class="grid grid-cols-1 md:grid-cols-2 gap-3"></div>
    `;

    function redraw(){
      const bs = el.querySelector('#bb-base');
      const ts = el.querySelector('#bb-target');
      const topsel = el.querySelector('#bb-top');
      baseEd = bs.value; targetEd = ts.value;
      rows = buildAllRows();
      rows.sort((a,b)=> b.scTotal - a.scTotal);
      const topN = parseInt(topsel.value, 10);
      el.querySelector('#bb-cards').innerHTML = renderTopCards(topN);
      const cs = el.querySelector('.count-span'); if(cs) cs.textContent = `共 ${rows.length} 段有改动`;
      setTimeout(drawBar, 50);
    }
    function drawBar(){
      const br = document.getElementById('bb-bar'); if(!br) return;
      const chart = echarts.init(br);
      const hist = rows.slice(0, 80);
      chart.setOption({
        tooltip:{ formatter:p=> `第${p.data[0]+1}回 · 第${p.data[1]}段 · 改动 ${p.data[2]} 字` },
        grid:{ left:50, right:20, top:20, bottom:30 },
        xAxis:{ type:'category', data:hist.map(r=> r.N+'·'+r.pi), axisLabel:{ interval:8, fontSize:9 } },
        yAxis:{ type:'value', name:'改动字数', nameTextStyle:{ fontSize:10 } },
        series:[{
          type:'bar',
          data:hist.map(r=> [r.N-1, r.pi, r.scTotal]),
          itemStyle:{ color: p=> {
            const v = p.data[2];
            if(v >= 30) return '#dc2626';
            if(v >= 15) return '#f59e0b';
            return '#22c55e';
          }},
          barMaxWidth: 10
        }]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }

    el.querySelector('#bb-base').addEventListener('change', redraw);
    el.querySelector('#bb-target').addEventListener('change', redraw);
    el.querySelector('#bb-top').addEventListener('change', redraw);
    setTimeout(()=>{
      el.querySelector('#bb-cards').innerHTML = renderTopCards(parseInt(el.querySelector('#bb-top').value,10));
      drawBar();
    }, 150);
  }

  /* ======== T15 多版本回目相似度矩阵 Head Title Similarity Matrix ======== */
  function renderTopicHeadSimilarity(el){
    const EH = (typeof window !== 'undefined') ? window.EDITION_HEADS : null;
    if(!EH){ el.innerHTML = '<p class="p3 text-gray-500">edition-heads.js 未加载。</p>'; return; }
    const edOrder = ['mao','jiajing','huiping','lizhuowu','zhongbojing','liyu','yuxiangdou','zhouyue'];
    const edLabel = { mao:'毛宗岗', jiajing:'嘉靖壬午', huiping:'七家汇评', lizhuowu:'李卓吾',
      zhongbojing:'钟伯敬', liyu:'笠翁', yuxiangdou:'余象斗', zhouyue:'周曰校' };
    const edKind = { mao:'回制', jiajing:'則制', huiping:'回制', lizhuowu:'回制',
      zhongbojing:'回制', liyu:'回制', yuxiangdou:'則制', zhouyue:'則制' };

    // 取某版本对应毛本第 N 回的"锚回目"（则制：取范围首则的 title 当代表）
    const mao2yxd = EH.mao2yxd; const mao2jj = EH.mao2jj;
    function headOf(ed, N){
      const eh = EH[ed]; if(!eh) return '';
      if(edKind[ed]==='回制'){
        const u = eh.units[N-1]; return u ? (u.title||'').replace(/^第[0-9零一二三四五六七八九十百]+[回]\s*/,'').trim() : '';
      }
      // 则制：找映射
      let m = null;
      if(ed==='yuxiangdou' && mao2yxd) m = mao2yxd[N-1];
      else if(ed==='jiajing' && mao2jj) m = mao2jj[N-1];
      else {
        const tot = eh.unitCount;
        m = { s: Math.max(1, Math.round((N-1)/120*tot)+1), e: Math.min(tot, Math.round(N/120*tot)) };
      }
      if(!m) return '';
      const u = eh.units.find(x=> x.n===m.s);
      return u ? (u.title||'').replace(/^第[0-9零一二三四五六七八九十百]+[則]\s*/,'').trim() : '';
    }

    // 每对版本 (i,j)：平均 120 回相似度
    // 相似度 = 2*LCS(a,b) / (|a|+|b|)，0=全异 1=全同
    const sim = [];
    for(let i=0;i<edOrder.length;i++) sim.push(new Array(edOrder.length).fill(0));
    for(let i=0;i<edOrder.length;i++){
      for(let j=i;j<edOrder.length;j++){
        let tot = 0, cnt = 0;
        for(let N=1; N<=120; N++){
          const a = headOf(edOrder[i], N);
          const b = headOf(edOrder[j], N);
          if(!a || !b) continue;
          const d = lcsDiffFn(a, b);
          const common = a.length - d.onlyA.length;
          const denom = (a.length + b.length) / 2;
          tot += denom>0 ? common/denom : 1;
          cnt++;
        }
        const v = cnt>0 ? tot/cnt : 0;
        sim[i][j] = v;
        sim[j][i] = v;
      }
    }
    // 对角 = 1（自相似）
    for(let i=0;i<edOrder.length;i++) sim[i][i] = 1;

    el.innerHTML = `
      <h3 class="sub-h mb-2">多版本回目相似度矩阵 · Head Title Similarity</h3>
      <p class="text-sm text-gray-600 mb-3">
        8×8 对称热力图：每格 = 两版本 120 回回目标题的平均 LCS 相似度（0=全异 1=全同）。
        回制版本直接取第 N 回；則制版本按 UnitMapping 锚点插值对齐到毛本 120 回，取范围首則回目作代表。
      </p>
      <div id="head-sim-chart" style="height:440px"></div>
      <div class="mt-3 text-xs text-gray-500">
        色阶越低（蓝绿）= 两版本回目差异越大；色阶越高（橙红）= 回目越接近。
        对角恒为 1（自身相似）。
      </div>
    `;

    setTimeout(()=>{
      const el2 = document.getElementById('head-sim-chart'); if(!el2) return;
      const chart = echarts.init(el2);
      const data = [];
      for(let i=0;i<edOrder.length;i++) for(let j=0;j<edOrder.length;j++) data.push([j, i, +sim[i][j].toFixed(3)]);
      chart.setOption({
        tooltip:{ formatter: p=> `<b>${edLabel[edOrder[p.data[1]]]}</b> vs <b>${edLabel[edOrder[p.data[0]]]}</b><br/>相似度：<b>${(p.data[2]*100).toFixed(1)}%</b>` },
        grid:{ left:80, right:40, top:30, bottom:60 },
        xAxis:{ type:'category', data: edOrder.map(id=>edLabel[id]), splitArea:{ show:true } },
        yAxis:{ type:'category', data: edOrder.map(id=>edLabel[id]), splitArea:{ show:true } },
        visualMap:{ min:0, max:1, calculable:true, orient:'horizontal', left:'center', bottom:0,
          inRange:{ color:['#3b82f6','#22c55e','#facc15','#f97316','#dc2626'] } },
        series:[{ type:'heatmap', data, label:{ show:true, formatter:p=> p.data[1]===p.data[0]?'1':(p.data[2]*100).toFixed(0)+'%', fontSize:11, color:'#333' },
          emphasis:{ itemStyle:{ shadowBlur:10, shadowColor:'rgba(0,0,0,.5)' } } }]
      });
      // 附加：聚类树状简略文本
      const pairs = [];
      for(let i=0;i<edOrder.length;i++) for(let j=i+1;j<edOrder.length;j++) pairs.push([edOrder[i], edOrder[j], sim[i][j]]);
      pairs.sort((a,b)=> a[2]-b[2]);
      console.log('[T15] 最不相似 5 对:', pairs.slice(0,5).map(p=> `${edLabel[p[0]]}×${edLabel[p[1]]}: ${(p[2]*100).toFixed(1)}%`).join('; '));
      console.log('[T15] 最相似 5 对:', pairs.slice(-5).reverse().map(p=> `${edLabel[p[0]]}×${edLabel[p[1]]}: ${(p[2]*100).toFixed(1)}%`).join('; '));
      chart.resize();
    }, 80);
  }

  /* ======== T16 叙事密度矩阵 Body Density Heatmap ======== */
  function renderTopicBodyDensity(el){
    const EB = (typeof window !== 'undefined') ? window.EDITION_BODIES : null;
    const EH = (typeof window !== 'undefined') ? window.EDITION_HEADS : null;
    if(!EB){ el.innerHTML = '<p class="p3 text-gray-500">edition-bodies.js 未加载。</p>'; return; }
    const edOrder = ['mao','jiajing','huiping','lizhuowu','zhongbojing','liyu','yuxiangdou','zhouyue'];
    const edLabel = { mao:'毛宗岗', jiajing:'嘉靖壬午', huiping:'七家汇评', lizhuowu:'李卓吾',
      zhongbojing:'钟伯敬', liyu:'笠翁', yuxiangdou:'余象斗', zhouyue:'周曰校' };

    // 120 回 × 8 版本 → 段落数
    // edition-bodies.js 里回目字符串是 "1"~"120"，則制版本每回也对应锚段落（gen_bodies.js 已经按毛本 120 回对齐）
    const heatData = [];
    for(let ei=0; ei<edOrder.length; ei++){
      const ed = edOrder[ei];
      const eb = EB[ed] || {};
      for(let N=1; N<=120; N++){
        const paras = eb[String(N)] || [];
        heatData.push([N-1, ei, paras.length]);
      }
    }
    // 统计：总共多少空格子（段落数=0）
    const zeroCount = heatData.filter(d=>d[2]===0).length;
    const nonzero = heatData.filter(d=>d[2]>0);
    const maxDensity = Math.max(...nonzero.map(d=>d[2]), 1);

    el.innerHTML = `
      <h3 class="sub-h mb-2">叙事密度矩阵 · Body Density Heatmap</h3>
      <p class="text-sm text-gray-600 mb-3">
        120 回（横） × 8 版本（纵）：每格颜色 = 该回该版本的正文锚段落数（每回最多 16 段：首4+中8+尾4）。
        白格 = 该回无对应文本。预构建源：edition-bodies.js。
      </p>
      <div class="mb-2 text-xs text-gray-500">
        已填充：<b>${nonzero.length}</b> 格 / ${heatData.length}；空：<b>${zeroCount}</b> 格；
        最大段落密度：<b>${maxDensity}</b> 段 / 回。
      </div>
      <div id="body-density-chart" style="height:380px"></div>
      <div class="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
        ${edOrder.map(ed=>{
          const edCells = heatData.filter(d=> d[1]===edOrder.indexOf(ed) && d[2]>0);
          const avg = edCells.length>0 ? (edCells.reduce((s,d)=>s+d[2],0)/edCells.length).toFixed(1) : '—';
          const pct = (edCells.length/120*100).toFixed(0);
          return `<div class="border border-gray-200 rounded p-2 bg-white">
            <div class="font-bold">${edLabel[ed]}</div>
            <div class="text-gray-500">覆盖 ${pct}% 回 · 均 ${avg} 段/回</div>
          </div>`;
        }).join('')}
      </div>
    `;

    setTimeout(()=>{
      const el2 = document.getElementById('body-density-chart'); if(!el2) return;
      const chart = echarts.init(el2);
      const xLabels = new Array(120).fill(0).map((_,i)=> (i+1)%20===0 || i===0 ? (i+1) : '');
      const yLabels = edOrder.map(id=> edLabel[id]);
      chart.setOption({
        tooltip:{ formatter: p=> `<b>${edLabel[edOrder[p.data[1]]]}</b> · 第 ${p.data[0]+1} 回<br/>锚段落数：<b>${p.data[2]}</b>` },
        grid:{ left:70, right:30, top:20, bottom:50 },
        xAxis:{ type:'category', data:xLabels, splitArea:{ show:true }, axisLabel:{ interval:0 } },
        yAxis:{ type:'category', data:yLabels, splitArea:{ show:true } },
        visualMap:{ min:0, max:maxDensity, calculable:true, orient:'horizontal', left:'center', bottom:0,
          inRange:{ color:['#f1f5f9','#bae6fd','#38bdf8','#2563eb','#1e3a8a'] } },
        series:[{ type:'heatmap', data:heatData, label:{ show:false },
          emphasis:{ itemStyle:{ shadowBlur:10, shadowColor:'rgba(0,0,0,.5)' } } }]
      });
      chart.resize();
    }, 80);
  }

  /* ======== T17 叙事密度热力图 Narrative Density Heatmap ======== */
  function renderTopicNarrativeDensity(el){
    const SD = data; // 模块级 data 已从 sanguo-data.js 的 const SANGUO_DATA 取到（词法作用域），勿用 window.SANGUO_DATA（顶层 const 不挂 window）
    if(!SD || !SD.chapters){ el.innerHTML = '<p class="p3 text-gray-500">sanguo-data.js 未加载。</p>'; return; }

    const chapters = SD.chapters || [];
    const persons  = SD.persons  || [];

    // ---- Top-30 高频人物 ----
    const TOP_N = 30;
    const topP = persons.slice().sort((a,b)=>b.mentionCount - a.mentionCount).slice(0, TOP_N);
    const pName2Idx = new Map();
    topP.forEach((p,i)=> pName2Idx.set(p.name, i));

    // ---- 势力配色 ----
    const factionColor = {
      '蜀汉':'#22c55e', '曹魏':'#ef4444', '东吴':'#3b82f6',
      '群雄':'#f59e0b', '汉室':'#a855f7', '东晋':'#14b8a6', '其他':'#64748b'
    };
    function factionOf(pname){
      const p = persons.find(x=>x.name===pname);
      return (p && p.faction) || '其他';
    }

    // ---- 构建 120 × TOP_N 权重矩阵 ----
    // 权重：2 = 该回 keyPersons[0]（主角），1 = keyPersons 里但非首位，0 = 未出场
    const heat = []; // [chapterIdx, personIdx, weight]
    const chDensity = new Array(chapters.length).fill(0); // 每回 keyPersons 数
    const pCrossCnt = new Array(TOP_N).fill(0);  // 每个人物跨回出场数
    chapters.forEach((ch, ci)=>{
      const kps = ch.keyPersons || [];
      chDensity[ci] = kps.length;
      kps.forEach((name, ki)=>{
        const pi = pName2Idx.get(name);
        if(pi === undefined) return;
        const weight = (ki===0) ? 2 : 1; // 首位=主角，其余=配角
        heat.push([ci, pi, weight]);
        pCrossCnt[pi]++;
      });
    });

    // ---- 势力分组边界（用于 yAxis 分隔线） ----
    const factionBands = []; // [{name, startIdx, endIdx, color}]
    let curFaction = null, curStart = 0;
    topP.forEach((p,i)=>{
      const f = factionOf(p.name);
      if(f !== curFaction){
        if(curFaction!==null) factionBands.push({name:curFaction, start:curStart, end:i-1, color:factionColor[curFaction]});
        curFaction = f; curStart = i;
      }
      if(i === topP.length-1) factionBands.push({name:curFaction, start:curStart, end:i, color:factionColor[curFaction]});
    });

    // ---- 回密度统计 ----
    const maxDensity = Math.max(...chDensity, 1);
    const avgDensity = chDensity.reduce((a,b)=>a+b,0) / chDensity.length;

    el.innerHTML = `
      <h3 class="sub-h mb-2">叙事密度热力图 · Narrative Density</h3>
      <p class="text-sm text-gray-600 mb-2">
        120 回（横） × Top-${TOP_N} 高频人物（纵）：每格颜色 = 该人物在该回的角色权重
        <b class="mx-1">■</b>未出场 <b class="mx-1" style="color:#94a3b8">■</b>配角（keyPersons 非首位）
        <b class="mx-1" style="color:#334155">■</b>主角（keyPersons 首位）。按人物所属势力分组上色。
      </p>
      <div class="mb-2 text-xs text-gray-500">
        每回关键人物 <b>${avgDensity.toFixed(1)}</b> 人 / 最多 <b>${maxDensity}</b> 人；
        曹操跨 <b>${pCrossCnt[0]}</b> 回 · 诸葛亮跨 <b>${pCrossCnt[1]}</b> 回 · 刘备跨 <b>${pCrossCnt[2]}</b> 回。
      </div>
      <div class="flex flex-wrap gap-x-3 gap-y-1 text-xs mb-2">
        ${factionBands.map(b=>`<span><span style="display:inline-block;width:10px;height:10px;background:${b.color};margin-right:4px;border-radius:2px"></span>${b.name}（${b.end-b.start+1} 人）</span>`).join('')}
      </div>
      <div id="narrative-heat" style="height:420px"></div>
      <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
        <div id="narrative-ch-density" style="height:160px"></div>
        <div id="narrative-p-density" style="height:160px"></div>
      </div>
    `;

    setTimeout(()=>{
      // ---- 主热力图 ----
      const elHeat = document.getElementById('narrative-heat');
      if(!elHeat) return;
      const chart = echarts.init(elHeat);
      const xLabels = new Array(chapters.length).fill(0).map((_,i)=> (i+1)%20===0 || i===0 ? (i+1) : '');
      const yLabels = topP.map(p=> p.name + ' (' + p.faction + ')');

      chart.setOption({
        tooltip:{
          formatter: p=>{
            const chIdx = p.data[0];
            const pIdx  = p.data[1];
            const ch = chapters[chIdx];
            const pname = topP[pIdx].name;
            const w = p.data[2];
            const role = w===2 ? '主角' : (w===1 ? '配角' : '未出场');
            const evts = (ch.events||[]).slice(0,4).join('、');
            return `<b>第 ${ch.id} 回</b> · ${ch.title}<br/>
                    <b>${pname}</b>（${topP[pIdx].faction}）：<b>${role}</b><br/>
                    ${evts ? '事件：'+evts : ''}`;
          }
        },
        grid:{ left:130, right:40, top:10, bottom:40 },
        xAxis:{ type:'category', data:xLabels, splitArea:{ show:false }, axisLabel:{ interval:0, fontSize:9 } },
        yAxis:{ type:'category', data:yLabels, splitArea:{ show:true, interval:0 }, axisLabel:{ fontSize:10 } },
        visualMap:{ min:0, max:2, calculable:true, orient:'horizontal', left:'center', bottom:0, show:false,
          inRange:{ color:['#f8fafc', '#cbd5e1', '#1e293b'] } },
        series:[{
          type:'heatmap', data:heat,
          label:{ show:true, fontSize:7, color:'#fff', formatter:p=> p.data[2]===2?'★':(p.data[2]===1?'·':'') },
          emphasis:{ itemStyle:{ shadowBlur:8, shadowColor:'rgba(0,0,0,.4)' } }
        }]
      });

      // 势力分组分隔：在 yAxis 的 splitLine 上画竖线（通过 axisPointer 不方便，改用 markLine）
      const markLines = factionBands.slice(0,-1).map(b=> ({
        yAxis: b.end + 0.5, lineStyle:{ color: b.color, width:2, type:'solid' }, label:{ show:true, position:'end', formatter:b.name, color:b.color, fontSize:11 }
      }));
      chart.setOption({ series:[{ markLine:{ symbol:'none', silent:true, lineStyle:{ type:'dashed' }, data: markLines } }] });

      // ---- 子图 1：每回密度折线 ----
      const elCh = document.getElementById('narrative-ch-density');
      if(elCh){
        const c2 = echarts.init(elCh);
        c2.setOption({
          title:{ text:'每回关键人物数', textStyle:{ fontSize:12 } },
          tooltip:{ trigger:'axis' },
          grid:{ left:40, right:20, top:30, bottom:30 },
          xAxis:{ type:'category', data: chapters.map(c=>c.id), axisLabel:{ interval:19 } },
          yAxis:{ type:'value', min:0, max:Math.ceil(maxDensity*1.2) },
          series:[{ type:'line', data:chDensity, smooth:true, symbol:'none',
            areaStyle:{ color:'rgba(59,130,246,.15)' }, lineStyle:{ color:'#3b82f6' },
            markLine:{ silent:true, symbol:'none', lineStyle:{ color:'#94a3b8', type:'dashed' },
              data:[{ yAxis: avgDensity, label:{ formatter:'均值 '+avgDensity.toFixed(1), fontSize:10 } }] }
          }]
        });
        c2.resize();
      }

      // ---- 子图 2：Top-15 人物跨回出场数柱图 ----
      const elP = document.getElementById('narrative-p-density');
      if(elP){
        const c3 = echarts.init(elP);
        const top15Idx = pCrossCnt.map((v,i)=>[i,v]).sort((a,b)=>b[1]-a[1]).slice(0,15).map(x=>x[0]);
        const names = top15Idx.map(i=>topP[i].name);
        const vals  = top15Idx.map(i=>pCrossCnt[i]);
        const cols  = top15Idx.map(i=> factionColor[factionOf(topP[i].name)] || '#64748b');
        c3.setOption({
          title:{ text:'人物跨回出场 Top-15', textStyle:{ fontSize:12 } },
          tooltip:{ trigger:'axis' },
          grid:{ left:50, right:20, top:30, bottom:30 },
          xAxis:{ type:'category', data:names, axisLabel:{ interval:0, fontSize:10, rotate:30 } },
          yAxis:{ type:'value' },
          series:[{ type:'bar', data: vals.map((v,i)=>({ value:v, itemStyle:{ color: cols[i] } })),
            label:{ show:true, position:'top', fontSize:9 } }]
        });
        c3.resize();
      }

      chart.resize();
    }, 100);
  }

  /* ======== annotateReaderBody：正文内联标注管线 ========
   *  纯文本 + flags → 已替换好的 HTML
   *  核心策略：每轮 regex 替换前先保护所有 HTML 标签（包括前一轮刚产生的），替换后再保护一次
   *  多轮顺序：commInline → gloss(长短语优先) → entity → phonetic → crossRef
   */
  /* ======================== 本体标签悬停卡：鼠标悬停即就地弹出详情，不跳转 ======================== */
  // 悬停用的本体明细登记表：key = kind + '|' + 显示名 → 结构化明细
  const ENTITY_HOVER_DB = {};

  const REL_PRED_LABEL = {
    swornBrotherOf: '结义兄弟', lordOf: '君临', vassalOf: '臣属于',
    sonOf: '之子', adoptedSonOf: '养子', fatherOf: '之父',
    motherOf: '之母', elderBrotherOf: '长兄', sisterOf: '姊妹',
    marriedTo: '妻室', opponentOf: '对手', usedBy: '为…所用'
  };

  // 人物关系：从 relations 里取与该人物相关的少量关系
  function collectPersonRelations(pid){
    const out = [];
    (relations||[]).forEach(r => {
      if(r.subject !== pid && r.object !== pid) return;
      const isSubject = r.subject === pid;
      const other = isSubject ? r.object : r.subject;
      const on = ((data.persons||[]).find(p=>p.id===other)) || {};
      if(!on.name) return;
      const pred = REL_PRED_LABEL[r.predicate] || r.predicate;
      out.push((isSubject ? '' : '← ') + pred + ' ' + on.name);
    });
    return out.slice(0, 6);
  }

  function buildEntityCard(kind, name){
    const row = ENTITY_HOVER_DB[kind + '|' + name];
    if(!row) return '';
    const e = v => String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    const KIND_LABEL = { person:'人物', place:'地点', event:'事件' };
    const kindLabel = KIND_LABEL[kind] || kind;
    let rowsHTML = '';
    const add = (k, v) => { if(v && v !== '?') rowsHTML += `<div class="ec-row"><span class="ec-k">${e(k)}</span><span class="ec-v">${e(v)}</span></div>`; };

    if(kind === 'person'){
      add('字', row.style);
      add('阵营', row.faction);
      add('生卒', [row.birth, row.death].filter(v=>v && v!=='?').join('—'));
      add('封号', row.title);
      add('籍贯', row.nativePlace);
      add('全书提及', row.mentionCount ? row.mentionCount + ' 次' : '');
      if(row.rel && row.rel.length) rowsHTML += `<div class="ec-rel"><span class="ec-k">关系</span><span class="ec-v">${e(row.rel.join('；'))}</span></div>`;
    } else if(kind === 'place'){
      add('级别', row.level);
      add('今地', row.modernLocation);
      if(row.coord && row.coord.length === 2) add('坐标', row.coord[0]+'°E，'+row.coord[1]+'°N');
    } else if(kind === 'event'){
      add('年份', row.year);
      add('地点', row.places);
      add('相关人物', row.persons);
      add('结果', row.result);
      add('登场回目', row.chapters);
    }

    return `<div class="ec-card" id="entity-card" role="tooltip">
      <div class="ec-head"><span class="ec-name">${e(name)}</span><span class="ec-kind ec-kind-${kind}">${kindLabel}</span></div>
      ${rowsHTML ? `<div class="ec-rows">${rowsHTML}</div>` : ''}
    </div>`;
  }

  let _ecHideTimer = null;
  function positionEntityCard(trigger){
    const root = document.getElementById('entity-card-root');
    if(!root || !trigger) return;
    const card = root.firstElementChild; // .ec-card（fixed 容器定位，子元素宽度自适应）
    const r = trigger.getBoundingClientRect();
    const cw = card ? (card.offsetWidth || 300) : 300;
    const ch = card ? (card.offsetHeight || 120) : 120;
    const vw = window.innerWidth || document.documentElement.clientWidth;
    const vh = window.innerHeight || 800;
    let left = r.left + r.width/2 - cw/2;
    left = Math.max(8, Math.min(left, vw - cw - 8));
    let top = r.bottom + 8;
    if(top + ch > vh - 8) top = r.top - ch - 8;   // 空间不足则翻到标签上方
    if(top < 8) top = 8;
    root.style.left = left + 'px';
    root.style.top  = top + 'px';
  }

  function showEntityCard(kind, name, trigger){
    let root = document.getElementById('entity-card-root');
    if(!root){ root = document.createElement('div'); root.id = 'entity-card-root'; document.body.appendChild(root); }
    const html = buildEntityCard(kind, name);
    if(!html){ root.innerHTML = ''; root.classList.remove('visible'); return; }
    root.innerHTML = html;
    root.classList.add('visible');
    positionEntityCard(trigger);
  }
  function hideEntityCard(){
    const root = document.getElementById('entity-card-root');
    if(root){ root.classList.remove('visible'); }
  }

  // 委托式绑定：正文里任何本体标签悬停都就地弹出（不跳转）
  function bindEntityHover(root){
    const body = root.querySelector('#reader-text-body');
    if(!body || body.getAttribute('data-ent-hover-bound') === '1') return;
    body.setAttribute('data-ent-hover-bound', '1');
    body.addEventListener('mouseover', e => {
      const tag = e.target.closest('.entity-tag');
      if(!tag) return;
      if(_ecHideTimer){ clearTimeout(_ecHideTimer); _ecHideTimer = null; }
      showEntityCard(tag.getAttribute('data-entity-kind'), tag.getAttribute('data-entity-name'), tag);
    });
    body.addEventListener('mouseout', e => {
      const tag = e.target.closest('.entity-tag');
      if(!tag) return;
      const to = e.relatedTarget;
      if(to && to.closest && (to.closest('#entity-card-root') || to.closest('.entity-tag'))) return;
      _ecHideTimer = setTimeout(hideEntityCard, 160);
    });
  }

  function annotateReaderBody(text, flags, chapterNum){
    if(!text) return '';
    const tagBuf = [];
    function protectTags(s){ return s.replace(/<[^>]+>/g, m=>{ tagBuf.push(m); return '\u0001T'+(tagBuf.length-1)+'\u0001'; }); }
    function restoreTags(s){ return s.replace(/\u0001T(\d+)\u0001/g, (_,i)=> tagBuf[+i]); }

    let s = protectTags(String(text));

    // 简体副本匹配 → 原文区间替换：正文默认繁体，而词典（人物/地点/事件/典故）为简体。
    // t2s 严格等长（已用脚本验证 0 不等长映射）且不破坏占位符（词条纯汉字，不会跨占位符匹配），
    // 故在简体副本上找区间，取原文同区间片段（等长）包标签即可，无需逐字回溯。
    function annotateOnSimplified(kws, makeTag, firstOnly){
      if(!kws || kws.length===0) return;
      s = protectTags(s);
      const simp = simpleT2S(s);
      const sorted = kws.slice().sort((a,b)=> b.length - a.length);
      const esc = x=> x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      const re = new RegExp(sorted.map(esc).join('|'), 'g');
      const ranges = [];
      const seen = new Set();
      let m;
      while((m = re.exec(simp)) !== null){
        if(m[0].length===0){ re.lastIndex++; continue; }
        const kw = m[0];
        if(firstOnly && seen.has(kw)) continue;
        seen.add(kw);
        ranges.push([m.index, m.index + m[0].length, kw]);
      }
      for(let i=ranges.length-1; i>=0; i--){
        const st = ranges[i][0], en = ranges[i][1], kw = ranges[i][2];
        const orig = s.slice(st, en);
        s = s.slice(0, st) + makeTag(orig, kw) + s.slice(en);
      }
      s = protectTags(s);
    }

    // --- 词典：从 SANGUO_DATA 派生 ---
    // 注意：sanguo-data.js 用顶层 const 声明，不挂 window，须用词法引用（同本文件顶部 data 的写法）
    const SD = (typeof SANGUO_DATA !== 'undefined') ? SANGUO_DATA : null;
    const personNames = new Set();
    const placeNames  = new Set();
    const eventNames  = new Set();
    if(SD){
      (SD.persons || []).forEach(p=>{ if(p.name && p.name.length<=4) personNames.add(p.name); });
      (SD.places  || []).forEach(p=>{ if(p.name && p.name.length<=4) placeNames.add(p.name); });
      (SD.chapters|| []).forEach(c=>{
        (c.keyPersons||[]).forEach(n=> personNames.add(n));
        (c.keyPlaces ||[]).forEach(n=> placeNames.add(n));
        (c.events    ||[]).forEach(n=> eventNames.add(n));
      });

      // 悬停明细登记表：人物/地点取本体属性；事件由 chapters 聚合登场回目 + 相关人物/地点
      (SD.persons||[]).forEach(p=>{
        if(!p || !p.name) return;
        ENTITY_HOVER_DB['person|'+p.name] = {
          id:p.id, name:p.name, style:p.style, faction:p.faction, birth:p.birth, death:p.death,
          title:p.title, nativePlace:p.nativePlace, mentionCount:p.mentionCount,
          rel: collectPersonRelations(p.id)
        };
      });
      (SD.places||[]).forEach(p=>{
        if(!p || !p.name) return;
        ENTITY_HOVER_DB['place|'+p.name] = { id:p.id, name:p.name, level:p.level, modernLocation:p.modernLocation, coord:p.coord };
      });
      (SD.chapters||[]).forEach(c=>{
        (c.events||[]).forEach(n=>{
          const row = ENTITY_HOVER_DB['event|'+n] || (ENTITY_HOVER_DB['event|'+n] = { id:n, name:n, chapters:[], persons:[], places:[] });
          if(c.id) row.chapters.push(c.id);
          (c.keyPersons||[]).forEach(k=>{ if(!row.persons.includes(k)) row.persons.push(k); });
          (c.keyPlaces ||[]).forEach(k=>{ if(!row.places.includes(k)) row.places.push(k); });
        });
      });
      // 事件卡里的列表收敛，避免卡片过长
      Object.keys(ENTITY_HOVER_DB).forEach(k=>{
        const row = ENTITY_HOVER_DB[k];
        if(row && row.chapters) row.chapters = row.chapters.slice(0,8);
        if(row && row.persons)  row.persons  = row.persons.slice(0,6);
        if(row && row.places)   row.places   = row.places.slice(0,6);
        if(row){
          if(row.chapters) row.chapters = row.chapters.join('、');
          if(row.persons)  row.persons  = row.persons.join('、');
          if(row.places)   row.places   = row.places.join('、');
        }
      });
    }

    // --- 1. 批注内联（汇评本【毛夹批】等）---
    if(flags.commInline){
      const cc = { '毛':'#b91c1c','毛宗岗':'#b91c1c','贽':'#7c3aed','李贽':'#7c3aed','李卓吾':'#7c3aed',
        '钟':'#1d4ed8','钟惺':'#1d4ed8','钟伯敬':'#1d4ed8','渔':'#047857','李渔':'#047857','笠翁':'#047857',
        '夹批':'#b91c1c','眉批':'#7c3aed','总评':'#1d4ed8','凡例':'#6b7280','序':'#6b7280','读法':'#6b7280' };
      s = s.replace(/【([^】]{2,40})】/g, (m, inner)=>{
        const c = cc[inner.slice(0,2)] || cc[inner.slice(0,1)] || '#6b7280';
        return `<span class="an-comm" style="color:${c};background:${c}14;border-bottom:1px dashed ${c};cursor:help" title="${inner}">${inner}</span>`;
      });
      s = protectTags(s);
    }

    // --- 2. 典故注解（长短语，必须在 entity 之前）---
    if(flags.gloss){
      const glosses = [
        ['隆中对','东汉建安十二年诸葛亮于隆中为刘备规划战略，提出"跨有荆益、联吴抗曹"'],
        ['赤壁之战','建安十三年孙刘联军与曹操决战，三国鼎立格局由此确立'],
        ['官渡之战','建安五年曹操击袁绍，统一北方之奠基战'],
        ['三顾茅庐','刘备三次亲赴隆中请诸葛亮出山，建安十二年'],
        ['煮酒论英雄','建安四年曹操刘备在许都青梅煮酒，曹操说"天下英雄唯使君与操耳"'],
        ['桃园结义','刘备关羽张飞于桃园祭天地结为兄弟'],
        ['草船借箭','周瑜嫉妒诸葛亮，令其十日造十万箭，诸葛亮以草船借曹操之箭'],
        ['空城计','诸葛亮用空城吓退司马懿大军'],
        ['借荆州','刘备借荆州有借无还，东吴多次索要'],
        ['白帝城托孤','刘备伐吴败归，临终托孤于诸葛亮'],
        ['司马昭之心','司马昭专曹魏朝政，人皆知其欲篡位'],
        ['乐不思蜀','刘禅降魏后说"此间乐不思蜀"'],
        ['挟天子以令诸侯','曹操迎汉献帝都许，以天子名义号令天下'],
      ];
      annotateOnSimplified(glosses.map(g=>g[0]), (orig, kw)=>{
        const g = glosses.find(x=> x[0]===kw);
        const tip = g ? g[1] : '';
        return `<span class="an-gloss" style="border-bottom:1px dotted #7c3aed;cursor:help" title="${tip}">${orig}</span>`;
      });
    }

    // --- 3. 实体标注（本体标签：鼠标悬停就地弹出详情卡，不跳转） ---
    if(flags.entity && SD){
      annotateOnSimplified([...personNames], (orig, kw)=> `<span class="entity-tag ent-person" data-entity-kind="person" data-entity-name="${kw}">${orig}</span>`);
      annotateOnSimplified([...placeNames],  (orig, kw)=> `<span class="entity-tag ent-place"  data-entity-kind="place"  data-entity-name="${kw}">${orig}</span>`);
      annotateOnSimplified([...eventNames],  (orig, kw)=> `<span class="entity-tag ent-event"  data-entity-kind="event"  data-entity-name="${kw}">${orig}</span>`);
    }

    // --- 4. 异体字注音（精简版）---
    if(flags.phonetic){
      const variants = [
        ['並','并'],['併','并'],['迴','回'],['逰','游'],['遊','游'],['葉','叶'],
        ['著','着'],['為','为'],['與','与'],['個','个'],['這','这'],['當','当'],
        ['後','后'],['時','时'],['萬','万'],['問','问'],['開','开'],['動','动'],
        ['點','点'],['體','体'],['圖','图'],['場','场'],['邊','边'],['權','权'],
        ['種','种'],['裏','里'],['裡','里'],['啓','启'],['啟','启'],['達','达'],
        ['劉','刘'],['關','关'],['張','张'],['諸','诸'],['諸葛','诸葛'],
        ['閱','阅'],['評','评'],['匯','汇'],['總','总'],['準','准'],['確','确'],
        ['漢','汉'],['號','号'],['餘','余'],['鍾','钟'],['濁','浊'],['獲','获'],
        ['處','处'],['說','说'],['產','产'],['對','对'],['實','实'],['從','从'],
        ['進','进'],['鄭','郑'],['蘭','兰'],['關羽','关羽'],['張飛','张飞'],
        ['諸葛亮','诸葛亮'],['劉備','刘备'],['馬超','马超'],['趙雲','赵云'],
        ['孫權','孙权'],['呂布','吕布'],['楊','杨'],['揚','扬'],
      ];
      variants.forEach(([trad, simp])=>{
        const re = new RegExp(trad.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), 'g');
        s = s.replace(re, `<ruby><rb>${trad}</rb><rt>${simp}</rt></ruby>`);
      });
      s = protectTags(s);
    }

    // --- 5. 前后文引用（人物首次出现）---
    if(flags.crossRef && SD){
      const personArr = [...personNames].filter(n=>n.length<=3);
      annotateOnSimplified(personArr, (orig, kw)=>{
        return `<a href="ontology.html#person:${encodeURIComponent(kw)}" class="an-ref" style="color:#6366f1;text-decoration:none;border-bottom:1px dotted #6366f1" title="点击查看本体实体">${orig}<span style="font-size:0.7em;vertical-align:super">🔗</span></a>`;
      }, true);
    }

    return restoreTags(s);
  }

  /* ======== 评点家元数据（内联批语块共用） ======== */
  const COMM_CRITIC_META = {
    maozigang: { id: 'maozigang', name: '毛宗岗', color: '#b91c1c' },
    lizhi:     { id: 'lizhi',     name: '李卓吾', color: '#7c3aed' },
    zhongxing: { id: 'zhongxing', name: '钟伯敬', color: '#1d4ed8' },
    liyuweng:  { id: 'liyuweng',  name: '李渔',   color: '#047857' }
  };
  const COMM_TYPE_LABEL = { preface: '回前评', inline: '夹批', summary: '总评' };

  /* ======== 正文内联批语块：按 pos 把每条批语作为独立块插入正文流 ========
   * 仿「红楼未完」的读法：批语不集中堆在文末，也不靠锚点跳转，
   * 而是按 pos（0-1 正文进度）直接插到对应段落之后，随文可读。
   * DOM 后处理：annotate 管线后调用，用 textContent 累计（不受 annotate 包标签影响）。
   * 仅对纯文本正文分支（繁体/简体毛本）生效；OCR/版本单元正文不嵌。
   */
  function buildCommAnnoBlock(it, meta){
    const typeKey = it.type === 'summary' ? 'summary' : it.type === 'preface' ? 'preface' : 'inline';
    const srcLine = it.src ? `<div class="anno-src">【${esc(it.src)}】</div>` : '';
    return `<div class="anno anno-${typeKey}" data-ci-critic="${meta.id}" style="--anno-color:${meta.color}">` +
      `<div class="anno-hd"><span class="anno-tag">${esc(meta.name)} · ${COMM_TYPE_LABEL[typeKey]}</span></div>` +
      `<div class="anno-t">${esc(it.text)}</div>${srcLine}</div>`;
  }

  function embedCommAnnoBlocks(rootEl, chapterNum, activeCritics){
    const CCI = (typeof SANGUO_COMM_INLINE !== 'undefined') ? SANGUO_COMM_INLINE : null;
    if(!CCI) return;
    const items = CCI[chapterNum] || [];
    if(items.length === 0) return;
    const bodyEl = rootEl.querySelector('#reader-text-body');
    if(!bodyEl) return;
    const paras = bodyEl.querySelectorAll('p');
    if(paras.length === 0) return;

    // activeCritics 过滤：null=全显，Set/array=白名单，对象 {criticId:bool}
    let active = null;
    if(activeCritics){
      if(Array.isArray(activeCritics) || (typeof Set !== 'undefined' && activeCritics instanceof Set)){
        active = new Set(activeCritics);
      } else if(typeof activeCritics === 'object'){
        active = new Set(Object.entries(activeCritics).filter(([,v])=>v).map(([k])=>k));
      }
    }

    // 累计每段裸文本长度 → 段落进度表
    const paraLens = [];
    let totalChars = 0;
    paras.forEach(p => { const L = (p.textContent || '').length; paraLens.push(L); totalChars += L; });
    if(totalChars === 0) return;

    // 批语按 pos 归入目标段落之后的队列（同一 pos 的多家批语按数组原序叠加）
    // 回前评（type=preface）置于正文首段之前，总评/夹评置于段落之后
    const queue = new Array(paras.length).fill(null).map(()=>[]);
    const preHTMLs = [];
    items.forEach(it => {
      if(active && !active.has(it.critic)) return;
      const meta = COMM_CRITIC_META[it.critic] || { id: it.critic, name: it.critic, color: '#6b7280' };
      const html = buildCommAnnoBlock(it, meta);
      if(it.type === 'preface'){ preHTMLs.push(html); return; }
      let pIdx;
      if(typeof it.pos === 'number'){
        const target = it.pos * totalChars;
        let acc = 0;
        pIdx = paras.length - 1;
        for(let i=0;i<paraLens.length;i++){
          acc += paraLens[i];
          if(acc >= target){ pIdx = i; break; }
        }
      } else {
        pIdx = 0;
      }
      queue[pIdx].push(html);
    });

    // 回前评置于正文首段之前
    if(preHTMLs.length){
      const preWrap = document.createElement('div');
      preWrap.innerHTML = preHTMLs.join('');
      const first = paras[0];
      if(first && first.parentNode === bodyEl) bodyEl.insertBefore(preWrap, first);
      else bodyEl.insertBefore(preWrap, bodyEl.firstChild);
    }

    // 逐段插回 DOM：每段批语跟在该段之后
    queue.forEach((htmls, i) => {
      if(!htmls.length) return;
      const wrap = document.createElement('div');
      wrap.innerHTML = htmls.join('');
      const anchor = paras[i];
      if(anchor && anchor.parentNode === bodyEl) bodyEl.insertBefore(wrap, anchor.nextSibling);
      else bodyEl.appendChild(wrap);
    });
  }

  // 移除已插入正文的批语块（切换开关/评点家重嵌前调用）
  function removeCommAnnoBlocks(){
    document.querySelectorAll('#reader-text-body .anno').forEach(el => el.remove());
  }
  function renderOntology(el){
    const o = ONT || {};
    const layers = o.layers || [];
    const classes = o.classes || [];
    const props = o.properties || [];
    const vocabs = o.vocabularies || {};
    const cqs = o.competencyQuestions || [];

    el.innerHTML = `
    <div class="max-w-5xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-4">本体规范</h1>

      <div class="ancient-border p-5 rounded mb-4">
        <h3 class="font-bold text-[#8b0000] text-lg mb-3">基本信息</h3>
        <ul class="space-y-1 text-sm">
          <li>• 命名空间：<code>${o.meta?.iri||'https://example.org/sanguo#'}</code> · 前缀 <code>${o.meta?.prefix||'sg:'}</code></li>
          <li>• 类 ${classes.length} 个 · 属性 ${props.length} 个 · 词表 ${Object.keys(vocabs).length} 组</li>
          <li>• 覆盖本库 19 种古本/评本/史书约 640 万字语料</li>
        </ul>
      </div>

      ${layers.length?`
      <div class="ancient-border p-5 rounded mb-4">
        <h3 class="font-bold text-[#8b0000] text-lg mb-3">四层结构</h3>
        ${layers.map(l=>`
          <div class="flex gap-3 py-2 border-b border-dashed border-[#c9b896] last:border-0">
            <span class="w-10 text-right text-[#8b0000] font-bold flex-shrink-0">${l.order}</span>
            <div>
              <span class="font-bold">${l.label}</span> <span class="text-xs text-[#8b6914]">（${l.en}）</span>
              <p class="text-sm text-[#5a3a1a]">${l.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>`:''}

      ${Object.keys(vocabs).length?`
      <div class="ancient-border p-5 rounded mb-4">
        <h3 class="font-bold text-[#8b0000] text-lg mb-3">受控词表</h3>
        ${Object.entries(vocabs).map(([key,v])=>`
          <details class="mb-3"><summary class="cursor-pointer font-bold text-[#5a3a1a]">${v.label}（${key}）</summary>
            <p class="text-xs text-[#8b6914] mb-1">${v.desc||''}</p>
            <div class="flex flex-wrap gap-2">
              ${(v.terms||[]).map(t=>`<span class="badge ${STATUS_META[t.id]?.cls||'badge-default'}">${t.label}</span>`).join('')}
            </div>
          </details>`).join('')}
      </div>`:''}

      ${classes.length?`
      <div class="ancient-border p-5 rounded mb-4">
        <h3 class="font-bold text-[#8b0000] text-lg mb-3">核心类（${classes.length}）</h3>
        <table>
          <thead><tr><th>类名</th><th>层级</th><th>预计数</th><th>说明</th></tr></thead>
          <tbody>
            ${classes.map(c=>`<tr><td class="font-bold">${c.id}</td><td><span class="text-xs px-2 py-0.5 rounded bg-[#f0e6d2]">${c.layer||''}</span></td><td>${c.estCount||'?'}</td><td class="text-sm">${c.def||''}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>`:''}

      ${cqs.length?`
      <div class="ancient-border p-5 rounded mb-4">
        <h3 class="font-bold text-[#8b0000] text-lg mb-3">能力问题（${cqs.length}）</h3>
        <ul class="space-y-1 text-sm">
          ${cqs.map((q,i)=>`<li>· ${i+1}. ${q}</li>`).join('')}
        </ul>
      </div>`:''}

      <div class="ancient-border p-5 rounded">
        <h3 class="font-bold text-[#8b0000] text-lg mb-3">OWL/Turtle 规范文件</h3>
        <p class="mb-3">完整本体文件（sanguo-ontology.ttl）可直接导入 Protégé、Apache Jena 等本体工具：</p>
        <a href="./sanguo-ontology.ttl" class="btn inline-block">下载 OWL 本体文件 (.ttl)</a>
        <a href="./data/ontology-schema.js" class="btn inline-block ml-2">下载 Schema (.js)</a>
        <a href="./data/sanguo-data.js" class="btn inline-block ml-2">下载结构化数据 (.js)</a>
      </div>
    </div>`;
  }

  function renderAbout(el){
    el.innerHTML = `
    <div class="max-w-3xl mx-auto">
      <h1 class="text-2xl font-bold ink-title pb-2 mb-6">关于项目</h1>
      <div class="ancient-border p-5 rounded leading-relaxed">
        <p class="mb-3">《三国演义深度本体论》是一个以本体论方法构建的文学知识图谱项目，参考 yejinlei.github.io 四大名著系列架构，为《三国演义》打造完整的数字化研究平台。</p>
        <p class="mb-3">四层分离：文献层（版本·单元·异文）→ 叙事层（人物·战役·计谋）→ 评注层（毛李钟李四家评点）→ 结论层（公版学术论断·名家结论·虚实断语）。</p>
        <p class="mb-3">所有版本标注、公版结论、情节虚实断语，均著明出处。引用章学诚"七分实事，三分虚构"之说，虚构实体（貂蝉、关索、草船借箭）同样挂接图谱，虚实皆有依据。</p>
        <p class="mb-3">全站简体 UI，正文支持繁/简/白话三态切换。纯静态无服务端架构，所有计算在浏览器端完成，可直接部署于 GitHub Pages。</p>
        <p>技术栈：HTML + Tailwind CSS + Vanilla JS + ECharts。本体规范：OWL 2 DL，可序列化导入 Protégé、Jena 等本体工具。</p>
      </div>
    </div>`;
  }

  /* ======================== 阅读器状态 API ======================== */
  global.appGoChapter = function(n){
    currentChapter = Math.max(1, Math.min(120, n));
    clickedUnitN = null; // 翻页/跳回：清空点选单元，侧栏回到「回→单元」映射高亮
    if(typeof showView==='function') showView('reader');
  };
  global.appShowReader = function(){ showView('reader'); };
  global.appSetReaderMode = function(m){
    if(['traditional','simplified','vernacular'].includes(m)){
      readerState.lang = m;
      localStorage.setItem('sanguo-reader-mode', m);
      showView('reader');
    }
  };
  global.appSetEdition = function(id){
    if(id){
      readerState.edition = id;
      currentEdition = id;
      clickedUnitN = null; // 切版本：清空点选单元，侧栏按新版本重建
      showView('reader');
    }
  };
  global.appSetAnnot = function(key, on){
    on = !!on;
    if(key === 'all'){
      // 总开关 = 全选/全清：同步四家状态与对应勾选框 DOM，不重渲染整页
      ANNOT_CRITICS.forEach(c => {
        readerState.annot[c.id] = on;
        const cb = document.querySelector('input[data-annot-toggle="' + c.id + '"]');
        if(cb) cb.checked = on;
      });
      // 双向联动：批注内联四家状态同步
      ANNOT_CRITICS.forEach(c => {
        if(readerState.inlineCritic) readerState.inlineCritic[c.id] = on;
      });
    } else if(Object.prototype.hasOwnProperty.call(readerState.annot, key)){
      readerState.annot[key] = on;
      // 双向联动：批注内联对应 critic 同步
      if(readerState.inlineCritic) readerState.inlineCritic[key] = on;
      // 个体变化后回写总开关勾选状态：四家全选 → 总开关勾上
      const allCb = document.getElementById('annot-toggle-all');
      if(allCb) allCb.checked = ANNOT_CRITICS.every(c => readerState.annot[c.id]);
    }
    // 重建正文批语块（侧栏 critic 开关变化后，按新的 inlineCritic 过滤重新插入）
    if(ciChapterNum != null && readerState.inline.commInline){
      const bEl = document.querySelector('#reader-text-body');
      if(bEl){
        removeCommAnnoBlocks();
        embedCommAnnoBlocks(document, ciChapterNum, readerState.inlineCritic);
      }
    }
    applyAnnotVisibility();
    syncReaderUrl();
  };
  // 正文内联显隐切换：重渲染正文块即可（不必重建整页）
  global.appSetInline = function(key, on){
    if(!Object.prototype.hasOwnProperty.call(readerState.inline, key)) return;
    readerState.inline[key] = !!on;
    syncReaderUrl();
    // 找到 #reader-text-body，从 bodyHTML 源重 annotate 一遍
    const bodyEl = document.getElementById('reader-text-body');
    if(!bodyEl) return;
    const chapterNum = currentChapter;
    const chapter = (data.chapters||[]).find(c=>c.id===chapterNum) || {title:''};
    let raw = (typeof CHAPTER_TEXT !== 'undefined' && CHAPTER_TEXT[chapterNum]) ? CHAPTER_TEXT[chapterNum].text : '';
    if(!raw) return;
    if(readerState.lang === 'simplified') raw = simpleT2S(raw);
    bodyEl.innerHTML = annotateReaderBody(raw, readerState.inline, chapterNum);

    // 正文重绘后，已插入正文的批语块随 innerHTML 清空，按开关重新插入/清除
    removeCommAnnoBlocks();
    if(readerState.inline.commInline){
      embedCommAnnoBlocks(document, chapterNum, readerState.inlineCritic);
    }
  };
  // 批注内联 filter ↔ 侧栏 critic 开关 双向联动
  // 单一真相源：readerState.annot（分栏）与 readerState.inlineCritic（内联）保持同步
  function syncCriticBidir(criticId, on){
    on = !!on;
    // 1) 内联状态
    if(readerState.inlineCritic && Object.prototype.hasOwnProperty.call(readerState.inlineCritic, criticId)){
      readerState.inlineCritic[criticId] = on;
    }
    // 2) 侧栏分栏状态
    if(readerState.annot && Object.prototype.hasOwnProperty.call(readerState.annot, criticId)){
      readerState.annot[criticId] = on;
    }
    // 3) 侧栏 checkbox + 总开关回写
    const cb = document.querySelector('input[data-annot-toggle="'+criticId+'"]');
    if(cb) cb.checked = on;
    const allCb = document.getElementById('annot-toggle-all');
    if(allCb) allCb.checked = ANNOT_CRITICS.every(c => readerState.annot[c.id]);
    // 4) 分栏批注显隐
    applyAnnotVisibility();
    // 5) 重建正文批语块（按新的 inlineCritic 过滤）
    if(ciChapterNum != null && readerState.inline.commInline){
      const bodyEl = document.querySelector('#reader-text-body');
      if(bodyEl){
        removeCommAnnoBlocks();
        embedCommAnnoBlocks(document, ciChapterNum, readerState.inlineCritic);
      }
    }
    syncReaderUrl();
  }
  global.appToggleCriticCommInline = function(box){
    const critic = box.dataset.critic;
    if(!critic) return;
    syncCriticBidir(critic, box.checked);
  };
  global.appLcsDiff = function(){
    const a = document.getElementById('textA').value;
    const b = document.getElementById('textB').value;
    if(!a||!b) return alert('请输入两段文本');
    const r = lcsDiffFn(a,b);
    document.getElementById('diff-result').classList.remove('hidden');
    document.getElementById('diff-result').innerHTML = '<div class="mb-2"><span class="text-[#8b0000]">【A 独有】</span><br>'+esc(r.onlyA)+'</div><div><span class="text-[#006400]">【B 独有】</span><br>'+esc(r.onlyB)+'</div>';
  };

  /* ======================== A 档 5 主题（深研页） ======================== */

  /* ======== A1 地理行军图 · 行军地理（自绘 SVG 示意地图） ======== */
  function renderTopicGeomap(el){
    const chapters = (data.chapters || []);
    // 地标坐标（x 西→东 0-100，y 北→南 0-80，归一化）
    const LANDMARKS = {
      '涿郡':[15,8],'洛阳':[52,30],'长安':[38,28],'许都':[58,38],'徐州':[68,45],'荆州':[55,58],
      '襄阳':[54,56],'樊城':[53,55],'赤壁':[62,64],'合肥':[68,52],'汉中':[35,48],'成都':[28,58],
      '建业':[72,60],'柴桑':[64,58],'隆中':[52,54],'官渡':[60,36],'白马':[62,33],'延津':[61,34],
      '当阳':[56,62],'长坂坡':[56,63],'华容道':[60,63],'麦城':[57,60],'白帝城':[50,66],'南郡':[56,59],
      '江夏':[60,57],'新野':[53,52],'博望坡':[53,51],'宛城':[55,42],'下邳':[69,44],'邺城':[58,30],
      '濮阳':[63,40],'潼关':[45,40],'定军山':[38,47],'五丈原':[40,50],'街亭':[42,46],'陈仓':[43,45],
      '祁山':[44,48],'绵竹':[30,60],'江油':[33,62],'雒城':[31,59],'涪关':[30,57],'葭萌关':[32,52],
      '巴郡':[40,62],'阆中':[38,58],'夷陵':[52,68],'猇亭':[51,67],'彝陵':[52,68],'京口':[74,58],
      '甘露寺':[74,58],'桂阳':[58,70],'长沙':[57,66],'武陵':[56,68],'零陵':[57,71],'江东':[70,55],
      '曲阿':[73,53],'吴郡':[75,52],'会稽':[76,55],'寿春':[66,48],'汝南':[62,44],'冀州':[58,28],
      '仓亭':[60,34],'黎阳':[61,31],'乌巢':[61,35],'濮阳2':[63,40]
    };
    // 事件类型配色（战役/迁都/会盟/刺杀）
    const TYPE_COLOR = { '戰役':'#b91c1c','戰斗':'#b91c1c','戰鬥':'#b91c1c','迁都':'#d97706','會盟':'#16a34a','会盟':'#16a34a','刺殺':'#7c3aed','刺杀':'#7c3aed' };
    // 每个地标出现回数统计
    const placeCount = {};
    chapters.forEach(ch=>{ (ch.keyPlaces||[]).forEach(p=>{ const k=normName(p); if(LANDMARKS[k]) placeCount[k]=(placeCount[k]||0)+1; }); });
    // 路线：对每回 keyPlaces 相邻两点连线（只取已注册地标），记录出现回
    const routeByChapter = {};
    chapters.forEach(ch=>{
      const pts = (ch.keyPlaces||[]).map(p=>normName(p)).filter(p=>LANDMARKS[p]);
      if(pts.length>=2){
        for(let i=0;i<pts.length-1;i++){
          const a=pts[i], b=pts[i+1];
          const key=[a,b].sort().join('|');
          (routeByChapter[ch.id]=routeByChapter[ch.id]||[]).push(key);
        }
      }
    });
    // 每个地标关联的回目（点击跳转）
    const placeChapters = {};
    chapters.forEach(ch=>{ (ch.keyPlaces||[]).forEach(p=>{ const k=normName(p); if(LANDMARKS[k]) (placeChapters[k]=placeChapters[k]||[]).push(ch.id); }); });

    // ---- 顶部回目滑块状态 ----
    let curChapter = 120;
    function buildSVG(){
      const W=100, H=80;
      let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#f8f7f2">`;
      // 网格
      for(let gx=10;gx<100;gx+=10) svg+=`<line x1="${gx}" y1="0" x2="${gx}" y2="${H}" stroke="#e5e1d8" stroke-width="0.2"/>`;
      for(let gy=10;gy<80;gy+=10) svg+=`<line x1="0" y1="${gy}" x2="${W}" y2="${gy}" stroke="#e5e1d8" stroke-width="0.2"/>`;
      // 路线（只画 <= 当前回的路线段）
      const seen = new Set();
      Object.keys(routeByChapter).forEach(chId=>{
        if(chId>curChapter) return;
        routeByChapter[chId].forEach(key=>{
          const [a,b]=key.split('|');
          if(seen.has(key)) return; seen.add(key);
          const pa=LANDMARKS[a], pb=LANDMARKS[b];
          if(!pa||!pb) return;
          svg+=`<line x1="${pa[0]}" y1="${pa[1]}" x2="${pb[0]}" y2="${pb[1]}" stroke="#94a3b8" stroke-width="0.25" opacity="0.4"/>`;
        });
      });
      // 地标节点
      Object.keys(LANDMARKS).forEach(k=>{
        const [x,y]=LANDMARKS[k];
        const cnt=placeCount[k]||0;
        const r = 0.9 + Math.min(1.6, cnt*0.12);
        const chaptersAt = placeChapters[k]||[];
        const hasCur = chaptersAt.includes(curChapter);
        svg+=`<g class="landmark" style="cursor:pointer" onclick="window.open('read.html?edition=mao&unit=${chaptersAt[0]||1}','_blank')" data-name="${k}">
          <circle cx="${x}" cy="${y}" r="${r}" fill="${hasCur?'#b91c1c':'#1e293b'}" fill-opacity="${hasCur?0.95:0.75}" stroke="#fff" stroke-width="0.25"/>
          <text x="${x}" y="${y-r-0.7}" font-size="2.2" fill="#334155" text-anchor="middle">${k}</text>
          <title>${k} · 出现 ${cnt} 回${chaptersAt.length?' · 第'+chaptersAt[0]+'回':''}</title>
        </g>`;
      });
      svg+='</svg>';
      return svg;
    }
    function buildList(){
      const chaptersAt = Object.keys(placeChapters).filter(k=>LANDMARKS[k]);
      const sorted = chaptersAt.sort((a,b)=>(placeChapters[a][0]||99)-(placeChapters[b][0]||99));
      return sorted.map(k=>{
        const chs=placeChapters[k]||[];
        return `<a href="read.html?edition=mao&unit=${chs[0]||1}" class="flex items-center gap-2 text-xs py-1 px-2 rounded hover:bg-gray-100 border border-gray-100">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:#1e293b"></span>
          <span class="font-medium">${k}</span>
          <span class="text-gray-400 ml-auto">第${chs[0]||'—'}回</span>
        </a>`;
      }).join('');
    }
    function chapterLegend(){
      return Object.entries(TYPE_COLOR).map(([k,v])=>`<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full text-xs"><span class="w-3 h-1 rounded-full" style="background:${v}"></span>${k}</span>`).join('');
    }

    el.innerHTML = `
      <h3 class="sub-h mb-2">地理行军图 · 行军地理</h3>
      <p class="text-sm text-gray-600 mb-3">
        全书 <b>120 回</b> 行军地理示意图（自绘 SVG，按真实地理相对方位归一化）。连线为该回 keyPlaces 相邻地标路线，
        拖动顶部滑块可回放至某一回，只显示 <b>≤ 当前回</b> 的已行军路线。点击地标或右侧条目跳转对应回。
      </p>
      <div class="flex flex-wrap gap-3 items-center mb-3 text-xs">
        <span class="text-gray-500">回目：<b id="geomap-cur">120</b></span>
        <input type="range" id="geomap-range" min="1" max="120" value="120" class="flex-1 max-w-md">
        <div class="flex flex-wrap gap-2">${chapterLegend()}</div>
      </div>
      <div class="flex flex-col md:flex-row gap-4">
        <div id="geomap-svg" class="flex-1 border border-gray-200 rounded-lg overflow-hidden" style="height:560px;min-width:0"></div>
        <div class="w-full md:w-72">
          <h4 class="text-sm font-bold mb-2">地标回目索引</h4>
          <div id="geomap-list" class="max-h-[520px] overflow-y-auto pr-1 space-y-1">${buildList()}</div>
        </div>
      </div>
    `;
    const svgBox = document.getElementById('geomap-svg');
    if(svgBox) svgBox.innerHTML = buildSVG();
    document.getElementById('geomap-range').addEventListener('input', e=>{
      curChapter = parseInt(e.target.value,10);
      document.getElementById('geomap-cur').textContent = curChapter;
      const sb = document.getElementById('geomap-svg');
      if(sb) sb.innerHTML = buildSVG();
    });
  }

  /* ======== A2 人物关系动态网络 · Relation Dynamic Network ======== */
  function renderTopicRelNet(el){
    const chapters = (data.chapters || []);
    const persons = (data.persons || []);
    const allRelations = (typeof relations!=='undefined') ? relations : [];
    // Top-40 高频人物
    const topP = persons.slice().sort((a,b)=>(b.mentionCount||0)-(a.mentionCount||0)).slice(0,40);
    const topIds = new Set(topP.map(p=>p.id));
    // faction 颜色
    const factionColor = { '蜀漢':'#2f6b4f','蜀汉':'#2f6b4f','曹魏':'#8c2f2f','東吳':'#2f4f7a','東吴':'#2f4f7a','董卓':'#5b4636','袁紹':'#6b5a2f','袁绍':'#6b5a2f','袁術':'#7a5a3a','袁术':'#7a5a3a','呂布':'#4a4a4a','吕布':'#4a4a4a','劉表':'#3f5a3f','刘表':'#3f5a3f','劉璋':'#5a4a6b','刘璋':'#5a4a6b','西涼':'#7a5a2a','西凉':'#7a5a2a','黃巾':'#8a7a1f','黄巾':'#8a7a1f','司馬':'#3a3a5a','司马':'#3a3a5a' };
    function pColor(f){ return factionColor[f] || '#64748b'; }
    // 人物出场回（用 keyPersons 名称匹配，name 是简体）
    const personChapters = {};
    topP.forEach(p=>{ personChapters[p.id]=[]; });
    const nameNorm = {};
    persons.forEach(p=>{ nameNorm[normName(p.name)]=p.id; });
    chapters.forEach(ch=>{
      (ch.keyPersons||[]).forEach(nm=>{
        const id=nameNorm[normName(nm)];
        if(id && personChapters[id]) personChapters[id].push(ch.id);
      });
    });
    // relation：最早共同出场回（两端人物出场回交集最小值）
    const relFirst = [];
    const seenRel = new Set();
    allRelations.forEach(r=>{
      const s=r.subject, o=r.object;
      if(!topIds.has(s)||!topIds.has(o)) return;
      const key=[s,o].sort().join('|');
      if(seenRel.has(key)) return; seenRel.add(key);
      const ca=personChapters[s]||[], cb=personChapters[o]||[];
      let first=120;
      for(const a of ca){ if(cb.includes(a)){ first=Math.min(first,a); } }
      // 若两人从未同回，用两端各自首回较大值近似
      if(first===120) first=Math.min((ca[0]||120),(cb[0]||120));
      relFirst.push({ s, o, first, pred:r.predicate });
    });
    // predicate 中文 + 配色
    const PRED = {
      swornBrotherOf:{label:'结义', color:'#b91c1c'}, lordOf:{label:'君臣', color:'#1d4ed8'},
      vassalOf:{label:'下属', color:'#0891b2'}, sonOf:{label:'父子', color:'#7c3aed'},
      fatherOf:{label:'父子', color:'#7c3aed'}, adoptedSonOf:{label:'养子', color:'#a855f7'},
      marriedTo:{label:'夫妻', color:'#db2777'}, motherOf:{label:'母子', color:'#db2777'},
      elderBrotherOf:{label:'兄弟', color:'#ea580c'}, sisterOf:{label:'兄妹', color:'#ea580c'},
      opponentOf:{label:'敌对', color:'#64748b'}, usedBy:{label:'所用', color:'#64748b'},
      grandsonOf:{label:'祖孙', color:'#7c3aed'}
    };
    function predColor(p){ return (PRED[p]||{}).color || '#64748b'; }

    let curChapter = 120;
    let playing = false, timer = null;
    function buildGraphData(narrow){
      const nodes = [];
      const nodeSet = new Set();
      relFirst.forEach(r=>{ if(r.first<=curChapter){ nodeSet.add(r.s); nodeSet.add(r.o); } });
      // 补充：即使无边，也显示已出场的高频人物
      topP.forEach(p=>{
        if((personChapters[p.id]||[]).some(c=>c<=curChapter)) nodeSet.add(p.id);
      });
      nodeSet.forEach(id=>{
        const p=persons.find(x=>x.id===id); if(!p) return;
        const maxSize = narrow ? 26 : 40;
        nodes.push({ id:id, name:p.name, symbolSize: Math.max(narrow?9:12, Math.min(maxSize, 8+(p.mentionCount||0)/60)), itemStyle:{ color:pColor(p.faction), opacity:0.9, borderColor:'#fff', borderWidth:1.5 }, label:{ show:true, fontSize: narrow?8:9 }, faction:p.faction, mention:p.mentionCount });
      });
      const links = [];
      relFirst.forEach(r=>{
        if(r.first>curChapter) return;
        links.push({ source:r.s, target:r.o, first:r.first, pred:r.pred, lineStyle:{ color:predColor(r.pred), opacity:0.6, width:1.5 } });
      });
      return { nodes, links };
    }
    function renderGraph(){
      const c = document.getElementById('relnet-chart'); if(!c) return;
      const chart = echarts.getInstanceByDom(c) || echarts.init(c);
      const narrow = (c.clientWidth || 800) < 640;
      const {nodes, links} = buildGraphData(narrow);
      chart.setOption({
        tooltip:{ formatter: p=>{
          if(p.dataType==='node') return `<b>${p.data.name}</b><br/>${p.data.faction||''} · 提及 ${p.data.mention||0}`;
          const a=p.data.source, b=p.data.target;
          const nm=id=>{ const pp=persons.find(x=>x.id===id); return pp?pp.name:id; };
          return `<b>${nm(a)}</b> ↔ <b>${nm(b)}</b><br/>关系首现于第 ${p.data.first} 回`;
        } },
        legend:{ show:false },
        series:[{
          type:'graph', layout:'force', roam:true, draggable:true,
          data:nodes, links:links,
          force:{ repulsion: narrow?70:120, edgeLength: narrow?[20,80]:[30,120], gravity:0.1, friction:0.2 },
          emphasis:{ focus:'adjacency', lineStyle:{ width:3 } },
          lineStyle:{ opacity:0.6, curveness:0.05 },
          edgeSymbol:['none','arrow'], edgeSymbolSize:5,
          label:{ show:true, position:'right', fontSize: narrow?8:9 },
          animationDuration:500
        }]
      }, true);
      chart.resize();
    }

    el.innerHTML = `
      <h3 class="sub-h mb-2">人物关系动态网络 · Relation Network</h3>
      <p class="text-sm text-gray-600 mb-3">
        Top-40 高频人物的关系网络（力导向图），按回目进度回放。节点大小 = 全书提及次数，颜色 = 所属势力。
        拖动滑块或点播放，只显示 <b>首现 ≤ 当前回</b> 的关系边与关联人物。
      </p>
      <div class="flex flex-wrap items-center gap-3 mb-3 text-xs">
        <span class="text-gray-500">回目：<b id="relnet-cur">120</b></span>
        <input type="range" id="relnet-range" min="1" max="120" value="120" class="flex-1 max-w-md">
        <button id="relnet-play" class="px-3 py-1 bg-[#8b0000] text-white rounded hover:opacity-90">播放</button>
        <div class="flex flex-wrap gap-2">
          ${Object.entries(factionColor).slice(0,6).map(([k,v])=>`<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:${v}"></span>${k}</span>`).join('')}
        </div>
      </div>
      <div id="relnet-chart" class="relnet-chart"></div>
    `;
    setTimeout(()=>{
      renderGraph();
      const range=document.getElementById('relnet-range');
      range.addEventListener('input', e=>{ curChapter=parseInt(e.target.value,10); document.getElementById('relnet-cur').textContent=curChapter; renderGraph(); });
      document.getElementById('relnet-play').addEventListener('click', ()=>{
        if(playing){ playing=false; clearInterval(timer); document.getElementById('relnet-play').textContent='播放'; return; }
        playing=true; document.getElementById('relnet-play').textContent='暂停';
        if(curChapter>=120) curChapter=0;
        timer=setInterval(()=>{
          curChapter=Math.min(120, curChapter+2);
          range.value=curChapter; document.getElementById('relnet-cur').textContent=curChapter;
          renderGraph();
          if(curChapter>=120){ playing=false; clearInterval(timer); document.getElementById('relnet-play').textContent='播放'; }
        }, 300);
      });
    }, 120);
  }

  /* ======== A3 诗词编年史 · Poem Chronicle ======== */
  function renderTopicPoemTime(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const poems = (topics.poems && topics.poems.length) ? topics.poems : (data.poems || []);
    if(!poems.length){ el.innerHTML = '<p class="p3 text-gray-500">诗词数据未加载。</p>'; return; }
    // 作者筛选选项
    const authors = [...new Set(poems.map(p=>p.author||'佚名'))];
    const types = [...new Set(poems.map(p=>p.type||'诗文'))];
    // 按 chapter 分组（chapter 0 = 卷首/无回目）
    const byChapter = {};
    poems.forEach(p=>{ const ch=p.chapter||0; (byChapter[ch]=byChapter[ch]||[]).push(p); });
    const chapters = Object.keys(byChapter).map(Number).sort((a,b)=>a-b);

    let curAuthor = '';
    let curType = '';
    function filterPoems(){ return poems.filter(p=> (!curAuthor || p.author===curAuthor) && (!curType || p.type===curType) ); }

    function buildCards(){
      const list = filterPoems();
      if(!list.length) return '<p class="text-gray-400 text-sm p-3">无匹配诗词。</p>';
      return list.map(p=>{
        const ch=p.chapter||0;
        return `<a href="${ch>0?('read.html?edition=mao&unit='+ch):'#'}" class="poem-card block border rounded-lg p-3 hover:shadow-md transition-shadow bg-white">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded">${ch>0?('第'+ch+'回'):'卷首'}</span>
            <span class="text-xs text-[#8b0000] font-bold">${p.type||'诗文'}</span>
            <span class="ml-auto text-xs text-gray-400">${p.author||''}</span>
          </div>
          <p class="text-sm font-medium mb-1">${p.title}</p>
          <p class="text-xs text-gray-600 whitespace-pre-line max-h-20 overflow-hidden">${(p.content||'').slice(0,80)}${(p.content||'').length>80?'…':''}</p>
          ${p.note?`<p class="text-xs text-gray-400 mt-1">${p.note}</p>`:''}
        </a>`;
      }).join('');
    }
    function buildTimeline(){
      // 时间轴条：1-120 回 + 卷首(0)
      const bars = [];
      // 卷首
      const head = byChapter[0]||[];
      bars.push(`<div class="flex flex-col items-center" style="min-width:64px">
        <span class="text-[10px] text-gray-500 mb-1">卷首</span>
        <div class="w-1 h-8 ${head.length?'bg-[#8b0000]':'bg-gray-200'} rounded"></div>
        <span class="text-[10px] mt-1 text-gray-500">${head.length}首</span>
      </div>`);
      for(let c=1;c<=120;c++){
        const arr = byChapter[c]||[];
        const h = arr.length ? Math.max(10, arr.length*10) : 0;
        bars.push(`<div class="flex flex-col items-center" style="min-width:10px">
          <span class="text-[10px] text-gray-400 mb-1">${c%20===0?c:''}</span>
          <div class="w-2 rounded-t" style="height:${h}px;${arr.length?'background:#8b0000':'background:#e5e7eb'}"></div>
          <span class="text-[9px] mt-1 text-gray-400">${arr.length||''}</span>
        </div>`);
      }
      return `<div class="flex items-end gap-0.5 overflow-x-auto pb-2 px-1 border-b border-gray-100">${bars.join('')}</div>`;
    }

    el.innerHTML = `
      <h3 class="sub-h mb-2">诗词编年史 · Poem Chronicle</h3>
      <p class="text-sm text-gray-600 mb-3">
        全书诗词、赋、檄文、乐府按回目编年排列。上方柱图 = 每回诗词数量；下方卡片按作者/类型筛选，悬停查看全诗，点击跳转对应回。
      </p>
      <div class="flex flex-wrap items-center gap-3 mb-3 text-xs">
        <label class="text-gray-500">作者：
          <select id="poem-author" class="border border-gray-200 rounded px-2 py-1 bg-white">
            <option value="">全部</option>
            ${authors.map(a=>`<option value="${a}">${a}</option>`).join('')}
          </select>
        </label>
        <label class="text-gray-500">类型：
          <select id="poem-type" class="border border-gray-200 rounded px-2 py-1 bg-white">
            <option value="">全部</option>
            ${types.map(t=>`<option value="${t}">${t}</option>`).join('')}
          </select>
        </label>
        <span class="text-gray-400">共 ${poems.length} 首</span>
      </div>
      <div id="poem-timeline" class="mb-3"></div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3" id="poem-grid">${buildCards()}</div>
    `;
    document.getElementById('poem-timeline').innerHTML = buildTimeline();
    document.getElementById('poem-author').addEventListener('change', e=>{ curAuthor=e.target.value; document.getElementById('poem-grid').innerHTML=buildCards(); });
    document.getElementById('poem-type').addEventListener('change', e=>{ curType=e.target.value; document.getElementById('poem-grid').innerHTML=buildCards(); });
  }

  /* ======== A4 计谋图谱 · Stratagem Heatmap ======== */
  function renderTopicStratHeat(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    // 优先用 sanguo-topics.js 的 36 计（有 chapter/type 字段），否则用 sanguo-data.js 的 stratagems（有 usedIn）
    const topStrat = (topics.stratagems && topics.stratagems.length) ? topics.stratagems : [];
    const dataStrat = (data.stratagems && data.stratagems.length) ? data.stratagems : [];
    // 优先用 36 计（topics.stratagems，每计含 chapter/type），不足则用 data.stratagems（含 usedIn）
    const strat = (topStrat.length>=dataStrat.length) ? topStrat : dataStrat;
    if(!strat.length){ el.innerHTML = '<p class="p3 text-gray-500">计谋数据未加载。</p>'; return; }

    // 计 → 回映射
    const stratUsedIn = {}; // {stratIdx: Set<chapter>}
    strat.forEach((s,i)=>{
      const set = new Set();
      if(s.usedIn && Array.isArray(s.usedIn)){
        s.usedIn.forEach(id=>{ const m=String(id).match(/(\d+)/); if(m) set.add(parseInt(m[1],10)); });
      }
      if(s.chapter) set.add(s.chapter);
      stratUsedIn[i]=set;
    });
    // type 配色
    const TYPE_COLORS = { '離間':'#7c3aed','离间':'#7c3aed','詐降':'#db2777','诈降':'#db2777','疑兵':'#0891b2','火攻':'#dc2626','借勢':'#d97706','借势':'#d97706','撤退':'#64748b','權謀':'#1d4ed8','权谋':'#1d4ed8','戰略':'#15803d','战略':'#15803d','戰術':'#b45309','战术':'#b45309','奇襲':'#0e7490','奇袭':'#0e7490','心理':'#9333ea','情報':'#0f766e','情报':'#0f766e','攻心':'#c2410c','後勤':'#475569','后勤':'#475569','外交':'#2563eb','圍殲':'#7f1d1d','围歼':'#7f1d1d','馭下':'#4d7c0f','驭下':'#4d7c0f','韜晦':'#a16207','韬晦':'#a16207','誘敵':'#be185d','诱敌':'#be185d','攻略':'#166534' };
    function typeColor(t){ return TYPE_COLORS[t] || '#64748b'; }

    // 热力图数据：[x(回-1), y(计索引), 1]
    const heat = [];
    const chCount = new Array(120).fill(0);
    const stratCount = new Array(strat.length).fill(0);
    strat.forEach((s,i)=>{
      stratUsedIn[i].forEach(ch=>{
        if(ch>=1 && ch<=120){
          heat.push([ch-1, i, 1]);
          chCount[ch-1]++;
          stratCount[i]++;
        }
      });
    });
    const xLabels = new Array(120).fill(0).map((_,i)=> (i+1)%10===0 || i===0 ? (i+1) : '');
    const yLabels = strat.map(s=>s.name+' ('+(s.user||'')+')');
    const maxCh = Math.max(...chCount, 1);

    el.innerHTML = `
      <h3 class="sub-h mb-2">计谋图谱 · Stratagem Heatmap</h3>
      <p class="text-sm text-gray-600 mb-2">
        ${strat.length} 计（行） × 120 回（列）：格值 = 该计在该回被使用。颜色按计谋类型分组，点击格子跳转对应回。
      </p>
      <div class="flex flex-wrap gap-2 mb-2 text-xs">
        ${[...new Set(strat.map(s=>s.type||'其他'))].slice(0,10).map(t=>`<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:${typeColor(t)}"></span>${t}</span>`).join('')}
      </div>
      <div class="mb-2 text-xs text-gray-500">每计最多 <b>${Math.max(...stratCount,1)}</b> 回使用 · 每回最多 <b>${maxCh}</b> 计</div>
      <div id="stratheat-chart" style="height:520px"></div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('stratheat-chart'); if(!c) return;
      const chart = echarts.init(c);
      // 为每个格子按 type 着色
      const data = heat.map(d=>{
        const s = strat[d[1]];
        return { value:[d[0],d[1],1], itemStyle:{ color: typeColor(s.type||'') } };
      });
      chart.setOption({
        tooltip:{ formatter: p=>{
          const ch = p.data.value[0]+1;
          const si = p.data.value[1];
          const s = strat[si];
          return `<b>第 ${ch} 回</b><br/><b>${s.name}</b>（${s.user||''}）<br/>类型：${s.type||'—'}<br/>${s.description||''}`;
        } },
        grid:{ left:150, right:40, top:10, bottom:40 },
        xAxis:{ type:'category', data:xLabels, splitArea:{ show:false }, axisLabel:{ interval:0, fontSize:9 } },
        yAxis:{ type:'category', data:yLabels, splitArea:{ show:false, interval:0 }, axisLabel:{ fontSize:9, width:110, overflow:'truncate' } },
        visualMap:{ show:false, min:0, max:1, inRange:{ color:['#ffffff','#b91c1c'] } },
        series:[{
          type:'heatmap', data:data,
          label:{ show:true, fontSize:8, color:'#fff', formatter:p=> p.data.value[2] ? '●' : '' },
          emphasis:{ itemStyle:{ shadowBlur:8, shadowColor:'rgba(0,0,0,.4)' } }
        }]
      });
      chart.on('click', p=>{
        const ch = p.data && p.data.value ? p.data.value[0]+1 : null;
        if(ch) window.open('read.html?edition=mao&unit='+ch, '_blank');
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======== A5 谶纬应验时间轴 · Prophecy Timeline ======== */
  function renderTopicProphecyTimeline(el){
    const topics = (typeof SANGUO_TOPICS!=='undefined') ? SANGUO_TOPICS : {};
    const props = (topics.prophecies && topics.prophecies.length) ? topics.prophecies : (data.prophecies || []);
    if(!props.length){ el.innerHTML = '<p class="p3 text-gray-500">谶纬数据未加载。</p>'; return; }

    // 分类（参考 renderTopicProphecies classify）
    const CATS = ['童謠','夢兆','讖語','詩語','人物語'];
    const CAT_COLORS = { '童謠':'#d97706','夢兆':'#4f46e5','讖語':'#7c3aed','詩語':'#059669','人物語':'#6b7280' };
    function classify(p){
      const pr=(p.prophet||'').toString();
      if(/童謠|童谣/.test(pr)) return '童謠';
      if(/夢|梦/.test(pr)) return '夢兆';
      if(/讖|谶|緯/.test(pr)) return '讖語';
      if(/詩|卷首語|卷首/.test(pr)) return '詩語';
      return '人物語';
    }
    // 从 fulfilled 文本中解析应验回目（找 "第X回" 或数字）
    function parseTarget(p){
      const fu = Array.isArray(p.fulfilled) ? p.fulfilled.join(' ') : (p.fulfilled||'');
      let m = fu.match(/第\s*(\d+)\s*回/);
      if(m) return parseInt(m[1],10);
      m = fu.match(/(\d+)/);
      if(m && p.chapter && parseInt(m[1],10)>=1 && parseInt(m[1],10)<=120) return parseInt(m[1],10);
      return null;
    }

    // 数据点 + 连线
    const points = []; // {cat, ch, name, target}
    const lines = [];
    const catIdx = {}; CATS.forEach((c,i)=>catIdx[c]=i);
    props.forEach((p,i)=>{
      const ch = p.chapter||0;
      if(ch<1 || ch>120) return; // 无回目（卷首0）的不上时间轴，但仍可统计
      const cat = classify(p);
      const target = parseTarget(p);
      points.push({ cat, ch, name:p.content, prophet:p.prophet, target, idx:i });
      if(target && target>=1 && target<=120 && target!==ch){
        lines.push([ [ch, catIdx[cat]], [target, catIdx[cat]] ]);
      }
    });
    const maxX = 120;
    const seriesData = points.map(pt=> ({
      value:[pt.ch, catIdx[pt.cat]],
      name: pt.name, prophet: pt.prophet, target: pt.target,
      itemStyle:{ color:CAT_COLORS[pt.cat], borderColor:'#fff', borderWidth:1 },
      symbolSize: 13
    }));

    el.innerHTML = `
      <h3 class="sub-h mb-2">谶纬应验时间轴 · Prophecy Timeline</h3>
      <p class="text-sm text-gray-600 mb-3">
        ${props.length} 条谶纬按预言出现回目（横轴 1–120）分布，纵轴按预言类型分组。
        虚线连接「预言回 → 应验回」（能解析出回目者）。点击节点跳转预言对应回。
      </p>
      <div class="flex flex-wrap gap-2 mb-3 text-xs">
        ${CATS.map(c=>`<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:${CAT_COLORS[c]}"></span>${c}</span>`).join('')}
        <span class="text-gray-400 ml-auto">可解析应验回：${lines.length} / ${points.length}</span>
      </div>
      <div id="prophecy-timeline" style="height:360px"></div>
      <div class="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[320px] overflow-y-auto pr-2">
        ${points.sort((a,b)=>a.ch-b.ch).map(pt=>`
          <a href="read.html?edition=mao&unit=${pt.ch}" class="flex items-start gap-2 text-xs p-2 border border-gray-100 rounded hover:bg-gray-50">
            <span class="w-2 h-2 rounded-full shrink-0 mt-1" style="background:${CAT_COLORS[pt.cat]}"></span>
            <span class="flex-1">
              <span class="text-gray-500 mr-2">第${pt.ch}回</span><b>${pt.prophet}</b>
              <span class="text-gray-700 block">"${pt.name}"</span>
              ${pt.target?`<span class="text-gray-400 block">→ 应验于第 ${pt.target} 回</span>`:''}
            </span>
          </a>`).join('')}
      </div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('prophecy-timeline'); if(!c) return;
      const chart = echarts.init(c);
      chart.setOption({
        tooltip:{ formatter: p=>{
          if(p.seriesType==='line') return '应验连线';
          return `<b>第 ${p.data.value[0]} 回</b> · ${p.data.prophet}<br/>"${p.data.name}"<br/>${p.data.target?('应验：第 '+p.data.target+' 回'):'（未明言应验回）'}`;
        } },
        legend:{ show:false },
        grid:{ left:70, right:30, top:20, bottom:40 },
        xAxis:{ type:'value', min:0, max:maxX, name:'回目', nameLocation:'end', nameGap:10, splitLine:{ show:true, lineStyle:{ color:'#f1f5f9' } }, axisLabel:{ fontSize:10 } },
        yAxis:{ type:'category', data:CATS, name:'类型', nameLocation:'end', nameGap:15, axisLabel:{ fontSize:11 }, splitLine:{ show:true, lineStyle:{ color:'#f1f5f9' } } },
        series:[
          { type:'lines', coordinateSystem:'cartesian2d', data:lines.map(c=> ({ coords:c, lineStyle:{ type:'dashed', color:'#94a3b8', width:1.2, opacity:0.7 }, effect:{ show:true, period:6, trailLength:0, symbol:'circle', symbolSize:3, color:'#94a3b8' } }) ), zlevel:1 },
          { type:'scatter', data:seriesData, symbol:'circle', zlevel:2 }
        ]
      });
      chart.on('click', p=>{
        const v = p.data && p.data.value;
        if(v && v[0]) window.open('read.html?edition=mao&unit='+v[0], '_blank');
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======================== B 档 3 主题（深研页） ======================== */

  /* ======== B6 虚实对照卷轴 Fact / Fiction Scroll ======== */
  function renderTopicFactFiction(el){
    // 合并「虚实对照」与「版本异文」两条模块级数据，按回目排序，编年卷轴
    const list = [];
    (historicalContrast||[]).forEach(h=>{
      list.push({ chapter:h.chapter, plot:h.plot, status:h.status||'embellished', level:h.level||'史实加工', history:h.history, kind:'contrast' });
    });
    (variants||[]).forEach(v=>{
      list.push({ chapter:v.chapter, plot:v.item||v.plot, status:'embellished', level:'版本异文', mao:v.mao, jiajing:v.jiajing, note:v.note, kind:'variant' });
    });
    list.sort((a,b)=> (a.chapter-b.chapter) || a.plot.localeCompare(b.plot,'zh'));

    const FILTERS = [
      { key:'all', label:'全部' },
      { key:'embellished', label:'史实加工' },
      { key:'transposed', label:'移花接木' },
      { key:'fictional', label:'虚构' }
    ];

    el.innerHTML = `
      <h3 class="sub-h mb-2">虚实对照卷轴 · Fact vs Fiction Scroll</h3>
      <p class="text-sm text-gray-600 mb-3">
        将「虚实对照」（${(historicalContrast||[]).length} 条）与「版本异文」（${(variants||[]).length} 条）按回目编年串联成卷轴。
        每张卡片上沿徽章标记虚实程度：<b class="text-[#8b6914]">史实加工</b>（有史实为底、细节文学化）·
        <b class="text-[#e65100]">移花接木</b>（原型属他人）· <b class="text-[#8b0000]">虚构</b>（纯文学创造）。
        点击卡片跳转对应毛本回目。
      </p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${FILTERS.map(f=>`<button class="ff-filter px-3 py-1 text-xs rounded-full border border-gray-300 bg-white hover:bg-gray-100" data-status="${f.key}">${f.label}</button>`).join('')}
      </div>
      <div class="ff-scroll relative pl-8 space-y-4 max-h-[70vh] overflow-y-auto pr-2" id="ff-scroll">
        ${list.map((it,idx)=>`
          <div class="ff-item relative" data-status="${it.status}" data-idx="${idx}">
            <!-- 左侧回目圆点 + 竖线 -->
            <span class="absolute -left-8 top-1 flex flex-col items-center">
              <span class="w-3 h-3 rounded-full border-2 bg-white ${'border-'+it.status}" style="border-color:${STATUS_META[it.status]?STATUS_META[it.status].color:'#8b6914'}; background:${STATUS_META[it.status]?STATUS_META[it.status].color:'#8b6914'}"></span>
              <span class="text-[10px] text-gray-400 mt-1">第${it.chapter}回</span>
            </span>
            <a href="read.html?edition=mao&unit=${it.chapter}&unit2=${it.chapter}-1&lang=traditional"
               class="block border border-gray-200 rounded-lg p-3 bg-white hover:shadow-md hover:border-gray-300 transition-shadow">
              <div class="flex items-center gap-2 flex-wrap mb-1">
                ${virtualBadge(it.status)}
                <span class="text-[10px] text-gray-400">${it.level}</span>
                <span class="text-[10px] text-gray-400 ml-auto">第${it.chapter}回</span>
              </div>
              <div class="font-bold text-[#5a3a1a] mb-1">${it.plot}</div>
              <div class="text-xs text-gray-600 mb-2">${it.kind==='variant' ? ('演义：'+(it.mao||'')) : ('演义文本：'+ (it.plot||''))}</div>
              <details class="ff-detail text-xs">
                <summary class="cursor-pointer text-gray-400 hover:text-[#8b6914] select-none">▸ 史书对照 / 异文考</summary>
                <div class="mt-1 p-2 bg-gray-50 rounded text-gray-700 leading-relaxed">
                  ${it.kind==='variant'
                    ? `<div class="mb-1"><b class="text-[#8b0000]">【毛本】</b>${it.mao||''}</div>
                       <div class="mb-1"><b class="text-[#006400]">【嘉靖本】</b>${it.jiajing||''}</div>
                       ${it.note?`<div class="text-gray-500">按：${it.note}</div>`:''}`
                    : `<b class="text-[#8b6914]">【史书】</b>${it.history||''}`}
                </div>
              </details>
            </a>
          </div>
        `).join('')}
      </div>
    `;

    // 筛选按钮逻辑
    const btns = el.querySelectorAll('.ff-filter');
    const items = el.querySelectorAll('.ff-item');
    btns.forEach(b=>{
      b.addEventListener('click', ()=>{
        btns.forEach(x=>x.classList.remove('bg-gray-200','font-semibold'));
        b.classList.add('bg-gray-200','font-semibold');
        const st = b.getAttribute('data-status');
        items.forEach(it=>{
          it.style.display = (st==='all' || it.getAttribute('data-status')===st) ? '' : 'none';
        });
      });
    });
    if(btns[0]) btns[0].classList.add('bg-gray-200','font-semibold');
  }

  /* ======== B7 人物登场退场生死谱 Life Span Spectrum ======== */
  /* ======== 战役地理图 · 主要战役示意定位（坐标为近似示意，非精确地理坐标） ======== */
  function renderTopicBattleMap(el){
    const battles = (data.battles || []).slice();
    const placeById = new Map((data.places || []).map(p=>[p.id, p]));
    const personById = new Map((data.persons || []).map(p=>[p.id, p]));

    // 势力配色：按人物势力前缀归类
    function facColor(f){
      const s = String(f||'');
      if(s.includes('蜀')) return '#2f6b4f';
      if(s.includes('魏')||s.includes('曹操')) return '#8c2f2f';
      if(s.includes('吴')) return '#2f4f7a';
      if(s.includes('晋')) return '#3a3a5a';
      if(s.includes('袁绍')) return '#6b5a2f';
      if(s.includes('袁术')) return '#7a5a3a';
      if(s.includes('董')) return '#5b4636';
      if(s.includes('吕布')) return '#4a4a4a';
      if(s.includes('刘表')||s.includes('刘度')) return '#3f5a3f';
      if(s.includes('刘璋')) return '#5a4a6b';
      if(s.includes('黄巾')) return '#8a7a1f';
      if(s.includes('南蛮')) return '#7a5a2a';
      if(s.includes('李傕')) return '#5b4636';
      return '#6b7280';
    }
    // 势力总兵力（来自专题势力档案，仅作参考，非该役实兵）
    const FAC_ARMY = { shu:'約十萬', wei:'約四十萬', wu:'約二十三萬', jin:'約五十萬', yuan:'約三十萬', yuan2:'約八萬', dong:'約十五萬', lv:'約五萬', liu:'約十萬', zhang:'約八萬', liang:'約六萬', huang:'數十萬' };
    function facArmy(f){
      const s = String(f||'');
      if(s.includes('蜀')) return { key:'shu', name:'蜀漢' };
      if(s.includes('魏')||s.includes('曹操')) return { key:'wei', name:'曹魏' };
      if(s.includes('吴')) return { key:'wu', name:'東吳' };
      if(s.includes('晋')) return { key:'jin', name:'司馬晉' };
      if(s.includes('袁绍')) return { key:'yuan', name:'袁紹集團' };
      if(s.includes('袁术')) return { key:'yuan2', name:'袁術集團' };
      if(s.includes('董')) return { key:'dong', name:'董卓集團' };
      if(s.includes('吕布')) return { key:'lv', name:'呂布集團' };
      if(s.includes('刘表')||s.includes('刘度')) return { key:'liu', name:'荊州劉表' };
      if(s.includes('刘璋')) return { key:'zhang', name:'益州劉璋' };
      if(s.includes('南蛮')||s.includes('马腾')||s.includes('韩遂')||s.includes('西凉')) return { key:'liang', name:'西涼/南蠻' };
      if(s.includes('黄巾')) return { key:'huang', name:'黃巾軍' };
      return null;
    }
    // 经纬 → SVG 示意坐标（lng 100-122 → x 0-100；lat 22-42 → y 0-80）
    const LNG0=100, LNG1=122, LAT0=22, LAT1=42;
    function proj(coord){
      if(!coord) return null;
      const x = (coord[0]-LNG0)/(LNG1-LNG0)*100;
      const y = (LAT1-coord[1])/(LAT1-LAT0)*80;
      if(!isFinite(x)||!isFinite(y)) return null;
      return [x, y];
    }
    // 战役主地点（取首个可投影地点）
    function battlePoint(b){
      for(const id of (b.placeIds||[])){
        const p = placeById.get(id);
        const xy = p ? proj(p.coord) : null;
        if(xy) return { xy, place:p };
      }
      return null;
    }
    // 战役 → 回目（与 events 名称匹配，供跳转阅读）
    const evs = (TOP.events||[]);
    function battleChapter(b){
      const norm = s=>String(s||'').replace(/（[^）]*）|\([^)]*\)/g,'').replace(/之戰|之战|之戰|战役|戰役/g,'');
      const n = norm(b.name);
      const hit = evs.find(e=>{
        const en = norm(e.name);
        return en === n || en.includes(n) || n.includes(en);
      });
      return hit ? hit.chapter : null;
    }

    // 收集已投影战役
    const items = battles.map(b=>{
      const bp = battlePoint(b);
      return { b, bp, chapter: battleChapter(b) };
    }).filter(x=>x.bp);

    const colors = {};
    items.forEach(x=>{
      const ps = (x.b.keyPersonIds||[]).map(id=>personById.get(id)).filter(Boolean);
      const f = ps.length ? ps[0].faction : '';
      x.faction = f;
      x.color = facColor(f);
      x.persons = ps;
    });

    function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

    // ---- SVG ----
    let svg = `<svg id="bm-svg" viewBox="0 0 100 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background:#f7f6f1;border-radius:8px">`;
    // 网格
    for(let gx=10;gx<100;gx+=10) svg+=`<line x1="${gx}" y1="0" x2="${gx}" y2="80" stroke="#e8e4da" stroke-width="0.2"/>`;
    for(let gy=10;gy<80;gy+=10) svg+=`<line x1="0" y1="${gy}" x2="100" y2="${gy}" stroke="#e8e4da" stroke-width="0.2"/>`;
    // 大河示意（黄河北、长江南）——明确标为示意
    svg+=`<path d="M12,26 Q30,22 42,30 T70,34 T92,30" fill="none" stroke="#c9b896" stroke-width="0.7" stroke-dasharray="2 1.5" opacity="0.8"/>`;
    svg+=`<text x="82" y="28.5" font-size="2" fill="#a08a63">黃河（示意）</text>`;
    svg+=`<path d="M14,60 Q32,56 48,60 T72,62 T94,58" fill="none" stroke="#9db8d0" stroke-width="0.7" stroke-dasharray="2 1.5" opacity="0.9"/>`;
    svg+=`<text x="82" y="57.5" font-size="2" fill="#7296b5">長江（示意）</text>`;
    // 区域文字
    const REGIONS = [['河北',60,18],['關中',34,30],['中原',58,40],['淮南',70,47],['荊州',52,56],['江東',78,57],['益州',26,56],['南中',30,72]];
    REGIONS.forEach(([t,x,y])=>{ svg+=`<text x="${x}" y="${y}" font-size="2.4" fill="#c2b79f" text-anchor="middle">${t}</text>`; });
    // 战役标记
    items.forEach((it,i)=>{
      const [x,y]=it.bp.xy;
      svg+=`<g class="bm-marker" data-i="${i}" style="cursor:pointer">
        <circle cx="${x}" cy="${y}" r="1.9" fill="${it.color}" fill-opacity="0.9" stroke="#fff" stroke-width="0.35"/>
        <text x="${x}" y="${y-2.7}" font-size="1.9" fill="#3a2410" text-anchor="middle">${esc(it.b.name.replace(/（[^）]*）|\([^)]*\)/g,''))}</text>
        <title>${esc(it.b.name)} · ${esc(it.b.year)}年 · ${esc(it.bp.place.name)}</title>
      </g>`;
    });
    svg += '</svg>';

    el.innerHTML = `
    <div class="max-w-6xl mx-auto">
      <h3 class="sub-h mb-2">戰役地理圖 · 主要戰役示意定位</h3>
      <div class="rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs px-3 py-2 mb-3 leading-relaxed">
        <b>示意地圖說明：</b>本圖僅呈現主要戰役在大致方位上的空間關係。標點依今地經緯近似換算，<b>為演出性示意位置，非精確地理坐標</b>，亦非真實行軍路線；河流與區域界線同為示意。
      </div>
      <div class="flex flex-wrap gap-2 mb-3 text-xs">
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:#2f6b4f"></span>蜀</span>
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:#8c2f2f"></span>魏</span>
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:#2f4f7a"></span>吳</span>
        <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full"><span class="w-2 h-2 rounded-full" style="background:#5b4636"></span>董/袁/呂等群雄</span>
        <span class="text-gray-500 ml-auto">共 ${items.length} 場 · 點擊標記查看詳情</span>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div class="lg:col-span-3 ancient-border rounded-lg p-2" style="aspect-ratio:5/4">${svg}</div>
        <div class="lg:col-span-2">
          <div id="bm-detail" class="ancient-border rounded-lg p-4 text-sm min-h-[220px]">
            <p class="text-gray-500">點擊地圖上的戰役標記，查看戰果、參戰人物與勢力兵力參考。</p>
          </div>
        </div>
      </div>
      <div class="mt-4">
        <h4 class="text-sm font-bold mb-2">全部戰役（按年份）</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-1.5 max-h-[300px] overflow-y-auto pr-1">
          ${items.slice().sort((a,b)=>(a.b.year||0)-(b.b.year||0)).map(it=>{
            const i = items.indexOf(it);
            return `<button class="bm-row text-left flex items-center gap-2 text-sm hover:bg-gray-50 rounded px-2 py-1 border border-gray-100" data-i="${i}">
              <span class="text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded w-10 text-center">${esc(it.b.year)}</span>
              <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${it.color}"></span>
              <span class="font-medium">${esc(it.b.name)}</span>
              <span class="text-xs text-gray-400 ml-auto">${esc(it.bp.place.name)}</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    </div>`;

    const detail = el.querySelector('#bm-detail');
    function showDetail(i){
      const it = items[i]; if(!it) return;
      const b = it.b;
      const placeNames = (b.placeIds||[]).map(id=>placeById.get(id)).filter(Boolean);
      const modern = placeNames.map(p=>p.modernLocation).filter(Boolean).join(' / ');
      // 势力兵力参考（去重）
      const armSeen = new Set(); const armList = [];
      it.persons.forEach(p=>{ const a = facArmy(p.faction); if(a && !armSeen.has(a.key)){ armSeen.add(a.key); armList.push({...a, army:FAC_ARMY[a.key]}); } });
      const personChips = it.persons.map(p=>`<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-gray-200 rounded-full text-xs"><span class="w-2 h-2 rounded-full" style="background:${facColor(p.faction)}"></span>${esc(p.name)}</span>`).join('');
      detail.innerHTML = `
        <div class="flex items-baseline gap-2 flex-wrap mb-1">
          <span class="text-lg font-bold text-[#8b0000]">${esc(b.name)}</span>
          <span class="text-xs text-[#8b6914]">${esc(b.year)}年</span>
        </div>
        <p class="text-xs text-gray-600 mb-2">地點：${esc(placeNames.map(p=>p.name).join('、')||'—')}${modern?`（今 ${esc(modern)}）`:''}</p>
        <p class="text-sm mb-2"><span class="font-bold">戰果：</span>${esc(b.result||'—')}</p>
        <div class="mb-2">
          <div class="text-xs font-bold text-gray-500 mb-1">參戰人物</div>
          <div class="flex flex-wrap gap-1">${personChips||'<span class="text-xs text-gray-400">—</span>'}</div>
        </div>
        <div class="mb-2">
          <div class="text-xs font-bold text-gray-500 mb-1">兵力參考</div>
          ${armList.length? armList.map(a=>`<div class="text-xs text-gray-700">· ${esc(a.name)}：<b>${esc(a.army)}</b></div>`).join('') : '<div class="text-xs text-gray-400">—</div>'}
          <div class="text-[11px] text-amber-700 mt-1">※ 此為該勢力總兵力規模，非本役實際出兵數。</div>
        </div>
        ${it.chapter?`<a href="read.html?edition=mao&unit=${it.chapter}" target="_blank" class="inline-block mt-1 text-xs px-3 py-1 rounded bg-[#8b0000] text-white hover:bg-[#6d0000]">閱讀第 ${it.chapter} 回</a>`:''}
      `;
    }
    el.querySelectorAll('.bm-marker').forEach(g=>{
      g.addEventListener('click', ()=> showDetail(+g.dataset.i));
    });
    el.querySelectorAll('.bm-row').forEach(btn=>{
      btn.addEventListener('click', ()=> showDetail(+btn.dataset.i));
    });
  }

  /* ======================== 生死谱共享数据/工具（任务6·120回总览 & 任务7·时间轴 复用） ========================
   * 从 renderTopicLifespan 的闭包中提炼的「人物行构建 + 关系链/名句/大事查询」纯数据与工具。
   * 不触碰任何 DOM / ECharts；renderTopicLifespan 保留自身闭包实现（零回归），
   * 本组函数供总览页、时间轴等独立页签直接复用，避免重复逻辑。
   */
  function buildLifespanData(){
    const SD = data;
    const TOPICS = (typeof SANGUO_TOPICS !== 'undefined') ? SANGUO_TOPICS : {};

    // 势力配置
    const FACTION_MAP = {
      '蜀汉':'f-shu','蜀漢':'f-shu','蜀汉→魏':'f-shu','蜀汉→吴':'f-shu','蜀汉宦官':'f-shu',
      '曹魏':'f-wei','曹魏→晋':'f-wei','曹操集团':'f-wei','并州':'f-dong',
      '东吴':'f-wu','東吳':'f-wu','东吴势力':'f-wu','东吴→蜀汉':'f-wu',
      '群雄':'other','汉室':'other','漢室':'other','东汉外戚':'other','东汉忠臣':'other','东汉官吏':'other',
      '黄巾':'f-huang','西晋':'f-jin',
      '名士':'other','方士':'other','隐士':'other',
      '董卓集团':'f-dong','李傕郭汜集团':'f-dong','李傕郭汜':'f-dong',
      '吕布集团':'f-lv','荆州刘表':'f-liu','刘表集团':'f-liu',
      '益州刘璋':'f-zhang','刘璋集团':'f-zhang','公孙度集团':'other',
      '袁绍集团':'f-yuan','袁术集团':'f-yuan2','张济集团→曹操':'other','南蛮':'other',
      '汉室宦官':'other','东汉太医':'other','东汉':'other','坐骑':'other',
      '刘表集团→曹操':'f-liu','荆州刘度集团':'f-liu','荆州刘表集团':'f-liu','袁绍集团→曹操':'f-yuan'
    };
    const FACTION_COLOR = {};
    const FACTION_LABEL = {};
    (TOPICS.factions || []).forEach(f=>{ FACTION_COLOR[f.id] = f.color; FACTION_LABEL[f.id] = f.name; });
    FACTION_COLOR['other'] = '#94a3b8'; FACTION_LABEL['other'] = '其他/独立';

    // 历史年份 → 回目映射
    const YEAR_NODES = [
      [184,1],[189,3],[190,5],[192,8],[194,12],[196,14],[198,16],[199,19],[200,30],
      [206,33],[207,35],[208,44],[209,50],[210,56],[212,60],[214,66],[217,68],[219,73],
      [220,76],[221,77],[222,78],[223,80],[226,84],[228,90],[229,91],[231,95],[234,104],
      [238,106],[239,107],[245,110],[246,111],[249,113],[251,114],[253,115],[255,116],
      [258,117],[263,118],[264,119],[265,120],[271,120],[280,120]
    ];
    function yearToChapter(year){
      const y = parseInt(year,10);
      if(isNaN(y)) return null;
      if(y <= YEAR_NODES[0][0]) return YEAR_NODES[0][1];
      if(y >= YEAR_NODES[YEAR_NODES.length-1][0]) return YEAR_NODES[YEAR_NODES.length-1][1];
      for(let i=0;i<YEAR_NODES.length-1;i++){
        const [y1,c1]=YEAR_NODES[i], [y2,c2]=YEAR_NODES[i+1];
        if(y>=y1 && y<=y2) return Math.round(c1 + (c2-c1)*(y-y1)/(y2-y1));
      }
      return null;
    }

    // 合并数据源：227 人（via linked）+ ext 新人
    const EP = window.SANGUO_PERSONS_EXT;
    const linked = (EP && EP.linked) || [];
    const extPersons = (EP && EP.persons) || [];
    const p227Map = new Map();
    (SD.persons || []).forEach(p=> p227Map.set(p.name, p));

    const rows = [];
    linked.forEach(l=>{
      const p = p227Map.get(l.name);
      if(!p) return;
      const birth = parseInt(p.birth), death = parseInt(p.death);
      const factionStr = p.faction || '其他';
      const factionId = FACTION_MAP[factionStr] || 'other';
      rows.push({
        src:'227', id:l.refId, name:p.name, style:(p.style&&p.style!=='?')?p.style:null,
        faction:factionId, factionLabel: FACTION_LABEL[factionId] || factionStr,
        birth:isNaN(birth)?null:birth, death:isNaN(death)?null:death, deathSrc:p.death?'史载':null,
        debutCh:l.debutCh, exitCh:l.exitCh, mentionCount:l.mentionCount,
        tier:'core', kind:null, _filterMatch:true,
      });
    });
    extPersons.forEach(p=>{
      const birth = parseInt(p.birth), death = parseInt(p.death);
      rows.push({
        src:'ext', id:p.id, name:p.name, style:p.style||null,
        faction:p.faction||'other', factionLabel: FACTION_LABEL[p.faction] || '其他',
        birth:isNaN(birth)?null:birth, death:isNaN(death)?null:death, deathSrc:p.deathSrc||null,
        debutCh:p.debutCh, exitCh:p.exitCh, mentionCount:p.mentionCount||0,
        tier:p.tier||'core', kind:p.kind, _filterMatch:true,
      });
    });

    const factionIds = Array.from(new Set(rows.map(r=>r.faction))).sort((a,b)=> a==='other'?1:(b==='other'?-1:a.localeCompare(b)));

    // 关系中文标签
    const PRED_CN = {
      swornBrotherOf:'结义兄弟', lordOf:'君临', vassalOf:'臣属于',
      sonOf:'之子', adoptedSonOf:'养子', fatherOf:'之父',
      motherOf:'之母', elderBrotherOf:'长兄', sisterOf:'姊妹',
      marriedTo:'妻室', opponentOf:'对手', usedBy:'为…所用'
    };

    // id/refId → row 映射 + 别名反查
    const idToRow = new Map();
    rows.forEach(r=> idToRow.set(r.id, r));
    const aliasToRow = new Map();
    rows.forEach(r=>{
      aliasToRow.set(r.name, r);
      const ep = (EP.persons||[]).find(p=>p.id===r.id);
      if(ep) (ep.alias||[]).forEach(a=> aliasToRow.set(a, r));
      (SD.persons||[]).forEach(p=>{ if(p.name===r.name) aliasToRow.set(p.name, r); });
    });

    // 关系链
    function personRelList(r){
      const out = [];
      const rels = (typeof relations!=='undefined') ? relations : [];
      rels.forEach(rel=>{
        const isSubject = rel.subject === r.id;
        const isObject = rel.object === r.id;
        if(!isSubject && !isObject) return;
        const otherId = isSubject ? rel.object : rel.subject;
        const otherRow = idToRow.get(otherId);
        const otherName = otherRow ? otherRow.name : ('p'+otherId.replace(/^p/,''));
        const pred = PRED_CN[rel.predicate] || rel.predicate;
        const label = isSubject ? pred : ('← ' + pred);
        out.push({ label, otherName, otherId, dir: isSubject?'→':'←' });
      });
      const seen = new Set();
      return out.filter(o=>{ const k=o.label+'|'+o.otherName; if(seen.has(k)) return false; seen.add(k); return true; });
    }

    // 名句/谶语
    function personQuotes(r){
      const t = simpleT2S;
      const qs = [];
      const inRange = ch => r.debutCh!=null && r.exitCh!=null && ch>=r.debutCh-3 && ch<=r.exitCh+3;
      (TOP.prophecies||[]).forEach(p=>{
        if(!p.prophet) return;
        const fulfilledArr = Array.isArray(p.fulfilled) ? p.fulfilled : (p.fulfilled?[p.fulfilled]:[]);
        const isSelf = t(p.prophet)===r.name || fulfilledArr.some(f=>t(f)===r.name);
        const prophetIsPerson = !!(idToRow ? Array.from(aliasToRow.keys()).some(k=>k===t(p.prophet)) : false);
        const near = p.chapter && prophetIsPerson && inRange(p.chapter);
        if(!isSelf && !near) return;
        qs.push({
          self: isSelf,
          chapter: p.chapter,
          text: p.content,
          sub: (t(p.prophet)===r.name ? '' : t(p.prophet))
        });
      });
      return qs.slice(0, 4);
    }

    // 相关大事
    function personEvents(r){
      const t = simpleT2S;
      const evs = [];
      (TOP.events||[]).forEach(e=>{
        if(!e.persons || !e.persons.length) return;
        const hit = e.persons.some(n=> t(n)===r.name);
        if(hit) evs.push(e);
      });
      evs.sort((a,b)=>(a.chapter||0)-(b.chapter||0));
      return evs.slice(0, 20);
    }

    return { rows, idToRow, aliasToRow, FACTION_COLOR, FACTION_LABEL, factionIds, PRED_CN, YEAR_NODES, yearToChapter, personRelList, personQuotes, personEvents };
  }

  // 记忆化单例（总览页/时间轴等多页签共享同一份构建结果）
  let _lsCtx = null;
  function getLifespanCtx(){
    if(!_lsCtx) _lsCtx = buildLifespanData();
    return _lsCtx;
  }

  /* ======================== 人物档案卡（共享实现） ========================
   * 与 renderTopicLifespan 闭包内的 showPersonCard 逻辑等价，但接收 ctx（getLifespanCtx() 结果），
   * 供 120 回总览页 chips 直接弹卡复用，无回归影响。
   */
  let _pcEl = null;
  function closePersonCard(){
    if(_pcEl){ _pcEl.remove(); _pcEl = null; }
  }
  function openPersonCard(r, ctx){
    if(!r) return;
    closePersonCard();
    const C = ctx || getLifespanCtx();
    const { idToRow, aliasToRow, FACTION_COLOR, rows, personRelList, personQuotes, personEvents } = C;
    const born = r.birth ? `生 ${r.birth}` : '生 不明';
    const died = r.death ? `卒 ${r.death}${r.deathSrc?`（${r.deathSrc}）`:''}` : '卒 不明';
    const debut = r.debutCh!=null ? `第 ${r.debutCh} 回` : '—';
    const exit = r.exitCh!=null ? `第 ${r.exitCh} 回` : '—';
    const factionTag = r.factionLabel || '—';

    let title='', native='';
    const sp = (data.persons||[]).find(p=> p.id===r.id || p.name===r.name);
    if(sp){ title = sp.title || ''; native = sp.nativePlace || ''; }

    const rels = personRelList(r);
    const peers = rows.filter(x=> x.faction===r.faction && x.id!==r.id && x.tier==='core')
                      .slice(0, 8).map(x=>x.name);

    const quotes = personQuotes(r);
    const evts = personEvents(r);

    const escHtml = s=> String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

    const headColor = FACTION_COLOR[r.faction] || '#94a3b8';
    let html = `
      <div class="pc-head" style="background:${headColor}">
        <div class="pc-title">${escHtml(r.name)}${r.style?`<span class="pc-style">（${escHtml(r.style)}）</span>`:''}</div>
        <div class="pc-sub">${escHtml(factionTag)}${r.tier==='longtail'?' · 长尾人物':''}${r.kind?` · ${escHtml(r.kind)}`:''}</div>
      </div>
      <div class="pc-body">
        <div class="pc-sec"><span class="pc-k">生卒</span><span class="pc-v">${born} · ${died}</span></div>
        <div class="pc-sec"><span class="pc-k">登场</span><span class="pc-v">${debut}${debut!=='—' && exit!=='—' ? ' → ' + exit : ''}</span></div>
        ${title?`<div class="pc-sec"><span class="pc-k">官号</span><span class="pc-v">${escHtml(title)}</span></div>`:''}
        ${native?`<div class="pc-sec"><span class="pc-k">籍贯</span><span class="pc-v">${escHtml(native)}</span></div>`:''}
        <div class="pc-sec"><span class="pc-k">提及</span><span class="pc-v">${r.mentionCount||0} 次</span></div>`;

    if(rels.length || peers.length){
      html += `<div class="pc-sec"><span class="pc-k">关系</span><span class="pc-v pc-rel">`;
      if(rels.length){
        html += rels.slice(0,8).map(rel=>{
          return `<span class="pc-rel-item" ${rel.otherId?`data-pid="${escHtml(rel.otherId)}"`:''} style="border-color:${FACTION_COLOR[idToRow.get(rel.otherId)?.faction]||'#cbd5e1'}">${escHtml(rel.label)} <b>${escHtml(rel.otherName)}</b></span>`;
        }).join('');
      }
      if(peers.length){
        html += `<span class="pc-rel-note">同阵营：${peers.map(p=>`<span class="pc-peer" data-pid="${escHtml(r.id)}">${escHtml(p)}</span>`).join('、')}</span>`;
      }
      html += `</span></div>`;
    }

    if(quotes.length){
      html += `<div class="pc-sec"><span class="pc-k">名句</span><span class="pc-v">` +
        quotes.map(q=>`<div class="pc-quote">「${escHtml(q.text)}」<span class="pc-quote-sub">— ${escHtml(q.sub||'')}（第 ${q.chapter} 回）</span></div>`).join('') + `</span></div>`;
    }

    if(evts.length){
      html += `<div class="pc-sec"><span class="pc-k">大事</span><span class="pc-v">` +
        evts.map(e=>`<div class="pc-ev">${escHtml(e.name)}<span class="pc-ev-sub">第 ${e.chapter} 回 · ${escHtml(e.place||'')}${e.virtual?' · 虚构':''}</span></div>`).join('') + `</span></div>`;
    }

    html += `
      </div>
      <div class="pc-foot">
        <button class="pc-btn" data-ch="${r.debutCh||r.exitCh||1}">跳到登场回</button>
        <button class="pc-close">关闭</button>
      </div>`;

    const overlay = document.createElement('div');
    overlay.className = 'pc-overlay';
    overlay.innerHTML = `<div class="pc-card">${html}</div>`;
    document.body.appendChild(overlay);
    _pcEl = overlay;

    overlay.addEventListener('click', e=>{
      if(e.target === overlay) closePersonCard();
    });
    overlay.querySelector('.pc-close')?.addEventListener('click', closePersonCard);
    overlay.querySelector('.pc-btn')?.addEventListener('click', e=>{
      const ch = e.currentTarget.dataset.ch;
      window.open(`read.html?edition=mao&unit=${ch}`, '_blank');
    });
    overlay.querySelectorAll('.pc-rel-item[data-pid]').forEach(it=>{
      it.addEventListener('click', ()=>{
        const pid = it.dataset.pid;
        const target = idToRow.get(pid);
        if(target) openPersonCard(target, C);
      });
    });
    overlay.querySelectorAll('.pc-peer').forEach(it=>{
      it.addEventListener('click', ()=>{
        const nm = it.textContent;
        const target = aliasToRow.get(nm);
        if(target) openPersonCard(target, C);
      });
    });
  }
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closePersonCard(); });

  /* ======================== 任务6·120 回总览页 ======================== */
  function renderTopicOverview(el){
    const SD = data;
    const chapters = SD.chapters || [];
    if(!chapters.length){ el.innerHTML = '<p class="p3 text-gray-500">sanguo-data.js 未加载。</p>'; return; }
    const C = getLifespanCtx();
    const evByCh = {};
    (TOP.events||[]).forEach(e=>{ (evByCh[e.chapter]=evByCh[e.chapter]||[]).push(e); });

    const escHtml = s=> String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

    el.innerHTML = `
      <h3 class="sub-h mb-2">120 回总览 · Full Chronicle Overview</h3>
      <p class="text-sm text-gray-600 mb-2">
        全书 <b>${chapters.length}</b> 回逐回列出；每回概要取自该回「真实事件」条目（${(TOP.events||[]).length} 条，均带回目与出处），
        非通用套话。点击人物标签可查看人物档案卡；点击「阅读」跳转对应回目。
      </p>
      <div class="ov-list">
        ${chapters.map(ch=>{
          const evs = evByCh[ch.id] || [];
          const brief = ch.events || [];
          // 概要优先：TOP.events 的 desc 拼接（落到实际内容）；回退 chapters.events；再回退回目标题
          let summary = evs.map(e=>e.desc).filter(Boolean).join('；');
          if(!summary) summary = brief.join('、');
          if(!summary) summary = ch.title;
          const persons = ch.keyPersons || [];
          const places = ch.keyPlaces || [];
          return `
          <div class="ov-card" id="ov-ch-${ch.id}">
            <div class="ov-head">
              <span class="ov-no">第 ${ch.id} 回</span>
              <span class="ov-title">${escHtml(ch.title)}</span>
              <a class="ov-read" href="read.html?edition=mao&unit=${ch.id}" target="_blank">阅读</a>
            </div>
            <div class="ov-brief">${escHtml(summary)}</div>
            ${evs.length?`<div class="ov-events">${evs.map(e=>
              `<span class="ov-ev" title="第${e.chapter}回 · ${escHtml(e.place||'')}${e.virtual?' · 虚构':''}">${escHtml(e.name)}${e.virtual?'<i class="ov-v">虚</i>':''}</span>`
            ).join('')}</div>`:''}
            ${persons.length?`<div class="ov-chips"><span class="ov-capt">人物</span>${persons.map(p=>
              `<button class="ov-chip" data-name="${escHtml(p)}" title="查看 ${escHtml(p)} 档案卡">${escHtml(p)}</button>`
            ).join('')}</div>`:''}
            ${places.length?`<div class="ov-places"><span class="ov-capt">地点</span>${places.map(p=>`<span class="ov-place">${escHtml(p)}</span>`).join('、')}</div>`:''}
          </div>`;
        }).join('')}
      </div>`;

    // chips 点击 → 人物档案卡（复用共享实现）
    el.querySelectorAll('.ov-chip').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const name = btn.dataset.name;
        const row = C.aliasToRow.get(name);
        if(row) openPersonCard(row, C);
        else openPersonCard({ name, factionLabel:'—' }, C); // 未收录人物兜底
      });
    });
  }
  // 调试/测试钩子：按姓名弹总览页人物卡
  window.__ovPersonCard = function(name){
    const C = getLifespanCtx();
    const row = C.aliasToRow.get(name);
    if(row) openPersonCard(row, C);
  };

  /* ======================== 任务7·势力消长时间轴动画 ========================
   * 口径（页面同步声明）：
   *  1) 采样节点仅取书中有明确纪年的 41 个年份（YEAR_NODES，184–280），不逐年补造中间年份；
   *  2) 折线用阶梯线（step:'end'）——节点之间无数据，按上一节点值延续，不虚构斜率；
   *  3) 指标=该年（对应回目）仍活跃的「收录人物数」，依据登场回/退场回统计（无者以生卒年折算回目），
   *     为人物层面的代理指标，非逐年兵力实数（原著并无逐年兵力记载）。
   */
  function renderTopicFactionTimeline(el){
    const C = getLifespanCtx();
    const { rows, FACTION_COLOR, FACTION_LABEL, YEAR_NODES, yearToChapter } = C;
    if(typeof echarts === 'undefined'){ el.innerHTML = '<p class="p3 text-gray-500">ECharts 未加载。</p>'; return; }
    const TOPE = (typeof SANGUO_TOPICS !== 'undefined') ? SANGUO_TOPICS : {};
    const events = TOPE.events || [];

    // 主线（三国+晋，粗线）与其他势力（细线半透明）
    const MAIN = ['f-shu','f-wei','f-wu','f-jin'];
    const OTHERS = ['f-dong','f-yuan','f-yuan2','f-lv','f-liu','f-zhang','f-liang','f-huang'];
    const SHOW = MAIN.concat(OTHERS);

    const years = YEAR_NODES.map(n=> n[0]);
    const chapOf = {}; YEAR_NODES.forEach(([y,c])=> chapOf[y]=c);

    // 活跃人数矩阵：facId -> 每个节点年份的活跃收录人物数
    const matrix = {};
    SHOW.forEach(f=> matrix[f] = years.map(()=>0));
    rows.forEach(r=>{
      if(SHOW.indexOf(r.faction) < 0) return;
      const lo = r.debutCh!=null ? r.debutCh : (r.birth ? yearToChapter(r.birth) : null);
      if(lo==null) return;
      const hi = r.exitCh!=null ? r.exitCh : (r.death ? yearToChapter(r.death) : 999);
      const hi2 = (hi==null ? 999 : hi);
      years.forEach((y,i)=>{
        const ch = chapOf[y];
        if(ch>=lo && ch<=hi2) matrix[r.faction][i]++;
      });
    });

    // 事件按「(上一节点年份, 本节点年份]」分段，保证每个节点面板都有该区间内的纪事
    function eventsForIdx(idx){
      const y = years[idx], prev = idx>0 ? years[idx-1] : -Infinity;
      return events.filter(e=>{
        const ey = parseInt(e.year,10);
        return !isNaN(ey) && ey>prev && ey<=y;
      }).sort((a,b)=> a.chapter - b.chapter);
    }

    const escHtml = s=> String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

    el.innerHTML = `
      <h3 class="sub-h mb-2">势力消长 · 时间轴动画</h3>
      <div class="ft-caveat">
        <b>数据口径</b>
        <ul>
          <li><b>采样节点</b>：仅取书中有明确纪年的 41 个年份节点（184–280），取自「年份→回目」对照表；<b>不逐年补造中间年份</b>，动画按这些真实节点逐帧推进。</li>
          <li><b>连线方式</b>：折线为<b>阶梯线</b>——相邻节点之间无逐年数据，按上一节点值延续，不虚构变化斜率。</li>
          <li><b>指标</b>：各阵营「该年（对应回目）仍活跃的<b>收录人物数</b>」，依人物登场回/退场回统计（缺者以生卒年折算回目）。此为<b>人物层面的代理指标，非兵力实数</b>——原著并无逐年兵力记载。</li>
          <li><b>局限</b>：末尾 265 / 271 / 280 年同属第 120 回，数值相同，反映三国归晋后人物凋零，非政权存亡的逐年实录。</li>
        </ul>
      </div>
      <div id="ft-chart" class="ft-chart"></div>
      <div id="ft-events" class="ft-events"></div>
    `;

    const chartEl = el.querySelector('#ft-chart');
    const evEl = el.querySelector('#ft-events');
    const chart = echarts.init(chartEl);
    window.addEventListener('resize', ()=> chart.resize());

    const seriesBase = SHOW.map(f=>({
      name: FACTION_LABEL[f],
      type: 'line',
      step: 'end',
      symbol: 'circle',
      symbolSize: MAIN.indexOf(f)>=0 ? 5 : 3,
      connectNulls: false,
      lineStyle: { width: MAIN.indexOf(f)>=0 ? 2.6 : 1.2, opacity: MAIN.indexOf(f)>=0 ? 1 : 0.5 },
      itemStyle: { color: FACTION_COLOR[f] || '#94a3b8' },
      emphasis: { focus: 'series' },
      data: []
    }));

    const optionBase = {
      color: SHOW.map(f=> FACTION_COLOR[f] || '#94a3b8'),
      title: { text: '各阵营活跃收录人物数', left: 'center', top: 0, textStyle: { fontSize: 13, color: '#5a4a2e' } },
      grid: { left: 46, right: 26, top: 56, bottom: 78 },
      legend: { type: 'scroll', top: 24, data: SHOW.map(f=>FACTION_LABEL[f]), textStyle:{ fontSize: 11 } },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: {
        type: 'category',
        data: years.map(String),
        name: '年份',
        nameTextStyle: { fontSize: 11, color: '#9a8a6a' },
        axisLabel: { rotate: 45, fontSize: 10, color: '#9a8a6a' },
        axisLine: { lineStyle: { color: '#d8c9a8' } }
      },
      yAxis: {
        type: 'value',
        name: '活跃人数',
        minInterval: 1,
        nameTextStyle: { fontSize: 11, color: '#9a8a6a' },
        axisLabel: { fontSize: 10, color: '#9a8a6a' },
        splitLine: { lineStyle: { color: '#efe6d4' } }
      },
      timeline: {
        axisType: 'category',
        data: years.map(String),
        autoPlay: false,
        playInterval: 900,
        currentIndex: 0,
        bottom: 10,
        left: 56,
        right: 56,
        height: 34,
        label: { fontSize: 10, color: '#8b6914' },
        lineStyle: { color: '#c9b896' },
        checkpointStyle: { color: '#8b0000', borderColor: '#f5ead6' },
        controlStyle: { color: '#8b6914', borderColor: '#8b6914' }
      },
      series: JSON.parse(JSON.stringify(seriesBase))
    };

    const optionFrames = years.map((y, idx)=>({
      series: SHOW.map((f, si)=>({
        name: FACTION_LABEL[f],
        data: years.map((_, i)=> i<=idx ? matrix[f][i] : null)
      }))
    }));

    chart.setOption({
      baseOption: optionBase,
      options: optionFrames
    });

    function chapterTitle(ch){
      const c = (data.chapters||[]).find(x=> x.id===ch);
      return c ? c.title : '';
    }

    function renderEvents(idx){
      const y = years[idx], ch = chapOf[y];
      const evs = eventsForIdx(idx);
      const prev = idx>0 ? years[idx-1] : null;
      const span = prev!=null ? (prev+1===y ? `${y} 年` : `${prev+1}–${y} 年`) : `${y} 年`;
      evEl.innerHTML = `
        <div class="ft-ev-head">
          <span class="ft-ev-year">${y} 年</span>
          <span class="ft-ev-ch">第 ${ch} 回${prev!=null?` · 纪事区间 ${span}`:''}</span>
        </div>
        ${evs.length ? `<div class="ft-ev-list">${evs.map(e=>
          `<div class="ft-ev"><span class="ft-ev-name">${escHtml(simpleT2S(e.name))}${e.virtual?'<i class="ft-ev-v">虚</i>':''}</span>
            <span class="ft-ev-desc">${escHtml(simpleT2S(e.desc||''))}</span></div>`
        ).join('')}</div>` : `<div class="ft-ev-empty">第 ${ch} 回「${escHtml(simpleT2S(chapterTitle(ch)))}」——该节点区间（${span}）无单独纪事条目，此回目为书中对应回次。</div>`}
      `;
    }
    renderEvents(0);
    chart.on('timelinechanged', p=> renderEvents(p.currentIndex));

    // 调试钩子
    window.__ftGoto = i=>{ chart.dispatchAction({ type:'timelineChange', currentIndex: i }); };
  }

  function renderTopicLifespan(el){
    const SD = data;
    const TOPICS = (typeof SANGUO_TOPICS !== 'undefined') ? SANGUO_TOPICS : {};
    if(!SD || !SD.chapters){ el.innerHTML = '<p class="p3 text-gray-500">sanguo-data.js 未加载。</p>'; return; }

    // ===== 势力配置 =====
    const FACTION_MAP = { // 227 人 faction 字符串 → 12 势力 id
      '蜀汉':'f-shu','蜀漢':'f-shu','蜀汉→魏':'f-shu','蜀汉→吴':'f-shu','蜀汉宦官':'f-shu',
      '曹魏':'f-wei','曹魏→晋':'f-wei','曹操集团':'f-wei','并州':'f-dong',
      '东吴':'f-wu','東吳':'f-wu','东吴势力':'f-wu','东吴→蜀汉':'f-wu',
      '群雄':'other','汉室':'other','漢室':'other','东汉外戚':'other','东汉忠臣':'other','东汉官吏':'other',
      '黄巾':'f-huang','西晋':'f-jin',
      '名士':'other','方士':'other','隐士':'other',
      '董卓集团':'f-dong','李傕郭汜集团':'f-dong','李傕郭汜':'f-dong',
      '吕布集团':'f-lv','荆州刘表':'f-liu','刘表集团':'f-liu',
      '益州刘璋':'f-zhang','刘璋集团':'f-zhang','公孙度集团':'other',
      '袁绍集团':'f-yuan','袁术集团':'f-yuan2','张济集团→曹操':'other','南蛮':'other',
      // 227 人残余 faction 补映射（避免误入 other）
      '汉室宦官':'other','东汉太医':'other','东汉':'other','坐骑':'other',
      '刘表集团→曹操':'f-liu','荆州刘度集团':'f-liu','荆州刘表集团':'f-liu','袁绍集团→曹操':'f-yuan'
    };
    const FACTION_COLOR = {};
    const FACTION_LABEL = {};
    (TOPICS.factions || []).forEach(f=>{ FACTION_COLOR[f.id] = f.color; FACTION_LABEL[f.id] = f.name; });
    FACTION_COLOR['other'] = '#94a3b8'; FACTION_LABEL['other'] = '其他/独立';

    // ===== 历史年份 → 回目映射 =====
    const YEAR_NODES = [
      [184,1],[189,3],[190,5],[192,8],[194,12],[196,14],[198,16],[199,19],[200,30],
      [206,33],[207,35],[208,44],[209,50],[210,56],[212,60],[214,66],[217,68],[219,73],
      [220,76],[221,77],[222,78],[223,80],[226,84],[228,90],[229,91],[231,95],[234,104],
      [238,106],[239,107],[245,110],[246,111],[249,113],[251,114],[253,115],[255,116],
      [258,117],[263,118],[264,119],[265,120],[271,120],[280,120]
    ];
    function yearToChapter(year){
      const y = parseInt(year,10);
      if(isNaN(y)) return null;
      if(y <= YEAR_NODES[0][0]) return YEAR_NODES[0][1];
      if(y >= YEAR_NODES[YEAR_NODES.length-1][0]) return YEAR_NODES[YEAR_NODES.length-1][1];
      for(let i=0;i<YEAR_NODES.length-1;i++){
        const [y1,c1]=YEAR_NODES[i], [y2,c2]=YEAR_NODES[i+1];
        if(y>=y1 && y<=y2) return Math.round(c1 + (c2-c1)*(y-y1)/(y2-y1));
      }
      return null;
    }

    // ===== 合并数据源：227 人（via linked）+ ext 新人 =====
    const EP = window.SANGUO_PERSONS_EXT;
    const linked = (EP && EP.linked) || [];
    const extPersons = (EP && EP.persons) || [];
    const p227Map = new Map();
    (SD.persons || []).forEach(p=> p227Map.set(p.name, p));

    let rows = [];
    linked.forEach(l=>{
      const p = p227Map.get(l.name);
      if(!p) return;
      const birth = parseInt(p.birth), death = parseInt(p.death);
      const factionStr = p.faction || '其他';
      let factionId = FACTION_MAP[factionStr] || 'other';
      rows.push({
        src:'227', id:l.refId, name:p.name, style:(p.style&&p.style!=='?')?p.style:null,
        faction:factionId, factionLabel: FACTION_LABEL[factionId] || factionStr,
        birth:isNaN(birth)?null:birth, death:isNaN(death)?null:death, deathSrc:p.death?'史载':null,
        debutCh:l.debutCh, exitCh:l.exitCh, mentionCount:l.mentionCount,
        tier:'core', kind:null, _filterMatch:true,
      });
    });
    extPersons.forEach(p=>{
      const birth = parseInt(p.birth), death = parseInt(p.death);
      rows.push({
        src:'ext', id:p.id, name:p.name, style:p.style||null,
        faction:p.faction||'other', factionLabel: FACTION_LABEL[p.faction] || '其他',
        birth:isNaN(birth)?null:birth, death:isNaN(death)?null:death, deathSrc:p.deathSrc||null,
        debutCh:p.debutCh, exitCh:p.exitCh, mentionCount:p.mentionCount||0,
        tier:p.tier||'core', kind:p.kind, _filterMatch:true,
      });
    });

    // ===== UI：筛选 chips + 排序 + 搜索 + 视图切换 =====
    const factionIds = Array.from(new Set(rows.map(r=>r.faction))).sort((a,b)=> a==='other'?1:(b==='other'?-1:a.localeCompare(b)));
    // 人数口径拆分：本体人物表 + 扩展人物表 = 合并总数（避免读者混淆三套数字）
    const nCore = rows.filter(r=>r.tier==='core').length;
    const nTail = rows.filter(r=>r.tier==='longtail').length;
    const nBase = rows.filter(r=>r.src==='227').length;
    const nExt  = rows.filter(r=>r.src==='ext').length;
    const nExtCore = rows.filter(r=>r.src==='ext' && r.tier!=='longtail').length;
    const nExtTail = rows.filter(r=>r.src==='ext' && r.tier==='longtail').length;
    const DEFAULT_SHOW = 40; // 默认显示行数（避免全部人物堆叠糊成一团），其余用 dataZoom 下钻

    el.innerHTML = `
      <h3 class="sub-h mb-2">人物生死谱 · Life Span Spectrum</h3>
      <p class="text-sm text-gray-600 mb-2">
        共 <b>${rows.length}</b> 人（核心层 ${nCore} · 长尾层 ${nTail}）。
        <b>人数口径</b>：本体人物表 <b>${nBase}</b> 人（sanguo-data.js，均计入核心层）＋ 扩展人物表 <b>${nExt}</b> 人（persons-ext.js，核心 ${nExtCore} · 长尾 ${nExtTail}）＝ 合并后 <b>${rows.length}</b> 人；长尾 ${nTail} 人全部来自扩展表。
        默认视图为「阵营 × 回 活跃热力图」（12 阵营 × 120 回，格内数字=该回活跃人数，点击钻取该阵营生命线）；
        亦可切换「生命线」（纵轴=人物，色带=活跃期，末端三角=史载卒年）与「Top-30 热力图」。
        坐骑、仙道、方士、隐士、宦官群体已排除（只收有名有姓的人物）。
      </p>
      <div class="flex flex-wrap gap-2 items-center mb-2">
        <span class="text-xs text-gray-500">阵营筛选：</span>
        <button class="ls-chip px-2 py-0.5 text-xs rounded border bg-amber-100 border-amber-300" data-faction="__all">全部</button>
        ${factionIds.map(fid=>{
          const cnt = rows.filter(r=>r.faction===fid).length;
          const col = FACTION_COLOR[fid] || '#94a3b8';
          return `<button class="ls-chip px-2 py-0.5 text-xs rounded border" data-faction="${fid}" style="border-color:${col};background:${col}22;">${FACTION_LABEL[fid]} <span class="text-gray-400">(${cnt})</span></button>`;
        }).join('')}
        <span class="mx-2 text-gray-300">|</span>
        <label class="text-xs text-gray-500 flex items-center gap-1">
          <input type="checkbox" id="ls-core" class="accent-amber-600" checked> 仅核心层（${rows.filter(r=>r.tier==='core').length}）
        </label>
      </div>
      <div class="flex flex-wrap gap-2 items-center mb-2">
        <span class="text-xs text-gray-500">排序：</span>
        <select id="ls-sort" class="text-xs border rounded px-2 py-0.5">
          <option value="mention" selected>提及次数（多→少）</option>
          <option value="debut">登场回（早→晚）</option>
          <option value="exit">退场回（早→晚）</option>
          <option value="span">活跃跨度（长→短）</option>
          <option value="birth">生年（早→晚）</option>
          <option value="death">卒年（早→晚）</option>
          <option value="name">姓名（音序）</option>
        </select>
        <span class="text-xs text-gray-500 ml-3">搜索：</span>
        <input id="ls-search" type="text" placeholder="姓名 / 字" class="text-xs border rounded px-2 py-0.5 w-40">
        <span class="text-xs text-gray-500 ml-3">视图：</span>
        <button class="ls-vt px-2 py-0.5 text-xs rounded border bg-amber-100 border-amber-300" data-v="fheat">阵营活跃热力图</button>
        <button class="ls-vt px-2 py-0.5 text-xs rounded border border-gray-300" data-v="life">生命线</button>
        <button class="ls-vt px-2 py-0.5 text-xs rounded border border-gray-300" data-v="heat">Top-30 热力图</button>
      </div>
      <div id="lifespan-fheat" style="min-height:420px"></div>
      <div id="lifespan-life" style="display:none;min-height:480px"></div>
      <div id="lifespan-heat" style="display:none;min-height:360px"></div>
    `;

    // ===== 渲染函数 =====
    let currentFactions = new Set(factionIds);  // 默认全选
    let currentSort = 'mention';  // 默认按提及次数：核心人物优先，避免长尾淹没主线
    let currentView = 'fheat';  // 默认阵营活跃热力图（12 阵营 × 120 回，永清晰），可切生命线/Top-30
    let chart = null;
    let fheatChart = null;
    let heatChart = null;

    function applySort(list){
      const cmpInt = (a,b)=> (a??999) - (b??999);
      const cmpDesc = (a,b)=> (b??0) - (a??0);
      switch(currentSort){
        case 'debut': return list.slice().sort((a,b)=> cmpInt(a.debutCh, b.debutCh));
        case 'exit':  return list.slice().sort((a,b)=> cmpInt(a.exitCh, b.exitCh));
        case 'span':  return list.slice().sort((a,b)=> cmpDesc((a.exitCh??0)-(a.debutCh??0),(b.exitCh??0)-(b.debutCh??0)));
        case 'mention': return list.slice().sort((a,b)=> cmpDesc(a.mentionCount||0, b.mentionCount||0));
        case 'birth': return list.slice().sort((a,b)=> cmpInt(a.birth, b.birth));
        case 'death': return list.slice().sort((a,b)=> cmpInt(a.death, b.death));
        case 'name': return list.slice().sort((a,b)=> a.name.localeCompare(b.name,'zh-Hans-CN'));
      }
      return list;
    }

    function renderFactionHeat(){
      // 主视图：12 阵营 × 120 回 活跃热力图——永清晰，一眼看各阵营兴衰
      const fids = factionIds;
      const heat = [];
      fids.forEach((fid, fi)=>{
        const members = rows.filter(r=> r.faction===fid);
        // 每回该阵营活跃人数（按登场-退场窗口累计）
        for(let ci=0; ci<120; ci++){
          let cnt = 0;
          members.forEach(r=>{
            const d = r.debutCh ?? 0, e = r.exitCh ?? r.debutCh ?? 0;
            if(ci >= d-1 && ci <= e-1) cnt++;
          });
          if(cnt>0) heat.push([ci, fi, cnt]);
        }
      });
      const maxCnt = Math.max(1, ...heat.map(h=>h[2]));
      if(!fheatChart){
        fheatChart = echarts.init(document.getElementById('lifespan-fheat'));
        window.addEventListener('resize', ()=>fheatChart.resize());
      }
      fheatChart.setOption({
        tooltip:{
          formatter:p=>{
            if(!p.data || p.data[0]===undefined) return '';
            const ci = p.data[0], fi = p.data[1], cnt = p.data[2];
            const fid = fids[fi];
            const lbl = FACTION_LABEL[fid] || fid;
            return `<b>${lbl}</b><br/>第 ${ci+1} 回：<b>${cnt}</b> 人活跃<br/><span class="text-xs text-blue-500">点击钻取该阵营生命线</span>`;
          }
        },
        grid:{ left:130, right:30, top:10, bottom:50 },
        xAxis:{ type:'category', data: Array.from({length:120},(_,i)=>(i+1)%20===0||i===0?(i+1):''),
          axisLabel:{ interval:0, fontSize:9 }, name:'回', nameLocation:'middle', nameGap:32,
          splitArea:{ show:true } },
        yAxis:{ type:'category', data: fids.map(fid=>{
            const cnt = rows.filter(r=>r.faction===fid).length;
            return `${FACTION_LABEL[fid]||fid} (${cnt})`;
          }),
          axisLabel:{ fontSize:11 }, inverse:true },
        visualMap:{ min:0, max:maxCnt, show:true, orient:'horizontal', left:'center', bottom:4,
          inRange:{ color:['#f8fafc','#93c5fd','#3b82f6','#1e3a8a'] }, text:['多','少'], itemWidth:10, itemHeight:80,
          textStyle:{ fontSize:10 } },
        series:[{
          type:'heatmap', data:heat,
          emphasis:{ itemStyle:{ borderColor:'#000', borderWidth:1 } },
          label:{ show:true, fontSize:9, formatter:p=> p.data[2]>0 ? p.data[2] : '' }
        }]
      }, true);
      fheatChart.off('click');
      fheatChart.on('click', p=>{
        if(!p.data || p.data[1]===undefined) return;
        const fid = fids[p.data[1]];
        // 钻取：只保留该阵营 + 切到生命线视图
        currentFactions = new Set([fid]);
        currentView = 'life';
        const lifeDiv = document.getElementById('lifespan-life'), heatDiv = document.getElementById('lifespan-heat'), fDiv = document.getElementById('lifespan-fheat');
        lifeDiv.style.display=''; heatDiv.style.display='none'; fDiv.style.display='none';
        el.querySelectorAll('.ls-vt').forEach(b=>{
          b.classList.toggle('bg-amber-100', b.dataset.v==='life');
          b.classList.toggle('border-amber-300', b.dataset.v==='life');
          b.classList.toggle('bg-white', b.dataset.v!=='life');
          b.classList.toggle('border-gray-300', b.dataset.v!=='life');
        });
        el.querySelectorAll('.ls-chip').forEach(b=>{
          const bf = b.dataset.faction;
          if(bf==='__all'){ b.classList.remove('bg-amber-100','border-amber-300'); b.classList.add('bg-white','border-gray-300'); }
          else { b.classList.toggle('bg-amber-100', bf===fid); b.classList.toggle('border-amber-300', bf===fid); b.classList.toggle('bg-white', bf!==fid); b.classList.toggle('border-gray-300', bf!==fid); }
        });
        renderLife();
      });
    }

    function renderLife(){
      const keyword = (document.getElementById('ls-search')?.value || '').trim();
      const onlyCore = document.getElementById('ls-core')?.checked;
      let visible = rows.filter(r=> currentFactions.has(r.faction));
      if(onlyCore) visible = visible.filter(r=> r.tier !== 'longtail');
      if(keyword){
        visible = visible.filter(r=> r.name.includes(keyword) || (r.style||'').includes(keyword));
      }
      visible = applySort(visible);

      const yLabels = visible.map(r=> {
        const tag = r.tier==='longtail' ? ' · 尾' : '';
        return (r.style ? `${r.name}（${r.style}）` : r.name) + tag;
      });
      const barData = visible.map((r,i)=>{
        const d = r.debutCh ?? 0;
        const e = r.exitCh ?? r.debutCh ?? 120;
        return {
          value: [i, d, Math.max(1, e - d + 1)],   // 起点+长度（xOffset+length）
          itemStyle: { color: FACTION_COLOR[r.faction] || '#94a3b8' }
        };
      });
      const markPoints = visible.map((r,i)=>{
        const dc = yearToChapter(r.death);
        if(!dc) return null;
        return { coord: [dc-1, i], value:'▲', symbol:'triangle', symbolSize: 10,
                 itemStyle:{ color:'#dc2626' }, label:{ show:false } };
      }).filter(Boolean);

      const lifeEl = document.getElementById('lifespan-life');
      const narrow = lifeEl ? (lifeEl.clientWidth || 800) < 640 : false;
      if(!chart){
        chart = echarts.init(lifeEl);
        window.addEventListener('resize', ()=>{ chart.resize(); if(currentView==='life') renderLife(); });
      }
      chart.setOption({
        tooltip:{
          trigger:'axis', axisPointer:{ type:'shadow' },
          formatter: ps=>{
            const idx = ps && ps[0] ? ps[0].value[0] : null;
            if(idx==null) return '';
            const r = visible[idx]; if(!r) return '';
            const born = r.birth ? `生 ${r.birth}` : '';
            const died = r.death ? `卒 ${r.death}${r.deathSrc?`（${r.deathSrc}）`:''}` : '卒 不明';
            const debut = r.debutCh!=null ? `第 ${r.debutCh} 回登场` : '';
            const exit = r.exitCh!=null ? `第 ${r.exitCh} 回退场` : '';
            const factionTag = r.factionLabel || '—';
            return `<b>${r.name}</b>${r.style?`（${r.style}）`:''} <span class="text-gray-400 text-xs">· ${factionTag}${r.tier==='longtail'?' · 长尾':''}</span><br/>
              ${born} · ${died}<br/>${debut}${debut&&exit?' → ':''}${exit}<br/>提及 ${r.mentionCount} 次${r.kind?` · ${r.kind}`:''}<br/><span class="text-xs text-blue-500">点击跳第 ${r.debutCh||1} 回</span>`;
          }
        },
        grid:{ left: narrow?104:190, right: narrow?20:40, top:10, bottom: narrow?52:60 },
        xAxis:{ type:'value', min:0, max:120, name:'回', nameLocation:'middle', nameGap:28,
          axisLabel:{ interval: narrow?19:9, fontSize: narrow?9:10 }, splitLine:{ show:true, lineStyle:{ type:'dashed', color:'#e5e7eb' } }
        },
        yAxis:{ type:'category', data: yLabels, inverse:true,
          axisLabel:{ fontSize: narrow?9:11, interval:0, width: narrow?94:180, overflow:'truncate' }, axisTick:{ show:false },
          splitLine:{ show:true, interval:0, lineStyle:{ color:'#f1f5f9' } }
        },
        dataZoom:[
          // 用 startValue/endValue（数据索引）而非百分比：category 轴 + inverse 下百分比易失效，
          // 且 filterMode:'none' 防止 dataZoom 过滤掉 bar 导致色带缺失
          { type:'inside', yAxisIndex:0, filterMode:'none', startValue:0, endValue: Math.min(DEFAULT_SHOW, visible.length)-1 },
          { type:'slider', yAxisIndex:0, filterMode:'none', height:18, bottom:6, startValue:0, endValue: Math.min(DEFAULT_SHOW, visible.length)-1 }
        ],
        series:[{
          type:'bar', stack:'total',
          data: barData,
          barWidth: 12,
          itemStyle:{ borderRadius:[0,3,3,0] },
          markPoint:{ silent:true, data: markPoints, symbolOffset:[0,0], animation:false }
        }]
      }, true);
      chart.off('click');
      chart.on('click', ps=>{
        const idx = ps.value && ps.value[0];
        if(idx==null) return;
        const r = visible[idx]; if(!r) return;
        showPersonCard(r);
      });
    }

    /* ===== 人物档案卡：点生命线（或热力图格）弹出生卒/阵营/出场回/关系链/名句 ===== */
    let personCard = null;   // 当前弹层 DOM

    // 关系中文标签（与 REL_PRED_LABEL 一致，闭包内独立副本避免依赖顺序）
    const PRED_CN = {
      swornBrotherOf:'结义兄弟', lordOf:'君临', vassalOf:'臣属于',
      sonOf:'之子', adoptedSonOf:'养子', fatherOf:'之父',
      motherOf:'之母', elderBrotherOf:'长兄', sisterOf:'姊妹',
      marriedTo:'妻室', opponentOf:'对手', usedBy:'为…所用'
    };

    // 建立 id/refId → 显示名 映射（含 227 人 + ext 新人），用于关系链另一端反查
    const idToRow = new Map();
    rows.forEach(r=> idToRow.set(r.id, r));
    // 别名反查：ext 新人 name/alias → row（关系链可能用别名引用）
    const aliasToRow = new Map();
    rows.forEach(r=>{
      aliasToRow.set(r.name, r);
      const ep = (EP.persons||[]).find(p=>p.id===r.id);
      if(ep) (ep.alias||[]).forEach(a=> aliasToRow.set(a, r));
      (SD.persons||[]).forEach(p=>{ if(p.name===r.name) aliasToRow.set(p.name, r); });
    });

    // 收集某人物关系链（纯 refId + 别名兜底），返回 [{label, otherName, otherId}]
    function personRelList(r){
      const out = [];
      const rels = (typeof relations!=='undefined') ? relations : [];
      rels.forEach(rel=>{
        // 若 r 是 227 人（id 为 pNN），直接按 refId 匹配
        const isSubject = rel.subject === r.id;
        const isObject = rel.object === r.id;
        if(!isSubject && !isObject) return;
        const otherId = isSubject ? rel.object : rel.subject;
        const otherRow = idToRow.get(otherId);
        const otherName = otherRow ? otherRow.name : ('p'+otherId.replace(/^p/,''));
        const pred = PRED_CN[rel.predicate] || rel.predicate;
        const label = isSubject ? pred : ('← ' + pred);
        out.push({ label, otherName, otherId, dir: isSubject?'→':'←' });
      });
      // 去重（同一人对同一关系的重复）
      const seen = new Set();
      const uniq = out.filter(o=>{ const k=o.label+'|'+o.otherName; if(seen.has(k)) return false; seen.add(k); return true; });
      return uniq;
    }

    // 名句/谶语：prophecies 按「谶语来源/应验之人 = 本人」或「chapter 落活跃区间」匹配
    function personQuotes(r){
      const t = simpleT2S;
      const qs = [];
      const inRange = ch => r.debutCh!=null && r.exitCh!=null && ch>=r.debutCh-3 && ch<=r.exitCh+3;
      (TOP.prophecies||[]).forEach(p=>{
        if(!p.prophet) return;
        // fulfilled 可能是字符串或数组
        const fulfilledArr = Array.isArray(p.fulfilled) ? p.fulfilled : (p.fulfilled?[p.fulfilled]:[]);
        const isSelf = t(p.prophet)===r.name || fulfilledArr.some(f=>t(f)===r.name);
        // 非亲历的谶语：仅当 prophet 本身是一个真实人物（转简后能命中生死谱）时，
        // 才在活跃区间内作为「同时代谶语」展示，避免「曹操夢/杜甫詩」这类标签误贴。
        const prophetIsPerson = !!(idToRow ? Array.from(aliasToRow.keys()).some(k=>k===t(p.prophet)) : false);
        const near = p.chapter && prophetIsPerson && inRange(p.chapter);
        if(!isSelf && !near) return;
        qs.push({
          self: isSelf,
          chapter: p.chapter,
          text: p.content,
          sub: (t(p.prophet)===r.name ? '' : t(p.prophet))
        });
      });
      return qs.slice(0, 4);
    }
    function personEvents(r){
      const t = simpleT2S;
      const evs = [];
      (TOP.events||[]).forEach(e=>{
        if(!e.persons || !e.persons.length) return;
        // 事件 persons 含本人（转简后）
        const hit = e.persons.some(n=> t(n)===r.name);
        if(hit) evs.push(e);
      });
      // 按回目排序，避免重要结局事件被截断；卡片自身可滚动
      evs.sort((a,b)=>(a.chapter||0)-(b.chapter||0));
      return evs.slice(0, 20);
    }

    function showPersonCard(r){
      if(!r) return;
      closePersonCard();
      const born = r.birth ? `生 ${r.birth}` : '生 不明';
      const died = r.death ? `卒 ${r.death}${r.deathSrc?`（${r.deathSrc}）`:''}` : '卒 不明';
      const debut = r.debutCh!=null ? `第 ${r.debutCh} 回` : '—';
      const exit = r.exitCh!=null ? `第 ${r.exitCh} 回` : '—';
      const factionTag = r.factionLabel || '—';

      // 官号/籍贯：从 SD.persons 按 id 或 name 取
      let title='', native='';
      const sp = (SD.persons||[]).find(p=> p.id===r.id || p.name===r.name);
      if(sp){ title = sp.title || ''; native = sp.nativePlace || ''; }

      // 关系链
      const rels = personRelList(r);
      // 同阵营同僚（补充：ext 新人关系链常为空）
      const peers = rows.filter(x=> x.faction===r.faction && x.id!==r.id && x.tier==='core')
                        .slice(0, 8).map(x=>x.name);

      // 名句/大事
      const quotes = personQuotes(r);
      const evts = personEvents(r);

      const escHtml = s=> String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

      const headColor = FACTION_COLOR[r.faction] || '#94a3b8';
      let html = `
        <div class="pc-head" style="background:${headColor}">
          <div class="pc-title">${escHtml(r.name)}${r.style?`<span class="pc-style">（${escHtml(r.style)}）</span>`:''}</div>
          <div class="pc-sub">${escHtml(factionTag)}${r.tier==='longtail'?' · 长尾人物':''}${r.kind?` · ${escHtml(r.kind)}`:''}</div>
        </div>
        <div class="pc-body">
          <div class="pc-sec"><span class="pc-k">生卒</span><span class="pc-v">${born} · ${died}</span></div>
          <div class="pc-sec"><span class="pc-k">登场</span><span class="pc-v">${debut}${debut!=='—' && exit!=='—' ? ' → ' + exit : ''}</span></div>
          ${title?`<div class="pc-sec"><span class="pc-k">官号</span><span class="pc-v">${escHtml(title)}</span></div>`:''}
          ${native?`<div class="pc-sec"><span class="pc-k">籍贯</span><span class="pc-v">${escHtml(native)}</span></div>`:''}
          <div class="pc-sec"><span class="pc-k">提及</span><span class="pc-v">${r.mentionCount||0} 次</span></div>`;

      // 关系链
      if(rels.length || peers.length){
        html += `<div class="pc-sec"><span class="pc-k">关系</span><span class="pc-v pc-rel">`;
        if(rels.length){
          html += rels.slice(0,8).map(rel=>{
            return `<span class="pc-rel-item" ${rel.otherId?`data-pid="${escHtml(rel.otherId)}"`:''} style="border-color:${FACTION_COLOR[idToRow.get(rel.otherId)?.faction]||'#cbd5e1'}">${escHtml(rel.label)} <b>${escHtml(rel.otherName)}</b></span>`;
          }).join('');
        }
        if(peers.length){
          html += `<span class="pc-rel-note">同阵营：${peers.map(p=>`<span class="pc-peer" data-pid="${escHtml(r.id)}">${escHtml(p)}</span>`).join('、')}</span>`;
        }
        html += `</span></div>`;
      }

      // 名句/谶语
      if(quotes.length){
        html += `<div class="pc-sec"><span class="pc-k">名句</span><span class="pc-v">` +
          quotes.map(q=>`<div class="pc-quote">「${escHtml(q.text)}」<span class="pc-quote-sub">— ${escHtml(q.sub||'')}（第 ${q.chapter} 回）</span></div>`).join('') + `</span></div>`;
      }

      // 相关大事
      if(evts.length){
        html += `<div class="pc-sec"><span class="pc-k">大事</span><span class="pc-v">` +
          evts.map(e=>`<div class="pc-ev">${escHtml(e.name)}<span class="pc-ev-sub">第 ${e.chapter} 回 · ${escHtml(e.place||'')}${e.virtual?' · 虚构':''}</span></div>`).join('') + `</span></div>`;
      }

      html += `
        </div>
        <div class="pc-foot">
          <button class="pc-btn" data-ch="${r.debutCh||r.exitCh||1}">跳到登场回</button>
          <button class="pc-close">关闭</button>
        </div>`;

      const overlay = document.createElement('div');
      overlay.className = 'pc-overlay';
      overlay.innerHTML = `<div class="pc-card">${html}</div>`;
      document.body.appendChild(overlay);
      personCard = overlay;

      // 事件
      overlay.addEventListener('click', e=>{
        if(e.target === overlay) closePersonCard();
      });
      overlay.querySelector('.pc-close')?.addEventListener('click', closePersonCard);
      overlay.querySelector('.pc-btn')?.addEventListener('click', e=>{
        const ch = e.currentTarget.dataset.ch;
        window.open(`read.html?edition=mao&unit=${ch}`, '_blank');
      });
      // 关系另一端 → 也弹卡片
      overlay.querySelectorAll('.pc-rel-item[data-pid]').forEach(it=>{
        it.addEventListener('click', ()=>{
          const pid = it.dataset.pid;
          const target = idToRow.get(pid);
          if(target) showPersonCard(target);
        });
      });
      // 同阵营人名 → 弹对应卡片（经 aliasToRow 反查）
      overlay.querySelectorAll('.pc-peer').forEach(it=>{
        it.addEventListener('click', ()=>{
          const nm = it.textContent;
          const target = aliasToRow.get(nm);
          if(target) showPersonCard(target);
        });
      });
    }
    function closePersonCard(){
      if(personCard){ personCard.remove(); personCard = null; }
    }
    document.addEventListener('keydown', e=>{ if(e.key==='Escape') closePersonCard(); });
    // 调试/测试钩子：允许外部触发档案卡
    window.__showPersonCard = showPersonCard;
    window.__closePersonCard = closePersonCard;

    function renderHeat(){
      const TOP_N = 30;
      const topP = (SD.persons || []).slice().sort((a,b)=>(b.mentionCount||0)-(a.mentionCount||0)).slice(0, TOP_N);
      const chapters = SD.chapters || [];
      const factionColor = {
        '蜀汉':'#22c55e','曹魏':'#ef4444','东吴':'#3b82f6','群雄':'#f59e0b','汉室':'#a855f7','其他':'#64748b'
      };
      function factionOf(pname){ const p = (SD.persons||[]).find(x=>x.name===pname); return (p&&p.faction)||'其他'; }
      const pName2Idx = new Map(); topP.forEach((p,i)=>pName2Idx.set(p.name,i));
      const heat = [];
      chapters.forEach((ch,ci)=>{ (ch.keyPersons||[]).forEach(name=>{ const pi=pName2Idx.get(name); if(pi!==undefined) heat.push([ci,pi,1]); }); });
      const rows = topP.map((p,i)=>{
        const firstAppear=[],lastAppear=[];
        chapters.forEach((ch,ci)=>{ if((ch.keyPersons||[]).includes(p.name)){ firstAppear.push(ci); lastAppear.push(ci); }});
        return { p, deathCh: yearToChapter(p.death), firstAppear:lastAppear.length?firstAppear[0]:null, lastCh:lastAppear.length?lastAppear[lastAppear.length-1]:null };
      });
      if(!heatChart){ heatChart = echarts.init(document.getElementById('lifespan-heat')); window.addEventListener('resize',()=>heatChart.resize()); }
      heatChart.setOption({
        tooltip:{ formatter:p=>{ if(p.data && p.data[0]!==undefined){ const ch=chapters[p.data[0]], pp=topP[p.data[1]]; return `<b>第 ${ch.id} 回</b> · ${ch.title}<br/><b>${pp.name}</b>（${factionOf(pp.name)}）`;} return ''; }},
        grid:{ left:150, right:40, top:10, bottom:40 },
        xAxis:{ type:'category', data: new Array(chapters.length).fill(0).map((_,i)=>(i+1)%20===0||i===0?(i+1):''), axisLabel:{ interval:0, fontSize:9 } },
        yAxis:{ type:'category', data: topP.map(p=>p.name+' ('+factionOf(p.name)+')'), axisLabel:{ fontSize:10 } },
        visualMap:{ min:0, max:1, show:false, inRange:{ color:['#f8fafc','#334155'] } },
        series:[{ type:'heatmap', data:heat, emphasis:{ itemStyle:{ shadowBlur:8, shadowColor:'rgba(0,0,0,.4)' } },
          markLine:{ silent:true, symbol:'none', lineStyle:{ color:'#dc2626', type:'dashed', width:1.2 },
            data: rows.filter(r=>r.deathCh!=null).map(r=>({ xAxis:r.deathCh-1 })) } }]
      }, true);
    }

    // ===== 事件绑定 =====
    el.querySelectorAll('.ls-chip').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const fid = btn.dataset.faction;
        if(fid==='__all'){
          currentFactions = new Set(factionIds);
          el.querySelectorAll('.ls-chip').forEach(b=>{ b.classList.remove('bg-white','border-gray-300'); b.classList.add('bg-amber-100','border-amber-300'); });
        } else {
          if(currentFactions.has(fid)) currentFactions.delete(fid); else currentFactions.add(fid);
          if(currentFactions.size===0) currentFactions=new Set(factionIds); // 不允许全空
          btn.classList.toggle('bg-amber-100'); btn.classList.toggle('border-amber-300'); btn.classList.toggle('bg-white'); btn.classList.toggle('border-gray-300');
          // 「全部」按钮状态
          const allBtn = el.querySelector('.ls-chip[data-faction="__all"]');
          if(currentFactions.size===factionIds.length){ allBtn.classList.add('bg-amber-100','border-amber-300'); allBtn.classList.remove('bg-white','border-gray-300'); }
          else { allBtn.classList.remove('bg-amber-100','border-amber-300'); allBtn.classList.add('bg-white','border-gray-300'); }
        }
        if(currentView==='life') renderLife();
      });
    });
    document.getElementById('ls-sort')?.addEventListener('change', e=>{ currentSort = e.target.value; if(currentView==='life') renderLife(); });
    document.getElementById('ls-search')?.addEventListener('input', ()=>{ if(currentView==='life') renderLife(); });
    document.getElementById('ls-core')?.addEventListener('change', ()=>{ if(currentView==='life') renderLife(); });
    el.querySelectorAll('.ls-vt').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        currentView = btn.dataset.v;
        const lifeDiv = document.getElementById('lifespan-life'),
              heatDiv = document.getElementById('lifespan-heat'),
              fDiv = document.getElementById('lifespan-fheat');
        lifeDiv.style.display = (currentView==='life') ? '' : 'none';
        heatDiv.style.display = (currentView==='heat') ? '' : 'none';
        fDiv.style.display = (currentView==='fheat') ? '' : 'none';
        if(currentView==='life') renderLife();
        else if(currentView==='heat') renderHeat();
        else renderFactionHeat();
        el.querySelectorAll('.ls-vt').forEach(b=>{
          b.classList.toggle('bg-amber-100', b.dataset.v===currentView);
          b.classList.toggle('border-amber-300', b.dataset.v===currentView);
          b.classList.toggle('bg-white', b.dataset.v!==currentView);
          b.classList.toggle('border-gray-300', b.dataset.v!==currentView);
        });
      });
    });

    // ===== 初始渲染 =====
    setTimeout(()=> renderFactionHeat(), 120);
  }

  /* ======== B8 三国官职演变图 Officer Rank Evolution Sankey ======== */
  function renderTopicOfficerank(el){
    // 静态官职映射表：源官职 → 演变去向官职（带势力前缀） → 势力
    const OFFICE_FLOW = [
      ['汉丞相','魏丞相',2],['汉丞相','蜀丞相',3],['汉丞相','蜀尚书令',2],
      ['汉大将军','魏大将军',2],['汉大将军','吴大都督',4],['汉大将军','蜀大将军',1],
      ['汉太尉','魏太尉',1],['汉太尉','蜀太尉',1],
      ['汉司徒','魏司徒',1],
      ['汉司空','魏司空',1],
      ['汉司隶校尉','魏司隶校尉',1],
      ['汉尚书令','魏尚书令',2],['汉尚书令','蜀尚书令',2],['汉尚书令','吴尚书令',1],
      ['汉侍中','蜀侍中',1],['汉侍中','魏侍中',1],
      ['汉骠骑将军','蜀骠骑将军',1],['汉骠骑将军','吴骠骑将军',1],
      ['汉车骑将军','蜀车骑将军',2],['汉车骑将军','魏车骑将军',2],['汉车骑将军','吴车骑将军',1],
      ['汉卫将军','蜀卫将军',1],
      ['汉军师','蜀军师',2],['汉军师','魏军师',1],
      ['汉大都督','吴大都督',4],['汉大都督','魏大司马',1],
      ['汉太守','魏太守',2],['汉太守','蜀太守',2],['汉太守','吴太守',2],
      ['汉大司马','魏大司马',1],['汉大司马','蜀大司马',1],
      ['汉中书令','魏中书令',1],
      ['汉护军','魏护军',1],
      ['汉州牧','蜀益州牧',2],['汉州牧','魏冀州牧',2],['汉州牧','吴荆州牧',2],
      ['汉刺史','魏刺史',1],['汉刺史','蜀刺史',1],['汉刺史','吴刺史',1]
    ];
    const FACTION_OF = {
      '魏':'曹魏','蜀':'蜀汉','吴':'东吴'
    };
    const NODE_COLOR = {
      '汉室':'#94a3b8', '曹魏':'#ef4444', '蜀汉':'#22c55e', '东吴':'#3b82f6'
    };
    function colorOfNode(name){
      if(NODE_COLOR[name]) return NODE_COLOR[name];      // 势力节点本身
      if(name[0]==='汉') return NODE_COLOR['汉室'];       // 汉室源官职
      const pre = name[0];
      if(FACTION_OF[pre]) return NODE_COLOR[FACTION_OF[pre]];
      return '#64748b';
    }

    // 收集节点 & 边
    const nodeSet = new Set();
    const links = [];
    OFFICE_FLOW.forEach(([src,dst,w])=>{
      nodeSet.add(src);
      // 目标官职节点的势力
      const pre = dst[0];
      const faction = FACTION_OF[pre] || '汉室';
      nodeSet.add(dst);
      nodeSet.add(faction); // 第三层势力节点
      links.push({ source:src, target:dst, value:w });
    });
    // 去向官职 → 势力 边
    OFFICE_FLOW.forEach(([src,dst,w])=>{
      const pre = dst[0];
      const faction = FACTION_OF[pre] || '汉室';
      links.push({ source:dst, target:faction, value:w });
    });
    const nodes = Array.from(nodeSet).map(n=> ({
      name:n, itemStyle:{ color: colorOfNode(n), borderColor:'#fff', borderWidth:1 }
    }));

    el.innerHTML = `
      <h3 class="sub-h mb-2">三国官职演变图 · Officer Rank Evolution</h3>
      <p class="text-sm text-gray-600 mb-3">
        桑基图展示东汉官职（左）如何在魏·蜀·吴三国分化为各自官制（中），并汇入三大势力（右）。
        节点色：<span class="inline-flex items-center gap-1 mr-2"><span class="w-2 h-2 rounded-full" style="background:${NODE_COLOR['汉室']}"></span>汉室</span>
        <span class="inline-flex items-center gap-1 mr-2"><span class="w-2 h-2 rounded-full" style="background:${NODE_COLOR['曹魏']}"></span>曹魏</span>
        <span class="inline-flex items-center gap-1 mr-2"><span class="w-2 h-2 rounded-full" style="background:${NODE_COLOR['蜀汉']}"></span>蜀汉</span>
        <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full" style="background:${NODE_COLOR['东吴']}"></span>东吴</span>
        边宽 = 任职人数 / 重要性权重。
      </p>
      <div id="officerank-chart" style="height:620px"></div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('officerank-chart'); if(!c) return;
      const chart = echarts.init(c);
      chart.setOption({
        tooltip:{ trigger:'item', triggerOn:'mousemove',
          formatter: p=>{
            if(p.dataType==='edge'){
              return `<b>${p.data.source}</b> → <b>${p.data.target}</b><br/>权重：${p.data.value}`;
            }
            return `<b>${p.name}</b>`;
          } },
        series:[{
          type:'sankey',
          left:40, right:40, top:20, bottom:20,
          layoutIterations:32,
          nodeWidth:16, nodeGap:8,
          emphasis:{ focus:'adjacency' },
          label:{ show:true, fontSize:10, color:'#334155' },
          lineStyle:{ color:'gradient', curveness:0.5, opacity:0.4 },
          data:nodes,
          links:links
        }]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======================== T-B9 回目对仗美学 · Couplet Aesthetics ======== */
  const COUPLET_VIRTUAL = new Set(['之','而','以','于','其','乃','为','与','则','矣','也','乎','哉','所','焉','兮']);
  let _coupletNameCharSet = null;
  function coupletNameCharSet(){
    if(_coupletNameCharSet) return _coupletNameCharSet;
    const set = new Set();
    (data.persons||[]).forEach(p=>{ (p.name||'').split('').forEach(c=>set.add(c)); (p.style||'').split('').forEach(c=>set.add(c)); });
    (data.chapters||[]).forEach(ch=>{
      (ch.keyPersons||[]).forEach(n=>n.split('').forEach(c=>set.add(c)));
      (ch.keyPlaces||[]).forEach(n=>n.split('').forEach(c=>set.add(c)));
    });
    _coupletNameCharSet = set;
    return set;
  }
  function coupletScore(title){
    const parts = (title||'').trim().split(/\s+/).filter(Boolean);
    if(parts.length < 2) return {score:0, a:(parts[0]||''), b:'', lenEq:0, charMatch:0, nounAlign:0};
    const a = parts[0], b = parts[parts.length-1];
    const maxLen = Math.max(a.length, b.length), minLen = Math.min(a.length, b.length);
    const lenEq = maxLen>0 ? minLen/maxLen : 0;
    const nameSet = coupletNameCharSet();
    let comp=0, match=0, nounComp=0, nounMatch=0;
    for(let i=0;i<maxLen;i++){
      const ca=a[i], cb=b[i];
      if(ca===undefined||cb===undefined) continue;
      if(COUPLET_VIRTUAL.has(ca)||COUPLET_VIRTUAL.has(cb)) continue;
      comp++;
      if(ca===cb) match++;
      const na=nameSet.has(ca), nb=nameSet.has(cb);
      if(na||nb){ nounComp++; if(na&&nb) nounMatch++; }
    }
    const charMatch = comp>0 ? match/comp : 0;
    const nounAlign = nounComp>0 ? nounMatch/nounComp : 0;
    const score = Math.round((lenEq*0.35 + charMatch*0.40 + nounAlign*0.25)*100);
    return {score, a, b, lenEq, charMatch, nounAlign};
  }
  function coupletColor(s){
    if(s>=80) return '#b91c1c'; if(s>=60) return '#f59e0b'; if(s>=40) return '#fbbf24'; return '#9ca3af';
  }
  function renderTopicCouplet(el){
    const SD = data;
    if(!SD || !SD.chapters){ el.innerHTML = '<p class="p3 text-gray-500">sanguo-data.js 未加载。</p>'; return; }
    const chapters = SD.chapters||[];
    const scores = chapters.map(ch=> Object.assign({id:ch.id, title:ch.title}, coupletScore(ch.title)));
    const top = scores.slice().sort((x,y)=> y.score - x.score).slice(0,10);

    el.innerHTML = `
      <h3 class="sub-h mb-2">回目对仗美学 · Couplet Aesthetics</h3>
      <p class="text-sm text-gray-600 mb-3">
        120 回回目对联的对仗质量评分（0-100）。评分合成：<b>字数相等度 35%</b> + <b>同位置字面重复度 40%</b>（忽略「之/而/以/于」等虚词）+
        <b>名词对齐率 25%</b>（以人物/地点名单近似名词位置）。
        颜色梯度：<span style="color:#b91c1c">■</span>≥80 高对仗 · <span style="color:#f59e0b">■</span>60-79 · <span style="color:#fbbf24">■</span>40-59 · <span style="color:#9ca3af">■</span>&lt;40。
        点击柱子可跳转对应回阅读。
      </p>
      <div id="couplet-chart" style="height:420px"></div>
      <h4 class="font-bold text-[#8b0000] mt-5 mb-2">Top-10 名对赏析</h4>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
        ${top.map(s=>`
          <a href="read.html?edition=mao&unit=${s.id}" class="block border rounded-lg p-3 hover:shadow-md transition-shadow bg-white">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-xs font-mono bg-gray-100 px-1.5 py-0.5 rounded">第${s.id}回</span>
              <span class="text-xs font-bold px-2 py-0.5 rounded text-white" style="background:${coupletColor(s.score)}">${s.score} 分</span>
              <span class="ml-auto text-[10px] text-gray-400">字数${s.lenEq.toFixed(2)}·字面${s.charMatch.toFixed(2)}·名词${s.nounAlign.toFixed(2)}</span>
            </div>
            <p class="text-sm font-medium text-[#8b0000]">${s.a}</p>
            <p class="text-sm font-medium text-[#8b0000]">${s.b}</p>
          </a>`).join('')}
      </div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('couplet-chart'); if(!c) return;
      const chart = echarts.init(c);
      const dataArr = scores.map(s=> ({value:s.score, id:s.id, itemStyle:{color:coupletColor(s.score)}}));
      chart.setOption({
        tooltip:{ trigger:'axis', axisPointer:{type:'shadow'},
          formatter: ps=>{ const p=ps[0]; const s=scores[p.dataIndex];
            return `<b>第${s.id}回</b> ${s.title}<br/>对仗分：<b>${s.score}</b><br/>${s.a} ／ ${s.b}`; } },
        grid:{ left:40, right:20, top:30, bottom:40 },
        xAxis:{ type:'category', data: scores.map(s=> (s.id%20===0||s.id===1)? s.id : ''), axisLabel:{fontSize:9} },
        yAxis:{ type:'value', name:'对仗分', min:0, max:100 },
        dataZoom:[{ type:'slider', start:0, end:100, bottom:6, height:16 }],
        series:[{ type:'bar', data:dataArr, barMaxWidth:14,
          emphasis:{ itemStyle:{ shadowBlur:8, shadowColor:'rgba(0,0,0,.3)' } } }]
      });
      chart.on('click', p=>{ const id=scores[p.dataIndex].id; if(id) location.href='read.html?edition=mao&unit='+id; });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======================== T-C10 版本谱系指纹 · Edition Fingerprint ======== */
  function _bigrams(s){
    const set = new Set();
    const t = (s||'').replace(/[^\u4e00-\u9fff]/g,'');
    for(let i=0;i<t.length-1;i++) set.add(t[i]+t[i+1]);
    return set;
  }
  function _jaccard(setA, setB){
    if(!setA.size && !setB.size) return 1;
    let inter=0; setA.forEach(x=>{ if(setB.has(x)) inter++; });
    const union = setA.size + setB.size - inter;
    return union>0 ? inter/union : 0;
  }
  function renderTopicFingerprint(el){
    const EH = (typeof window!=='undefined') ? window.EDITION_HEADS : null;
    const SD = data;
    if(!EH){ el.innerHTML = '<p class="p3 text-gray-500">edition-heads.js 未加载。</p>'; return; }
    const edOrder = ['mao','jiajing','huiping','lizhuowu','zhongbojing','liyu','yuxiangdou','zhouyue'];
    const edLabel = { mao:'毛宗岗', jiajing:'嘉靖壬午', huiping:'七家汇评', lizhuowu:'李卓吾',
      zhongbojing:'钟伯敬', liyu:'笠翁', yuxiangdou:'余象斗', zhouyue:'周曰校' };
    const edKind = { mao:'回制', jiajing:'則制', huiping:'回制', lizhuowu:'回制', zhongbojing:'回制', liyu:'回制', yuxiangdou:'則制', zhouyue:'則制' };
    const mao2yxd = EH.mao2yxd, mao2jj = EH.mao2jj;
    function headOf(ed, N){
      const eh = EH[ed]; if(!eh) return '';
      if(edKind[ed]==='回制'){ const u=eh.units[N-1]; return u?(u.title||'').replace(/^第[0-9零一二三四五六七八九十百]+[回]\s*/,'').trim():''; }
      let m=null;
      if(ed==='yuxiangdou'&&mao2yxd) m=mao2yxd[N-1];
      else if(ed==='jiajing'&&mao2jj) m=mao2jj[N-1];
      else { const tot=eh.unitCount; m={s:Math.max(1,Math.round((N-1)/120*tot)+1), e:Math.min(tot,Math.round(N/120*tot))}; }
      if(!m) return '';
      const u = eh.units.find(x=> x.n===m.s);
      return u?(u.title||'').replace(/^第[0-9零一二三四五六七八九十百]+[則]\s*/,'').trim():'';
    }
    // 每版本每回 bigram 集
    const edGrams = edOrder.map(ed=>{
      const arr=[];
      for(let N=1;N<=120;N++) arr.push(_bigrams(headOf(ed,N)));
      return arr;
    });
    // 版本×版本 平均 Jaccard
    const sim = edOrder.map(()=> new Array(edOrder.length).fill(0));
    for(let i=0;i<edOrder.length;i++) for(let j=i;j<edOrder.length;j++){
      let tot=0,cnt=0;
      for(let N=0;N<120;N++){ if(!edGrams[i][N].size && !edGrams[j][N].size) continue; tot+=_jaccard(edGrams[i][N],edGrams[j][N]); cnt++; }
      const v = cnt>0? tot/cnt : 0; sim[i][j]=v; sim[j][i]=v;
    }
    for(let i=0;i<edOrder.length;i++) sim[i][i]=1;

    // 贪心 nearest-neighbor 排序：使相近版本相邻，热力图呈聚类块
    const avgSim = sim.map((row,i)=> row.reduce((a,b)=>a+b,0));
    let start = avgSim.indexOf(Math.max(...avgSim));
    const used = new Set([start]); const order=[start];
    while(order.length < edOrder.length){
      let best=-1, bestV=-1;
      for(let j=0;j<edOrder.length;j++){ if(used.has(j)) continue; if(sim[order[order.length-1]][j]>bestV){bestV=sim[order[order.length-1]][j]; best=j;} }
      used.add(best); order.push(best);
    }
    const oLabels = order.map(i=>edLabel[edOrder[i]]);
    const oData=[];
    order.forEach((i,r)=>{ order.forEach((j,c)=>{ oData.push([c,r,+sim[i][j].toFixed(3)]); }); });

    // 差异点列表：毛本 vs 嘉靖本 最低相似度 8 回
    const diffs=[];
    if(SD && SD.chapters){
      for(let N=0;N<120;N++){
        const j = edOrder.indexOf('jiajing');
        const s = _jaccard(edGrams[0][N], edGrams[j][N]);
        diffs.push({N:N+1, s, title:(SD.chapters[N]?SD.chapters[N].title:'')});
      }
      diffs.sort((a,b)=>a.s-b.s);
    }

    el.innerHTML = `
      <h3 class="sub-h mb-2">版本谱系指纹 · Edition Fingerprint</h3>
      <p class="text-sm text-gray-600 mb-3">
        以各版本 120 回回目文本的<b>字符 bigram 集合 Jaccard 相似度</b>构建 8×8 版本谱系矩阵。
        每格 = 两版本全部回目平均 bigram 重合率（0=全异 1=全同）。版本按贪心最近邻重排，使相近版本相邻——
        对角线附近的高亮聚类块即版本谱系分支（回制 vs 則制、评本 vs 志传系统自然分群）。
      </p>
      <div id="fingerprint-chart" style="height:480px"></div>
      <div class="mt-3 text-xs text-gray-500">
        色阶：蓝（低相似）→ 绿 → 黄 → 红（高相似）。对角恒为 1。
      </div>
      <h4 class="font-bold text-[#8b0000] mt-5 mb-2">毛本 vs 嘉靖本 差异最大的 8 回</h4>
      <div class="text-xs text-gray-600 space-y-1">
        ${diffs.slice(0,8).map(d=> `<div class="flex items-center gap-2"><span class="font-mono bg-gray-100 px-1.5 py-0.5 rounded">第${d.N}回</span><span class="text-gray-700">${d.title}</span><span class="ml-auto font-mono" style="color:${d.s<0.2?'#b91c1c':(d.s<0.4?'#f59e0b':'#16a34a')}">${(d.s*100).toFixed(0)}%</span></div>`).join('')}
      </div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('fingerprint-chart'); if(!c) return;
      const chart = echarts.init(c);
      chart.setOption({
        tooltip:{ formatter: p=> `<b>${oLabels[p.data[1]]}</b> vs <b>${oLabels[p.data[0]]}</b><br/>指纹相似度：<b>${(p.data[2]*100).toFixed(1)}%</b>` },
        grid:{ left:90, right:40, top:20, bottom:60 },
        xAxis:{ type:'category', data:oLabels, splitArea:{show:true}, axisLabel:{fontSize:10} },
        yAxis:{ type:'category', data:oLabels, splitArea:{show:true}, axisLabel:{fontSize:10} },
        visualMap:{ min:0, max:1, calculable:true, orient:'horizontal', left:'center', bottom:0,
          inRange:{ color:['#3b82f6','#22c55e','#facc15','#f97316','#dc2626'] } },
        series:[{ type:'heatmap', data:oData,
          label:{ show:true, formatter:p=> p.data[1]===p.data[0]?'1':(p.data[2]*100).toFixed(0)+'%', fontSize:10, color:'#333' },
          emphasis:{ itemStyle:{ shadowBlur:10, shadowColor:'rgba(0,0,0,.5)' } } }]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======================== T-C11 批注家思想地图 · Critic Concept Map ======== */
  const CRITIC_CONCEPTS = ['忠','义','奸','智','勇','仁','孝','诈','谋','才','气','命','天','势','情','理','正','奇','虚','实',
    '用兵','用人','君臣','父子','兄弟','朋友','天下','民心','成败','兴亡','才略','胆识','机变','权术','仁义','兵法','地理','时势','天命','人心'];
  const CRITIC_META = {
    maozigang:{ name:'毛宗岗', note:'重「章法/文法」，评点侧重结构、笔法与正统观' },
    lizhi:{ name:'李贽', note:'重「性情/真情」，评点直抒胸臆、尚真率' },
    zhongxing:{ name:'钟惺', note:'重「事理/物理」，评点冷静析事、辨机微' },
    liyuweng:{ name:'李渔', note:'重「文章/才情」，评点论文章法度、赏才情' }
  };
  function renderTopicCriticNet(el){
    const CCI = (typeof SANGUO_COMM_INLINE!=='undefined') ? SANGUO_COMM_INLINE : null;
    if(!CCI){ el.innerHTML = '<p class="p3 text-gray-500">comm-inline.js 未加载。</p>'; return; }
    const critics = Object.keys(CRITIC_META);
    // 统计
    const total = critics.map(()=>0);
    const freq = CRITIC_CONCEPTS.map(()=> critics.map(()=>0));
    let totalAll = 0;
    Object.keys(CCI).forEach(ch=>{
      const arr = CCI[ch]||[];
      arr.forEach(cm=>{
        const ci = critics.indexOf(cm.critic); if(ci<0) return;
        total[ci]++; totalAll++;
        const txt = cm.text||'';
        CRITIC_CONCEPTS.forEach((kw,ki)=>{ if(txt.indexOf(kw)>=0) freq[ki][ci]++; });
      });
    });
    // 归一化（每家词频 / 该家批注总数）
    const norm = freq.map((row,ki)=> row.map((v,ci)=> total[ci]>0? v/total[ci] : 0));
    const heatData=[];
    CRITIC_CONCEPTS.forEach((kw,ki)=>{ critics.forEach((_,ci)=>{ heatData.push([ci, ki, +norm[ki][ci].toFixed(4)]); }); });

    // 各家 Top-10 高频概念
    const criticTop = critics.map((c,ci)=>{
      const list = CRITIC_CONCEPTS.map((kw,ki)=>({kw, n:freq[ki][ci], r:norm[ki][ci]}))
        .sort((a,b)=> b.n-a.n).slice(0,10);
      return {critic:c, meta:CRITIC_META[c], total:total[ci], list};
    });

    el.innerHTML = `
      <h3 class="sub-h mb-2">批注家思想地图 · Critic Concept Map</h3>
      <p class="text-sm text-gray-600 mb-3">
        四家评点（毛宗岗/李贽/钟惺/李渔）共 <b>${totalAll}</b> 条批注的概念词频热力图。
        每格 = 某家批注中该概念出现次数 / 该家批注总数（归一化），突出各家评点范式差异。
        颜色越深 = 该家越偏重此概念。
      </p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3 text-xs">
        ${criticTop.map(t=>`
          <div class="border rounded-lg p-2 bg-white">
            <div class="font-bold text-[#8b0000] mb-1">${t.meta.name} <span class="text-gray-400 font-normal">${t.total} 条</span></div>
            <div class="text-[11px] text-gray-500 mb-1">${t.meta.note}</div>
            <div class="space-y-0.5">
              ${t.list.slice(0,5).map((x,i)=>`<div class="flex items-center gap-1"><span class="w-3 text-gray-400 text-right">${i+1}</span><span>${x.kw}</span><span class="ml-auto font-mono text-gray-500">${x.n}</span></div>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      <div id="criticnet-chart" style="height:560px"></div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('criticnet-chart'); if(!c) return;
      const chart = echarts.init(c);
      chart.setOption({
        tooltip:{ formatter: p=> `<b>${CRITIC_CONCEPTS[p.data[1]]}</b> × <b>${CRITIC_META[critics[p.data[0]]].name}</b><br/>归一化词频：<b>${(p.data[2]*100).toFixed(2)}%</b><br/>原始次数：${freq[p.data[1]][p.data[0]]}` },
        grid:{ left:60, right:60, top:10, bottom:70 },
        xAxis:{ type:'category', data: critics.map(c=>CRITIC_META[c].name), splitArea:{show:true}, axisLabel:{fontSize:11} },
        yAxis:{ type:'category', data: CRITIC_CONCEPTS, splitArea:{show:true}, axisLabel:{fontSize:10} },
        visualMap:{ min:0, max:1, calculable:true, orient:'horizontal', left:'center', bottom:0,
          inRange:{ color:['#f1f5f9','#bfdbfe','#3b82f6','#1e3a8a'] } },
        series:[{ type:'heatmap', data:heatData, label:{show:false},
          emphasis:{ itemStyle:{ shadowBlur:8, shadowColor:'rgba(0,0,0,.4)' } } }]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======================== T-C12 叙事速度曲线 · Narrative Pace Speed ======== */
  function renderTopicPaceSpeed(el){
    const SD = data;
    if(!SD || !SD.chapters){ el.innerHTML = '<p class="p3 text-gray-500">sanguo-data.js 未加载。</p>'; return; }
    const chapters = SD.chapters||[];
    const CCI = (typeof SANGUO_COMM_INLINE!=='undefined') ? SANGUO_COMM_INLINE : {};
    // 三项原始密度
    const raw = chapters.map(ch=>{
      const comm = (CCI[String(ch.id)]||[]).length;
      const evt = (ch.events||[]).length;
      const per = (ch.keyPersons||[]).length;
      return {id:ch.id, comm, evt, per};
    });
    const maxOf = key => Math.max(...raw.map(r=>r[key]), 1);
    const mComm=maxOf('comm'), mEvt=maxOf('evt'), mPer=maxOf('per');
    const series = raw.map(r=> ({
      id:r.id,
      comm: r.comm/mComm,
      evt:  r.evt/mEvt,
      per:  r.per/mPer,
      pace: 0.4*(r.comm/mComm) + 0.3*(r.evt/mEvt) + 0.3*(r.per/mPer)
    }));
    // 节奏峰值（top5 + 关键情节回）
    const peak = series.slice().sort((a,b)=> b.pace-a.pace).slice(0,5).map(s=>({id:s.id, pace:s.pace}));
    const peakIds = new Set(peak.map(p=>p.id));
    [49,50,84,104].forEach(n=>peakIds.add(n));
    const markPts = Array.from(peakIds).map(n=>{
      const s = series[n-1]; return { coord:[n, s.pace], value:'第'+n+'回' };
    });

    el.innerHTML = `
      <h3 class="sub-h mb-2">叙事速度曲线 · Narrative Pace Speed</h3>
      <p class="text-sm text-gray-600 mb-3">
        120 回叙事节奏三元指标（各归一化 0-1）：<b>批注密度</b>（该回批注条数）、<b>事件密度</b>（该回事件数）、<b>人物密度</b>（该回关键人物数）。
        <b>主叙事节奏</b> = 批注 0.4 + 事件 0.3 + 人物 0.3。峰值标记：赤壁（49-50）、夷陵（84）、五丈原（104）等关键情节。
      </p>
      <div id="pacespeed-chart" style="height:440px"></div>
      <div class="mt-3 text-xs text-gray-500">
        节奏峰值 Top-5：${peak.map(p=>`第${p.id}回(${(p.pace*100).toFixed(0)})`).join(' · ')}
      </div>
    `;

    setTimeout(()=>{
      const c = document.getElementById('pacespeed-chart'); if(!c) return;
      const chart = echarts.init(c);
      const xs = series.map(s=>s.id);
      chart.setOption({
        tooltip:{ trigger:'axis', axisPointer:{type:'cross'},
          formatter: ps=>{
            const p=ps[0]; const s=series[p.dataIndex];
            return `<b>第${s.id}回</b><br/>批注密度：${s.comm.toFixed(2)}<br/>事件密度：${s.evt.toFixed(2)}<br/>人物密度：${s.per.toFixed(2)}<br/>主节奏：<b>${s.pace.toFixed(2)}</b>`;
          } },
        legend:{ data:['主叙事节奏','批注密度','事件密度','人物密度'], top:0 },
        grid:{ left:40, right:30, top:30, bottom:40 },
        xAxis:{ type:'category', data: xs.map(x=> (x%20===0||x===1)? x : ''), axisLabel:{fontSize:9} },
        yAxis:{ type:'value', min:0, max:1, name:'归一化' },
        dataZoom:[{ type:'slider', start:0, end:100, bottom:6, height:16 }],
        series:[
          { name:'主叙事节奏', type:'line', data:series.map(s=>s.pace), smooth:true, lineStyle:{width:3,color:'#b91c1c'},
            itemStyle:{color:'#b91c1c'},
            markPoint:{ symbolSize:34, label:{fontSize:8, formatter:p=>p.value}, data:markPts,
              itemStyle:{color:'#f59e0b'} } },
          { name:'批注密度', type:'line', data:series.map(s=>s.comm), smooth:true, lineStyle:{width:1.5,color:'#3b82f6'}, itemStyle:{color:'#3b82f6'} },
          { name:'事件密度', type:'line', data:series.map(s=>s.evt), smooth:true, lineStyle:{width:1.5,color:'#22c55e'}, itemStyle:{color:'#22c55e'} },
          { name:'人物密度', type:'line', data:series.map(s=>s.per), smooth:true, lineStyle:{width:1.5,color:'#a855f7'}, itemStyle:{color:'#a855f7'} }
        ]
      });
      window.addEventListener('resize', ()=>chart.resize());
    }, 120);
  }

  /* ======================== 本体 JSON 导出 ======================== */
  function ontologyJSONString(){
    return ONT ? JSON.stringify(ONT, null, 2) : '';
  }
  global.appExportOntology = function(){
    if(!ONT){ alert('本体数据未载入'); return; }
    const ver = (ONT.meta && ONT.meta.version) ? ONT.meta.version : '0';
    const blob = new Blob([ontologyJSONString()], {type:'application/json;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sanguo-ontology-v' + ver + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
  };

  /* ======================== 初始化入口 ======================== */
  function appInit(pageName){
    // 根据当前页面自动决定默认 view
    const defaults = {
      'index.html': 'home',
      'read.html': 'reader',
      'graph.html': 'persons',
      'research.html': 'comments',
      'topics.html': 'heros'
    };
    const viewName = pageName || defaults['index.html'] || 'home';
    showView(viewName);
  }

  // 导出
  global.SANGUO_APP = {
    showView, renderHome, renderReader, renderOntology, renderAbout,
    virtualBadge, STATUS_META, simpleT2S, normName, personIdByName,
    appInit, statusFromLevel, levelFromStatus, lcsDiffFn,
    ontologyJSONString, appExportOntology: global.appExportOntology,
    data, relations, historicalContrast, comments, variants, stratagems, poems, prophecies,
    eventsData, artifactsData, factionsData, editionsExtra,
    currentChapter, currentEdition,
    appGoChapter: global.appGoChapter,
    appShowReader: global.appShowReader,
    appSetReaderMode: global.appSetReaderMode,
    appSetEdition: global.appSetEdition,
    appSetAnnot: global.appSetAnnot,
    appCmpRun: global.appCmpRun,
    appMcRun: global.appMcRun,
    appMcLang: global.appMcLang
  };

  // 自动初始化（等待 DOM ready）
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded', ()=>{
      // 不自动渲染，让页面自己调用 appInit
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
