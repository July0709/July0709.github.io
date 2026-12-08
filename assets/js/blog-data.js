// Blog posts data
// ─────────────────────────────────────────────
// 每篇文章是一个对象，字段说明：
//   id        — 唯一编号，新增时在最后一篇基础上 +1
//   title     — 中文标题
//   titleEn   — 英文标题
//   category  — 分类，如 "Life" / "Research" / "Study" 等
//   date      — 发布日期，格式 "YYYY-MM-DD"
//   author    — 作者名
//   image     — 封面图路径（放在 assets/img/ 下）
//   excerpt   — 中文摘要（显示在博客列表页）
//   excerptEn — 英文摘要
//   content   — 中文正文（支持 HTML 标签，如 <p> <h2> <blockquote> <em> 等）
//   contentEn — 英文正文
// ─────────────────────────────────────────────

var blogPosts = [
  // ── 文章模板，复制此块新增文章 ──────────────────
  // {
  //   id: 5,
  //   title: "中文标题",
  //   titleEn: "English Title",
  //   category: "Life",
  //   date: "2026-01-01",
  //   author: "July",
  //   image: "assets/img/your-image.jpg",
  //   excerpt: "这里写一句话简介，显示在列表页...",
  //   excerptEn: "One-sentence description shown on the blog list page...",
  //   content: `
  //     <p>正文第一段。</p>
  //     <h2>小标题</h2>
  //     <p>正文第二段。</p>
  //     <blockquote>引用文字</blockquote>
  //   `,
  //   contentEn: `
  //     <p>First paragraph in English.</p>
  //     <h2>Section Heading</h2>
  //     <p>Second paragraph.</p>
  //     <blockquote>A quote.</blockquote>
  //   `
  // },
  // ── 在这里粘贴新文章 ────────────────────────────

  {
    id: 1,
    title: "旧年致谢",
    titleEn: "Gratitude to the Past Year",
    category: "Life",
    date: "2026-01-01",
    author: "July",
    image: "assets/img/blog-covers/green-01.jpg",
    excerpt: "我不知道未来自己会怎么想，至少现在，我觉得自己是幸运的，能够有幸与优秀的人为伍...",
    excerptEn: "I don't know how I'll feel in the future — but right now, I feel lucky to have walked alongside exceptional people...",
    content: `
      <p>我不知道未来自己会怎么想，至少现在，我觉得自己是幸运的，能够有幸与优秀的人为伍，见识到更宽广的世界。</p>
      <p>在一个有纪念意义的时间点，回望过去的一年，我感念我在学校的所有遇见。这一路上，成败起伏，遇到的好的与不那么好的人，都塑造了这样一个完整的我。</p>
      <p>犹记得在感谢外研社老师给我机会参加省赛时他回复的：</p>
      <blockquote>机会是你自己争取的。</blockquote>
      <p>记得数学建模失利时老师说的：</p>
      <blockquote>人的快速成长都是在痛定思痛时发生的。</blockquote>
      <p>记得和生物信息学老师在食堂吃饭时她说的：</p>
      <blockquote>有些学生没心没肺的，但是你让他慢慢搞一个课题，慢慢的他也搞出来了，所以，把当下过好。</blockquote>
      <p>记得PBL老师问及我高中是哪所学校时候的：</p>
      <blockquote>你让我印象很深刻，有不属于大学能培养出来的品质。</blockquote>
      <p>年轻的时候多尝试，不仅仅是为了有更多的生命体验，而是在与不同的人打交道的过程中，去更好地认识自我。</p>
    `,
    contentEn: `
      <p>I don't know how I'll feel about all this in the future — but right now, I feel genuinely lucky. Lucky to have walked alongside exceptional people, and to have glimpsed a world wider than I once imagined.</p>
      <p>At this meaningful point in time, looking back over the past year, I feel deeply grateful for every encounter at this school. The highs and lows, the people who lifted me and the ones who tested me — all of them shaped the complete person I am today.</p>
      <p>I still remember thanking my FLTRP teacher for the chance to compete in the provincial competition, and his reply:</p>
      <blockquote>The opportunity was one you earned yourself.</blockquote>
      <p>I remember what my teacher said after our mathematical modelling setback:</p>
      <blockquote>People grow fastest in the moments after they've truly felt the weight of failure.</blockquote>
      <p>I remember my bioinformatics professor, over lunch in the canteen:</p>
      <blockquote>Some students seem carefree, but give them a project to work through slowly — and slowly, they figure it out. So: make the most of right now.</blockquote>
      <p>And I remember my PBL teacher asking which high school I'd attended, then saying:</p>
      <blockquote>You left a strong impression on me. You have qualities that a university alone can't cultivate.</blockquote>
      <p>Trying more things when you're young isn't only about accumulating life experience — it's about getting to know yourself better through every different person you meet along the way.</p>
    `
  },

  {
    id: 2,
    title: "「通才」与「专才」，其实并不矛盾",
    titleEn: "Generalist and Specialist Are Not at Odds",
    category: "Research",
    date: "2026-03-16",
    author: "July",
    image: "assets/img/blog-covers/green-03.jpg",
    excerpt: "三月份做网络分析时有感，成为通才与成为专才，其实并不矛盾...",
    excerptEn: "A thought sparked during a network analysis session — being a generalist and a specialist are not mutually exclusive...",
    content: `
      <p>三月份做网络分析时有感。</p>
      <h2>通才 vs 专才</h2>
      <p>成为 block-shaped generalist，是在各个维度上更好地理解整个领域，能接住项目需求，推动项目落地。但是最忌浮光掠影、囫囵吞枣。</p>
      <p>而成为 deep specialist，是某一根能力非常强大，能做到顶尖水平，以极致让人眼前一亮，愿意为之停留。</p>
      <p>更多涉猎才能生产 idea，自己也并非拘泥于细节，不是一定要懂得代码怎么写、R包怎么来的。随着人工智能的高速发展，码农逐渐解放双手，现在的问题在于，怎么看见并提出真实有价值的问题——这就需要更广阔的认知维度，需要更广泛的涉猎。</p>
      <h2>在探索中完善自己的 Pipeline</h2>
      <p>但不久前，我也读到一些博客，讲述网络分析为什么做不好、做不深的问题。我觉得我接手了一个分析，我不愿匆匆忙忙，而是想把它做好坐实。在这个探索的过程中，我从一开始找各种代码先跑通 R 包做足可视化工作，到"把单纯的可视化做成一个分析"。</p>
      <p>我遇到了 species 水平维度太大、自身电脑算力不足问题，思考是否需要预处理数据提前筛选问题，和省医的师兄讨论，知道“网络分析和 cox 差不多”，想到提前过滤流行度和丰度筛选物种。又阅读相关综述，找到 CLR 方法可以解决物种组成性偏差、CLR 的伪计数会对下游分析产生影响。知道手动选取阈值可能说服力不强，于是阅读大子刊文献，看到可以自动选取阈值的解决之道，又补充了随机网络比较等方法。过程中也从单域网络分析，开始做跨域网络分析（分域）、多视角网络分析（分组）。</p>
      <p>通过知识的扩充，我逐渐补充和完善自己的 Pipeline，虽然知道这套 Pipeline 依然有很多瑕疵，但也渐渐明晰了可以优化改进的方向，也在应用中对整个领域有了更深的体会。</p>
      <h2>行稳，才能致远</h2>
      <p>我希望更广泛地涉猎整个领域，但我不会囫囵吞枣地去涉猎。行稳，才能致远。成为“通才”和“专才”，其实并不矛盾。快速了解整个领域的同时，我也希望慢慢打造属于自己的“标签”。</p>
    `,
    contentEn: `
      <p>A thought sparked during a network analysis session.</p>
      <h2>Generalist vs. Specialist</h2>
      <p>Becoming a <em>block-shaped generalist</em> means developing a well-rounded understanding across multiple dimensions of a field — able to receive a project brief and drive it to delivery. The danger is skimming the surface without ever going deep.</p>
      <p>Becoming a <em>deep specialist</em> means cultivating one extraordinary capability, reaching a level of mastery that surprises people and makes them stop and take notice.</p>
      <p>Broad exposure is what generates ideas. It doesn't mean you need to know how to write every line of code or build every R package from scratch. As AI accelerates, the bottleneck is shifting — away from solving problems and toward <em>asking the right ones</em>. That requires wider knowledge and broader curiosity.</p>
      <h2>Building My Own Pipeline Through Exploration</h2>
      <p>Not long ago, I came across some blog posts discussing why network analyses so often fall short — lacking depth, lacking rigor. I'd taken on an analysis myself, and I didn't want to rush it. I wanted to do it properly.</p>
      <p>The process evolved: from simply running R packages and producing visualisations, to turning those visualisations into a real analysis. I ran into issues with species-level dimensionality and limited computing power; consulted a senior student at the provincial hospital, who pointed out that "network analysis is a lot like Cox regression"; filtered by prevalence and abundance to reduce species count. I read relevant reviews, discovered CLR transformation as a solution to compositional bias, and learned that CLR's pseudo-counts could affect downstream results. Finding that manually chosen thresholds lacked statistical authority, I studied high-impact journal papers and found automated threshold selection methods, then added random network comparisons. Along the way, I expanded from single-domain to cross-domain and multi-perspective network analyses.</p>
      <p>Through all of this, my Pipeline gradually took shape. It still has flaws — but the direction for improvement is now clear, and I've developed a much deeper feel for the field through hands-on application.</p>
      <h2>Move Steadily to Go Far</h2>
      <p>I want to explore the whole field broadly — but I won't do it carelessly. <em>Move steadily to go far.</em> Being a generalist and being a specialist are not at odds. While building a panoramic view of the field, I also hope to slowly carve out something that is distinctly my own.</p>
    `
  },

  {
    id: 3,
    title: "从 PBL 中，我们能学到什么",
    titleEn: "What Can We Learn from PBL?",
    category: "Study",
    date: "2026-04-10",
    author: "July",
    image: "assets/img/blog-covers/green-02.jpg",
    excerpt: "寄生虫课程的 PBL 让我印象深刻，从中学到的远不止医学知识本身...",
    excerptEn: "The PBL sessions in our parasitology course left a lasting impression — what I learned went far beyond medical knowledge itself...",
    content: `
      <p>寄生虫课程的 PBL 的 wcm 老师让我印象挺深刻的，第一节 PBL 课我作为"主席"需要添加老师微信。当时她掏出了收付款码，我马上说：额不是收款码……</p>
      <p>她：你不要说出来……</p>
      <p>她笑得前仰后合，我也是第一次见这么"亲民"的一位老师。</p>
      <h2>主体性</h2>
      <p>第一节课，老师给我的评价是：July 的特点就是很强势，能很快捕捉到别人的意思，甚至比发言人能更加明白他们自己想要表达什么东西。我记得她说，强势不一定是一个贬义词。记得兼职辅导员说过，科研需要人有主体性。我觉得这两句话是相辅相成的，科研需要主体性，而主体性不一定是强势的。PBL 的过程，可以让人学到很多知识以外的东西。</p>
      <h2>学会怎么变成一个 Leader</h2>
      <p>在 PBL 中，可以学会怎么变成一个 Leader。寄生虫课程的老师让我们轮流当主席，作为主席需要引导讨论，确保每个人都有机会发言，并且把讨论引向正确的方向。其实这个事情本身是很难的，因为你又要掌控时间，又要推进任务。老实说，第一节课我做 chairman 的时候表面云淡风轻，其实非常紧张，身体微微出汗。</p>
      <p>但是通过不断的练习，我发现自己慢慢能够更好地掌控讨论的节奏，确保每个人都能参与进来，并且把讨论引向有意义的方向。这个能力在科研以及工作中是非常重要的，因为科研往往需要团队合作，而一个好的 leader 能够激发团队成员的潜力，推动项目的进展。像一直带我的师姐，和 wcm 老师，她们都有一个特点，能够清晰地看见别人的优点，并且引导别人看到其他人的优点。</p>
      <p>后续我在消化系统的 PBL 上再次担任主席，已经带着之前锻炼出来游刃有余的组织会议技能，赢得了老师和同学的认可。</p>
      <h2>演讲与表达能力</h2>
      <p>同时 PBL 可以锻炼演讲和表达能力。我的表达能力是从大一开始锻炼的，记得那时候思政社会实践，两年的时间，三次汇报，算是见证了我逐渐从一个很内向的人变成一个敢于站上台、比较富有激情地去述说自己故事的人。PBL 算是一个十人组会，大家都在 PBL 上轮流汇报，可以学习到其他同学的演讲技巧。我能明显感受到，有好几位同学他们在汇报 PPT 的时候台风更加稳健，也算是一种看见大家的优点、不断学习进步的过程。</p>
      <h2>提出问题的能力</h2>
      <p>除此之外，还有提出主要问题和次要问题的能力、PPT 制作与可视化的能力等等。虽然后两者现在已经有了 AI 的强势助力，提出主要问题和次要问题是很关键的——现在我们在人工智能的帮助下解决问题的能力已经越来越强，而提出问题的能力，还相对薄弱。</p>
    `,
    contentEn: `
      <p>My PBL teacher in the parasitology course left a strong impression on me. In the very first session, I was assigned as "chairman" and needed to add her on WeChat. She accidentally pulled out her payment QR code. I said immediately: "Wait — that's a payment code…"</p>
      <p>She replied: "Don't say it out loud…"</p>
      <p>She burst out laughing — and I realised I'd never met such a wonderfully down-to-earth teacher before.</p>
      <h2>Agency</h2>
      <p>After the first class, her feedback on me was: "July's defining trait is being assertive — she can quickly grasp what others mean, often understanding a speaker's intent better than they do themselves." She also said that being assertive isn't necessarily a negative thing. A part-time counsellor once told me that research requires genuine agency. I think these two ideas reinforce each other: research demands agency, and agency doesn't have to mean being forceful. The PBL process teaches you so much beyond medical knowledge itself.</p>
      <h2>Learning to Be a Leader</h2>
      <p>PBL teaches you how to lead. Our parasitology teacher had us rotate as chairman. The role required guiding discussion, ensuring everyone had a voice, and steering things in a productive direction. It's genuinely hard — you're managing time and moving the task forward at the same time. Honestly, the first time I served as chairman, I looked calm on the outside but was quietly terrified, my body slightly sweating.</p>
      <p>Through repeated practice, I gradually found I could better control the pace of discussion, bring everyone in, and guide things toward meaningful conclusions. This skill matters deeply in both research and professional life. A good leader draws out the potential in every team member. Both my senior mentor and Professor W share a particular quality: they can clearly see what's strong in others, and they help people recognise each other's strengths too.</p>
      <p>When I chaired the PBL session for the digestive system module later on, the skills I'd built up let me handle it with ease — and I received recognition from both the teacher and my classmates.</p>
      <h2>Presentation and Communication</h2>
      <p>PBL also sharpens your ability to present and communicate. I started working on public speaking in my first year — through civic engagement presentations, three rounds over two years, I gradually transformed from someone quite introverted into someone willing to stand up on stage and tell my story with genuine energy. PBL functions like a ten-person group meeting where everyone takes turns presenting, giving you a close-up view of each person's presentation style. I could clearly see several classmates developing a steadier, more assured presence at the podium — a constant reminder to notice others' strengths and keep growing.</p>
      <h2>The Ability to Ask the Right Questions</h2>
      <p>Beyond all this, PBL also builds skills in framing primary and secondary questions, and in creating effective presentations and visualisations. The latter two now have strong AI support — but the ability to ask the right questions remains critical. As AI continues to supercharge our problem-solving capacity, our ability to <em>formulate</em> the problems in the first place is still lagging behind.</p>
    `
  },

  {
    id: 4,
    title: "课程推荐与建议：人文与社会医学三",
    titleEn: "Course Review: Humanities and Social Medicine III",
    category: "Study",
    date: "2026-05-17",
    author: "July",
    image: "assets/img/blog-covers/green-04.jpg",
    excerpt: "「读万卷书，行万里路」——这是我对整门课程最深刻的体会...",
    excerptEn: "\"Read ten thousand books, travel ten thousand miles\" — the phrase that best captures what this course gave me...",
    content: `
      <p>“读万卷书，行万里路”，我觉得这句话是我对于整个课程最为深刻的体会。</p>
      <h2>科技真正融入课堂</h2>
      <p>第一堂课，了解到老师与时俱进地使用 AI 设计了互动小游戏和智能体的时候，我就对这门课别出心裁的课程安排印象非常深刻。下课时候，还和老师聊及 CC 的使用以及前沿话题，除了"科技改变生活"的直观感受之外，在高老师身上，我看到了一种终身学习的信念——大抵是因为我的父母和一些长辈与高老师年岁相近，但这些高新技术产品于他们而言只是新时代的产物，他们尚不能站在更高的维度去使用和开发这些工具。从第一次课精美的 PPT，到儿童安全防护的交互式游戏、再到两次模拟医患沟通的智能体，老师们将科技真正融入了课程之中，这在之前的课程中，是没有的。</p>
      <h2>走进自我、走进社会、走进世界</h2>
      <p>我愿意称这门课为“走进自我、走进社会、走进世界”的一门课程。在这门课程，我走进了老年友好型社区“悦麓居”去了解养老服务，我走进了沙园社区卫生服务中心去了解基层医疗，对这个广袤的社会有了更加丰富的体会。这个高端的养老服务、普遍的家庭医生签约以及智能的基层医疗，在我的家乡是尚没有普及的。假若没有这个课程，或许我也不会去了解和认识这些东西，就像河伯在见到北海若之前谈论天地辽阔是没有意义的一样，人只有更多接触没有了解过的世界，才能有更加全面完整的世界观。</p>
      <h2>医学生的情商课</h2>
      <p>这门课程，也可以说是“医学生的情商课”。在早孕少女以及临终关怀的课程之中，我学到的不仅是沟通技巧，还有处事能力。一个重要的观点就是，以后在行医的过程中，很多事情，不是我一个人就能下决定的；我要有团队意识和团队观念，比如早孕少女后续的处理我需要和我的上级去讨论，临终关怀李老伯的方案需要多学科的协作才能进一步制定。在与智能体的切磋过程中，我清晰地发现我打字聊天组织语言的逻辑和思维有了明显提升，对待各种复杂情境心态也更为平和从容。我渐渐地也有一种团队观念，医学人文的沟通技巧也潜移默化地影响了我在日常生活中的为人处世——依据情境，在先"处理情绪、后处理问题"等思维中灵活变通。</p>
      <h2>团队管理与协作</h2>
      <p>同时，我也学到了管理团队和组织动员大家的能力。小组作业的完成需要团队协作能力，这种能力也在科研过程中是必不可少的。作为组长，不是大包大揽地去完成任务，而是要看到每个人的优势和弱势灵活分配，并且不断激发成员们对共同事业的热情。我渐渐摆脱了从前小组作业中“一人独角兽”公司般的困境，让大家共同承担公共事业。在科普讲座的过程中，我们小组的 H 同学提出了非常创新的 idea，我提出了一个四平八稳的 idea，我就选择全力支持他创新的想法，全权交给他去组织和规划，自己全力配合他的工作，这样在多线任务并行的时候，每个人也都能为集体贡献力量，也不至于一个任务只压在一个人身上。这种运营团队的智慧，是我学习到的非常珍贵的东西。</p>
      <h2>建议</h2>
      <p>整门课程已经是较为完善的体系，如果一定要说建议的话，我有几个不成熟的意见。在实地调研的开展方面，我们小组在前往悦麓居实地调研的时候由于没有学校出面的调研申请，在进入这一老年友好型社区以及拍摄等资料收集方面都有比较多的限制，在后续师弟师妹们开展这一活动的时候，老师是否能够为他们提供一些对接层面的帮助呢？而在智能体训练层面，我在想能不能将智能体转变成实时互动式的，就像临床技能模块一诊断学练习诊断的 SP 一样，或者直接培养学生 SP，有一个实时互动的过程，毕竟 AI 对话还是有一层隔离在的，我们可以反复修改与斟酌自己的答案。</p>
      <p>最后，再次感谢老师们设计这么丰富、具有人文化成的课程，课程与我交织，融入我的成长。带着这些收获，我会继续稳步前行。</p>
    `,
    contentEn: `
      <p>"Read ten thousand books, travel ten thousand miles" — this proverb captures, better than anything else, what this course meant to me.</p>
      <h2>Technology Woven Into the Classroom</h2>
      <p>In the very first class, I learned that the teacher had used AI to design interactive mini-games and intelligent agents, and I was immediately struck by just how inventive the course structure was. After class, we talked about Claude Code and other cutting-edge tools — and beyond the immediate sense of "technology transforming daily life," I saw in Professor Gao something rare: a genuine commitment to lifelong learning. My parents and relatives are around the same age, yet these technologies remain, for them, simply products of a new era — tools they haven't yet learned to use and develop from a higher vantage point. From the beautifully designed slides in session one, to the interactive child-safety game, to two rounds of AI-simulated doctor-patient conversations — the teaching team truly embedded technology into this course in ways I had never seen before.</p>
      <h2>Walking into the Self, Society, and the World</h2>
      <p>I would describe this course as "a journey into the self, into society, and into the world." Through it, I visited Yueluju, an age-friendly senior community, to learn about eldercare services. I visited Shayuan Community Health Service Centre to understand primary care. I came away with a much richer sense of this vast society. The premium elder housing, the widespread family doctor contracts, the AI-assisted primary care — none of this has reached my hometown yet. Without this course, I might never have gone looking for it — much like how it was meaningless for the River God to speak of the world's vastness before he had seen the Northern Sea. Only by encountering worlds you have never known can your own worldview become truly whole.</p>
      <h2>Emotional Intelligence for Medical Students</h2>
      <p>This course might also be called "an EQ class for medical students." Through sessions on teenage pregnancy and end-of-life care, I learned not only communication skills but also how to navigate difficult situations with wisdom. A key insight was this: in the practice of medicine, many decisions are not mine alone to make. I need team awareness and a team mindset — early pregnancy cases require consultation with supervisors; palliative care plans demand multidisciplinary collaboration. Through my exchanges with the AI agents, I noticed a clear improvement in the way I organise my thoughts and language. My composure in complex situations grew too. And the medical humanities communication skills have quietly shaped how I engage with people in everyday life — learning to "address emotions first, problems second," and applying that flexibly depending on the situation.</p>
      <h2>Team Leadership and Collaboration</h2>
      <p>I also developed real skill in team management and mobilisation. Group assignments demand collaborative ability — the same ability that is indispensable in research. As group leader, the role isn't to do everything yourself; it's to see each person's strengths and weaknesses and assign work accordingly, while continuously igniting everyone's enthusiasm for the shared mission. I gradually moved away from the "one-person unicorn startup" trap that had defined my old group-work experience, learning instead to share the load. During our science outreach presentation, classmate H proposed a highly innovative idea while I had put forward a more conventional one. I chose to throw my full support behind H's vision — delegating the organising and planning entirely to him, while I supported his work with everything I had. With multiple tasks running in parallel, everyone could contribute meaningfully, and no single person bore all the weight. That wisdom about running a team is something I will carry with me for a long time.</p>
      <h2>Suggestions</h2>
      <p>The course is already a well-developed system, but if I were to offer a few thoughts: for the field visits, our group encountered significant restrictions at Yueluju — access, photography, and data collection were all limited because we had no formal research application from the university. Could the teaching team provide some coordination support for future cohorts? On the AI agent training side, I wonder whether the agents could be made truly real-time and interactive — more like the Standardised Patient (SP) model used in clinical skills modules, or by training student SPs directly. AI chat still carries a layer of distance; we can always revise and re-draft our answers, which a real-time interaction would not allow.</p>
      <p>Finally, my deepest thanks to the teaching team for designing a course so rich, so humanising, and so full of meaning. It has woven itself into my growth. I will carry everything I've learned here as I continue steadily forward.</p>
    `
  },

  {
    id: 5,
    title: "知识体系进化史：从应试到研究生活",
    category: "Study",
    date: "2026-08-25",
    author: "July",
    image: "assets/img/blog-covers/green-05.jpg",
    excerpt: "最近在研究建立个人知识库有关的事情，突然很想写一篇“我的知识体系进化史”。",
    content: `
      <p>最近在研究建立个人知识库有关的事情，突然很想写一篇“我的知识体系进化史”。</p>
      <p>太久远的记不清了，初中以前都比较贪玩，成绩平平。就从中学说起吧。八年制的我，勉强算是一个在应试教育中取得胜利的学生，初高中生活确实仰赖体系完善的笔记本。上高中之前，应该是疫情阶段的网课，我在网上看到了Whynot错题本，是一个上交大的人分享的他的笔记，他记得很全，对于如何做笔记和做错题本都有很好的参考。那时我大为震撼，彼时虽已经格式化整理笔记和错题本多年，但何泰然师兄的整理给我一种全新的视角。</p>
      <p>我很喜欢手写笔记的感觉，认为知识体系整理的过程就是把一团麻线整理清楚一样的过程。做笔记是为了更好地记忆知识点，切勿流于表面。越来越长大，我愈加发现，我们并不是为了展示与证明，许多过程，或是乐在其中，或是为自己有一个交代就足够了。记得初三的时候拿着邻居老姨赠予的100页本子，我便生出现在离中考还有100天，我一天整理一道错题，把这本本子写满便上考场的豪情。最后虽然没有写满100页，数学也只是过得去的水平（110/120），却意外收获了学业特别奖奖学金。可见，有的时候，就是需要“但行好事，莫问前程”。这个过程坚持下来，也让曾经的同学发出来“你变了，又好像没变”的评价。</p>
      <p>中考结束的时候，我参加了汕头金中的自主招生。其实我的数理化并没有我金中三年那些同学好，那时三年的高中生活也让我接受了作为一个“平庸”的存在。我还是比较庆幸自己以优异的中考成绩加成通过自主招生进入理科试验班（信息学方向）的，即使三年中我被C语言和各种数理难题虐得体无完肤。在困境中指引我方向的，还是读书与整理知识体系。我在RedNote上有发表过一篇关于高三笔记整理的拙见，此处不再过多赘述，大抵关键是专题意识与领域词汇积累，后来数年，面对高等数学等理工类课程，我也采取类似方法肢解。这个过程中，我开始不再在乎自己因为考试获得的不那么好的及时评价，也逐渐忽略了身旁的喧嚣，直至最近又被许多事情扰得心烦时，一位师兄给出了“结庐在人境，而无车马喧”的点破，我又想起了那时笃行的模样。可是当时我们好像只有一个目标，现在，我们有太多太多的路要走。</p>
      <p>那时稚嫩的笔迹写出来的知识体系，现在看来不失一种回忆。活页本的厚重带给我困境中的成就感，也让我养成了条理性与纪律性。每做完一个专题，不管有过多少个红叉，都要继续往前走。</p>
      <p>进入大学，无纸化的风也吹到了我身边，活页本的厚重似乎被视为一种旧时代的糟粕，大家喜欢用平板记笔记。我却独爱纸质书的厚重，课堂随记依然记录在课本上，虽然每次背着蓝色生死恋上学时会觉得自己似乎在横跨太平洋。在大一的理工科课程以及系统解剖学，我依然习惯于活页本与A4纸，到OneNote学习。OneNote我也用了很久，我很喜欢它无限延展的画布以及侧边栏设计。同时我开始使用Word，发现了Word中可以打书签。那个时候，我用Word和OneNote完成了大一大二很多笔记，包括后来流传颇广的有机化学，医学遗传学笔记。系统化笔记的方式让我取得了不错的绩点，也拿下了国家奖学金。虽然绩点仅仅作为面试的入场券，后来在大三我也迎来了医学课程高压下的绩点猛降，但彼时我通过这种方式，每一天都有每一天的雀跃，进一步有进一步的欢喜。</p>
      <p>直到最近，我开始使用Obsidian，起初是在组会和团队文档中看到师兄建设得相当完善的obsidian笔记，决定狠下心来试试。直接促使我转向Obsidian的原因是我的Claude账户被封号了，我不得不导出我的数据。这时候，Obsidian就成为了一个关键选择，然后便一发不可收拾。早在三年之前，我就有听过Obsidian的功能强大之处，但一直对它的复杂度望而生畏。实际上入门之后发现并不难。很多时候，Obsidian只是作为一个容器，储存我遇到的知识，分门别类地摆放好，包括使用网页插件捕获下YouTube的知识。而Markdown语法，实质也并不难学；在使用Obsidian作为大本营之前，我很长时间潜伏在VS code中，很多打开Markdown浏览的过程我都是使用VS code完成的；VS code的插件市场也十分齐全。彼时使用VS code还可以非常方便地对我建设的网页进行编辑。在VS code中使用Markdown记笔记的过程，也为我后来的一个网站: <a href="https://july0709.github.io/SMU-eight-year/" target="_blank" rel="noopener noreferrer">南医八年知识库</a>的建设埋下了伏笔。毕竟，准备的食材越丰富，能够做出的菜肴越多样。</p>
      <p>如今，我已经将Obsidian作为我科研知识的大本营。这么多年过去，工具的变迁背后是现实情境的不同。以前我整理知识，是因为考试终究有一个范围；现在整理知识，却是在面对一个没有边界的问题。但好像有些事情一直没有改变：面对一团麻线，先坐下来，把它一点点理清楚。可能，这也是经常在研究场合听到——你要讲好一个故事——背后的深意吧。</p>
    `,
    titleEn: "The Evolution of My Knowledge System: From Exam Preparation to Research Life",
    excerptEn: "Lately, while exploring how to build a personal knowledge base, I suddenly felt compelled to write a history of how my own knowledge system has evolved.",
    contentEn: `
      <p>Lately, while exploring how to build a personal knowledge base, I suddenly felt compelled to write a history of how my own knowledge system has evolved.</p>
      <p>My memories from much earlier are hazy. Before middle school, I was mostly playful and my grades were unremarkable, so I will begin with my secondary-school years. As someone now in an eight-year medical programme, I can just about count myself among those who succeeded within the exam-oriented education system. Throughout middle and high school, I relied heavily on a well-developed system of notebooks. Before I entered high school, probably during the period of online classes amid the pandemic, I came across the Whynot error notebook online. It was shared by a student at Shanghai Jiao Tong University, whose notes were remarkably comprehensive and offered an excellent reference for both note-taking and maintaining an error notebook. I was astonished. Although I had already spent years organising notes and mistakes into standardised formats, senior student He Tairan's system gave me an entirely new perspective.</p>
      <p>I have always loved the feeling of writing notes by hand. To me, organising a knowledge system is like patiently untangling a knotted bundle of thread. The purpose of taking notes is to remember knowledge more effectively; it must never become an exercise in appearances. As I grow older, I increasingly realise that we do not have to display or prove everything we do. For many pursuits, it is enough either to find joy in the process or simply to give ourselves an honest account. I remember that, in my third year of middle school, an older neighbour gave me a 100-page notebook. With 100 days left before the high school entrance examination, I was suddenly filled with the heroic ambition to organise one wrong answer every day, fill the entire notebook, and then walk into the examination hall. In the end, I did not fill all 100 pages, and my mathematics score was only respectable rather than exceptional (110/120), yet I unexpectedly received a Special Academic Achievement Scholarship. Sometimes, it seems, what we need is simply to "do what is right and ask not what the future holds." Persisting with that process also led a former classmate to remark, "You've changed, and yet somehow you haven't."</p>
      <p>After the high school entrance examination, I took part in the independent admissions process at Shantou Jinshan Middle School. In truth, my mathematics, physics, and chemistry were never as strong as those of many classmates I later met there. Those three years of high school also taught me to accept myself as an "ordinary" person. Still, I remain grateful that my strong entrance-examination results helped me pass the independent admissions process and enter the science experimental class in the informatics track, even though C programming and countless mathematical and scientific problems left me thoroughly battered over the next three years. What continued to guide me through difficulty was reading and organising my knowledge system. I once posted some modest thoughts on RedNote about organising notes in the final year of high school, so I will not repeat them at length here. The central ideas were developing a sense of topics and accumulating the vocabulary of a field. In the years that followed, I used a similar method to break down advanced mathematics and other science and engineering courses. Through this process, I stopped caring so much about the less-than-ideal immediate judgements produced by examinations and gradually learned to ignore the noise around me. Recently, when many things once again left me unsettled, a senior student offered the line, "I built my hut in the human world, yet hear no noise of carts and horses," and suddenly reminded me of how steadfastly I had once moved forward. Back then, however, we seemed to have only one goal. Now there are so many, many roads before us.</p>
      <p>The knowledge systems written in my immature handwriting have now become memories in their own right. The physical weight of loose-leaf notebooks gave me a sense of achievement in difficult times, while also teaching me order and discipline. Whenever I completed a topic, no matter how many red crosses it contained, I had to keep moving forward.</p>
      <p>When I entered university, the wave of paperless learning reached me as well. The weight of loose-leaf notebooks seemed to be regarded as a relic of an earlier age, while everyone preferred taking notes on tablets. I, however, remained devoted to the substance of printed books and continued writing class notes directly in my textbooks, even though carrying those blue "life-or-death romance" volumes to class sometimes felt like crossing the Pacific. For the science and engineering courses of my first year, as well as systematic anatomy, I still relied on loose-leaf notebooks and A4 paper before moving to OneNote. I used OneNote for a long time and loved its infinitely expandable canvas and sidebar design. I also began using Word and discovered that documents could contain bookmarks. With Word and OneNote, I completed many of my notes during my first and second years, including the organic chemistry and medical genetics notes that later circulated quite widely. This systematic approach to note-taking helped me earn a strong grade-point average and a National Scholarship. A GPA is ultimately only an admission ticket to an interview, and in my third year my own fell sharply under the pressure of intensive medical courses. At that time, however, this method gave me something to celebrate every day and fresh delight with every step forward.</p>
      <p>Only recently did I begin using Obsidian. At first, I saw the remarkably well-developed Obsidian notes maintained by a senior student in our group meetings and team documents, and finally decided to commit myself to trying it. The immediate reason I moved to Obsidian was that my Claude account had been suspended, forcing me to export my data. At that point, Obsidian became the obvious choice, and from there I became completely absorbed in it. I had already heard about Obsidian's powerful capabilities three years earlier, but its apparent complexity had always intimidated me. Once I began, however, I discovered that getting started was not difficult at all. Much of the time, Obsidian is simply a container: a place to store the knowledge I encounter and arrange it by category, including material captured from YouTube with a web-clipping plugin. Markdown syntax is not difficult to learn either. Before making Obsidian my home base, I spent a long time working in VS Code and used it to open and browse Markdown files. VS Code also has an exceptionally comprehensive extension marketplace, and at the time it allowed me to edit the websites I was building with great ease. Taking notes in Markdown within VS Code also laid the groundwork for a website I later created: the <a href="https://july0709.github.io/SMU-eight-year/" target="_blank" rel="noopener noreferrer">SMU Eight-Year Programme Knowledge Base</a>. After all, the richer the ingredients we prepare, the greater the variety of dishes we can make.</p>
      <p>Today, Obsidian has become the central home for my research knowledge. After all these years, the evolution of my tools reflects the changing realities around me. In the past, I organised knowledge because an examination ultimately had a defined scope. Now I organise knowledge while confronting questions without boundaries. Yet something seems never to have changed: when faced with a tangled bundle of thread, I sit down first and patiently work through it, strand by strand. Perhaps this is also the deeper meaning behind something we so often hear in research: you have to tell a good story.</p>
    `
  }

  ,{
    id: 6,
    title: "答博客作者问卷",
    category: "Life",
    date: "2026-10-15",
    author: "July",
    image: "assets/img/blog-covers/green-06.png",
    excerpt: "借由春山赋创刊，交上一份“答博客作者问卷”的答卷：关于写作的契机、创作的方式、失去动力的时刻，以及想去的远方。",
    content: `
      <p>年初的时候，我开始经营个人博客。最近因为一些网站和插件的开发，突然想做一个公众号留档，这样方便与各位朋友交流。同时想起来，博客更新了几篇内容，但却没有一个关于自己与博客的正式介绍。所以，借由<strong>春山赋</strong>创刊，同时回答“答博客作者问卷”。</p>
      <p>我了解这个问卷的时间晚于问卷的流行。那是在24年的时候，Dayu发起了《博客作者呀，我想采访你这 9 个问题！》。现在，我也想交上一份自己的答卷。</p>
      <blockquote>「为自己而写作」是绝大多数作者的自我形象定义。这个行业，有它自己的传统。<br>—— 李兆欣</blockquote>
      <h2>简单介绍下自己或者你的博客？</h2>
      <p><em>Be a Spring Tree, See Those Spring Mountains.</em></p>
      <p>去做春树，见那春山。</p>
      <p>做一棵树，先往下扎根，往上生长，不急不躁；然后登高，去见更远的山。年轻的时候多尝试，不只是为了积累生命体验，更是在与不同的人打交道的过程中，更好地认识自己。</p>
      <p>赋，是一种古老的文体——铺陈事物，抒写情志。<strong>为春山作赋，就是把我看见的、走过的、想到的，认认真真写下来。</strong></p>
      <p>我是一名临床医学八年制学生，我的博客和公众号以春山赋命名，书写八年生长的青春感受，归类为<strong>生长记</strong>。博客中也有一些“无用”之书的摘抄，姑且称为<strong>春山书房</strong>。</p>
      <p>博客和公众号不追热点，更新较为随意，只是一笔一笔描摹走过的风景。</p>
      <h2>什么契机让你开始写博客？</h2>
      <p>25年3月，我接到课题组的任务，需要搭建一个课题组网站。网站借助GitHub搭建，一开始fork了别人课题组的网站，由于我从来没接触过这方面的知识，而那又是一个AI智能体还没有腾飞的年代，什么工作流更是天方夜谭，我的状态是每天和GitHub的Copilot灵魂对话。小小的对话框映着我无知的双眼，但在这个过程中，我也学会了静态网站的托管。</p>
      <p>为了能够畅享Copilot的额度，以便更好地完成课题组布置的任务，我想办法在GitHub上进行学生认证，接触到了GitHub上的<strong>Developer package</strong>。这里面我找到了一个可以像编辑公众号那样通过拖拽来组织网页的工具。出于尝试，我决定通过建立个人网站来验证这一工具。</p>
      <p>最初是个人简历页，一开始只有简单的色块，那一个版本的网页早已被后续迭代覆盖，但我仍然记得一开始做出网页那种兴奋异常的心情。那一年的暑假，我在家休息的时候，偶然刷到了同校师兄做的博客网页（Davidの3号基底）。很是赞佩，留下了“浓浓的经济上行感”这样的评价。</p>
      <p>算是一个契机，我也想拥有这样一个<em>「更加接近真实的我」</em>的天地，这样能使个人主页的内容更加丰富，毕竟一开始建网页的时候，也有拿给一些长辈看，他们说网页的内容太少，没有很多让人探索和遐想的空间，可以去看看微软的主页寻找一下灵感，里面都是填满了各种作品的。同时，我算是一个比较热爱记录的人，一直同笔友写信，这个爱好保持了7年，先是手写信、后是邮件。<em>写信是浪漫的，浪漫在那段笔尖摩擦于纸面的时光，那一起走过的中考、高考的兵荒马乱，浪漫在天各一方的牵挂，深深感觉这好像一种现代化的侨批</em>；而写博客，我个人认为是一种生活经历的理性沉淀。</p>
      <p>于是，我就开始写博客了。或许，我会写很久。</p>
      <h2>你是如何完成创作的？</h2>
      <p>这里面的一些灵感大多来源于学习生活与科研生活。对于前者，学生身份已经在身上留存了十几年，自然有一番肺腑之言；而对于后者，处于科研的入门阶段，总是接触到一些新鲜的东西，容易迸发灵感。我把每一次创作当作是一个节点的见证，因为总是要在沉淀下来之后才能进行思维的流动。一般而言，我会选择在晴朗的下午，泡上下午茶开始写作；或者，在深夜，享受机械键盘的清脆。在等待来信与邮件的过程中，我也会整理一些想写的点，后面不知不觉组织成博客。</p>
      <p>我会写一些md，有的时候就只是打开记事本开始写，有时连会议纪要也是用记事本写的，电脑中存了无数个txt文件。</p>
      <h2>运营博客的过程中是否有失去过动力？如果有，是为什么恢复的？如果没有，请问您又是如何保持创作的激情？</h2>
      <p>目前我更新缓慢，所以压力不大，并且一开始博客只有我和几位好朋友知道和会看，后来才建立RSS订阅链接。这一个论题的论述可以参考《与其读别人的故事，不如写自己的故事》这一辩论赛，我总觉得如果失去动力，就好像焦虑的作者落入了他人即地狱的陷阱。</p>
      <blockquote>“有的时候，我需要去写自己的故事，是因为我的面前，没有我想要的故事。”</blockquote>
      <p>不管是博客，还是人生。</p>
      <h2>如何搭建博客，以及运营博客每年需要投入的资金？</h2>
      <p>搭建博客的过程前文已有所提及，由于我在GitHub上建立，所以省去了租服务器的费用。也算见证了历史，记得26年年初Claude可以生成网页，我开始尝试用CC辅助团队网页的建设，直到最终定稿。现在AI时代管理项目不再困难，但更考验架构的设想等能力。我这边成本可以近似于只有我的时间成本。</p>
      <h2>推荐 1 篇你博客中的文章，并推荐一个你喜欢读的博客，聊聊原因。</h2>
      <p>推荐《知识体系进化史：从应试到研究生活》这篇，因为它是我写的博文里比较长的一篇，也算是目前能拿得出手的一篇。</p>
      <p>喜欢读的博客还是前面提到的师兄的博客，因为和我的学习生活来得更近一些。</p>
      <h2>推荐 1 个近期喜欢的事物？</h2>
      <p>（例如书籍、电影、音乐、工具、软件。）</p>
      <p>埃里希·弗洛姆的《爱的艺术》是我最近读完的一本书，并且正在入坑《逃避自由》。不过对于心理学和社会学，我是很喜欢的。</p>
      <h2>想做还没有做的事，或想尝试还没有尝试的主题？</h2>
      <p>想再去一趟彩云之南，因为之前毕业的时候去云南是大夏天，玉龙雪山没有雪，所以没去。想要慢悠悠地在自然中浸润，虽然热门景点总是人挤人。</p>
      <h2>写到这里，闭上你的眼睛，深呼吸几分钟，或是出去溜达一圈，然后回来写任何你想写的东西。</h2>
      <p>在人体工学椅上伸了个懒腰，书写长文字带来的内啡肽快乐让我很是满足。好想拥有一个漫长的假期，再去读一读自己喜欢读的书，怀念26年寒假每天骑着自行车去实验室的日子，那时在学业和科研上都没有什么催促，可以自由阅读文献和喜欢看的书，是一个很成功的转型过渡期。</p>
      <p>春山有馥，落笔成赋。带着我的过去，在未来等你。</p>
    `,
    titleEn: "Answering the Blogger Questionnaire",
    excerptEn: "Taking the launch of Chunshan Fu as an occasion, here is my answer sheet for the \"Blogger Questionnaire\": on why I started writing, how I create, moments of lost motivation, and the journeys still ahead.",
    contentEn: `
      <p>Earlier this year, I began running my personal blog. Recently, with the development of some websites and plugins, I suddenly wanted to keep a WeChat official account as an archive, so that it would be easier to stay in touch with friends. At the same time, I realised that although the blog already had several posts, there was still no formal introduction to myself or the blog. So, taking the launch of <strong>Chunshan Fu</strong> as an occasion, I am also answering the "Blogger Questionnaire".</p>
      <p>I came across this questionnaire later than its wave of popularity. Back in 2024, Dayu launched "Dear Blogger, May I Interview You with These 9 Questions!" Now, I would like to hand in my own answer sheet.</p>
      <blockquote>"Writing for oneself" is how the vast majority of writers define themselves. This trade has its own tradition.<br>— Li Zhaoxin</blockquote>
      <h2>Could you briefly introduce yourself or your blog?</h2>
      <p><em>Be a Spring Tree, See Those Spring Mountains.</em></p>
      <p>Be a spring tree; go and see those spring mountains.</p>
      <p>To be a tree: first root downward and grow upward, unhurried and unperturbed; then climb higher, to see mountains farther away. Trying many things while young is not only about accumulating life experience — it is also, in the course of dealing with different people, about knowing yourself better.</p>
      <p>Fu is an ancient literary form — laying things out in detail and giving voice to feeling. <strong>To compose a fu for the spring mountains is to write down, carefully and earnestly, everything I have seen, walked through, and thought about.</strong></p>
      <p>I am an eight-year clinical medicine student. My blog and official account are named Chunshan Fu, recording the feelings of a youth spent growing over eight years — filed under <strong>Notes of Growth</strong>. The blog also carries excerpts from some "useless" books, which I tentatively call the <strong>Spring Mountain Study</strong>.</p>
      <p>Neither the blog nor the account chases trends; updates come at their own pace, simply sketching, stroke by stroke, the scenery I have passed through.</p>
      <h2>What prompted you to start blogging?</h2>
      <p>In March 2025, my research group assigned me the task of building a group website. The site was built on GitHub. At first I forked another group's website, and since I had never touched any of this before — and it was an era before AI agents had taken off, when workflows were pure fantasy — my daily state was holding soul-searching dialogues with GitHub Copilot. That little chat box reflected my ignorant eyes, but in the process I also learned how to host static websites.</p>
      <p>To make fuller use of my Copilot quota and better complete the group's assignment, I found a way to complete GitHub's student verification and came across the <strong>Developer Package</strong> on GitHub. In it I found a tool that lets you organise web pages by dragging and dropping, much like editing an official-account article. Out of curiosity, I decided to verify this tool by building a personal website.</p>
      <p>It began as a personal résumé page — at first just simple blocks of colour. That version has long since been overwritten by later iterations, but I still remember the thrill of making a webpage for the first time. That summer holiday, while resting at home, I happened upon a blog page made by a senior schoolmate from my university (David's Base No. 3). I admired it greatly and left a comment about its "strong sense of economic ascent".</p>
      <p>It counted as a spark: I too wanted a space <em>"closer to the real me"</em>, which would enrich my personal homepage. After all, when I first built the page I had shown it to some elders, who said it contained too little — not much room for exploration and imagination — and suggested I look at Microsoft's homepage for inspiration, filled as it was with all kinds of works. Besides, I am someone who loves recording: I have kept up letter-writing with pen pals for seven years, first by hand and later by email. <em>Letter-writing is romantic: romantic in the time of a pen nib scratching across paper, in the turmoil of the entrance exams we went through together, and in the longing across the miles — it has always felt to me like a kind of modern qiaopi.</em> Blogging, in my view, is a rational distillation of lived experience.</p>
      <p>And so I began to blog. Perhaps I will write for a very long time.</p>
      <h2>How do you go about creating?</h2>
      <p>Most of my inspiration comes from study life and research life. For the former, the identity of "student" has been on me for more than a decade, so naturally I have heartfelt things to say; for the latter, being at the entry stage of research, I constantly encounter fresh things that easily spark ideas. I treat every piece of writing as the witness of a node, because thoughts can only flow after things have settled. Generally, I choose a sunny afternoon, brew afternoon tea, and begin to write; or, deep at night, I enjoy the crisp sound of a mechanical keyboard. While waiting for letters and emails, I also jot down points I want to write about, which later, almost without my noticing, organise themselves into blog posts.</p>
      <p>I write in Markdown; sometimes I simply open Notepad and start writing. Some meeting minutes are written in Notepad too — my computer holds countless txt files.</p>
      <h2>Have you ever lost motivation while running the blog? If so, how did it return? If not, how do you keep your passion for creating?</h2>
      <p>For now I update slowly, so the pressure is low, and at the beginning only I and a few close friends knew of and read the blog; the RSS subscription link came later. On this question, one may refer to the debate "Rather than reading other people's stories, write your own" — I always feel that losing motivation is like an anxious writer falling into the trap of hell-is-other-people.</p>
      <blockquote>"Sometimes, I need to write my own story because the story I want is not in front of me."</blockquote>
      <p>This is true of the blog — and of life.</p>
      <h2>How is the blog built, and how much does it cost to run each year?</h2>
      <p>The building process has been touched on above. Since the blog is built on GitHub, I saved the cost of renting a server. I also witnessed a bit of history: I remember that in early 2026 Claude could generate webpages, and I began trying to use CC to assist the construction of the team's website until the final draft. Managing projects is no longer difficult in the AI era, but it tests abilities such as architectural vision all the more. On my side, the cost is nearly just my time.</p>
      <h2>Recommend one post from your blog, and one blog you enjoy reading — and tell us why.</h2>
      <p>I recommend "The Evolution of My Knowledge System: From Exam Preparation to Research Life", because it is among the longer posts I have written, and also the most presentable one so far.</p>
      <p>The blog I enjoy reading is still the senior schoolmate's blog mentioned above, because it sits closer to my own study life.</p>
      <h2>Recommend one thing you have liked recently?</h2>
      <p>(For example: a book, a film, music, a tool, a piece of software.)</p>
      <p>Erich Fromm's <em>The Art of Loving</em> is a book I finished recently, and I am now getting into <em>Escape from Freedom</em>. Psychology and sociology, though, are things I have always loved.</p>
      <h2>Something you want to do but haven't, or a theme you want to try but haven't yet?</h2>
      <p>I want to visit the colourful south of the clouds again — Yunnan. When I went there upon graduation it was high summer; Jade Dragon Snow Mountain had no snow, so I did not go up. I want to soak slowly in nature, even though the famous sights are always crowded.</p>
      <h2>Having written this far, close your eyes, breathe deeply for a few minutes, or take a stroll outside — then come back and write whatever you want.</h2>
      <p>I stretched in my ergonomic chair; the endorphin joy of writing long-form text left me deeply content. How I long for a long holiday, to reread the books I love. I miss the winter holiday of 2026, when I rode my bicycle to the lab every day — no pressure in coursework or research, free to read papers and the books I liked. It was a very successful transition period.</p>
      <p>The spring mountains are fragrant; the pen falls, and a fu is formed. Carrying my past with me, I will wait for you in the future.</p>
    `
  }



  ,{
    id: 7,
    title: "余夏，余下",
    titleEn: "It's Autumn Now — You've Put On Your Coat, Haven't You?",
    category: "Life",
    date: "2026-10-17",
    author: "July",
    image: "assets/img/blog-covers/green-07.png",
    excerpt: "人生如茶，茶水呈上又倒尽，好在你是我握紧的、为数不多的、仍留身旁的那一盏……",
    excerptEn: "Life is like tea — poured and emptied, cup after cup. Lucky for me, you are one of the few cups I still hold in my hands...",
    content: `
      <p>现在是秋日，你已经披上大衣了吧。但，南国却如余下的盛夏，叫人忍不住去细数一路走来，剩下了什么。</p>
      <p>我们有好久没见了，自那个盛夏。但是好在走过你我兵荒马乱的高考，即使是北京到广东的距离，也没能将我们打散。人生如茶，茶水呈上又倒尽——<strong>好在你是我握紧的、为数不多的，仍留身旁的那一盏。</strong></p>
      <p>你比我大一届，本来应该是很少交集的。认识你，最先是文学社交谈的沉静模样，知道你学习很好；后来是操场纵情飞奔的洒脱与自律，又知道你体育不错——我将你一直视为自己的一个榜样。</p>
      <p>是一张偶然的新年祝福明信片，将我们两个连在了一起。虽说你当时写卡片只是因为社团任务，但我从你的文字中感受到你的贴心暖心，再度渴望靠近你。于是我不断努力，让我的名字在光荣榜上不断靠前，以你为榜样地去学习。</p>
      <p>许是缘分，后来不经意地在操场多次相逢，我们约定成为了跑友——每天下午放学，在操场上跑上四圈。我为能和优秀的你成为朋友而时常欣喜万分。无数次操场上一同奔跑，夕阳拉长你我身影，我感受到了相伴的快乐。和你一同挂着运动留下的汗水，从操场走到食堂，在饭菜氤氲中扯着关乎高考与人生的话题，或者谈一些小确幸，让满嘴流油遇上满脸笑容——如今看来好似是一种青春的定格，定格两个个体的相识相知，两段青春的单纯无忧。</p>
      <p>最后一次相见是在去年六月。是盛夏。我提着相机去找你拍照。你要高考了，我们也要分别了。你的宿舍在最顶层，刚好可以看到黛青与酡红交织的霞光。</p>
      <p>我说我给你准备了一首歌，陈奕迅的《十年》——因为我们虽说相伴没有十年，聊天的许多深度却胜似十年。唱到了"也不过是分手的时候"，我想故意省略"分手"两个字，为了淡化离别；却被你提醒，少唱了"分手"不完整。那时候莫名的哽咽。是的，这个分手，是毕业季注定的分别，我无奈地唱下去。孤零零的云望着我，寂静的教学楼望着我，凉风去吻我青涩的喉，你投来半是沉醉的眸。天色暗了暗，一曲终了，你我只能用不能逗留的怀抱，来做一些告别。</p>
      <p>那时我祝愿你能事事顺心，也期待在龙虎榜上看到你的名字。后来，也在夏天的余温中，见证了我的期待成为一种现实——你去了北大，读你喜欢的生物。</p>
      <p>分隔两地，偶尔书信往来，多的是信息传递。你时常发信息鼓励我，鼓励我继续坚持我爱的文学，支持我参加征文比赛。你通过邮寄照片，为我送来燕园的花开、未名湖的荡漾——<strong>在高三那段有些黑暗的路中，你是我握得住的光亮。</strong></p>
      <p>我曾说过，你去哪所大学，我便去哪所大学。并暗暗地努力着。</p>
      <p>但是我食言了。也可能，我的确就没有进入北大的能力。高考，并没能让我们在燕园重逢。</p>
      <p>你说这样也好。你在给我的来信中告诉我：你虽说希望和我一同在燕园共享荣光，但要我知道，适合我的，是更重要的道理——所以让彼此都释怀。你得知了我高考路上的种种挫折，却留下一句"不再同我一一复盘"，叫我将烦心的往事抛向九霄云外，开启一段崭新的人生。</p>
      <p>是的，这是一段崭新的人生。崭新的十八岁，崭新的学习生活。我没有追逐文学的光影，而是选择了医学的漫长。你说，只要我选择我所热爱的，你都会支持我。而这段崭新的人生中有你——一个从旧时光大浪淘沙中余下的人。我十分幸运。</p>
      <p>我在余夏中细数余下。我依然惦念着去年夏天的余温，也妄想在记忆中抓住更多其他的余下的人的痕迹。可是时光从掌心划过，穿出去了，只剩下我在默然。</p>
      <p>前不久回到母校，夏天的余温仍在，夕阳铺满了橙红色的橡胶跑道，遍地流金。两个年岁相仿的女孩子在操场上挥汗如雨，笑靥如花。那阳光拉长的身影融进流光，宛如水墨画。跑累了，她们走在绵长的画里，纵情地唱起歌来。</p>
      <p>当然，那不是我们。</p>
      <p><strong>但是，为什么不是我们呢？</strong></p>
      <p>那时我静静地想着。直到手机里划过你发来的照片——又是燕园花开。我举起相机，拍下那两个女孩在操场漫步的照片，点击，发送。</p>
      <p>可能是心意相通，你随即发来：</p>
      <blockquote>很怀念旧时光，不过，未来更漫长。</blockquote>
      <p>那时我想：这一次，也许我抓住了余夏。</p>
    `,
    contentEn: `
      <p>It is autumn now — you've put on your coat, haven't you? But here in the South it still feels like the remainder of summer, and I can't help counting what, along the way, remains.</p>
      <p>We haven't seen each other for a long time, not since that midsummer. But having survived the chaos of the gaokao together, even the distance from Beijing to Guangdong failed to scatter us. Life is like tea — the cup is served, then emptied. <strong>Lucky for me, you are one of the few cups I still hold tightly in my hands.</strong></p>
      <p>You were one year ahead of me, so our paths should barely have crossed. I first knew you as the quiet one at the literature society, and learned you were a top student; then I saw you flying around the track, free-spirited and disciplined, and learned you were good at sports too — all along, I looked up to you as a role model.</p>
      <p>It was a New Year's postcard, written almost by accident, that tied the two of us together. You wrote it only because the club assigned the task, but I felt the warmth in your words and longed to know you better. So I kept working harder, pushing my name up the honor roll, studying with you as my benchmark.</p>
      <p>Fate, perhaps: we kept running into each other on the track, and we made a pact to become running partners — four laps every afternoon after class. I was quietly overjoyed to call someone as brilliant as you my friend. Lap after lap, the setting sun stretched our shadows, and I felt the happiness of companionship. Still sweaty, we'd walk from the track to the canteen, talking over steaming dishes about the gaokao and about life, or about small happinesses, greasy mouths meeting beaming faces — looking back, it feels like a frame of youth frozen in time: two people getting to know each other, two youths, simple and unburdened.</p>
      <p>The last time we met was last June. High summer. I carried my camera to take photos of you. You were about to sit the gaokao, and we were about to part. Your dormitory was on the top floor, with a perfect view of the dusk sky woven in indigo and crimson.</p>
      <p>I told you I had prepared a song — Eason Chan's "Ten Years" — because although we hadn't known each other ten years, the depth of our conversations felt like more than ten. When the line "it's just the time to part" came, I deliberately skipped the word "part," to soften the goodbye. You noticed, and reminded me that without "part" the song wasn't complete. My throat tightened for no reason. Yes — this parting was the farewell graduation had ordained, and I could only sing on, resigned. The lonely clouds watched me; the silent teaching building watched me; the cool breeze kissed my young throat; you turned to me with eyes half lost in the music. The sky darkened. The song ended. All we could do was say goodbye in an embrace that was not allowed to linger.</p>
      <p>Back then I wished you everything you hoped for, and looked forward to seeing your name on the honor board. Later, in the lingering warmth of that summer, I watched my hope become real — you went to Peking University, to study the biology you love.</p>
      <p>Separated by distance, we wrote letters occasionally; mostly we sent messages. You often encouraged me — to keep holding onto the literature I love, to enter writing competitions. You mailed me photographs: flowers blooming in Yanyuan, ripples on Weiming Lake. <strong>On that somewhat dark road of my final year, you were the light I could actually hold.</strong></p>
      <p>I once told you: whichever university you go to, that is where I will go. And I quietly worked toward it.</p>
      <p>But I broke my word. Or perhaps I simply never had what it takes to enter Peking University. The gaokao did not reunite us at Yanyuan.</p>
      <p>You said it was just as well. In your letter you told me: although you had hoped we could share the glory at Yanyuan together, you wanted me to understand that what suits me matters more — so let us both let go. You learned of all my setbacks along the gaokao road, yet left only one line: "I won't go over them with you one by one" — telling me to throw the troubling past beyond the clouds and begin a brand-new life.</p>
      <p>Yes. This is a brand-new life. A brand-new eighteen, brand-new days of study. I did not chase the light and shadow of literature; I chose the long road of medicine instead. You said that as long as I choose what I love, you will support me. And in this brand-new life there is you — someone who survived the sifting tides of old times and remained. I am so fortunate.</p>
      <p>In the remainder of summer, I count what remains. I still miss the warmth of last summer, and I vainly try to catch more traces of the other people who remain in my memory. But time slips through my palms and escapes, leaving me standing silent.</p>
      <p>Not long ago I returned to my old school. Summer's lingering warmth was still there; the setting sun spread across the orange-red rubber track, gold flowing everywhere. Two girls of about the same age were running, drenched in sweat, smiling brightly. Their shadows, stretched long by the sunlight, melted into the streaming light like an ink painting. Tired from running, they walked on inside the long scroll of the painting, singing freely as they went.</p>
      <p>Of course, that was not us.</p>
      <p><strong>But — why was it not us?</strong></p>
      <p>I stood there wondering quietly. Then a photo from you slid across my phone screen — Yanyuan in bloom again. I raised my camera, captured the two girls strolling on the track, tapped, and sent it.</p>
      <p>Perhaps hearts really do rhyme, because you replied almost at once:</p>
      <blockquote>I miss the old days too. But the future is longer.</blockquote>
      <p>And I thought: this time, perhaps I have caught the remainder of summer.</p>
    `
  }



  ,{
    id: 8,
    title: "以周为单位的倒计时",
    titleEn: "A Countdown Measured in Weeks",
    category: "Life",
    date: "2026-12-08",
    author: "July",
    image: "assets/img/blog-covers/green-08-web.jpg",
    excerpt: "最近有一种很奇怪的感受，觉得自己的生命好像正在以周为单位进行倒计时。八年很快，而我已经走到了第四年……",
    excerptEn: "Lately I've been having a strange feeling — as if my life were counting down, week by week. Eight years pass quickly, and I have already reached the fourth...",
    content: `
      <h2>（一）</h2>
      <p>最近有一种很奇怪的感受，觉得自己的生命好像正在以周为单位进行倒计时。</p>
      <p>每周一是固定的组会，每隔两周还有一次文献汇报会。虽然文献汇报并不是每次都需要我汇报，但还是需要去参与和聆听。这样一来，周一便逐渐成为了我生活中一个非常明确的时间分界点。</p>
      <p>每过完一个周一，就意味着新一轮科研任务的开始。还没来得及回顾上一周究竟做了些什么，下一周便又接踵而至。</p>
      <p>周而复始，日子就这样一周一周地过去了。</p>
      <p>而我现在已经是八年制的第四年。</p>
      <p>进入十二月，期末考试也逐渐迫近。回顾这个学期，课内的知识其实并没有学多少。并不是完全不想学，只是科研已经占据了生活中相当大的一部分时间。每周要准备组会，平时还要做数据分析、读文献、推进课题。等到期末临近，才发现又有大量的课程知识需要从头补起。</p>
      <p>有时候觉得，想要同时兼顾科研与医学课程，确实是一件很困难的事情。</p>
      <p>如果想要在科研上有所建树，必然需要投入大量时间。但与此同时，八年制的课程并不会因为我们做科研而减少。</p>
      <p>或许真的有人能够同时兼顾两者，只是我很早就明确了一点：我不愿意以长期牺牲睡眠作为代价。</p>
      <p>我见过身边非常优秀的前辈，从本科开始便习惯于熬夜，到了研究生阶段，更是经常每天只睡四五个小时。长期高强度的投入，让她积累了许多我目前尚且难以企及的科研成果。</p>
      <p>我很欣赏她的能力，也希望自己有一天能够达到这样的高度。但我知道，自己不可能复制她的生活方式。</p>
      <p>在我看来，睡眠是非常重要的事情。只有保证足够的休息，我才能维持相对稳定的情绪，才能以良好的状态面对科研、学习，以及生活中那些复杂的人际关系。</p>
      <p>毕竟，如果未来真的希望长期从事医学与科学研究，我还有很长的路要走。只是，选择不牺牲睡眠，也就意味着必须接受时间有限的现实。最近的压力，大概也是这样一点一点积累起来的。</p>
      <p>所以又回到一个问题：到底要用什么样的态度，去面对漫长的纵向的人生？</p>
      <h2>（二）</h2>
      <p>不过，尽管科研和课业已经占据了生活中大部分时间，我还是尽可能去参加临床见习。</p>
      <p>因为我逐渐发现，见习确实能够让我学到一些课堂上很难真正体会到的东西。</p>
      <p>前段时间去精神心理科见习，给我留下了很深的印象。</p>
      <p>那是我第一次亲眼看见一个人在自己面前情绪崩溃。</p>
      <p>当时有一位患者，希望前往另一家精神专科医院接受治疗。但她的父母对精神疾病有着很深的忌讳，并不愿意让她去。</p>
      <p>后来才知道，她希望前往那家医院，还有一个很重要的原因，就是想要离开自己的母亲。</p>
      <p>她不想再和母亲生活在同一个屋檐下，也不想继续承受那种被掌控的感觉。</p>
      <p>我当时觉得很难过。</p>
      <p>以前也听过</p>
      <blockquote>「每一个问题孩子背后，都有一个问题家长」</blockquote>
      <p>这样的说法。虽然现在觉得，这句话未免有些绝对，精神心理疾病也不能简单归咎于父母，但那次见习确实让我第一次如此直观地感受到，家庭环境对于一个人的影响可以有多么深刻。</p>
      <p>后来，我和带教老师讨论到了个人成长与自我意识觉醒的问题。</p>
      <p>我说，我觉得年轻人还是需要一点个人空间的。</p>
      <p>老师问我，所谓个人空间，是指什么？</p>
      <p>我想了想，说大概就是希望父母不要再管太多事情，自己的事情能够自己处理，自己作出决定，也自己承担后果。</p>
      <p>老师又问我，我是什么时候开始有这种自我意识的。</p>
      <p>我说，可能很早吧，大概初高中时期就已经开始了。</p>
      <p>当时旁边有一位同学说：</p>
      <blockquote>「现在我们都是成年人了，只要确保自己的大方向是对的就可以了。」</blockquote>
      <p>不知道为什么，这句话让我非常触动。</p>
      <p>随着年龄增长，很多事情已经不再有一个明确的标准答案。我们终究需要自己决定，究竟想成为什么样的人，想过怎样的生活，又愿意为了自己的选择付出什么。现在回想起来：</p>
      <p>所谓自我意识的觉醒，或许就是逐渐认识到，自己的人生需要由自己来负责。</p>
      <h2>（三）</h2>
      <p>后来去神经内科和神经外科见习，又有了另外一些感受。</p>
      <p>其实我一直有一个困惑。</p>
      <p>因为自己未来更倾向于从事皮肤科、整形外科相关的临床与科研工作，所以有时候会觉得，现在学习的神经内科、神经外科知识，距离未来真正要从事的专业实在有些遥远。</p>
      <p>尤其是在见习过程中，看着老师进行各种临床操作，心里不免会想，自己究竟什么时候才能真正掌握这些技能呢？</p>
      <p>我把这样的疑惑告诉了神经外科的带教老师。</p>
      <p>老师说，我们现在仍然处于打基础的阶段，真正的临床技能，要等到后面轮转、规培以及专科训练的时候，才能逐渐学会。</p>
      <p>就算现在让我们直接去轮转，也是什么都不会，顶多帮忙拉拉钩、扶一下视野，从最简单的事情开始做起。</p>
      <p>听完以后，我觉得也确实如此。</p>
      <p>而神经内科的老师，则从另一个角度回答了我的疑惑。</p>
      <p>她告诉我，现在学习的这些神经系统知识，对未来从事皮肤科、整形外科同样有意义。</p>
      <p>比如医疗美容中经常会使用肉毒毒素，虽然规范操作下严重不良反应并不常见，但医生仍然需要了解相关的神经系统表现，知道如何识别可能发生的肉毒中毒等问题。</p>
      <p>她说，这些知识不能等到真正遇见病人的时候才开始学习。现在至少要有一个基本的认识，留下一个印象。等到未来在临床上遇见相关问题，才知道应该往哪个方向思考。</p>
      <p>当时我觉得很有道理，但还是笑着告诉老师，其实俺还是愿意学的。</p>
      <p>她也笑起来，说：「哈哈，跟你说了一堆，把你说教了一通。」</p>
      <p>我也跟着笑了。</p>
      <p>我的心里逐渐有了更为明确的答案，愿意在忙碌之余努力兼顾课内，为了也不止为了泰山压顶般的期末考试。</p>
      <h2>（四）</h2>
      <p>除此之外，在神经外科见习时，老师还和我们聊到了八年制学生的发展。</p>
      <p>他认识许多非常优秀的实习生师兄师姐，谈起他们时，也不免流露出欣赏。</p>
      <p>其中有一位青年医师协会的师兄，尤其让他印象深刻。</p>
      <p>他说，那位师兄无论是相貌、家庭背景，还是待人接物的方式，都给他留下了非常好的印象。她很少见到各方面条件都如此出色的八年制学生。师兄后来去了芝加哥做博后。</p>
      <p>我当时听着，也觉得很有意思。</p>
      <p>其实八年制里确实有不少非常优秀的师兄师姐。他们有的人很早便取得了不错的科研成果，有的人在临床和学生工作中都表现得相当突出，还有的人似乎无论做什么事情，都能够处理得游刃有余。</p>
      <p>但我一直有一个疑惑。</p>
      <p>我们往往只能看到这些人最终取得了什么成果，却很难知道，他们究竟是怎样一步一步成长起来的。</p>
      <p>于是我问老师：</p>
      <blockquote>「其实我们八年制有很多非常优秀的师兄师姐，他们都取得了相当不错的成果。但是我们很难知道他们的成长路径究竟是什么样子的。就算知道了，好像也未必能够复制。」</blockquote>
      <p>老师听完以后告诉我：</p>
      <blockquote>「能够做到非常优秀的八年制，一定是目标非常明确的。」</blockquote>
      <p>这句话让我想了很久。</p>
      <p>因为我逐渐发现，一个人的成长其实受到很多因素的影响。</p>
      <p>有些人很早就找到了自己感兴趣的方向，有些人拥有很好的家庭环境和成长资源，也有些人能够在合适的阶段遇到愿意培养自己的老师和前辈。</p>
      <p>当然，其中也离不开个人的努力。</p>
      <p>只是，每个人所处的环境、遇到的机会，以及自身的性格和能力都不完全一样。即使知道一个优秀的人曾经做过什么，也不意味着照着他的道路走，就能够获得同样的结果。</p>
      <p>而且，我们看到的往往是已经取得成果的人。那些同样付出了许多努力、最终却没有达到预期的人，反而很少被提起。</p>
      <p>所以我有时觉得，想要从别人的成长经历中寻找一套完全适用于自己的方法，可能本身就不太现实。</p>
      <p>但老师所说的目标明确，又确实让我有所触动。</p>
      <p>因为一个人只有知道自己大致想往哪里走，才有可能在漫长的学习过程中，逐渐积累与这个方向有关的知识和能力。</p>
      <p>此前在神经外科见习时，老师还谈到过另一个有些尖锐的观点。</p>
      <p>他说，八年制入学时，大家都是高考成绩非常优秀的学生。但经过八年的学习，最后能够一直保持当初那种优势的，可能只有三分之一左右。剩下的人，有些可能逐渐失去目标，甚至最终的发展还不如当年成绩远不如自己的同学。</p>
      <p>虽然不认为人的发展能够简单地用入学成绩或者某个比例来判断，但这个提醒仍然让我有所触动。</p>
      <p>高考成绩终究只是过去某个阶段的结果，并不意味着未来八年都能够沿着原来的轨迹前进。</p>
      <p>八年确实是一段很长、又很短的时间。</p>
      <p>而我现在已经走到了第四年。</p>
      <p>有时候回头看，觉得自己似乎一直在忙碌，却又很难说清楚，这些年的积累究竟会在未来产生怎样的结果。</p>
      <p>我又想起神经内科见习那天的一个触动吧。</p>
      <p>其实那天上午因为睡过头，错过了原定的见习，下午才过去。本来心里还有些忐忑，但老师并没有责怪我，反而非常耐心地给我们带教。</p>
      <p>她是一位让我很有好感的老师。</p>
      <p>讲解知识的时候很认真，也很愿意启发我们思考。有时候我提出一些比较幼稚的问题，她也会耐心地回答。</p>
      <p>见习结束的时候，她也和我们聊起了未来的职业规划。</p>
      <p>她说，你们一定要尽早想清楚自己以后究竟想做什么，因为八年其实过得很快。</p>
      <p>有些人可能浑浑噩噩就过去了，甚至等到真正进入临床轮转以后，才发现自己其实并不想成为一名医生。</p>
      <p>那天，老师还向我们坦露了她自己的一些想法。</p>
      <p>她说，医生的收入有时候与工作的强度并不成正比。</p>
      <p>选择了神经内科之后，临床工作非常繁重，每天都忙得不可开交，但最后得到的经济回报，却未必能够获得家人的理解。</p>
      <p>有时候家人还会觉得，为什么每天累死累活，最后却只挣了这么一点钱。</p>
      <p>我当时听着，心里有一点难过。</p>
      <p>因为在我们这些医学生眼中，她已经是一位非常优秀的医生了。</p>
      <p>她有着丰富的临床经验，也有许多患者慕名而来。见习的过程中，我能够感受到她对于专业知识的熟悉，以及对待患者和学生的认真。</p>
      <p>我觉得，能够成为这样一位受到患者信任的医生，本身就是一件非常有成就感的事情。</p>
      <p>于是，我忍不住和她说：</p>
      <blockquote>「老师，如果我是您的女儿，我一定会为有您这样的妈妈而感到非常骄傲。」</blockquote>
      <p>我说，我觉得能够从事神经内科，帮助那么多患者，是一件非常有意义的事情。</p>
      <p>说这些话的时候，我轻轻把手搭在了她的肩上。用炯炯有神的眼睛望着她，你看，大家都慕名而来呀。</p>
      <p>她转过头来，笑着拉住了我的手。</p>
      <p>现在回想起来，还是觉得那是一个很温暖的瞬间。</p>
      <p>后来，老师又和我们说，每个人都有每个人的志向。</p>
      <p>有的人想要从事临床，有的人想要做科研，也有人在经过轮转之后，发现自己最终想走的是另一条道路。</p>
      <p>这些其实都没有什么问题。</p>
      <p>重要的是，应该尽早想清楚自己究竟想做什么，然后让自己的努力围绕着这个目标展开。</p>
      <p>我想，这句话我会记得很久。</p>
      <h2>（五）</h2>
      <p>回过头来，十二月已经到了，2026年也快要结束了。每个星期都有需要完成的任务，每过一个周一，就意味着又过去了七天。有时候甚至会觉得，自己这一年仿佛一直在忙碌，却又很难说清楚，究竟留下了多少真正属于自己的东西。这也是为什么，最近我会产生那种生命正在以周为单位倒计时的感受。</p>
      <p>究竟是一年活了365天，还是把一天活了365遍？</p>
      <p>但好像又有一种“人生不过为了那几个瞬间”的感觉。</p>
      <p>那些坐在病房里听患者讲述自己经历的时刻，那些和带教老师讨论个人成长、职业规划的时刻，似乎印证着一种“无用之用”。</p>
      <p>只是希望，很多年以后再回头看这段时光，我所记得的不只是那些周而复始的任务，还有自己曾经在病房里看见的眼泪，老师们说过的话，以及那只轻轻拉住我的手。</p>
      <p>八年很快。</p>
      <p>而我已经走到了第四年。</p>
      <p>好像还有很长的路要走，又好像时间真的没有想象中那么多了。</p>
    `,
    contentEn: `
      <h2>I</h2>
      <p>Lately I've been having a strange feeling — as if my life were counting down, week by week.</p>
      <p>Every Monday there is a fixed group meeting, and every other week a journal club as well. I'm not the one presenting every time, but I still need to be there, to take part and to listen. Little by little, Monday has become a very clear dividing line in my life.</p>
      <p>Each time a Monday goes by, it means a new round of research tasks has begun. Before I've even had the chance to look back at what I did the week before, the next week is already at the door.</p>
      <p>And so it goes, round and round — the days passing one week after another.</p>
      <p>And I am already in the fourth year of the eight-year programme.</p>
      <p>December has arrived, and the final exams are drawing nearer. Looking back over this semester, I haven't really learned much of the course material. It isn't that I have no desire to study — it's just that research has taken up a considerable share of my life. There are group meetings to prepare for every week, and in between I still have to do data analysis, read papers, and push my projects forward. Only now, with the exams closing in, have I realised how much course material I need to make up from scratch.</p>
      <p>Sometimes I feel that trying to keep up with research and medical coursework at the same time really is very difficult.</p>
      <p>If you want to achieve anything in research, you inevitably have to put in a great deal of time. But at the same time, the eight-year programme's courses don't get any fewer just because we're doing research.</p>
      <p>Perhaps there really are people who can manage both. But I settled one thing for myself early on: I am not willing to pay for it by sacrificing sleep over the long term.</p>
      <p>I've seen an outstanding senior around me who got used to staying up late from her undergraduate days onward; by graduate school she was often sleeping only four or five hours a night. That long, high-intensity effort has won her a body of research achievements that, for now, I can barely hope to match.</p>
      <p>I admire her ability, and I hope that one day I can reach that same height. But I know I can't copy the way she lives.</p>
      <p>The way I see it, sleep matters enormously. Only with enough rest can I keep my mood relatively stable, and face research, study, and all the complicated relationships in life in a good state.</p>
      <p>After all, if I really do want to spend my life practising medicine and doing research, I still have a very long way to go. But choosing not to sacrifice sleep also means accepting the reality that my time is limited. The pressure I've been feeling lately has probably built up in just this way, little by little.</p>
      <p>So it comes back to a question: what attitude should one take towards a long, vertical life?</p>
      <h2>II</h2>
      <p>Even so, while research and coursework already take up most of my life, I still try, as far as I can, to attend clinical clerkships.</p>
      <p>Because I've gradually discovered that clerkships really do teach me things that are hard to truly grasp in a classroom.</p>
      <p>Some time ago, a clerkship in the department of psychiatry and psychology left a deep impression on me.</p>
      <p>It was the first time I had seen someone break down emotionally right in front of me.</p>
      <p>There was a patient who wanted to go to another specialist psychiatric hospital for treatment. But her parents had a deep taboo about mental illness and refused to let her go.</p>
      <p>Only later did I learn that there was another, very important reason she wanted to go to that hospital: she wanted to get away from her mother.</p>
      <p>She no longer wanted to live under the same roof as her mother, or to go on enduring that feeling of being controlled.</p>
      <p>I felt very sad at the time.</p>
      <p>I had heard it said before:</p>
      <blockquote>"Behind every problem child, there is a problem parent."</blockquote>
      <p>That is how the saying goes. Although I now think it is rather too absolute — psychiatric illness can't simply be blamed on parents — that clerkship really did give me my first direct glimpse of just how deep an influence the family environment can have on a person.</p>
      <p>Later, I talked with the attending physician about personal growth and the awakening of self-awareness.</p>
      <p>I said that I thought young people still need a little personal space.</p>
      <p>She asked me: what do you mean by personal space?</p>
      <p>I thought about it, and said that it was roughly a wish for my parents to stop managing so many things for me — to handle my own affairs myself, make my own decisions, and bear the consequences myself.</p>
      <p>She asked again: when did I first become aware of myself in this way?</p>
      <p>I said probably quite early — that it had already begun around middle school or high school.</p>
      <p>A classmate nearby then said:</p>
      <blockquote>"We're adults now. All we need is to make sure our general direction is right."</blockquote>
      <p>I don't know why, but that sentence moved me deeply.</p>
      <p>As we grow older, many things no longer come with a clear standard answer. In the end, we each have to decide for ourselves what kind of person we want to become, what kind of life we want to live, and what we are willing to pay for the choices we make. Looking back on it now:</p>
      <p>The awakening of self-awareness is, perhaps, gradually coming to understand that one's own life is one's own responsibility.</p>
      <h2>III</h2>
      <p>Later, I did clerkships in neurology and neurosurgery, and came away with some different feelings.</p>
      <p>In fact, I've long had a doubt.</p>
      <p>Since I lean towards a future in clinical and research work related to dermatology and plastic surgery, I sometimes feel that what I'm studying now in neurology and neurosurgery is really rather far from the specialty I'll actually end up practising.</p>
      <p>Especially during the clerkship, watching the teachers carry out all kinds of clinical procedures, I couldn't help wondering: when will I ever truly master these skills?</p>
      <p>I shared this doubt with the neurosurgery attending.</p>
      <p>He said that we are still at the stage of laying foundations; real clinical skills are learned gradually later, during rotations, residency training, and specialist training.</p>
      <p>Even if we were sent to rotate right now, we wouldn't know how to do anything — at most we could help hold retractors and steady the view of the operating field, starting from the simplest things.</p>
      <p>Hearing that, I thought it was indeed true.</p>
      <p>The neurology teacher, for her part, answered my doubt from another angle.</p>
      <p>She told me that the neurological knowledge we're learning now is just as meaningful for a future in dermatology and plastic surgery.</p>
      <p>Botulinum toxin, for instance, is used all the time in medical aesthetics. Serious adverse reactions aren't common when it's done properly, but a doctor still needs to understand the related neurological presentations, and to know how to recognise things like possible botulism.</p>
      <p>She said that this knowledge can't wait to be learned until you actually meet such a patient. For now, you need at least a basic understanding, an impression left in your mind, so that when you encounter a related problem in the clinic in the future, you know which direction to think in.</p>
      <p>I thought that made a lot of sense, but I still told her with a smile that honestly, yours truly was quite willing to learn it.</p>
      <p>She laughed too, and said: "Haha — I've given you a whole lecture and lectured you."</p>
      <p>I laughed along with her.</p>
      <p>In my heart, the answer was gradually becoming clearer: I was willing to work hard at the coursework in the gaps between everything else — for the sake of the final exams bearing down like Mount Tai, and for more than just their sake.</p>
      <h2>IV</h2>
      <p>Besides that, during the neurosurgery clerkship, the teacher also chatted with us about how eight-year programme students develop.</p>
      <p>He knows many outstanding seniors who came through as interns, and when he talked about them, his admiration showed.</p>
      <p>One senior, a member of the Young Physicians' Association, made a particularly deep impression on him.</p>
      <p>He said that this senior — his looks, his family background, the way he treated people — all left a very good impression on him. She had rarely seen an eight-year programme student so outstanding in every respect. The senior later went to Chicago for a postdoc.</p>
      <p>Listening, I found it interesting too.</p>
      <p>There really are quite a few outstanding seniors in the eight-year programme. Some achieved impressive research results very early; some stand out in both clinical work and student affairs; and some seem to handle whatever they do with effortless ease.</p>
      <p>But I've always had a doubt.</p>
      <p>We usually only see what these people ended up achieving; it's hard to know how, step by step, they actually grew.</p>
      <p>So I asked the teacher:</p>
      <blockquote>"There really are a lot of outstanding seniors in our eight-year programme, and they've all achieved very good results. But it's hard for us to know what their path of growth actually looked like. And even if we knew, it seems we might not be able to copy it."</blockquote>
      <p>The teacher listened, then told me:</p>
      <blockquote>"An eight-year programme student who manages to be truly outstanding must be someone with a very clear goal."</blockquote>
      <p>That sentence kept me thinking for a long time.</p>
      <p>Because I've gradually come to see that a person's growth is shaped by many factors.</p>
      <p>Some people find the direction that interests them very early; some have a wonderful family environment and resources to grow with; and some, at the right stage, meet teachers and seniors willing to nurture them.</p>
      <p>And of course, none of it happens without personal effort.</p>
      <p>It's just that everyone's environment, opportunities, personality, and abilities are different. Knowing what an outstanding person once did doesn't mean that following the same road will get you the same result.</p>
      <p>What's more, we usually only see the people who achieved something. Those who worked just as hard but in the end fell short of what they'd hoped for are rarely talked about.</p>
      <p>So sometimes I think that looking to other people's growth stories for a method that fits oneself completely is probably unrealistic to begin with.</p>
      <p>But what the teacher said about having a clear goal really did touch me.</p>
      <p>Because only if you know roughly where you want to go is it possible, over the long course of learning, to gradually build up the knowledge and abilities related to that direction.</p>
      <p>Earlier in the neurosurgery clerkship, the teacher had made another rather sharp point.</p>
      <p>He said that when the eight-year programme's students enrol, all of them have excellent gaokao scores. But after eight years of study, perhaps only about a third still hold the advantage they had at the start. Of the rest, some may gradually lose their goal, and some may end up developing less well than classmates whose grades were once far behind theirs.</p>
      <p>I don't think a person's development can be judged simply by their entrance-exam score or by some proportion, but the warning still struck a chord with me.</p>
      <p>A gaokao score is, in the end, only the result of one past stage; it doesn't mean the next eight years will follow the same trajectory.</p>
      <p>Eight years really is a very long time, and a very short one.</p>
      <p>And I have already reached the fourth.</p>
      <p>Sometimes when I look back, I feel as if I've been busy the whole time, yet I can hardly say what these years of accumulation will amount to in the future.</p>
      <p>And then I think of another moment that struck me, on the day of the neurology clerkship.</p>
      <p>That morning I had overslept and missed the scheduled clerkship; I only got there in the afternoon. I was rather anxious about it at first, but the teacher didn't scold me at all — instead she taught us with great patience.</p>
      <p>She is a teacher I am very fond of.</p>
      <p>She explains things carefully, and she's keen to get us thinking for ourselves. Sometimes I ask rather naive questions, and she answers every one patiently.</p>
      <p>At the end of the clerkship, she also talked with us about our future career plans.</p>
      <p>She said: you must decide as early as possible what you really want to do later, because eight years really do go by fast.</p>
      <p>Some people drift through them in a daze, and only after they actually begin clinical rotations do they discover that they don't really want to be doctors at all.</p>
      <p>That day, the teacher also opened up to us about some of her own thoughts.</p>
      <p>She said that a doctor's income is sometimes not proportional to the intensity of the work.</p>
      <p>After choosing neurology, her clinical work has been extremely heavy — she's run off her feet every day — yet the financial reward she gets in the end hasn't necessarily won her family's understanding.</p>
      <p>Sometimes her family even wonders why she works herself to exhaustion every day and earns so little in the end.</p>
      <p>Listening to her, I felt a little sad.</p>
      <p>Because in the eyes of us medical students, she is already a truly outstanding doctor.</p>
      <p>She has rich clinical experience, and many patients come specifically to see her. During the clerkship I could feel her command of her specialty, and her seriousness with both patients and students.</p>
      <p>I think that becoming a doctor whom patients trust like this is, in itself, something to be very proud of.</p>
      <p>So I couldn't help saying to her:</p>
      <blockquote>"Teacher, if I were your daughter, I would be so proud to have a mother like you."</blockquote>
      <p>I said that being able to practise neurology and help so many patients was a deeply meaningful thing.</p>
      <p>As I said this, I rested my hand lightly on her shoulder and looked at her with bright, eager eyes — you see, everyone comes here just for you.</p>
      <p>She turned her head, smiled, and took my hand.</p>
      <p>Looking back on it now, it still feels like such a warm moment.</p>
      <p>Later, the teacher told us that everyone has their own aspirations.</p>
      <p>Some want to practise clinical medicine; some want to do research; and some, after their rotations, find that the path they really want to take is a different one altogether.</p>
      <p>There's nothing wrong with any of these.</p>
      <p>What matters is to work out as early as possible what you really want to do, and then let your effort revolve around that goal.</p>
      <p>I think I will remember those words for a long time.</p>
      <h2>V</h2>
      <p>Looking back, December is here, and 2026 is nearly over. Every week has tasks that have to be completed; every Monday that goes by means another seven days gone. Sometimes I even feel that I've been busy this whole year, yet I can hardly say how much of it truly belongs to me. This is why, lately, I've had that feeling of life counting down, week by week.</p>
      <p>Is it a year lived as 365 days, or one day lived 365 times over?</p>
      <p>And yet it also feels as if "life is only for the sake of a few moments."</p>
      <p>Those moments of sitting in the ward listening to a patient tell their story; those moments of discussing personal growth and career plans with the teaching physicians — they seem to bear out a certain "usefulness of the useless."</p>
      <p>I only hope that many years from now, when I look back on this time, what I remember will not only be the tasks that went round and round, but also the tears I saw in the ward, the things the teachers said, and that hand that gently took hold of mine.</p>
      <p>Eight years pass quickly.</p>
      <p>And I have already reached the fourth.</p>
      <p>It seems there's still a long road ahead — and it also seems there really isn't as much time as I imagined.</p>
    `
  }
];

// Function to get blog posts (with optional limit)
function getBlogPosts(limit) {
  if (limit) {
    return blogPosts.slice(0, limit);
  }
  return blogPosts;
}

// Function to get a single blog post by ID
function getBlogPost(id) {
  return blogPosts.find(function(post) {
    return post.id === parseInt(id);
  });
}
