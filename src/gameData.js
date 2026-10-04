// ============================================================
// gameData.js — 1800: The Fragile Republic  (STANDARD 11.2 · slug early-republic-game)
//
// Protagonist: James Forten. Content filled VERBATIM from
// flashpoint-brief-11.2-early-republic.docx (chapters, decisions, options,
// consequences, meter deltas, verdicts). Two fields per chapter are authored
// to the same realness rules the brief requires — `quote`/`quoteSource`
// (real, documented, public-domain epigraphs) and `hingeQuestion` (a
// Regents-style MC built from the chapter's decision).
//
// Accent is NOT the brief's raw #2C3E6B — it comes from the token file:
// accentFor("11.2") = #6B9BD1 (Federal blue). Source of truth is
// src/tokens/flashpoint-tokens.(css|js); never re-decide the accent here.
//
// Verdict logic: highest gauge at game end wins; tie → first verdict listed.
// (App.jsx getVerdict honors meta.verdictMode === 'highestGauge'.)
// ============================================================

// meters — gauge KEYS are the brief's exact keys; deltas below use them verbatim.
const init = {
  federal:   60,
  partisan:  50,
  community: 30,
  economic:  65,
}

// Meter bar colors are presentation only (not carried by the brief). Chosen
// distinct and legible on the #16120E canvas; the game accent stays #6B9BD1.
const meterConfig = [
  { key: 'federal',   label: 'Federal Authority',    color: '#2C4A7C' },
  { key: 'partisan',  label: 'Partisan Division',    color: '#8B1A1A' },
  { key: 'community', label: 'Free Black Community',  color: '#2C6E49' },
  { key: 'economic',  label: 'Economic Stability',   color: '#C69A3E' },
]

// verdicts — keyed to the highest gauge at game end (brief §5). Order matters:
// a tie resolves to the FIRST verdict listed. subtitle = the winning gauge's
// label; color = that gauge's meter color. Descriptions are verbatim.
const verdicts = [
  {
    key: 'community',
    title: 'The Founder',
    subtitle: 'Free Black Community',
    color: '#2C6E49',
    description: `You built power that outlived you: institutions, a name, a people who knew they were a people. You spent your fortune and your safety on it, and history remembers Forten as a leader who chose the whole over the self. The cost was every enemy that choice earned.`,
  },
  {
    key: 'economic',
    title: 'The Merchant Prince',
    subtitle: 'Economic Stability',
    color: '#C69A3E',
    description: `You mastered the system on its own terms and became perhaps the wealthiest Black man in America — proof the republic's ceiling could be broken. But power kept quiet mostly protects itself, and some asked what all that money was for.`,
  },
  {
    key: 'federal',
    title: 'The Patriot',
    subtitle: 'Federal Authority',
    color: '#2C4A7C',
    description: `You kept faith with the republic even as it held you at arm's length — defending the Union, the ballot, the instrument, betting a country that could survive itself could someday include you. Vindicated in the long arc; questioned by those who paid for the wait.`,
  },
  {
    key: 'partisan',
    title: 'The Fracture',
    subtitle: 'Partisan Division',
    color: '#8B1A1A',
    description: `You forced the country to stare at its own contradictions and refused to let it rest. Every claim you made widened the crack the founders papered over. You may have hastened a reckoning that had to come — and made yourself, and your people, a target.`,
  },
]

const ACCENT = '#6B9BD1' // accentFor("11.2") — Federal blue, from the token file

const chapters = [

  // ═══════════════════════════════════════════════════════
  // CHAPTER 1 — The Powder Boy's Country
  // ═══════════════════════════════════════════════════════
  {
    id: 1, title: `The Powder Boy's Country`, accentColor: ACCENT,
    roleId: 'forten', subtitle: 'Philadelphia · 1787',
    role: `James Forten, 20 — sailmaker's foreman at Robert Bridges' loft; Revolutionary War veteran`,
    years: '1787',
    quote: `"…to support one another in sickness, and for the benefit of their widows and fatherless children."`,
    quoteSource: 'The Free African Society, Articles of Association, Philadelphia, 1787',
    context: [
      `You are James Forten. Six years ago, at fourteen, you carried gunpowder to the cannons of the Royal Louis for a country that hadn't yet decided whether you were part of it. You survived seven months on a British prison ship rather than take an easy road to freedom in England. Now you're twenty, back on the Delaware waterfront, learning the sailmaker's trade.`,
      `This summer, in a sealed room a few streets away, fifty-five men are writing the rules for the nation you bled for. You are not in that room. Their document will count the enslaved as three-fifths of a person, shield the slave trade for twenty more years, and promise to return those who flee bondage. You are free — but the free are not who this founding is built around.`,
      `Across town, Richard Allen and Absalom Jones are gathering free Black Philadelphians into something new: the Free African Society. The question isn't only how to make a living. It's what a free Black man owes to — and can expect from — a republic being written without him.`,
    ],
    decisions: [
      {
        year: '1787',
        situation: `The Free African Society is forming. Joining means committing your name and future to building Black institutions — marking yourself as a race leader when you're still a foreman with everything to prove.`,
        question: `Is a people safer building their own institutions, or blending into a nation that hasn't decided if it wants them?`,
        options: [
          { label: 'A', text: `Join the founding.`,
            consequence: `Bet on collective strength. Word travels through the community that young Forten stands with Allen and Jones. It also travels to white shipowners, who now see an organizer, not just a craftsman.`,
            meters: { community: +12, economic: -4 } },
          { label: 'B', text: `Support it quietly with coin; build standing first.`,
            consequence: `You keep the captains' goodwill. The Society takes your money and notes your absence. Respected, not yet trusted.`,
            meters: { economic: +8, community: +3 } },
          { label: 'C', text: `Stay out.`,
            consequence: `A separate Black society, some warn, only hardens the line. You wager blending in serves you better than banding together. Allen says nothing, but remembers.`,
            meters: { economic: +6, community: -8 } },
        ],
      },
      {
        year: '1787',
        situation: `A younger worker, bitter over the Convention, asks why any Black man should respect a Constitution that sells out the enslaved before the ink dries. He wants you to call the founding a fraud.`,
        question: `Is the founding a promise to grow into, or a description of who was already in the room?`,
        options: [
          { label: 'A', text: `The words are a promise the nation must be held to.`,
            consequence: `"All men are created equal" was written by men who didn't fully mean it — which means it now belongs to everyone they left out. You hand him a tool instead of a grievance. He doesn't buy it fully. He doesn't forget it either.`,
            meters: { community: +8, federal: +5 } },
          { label: 'B', text: `Tell him the truth as the framers meant it.`,
            consequence: `The document is for propertied white men, and pretending otherwise is a comfort you can't afford. His anger hardens into something colder. You've told him what is, but left him nothing to fight for.`,
            meters: { community: +4, partisan: +6, federal: -4 } },
        ],
      },
    ],
    hingeQuestion: {
      question: `The Three-Fifths Compromise and the twenty-year protection of the Atlantic slave trade written into the 1787 Constitution BEST illustrate which feature of the nation's founding?`,
      options: [
        `The framers had abolished slavery throughout the new nation.`,
        `The Constitution settled the question of slavery permanently.`,
        `National union was purchased in part by protecting slavery, leaving its contradictions unresolved.`,
        `Free Black Americans were guaranteed equal citizenship under the new government.`,
      ],
      correctIndex: 2,
      explanation: `To win ratification, the framers made concessions to slaveholding states: the Three-Fifths Compromise counted enslaved people toward representation, and the Constitution barred Congress from ending the Atlantic slave trade until 1808 while requiring the return of those who escaped bondage. These compromises held the union together but wrote slavery's contradictions into the founding document rather than resolving them — the gap between "all men are created equal" and who the founding actually protected. Recognizing that the union was built on unresolved compromises with slavery is central to contextualizing the early republic.`,
      regentsSkill: 'Contextualization',
    },
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 2 — The Loft
  // ═══════════════════════════════════════════════════════
  {
    id: 2, title: 'The Loft', accentColor: ACCENT,
    roleId: 'forten', subtitle: 'Philadelphia waterfront · 1798',
    role: 'James Forten, 32 — foreman; Robert Bridges is retiring',
    years: '1798',
    quote: `"To live in ease and plenty by the toil of those whom violence and cruelty have put in our power, is neither consistent with Christianity nor common justice."`,
    quoteSource: 'Anthony Benezet, Quaker abolitionist (attributed)',
    context: [
      `Bridges offers to sell you the loft. A Black man owning a busy Philadelphia sail loft is almost unheard of. You'd borrow against your future, lean on the credit of white merchants like Thomas Willing, and stake everything.`,
      `The Quasi-War with France has the harbor jittery and shipping volatile. And every sail you cut ties your fortune to captains — some of whom traffic in human cargo.`,
    ],
    decisions: [
      {
        year: '1798',
        situation: `Bridges names his price. The whole future turns on the answer.`,
        question: `Does power built inside the system free you to help — or bind you to the system that excludes you?`,
        options: [
          { label: 'A', text: `Buy it on borrowed money.`,
            consequence: `You become an owner in a trade that never let a Black man own anything. Wealth will follow — so will scrutiny, and a debt that could ruin you in a bad season.`,
            meters: { community: +10, economic: -4 } },
          { label: 'B', text: `Stay a salaried foreman.`,
            consequence: `Safe, no debt, no target. But the loft — and the platform wealth would have bought — goes to someone else.`,
            meters: { economic: +6, community: -4 } },
        ],
      },
      {
        year: '1798',
        situation: `A slave-ship captain wants a full set of sails — your largest order yet. His papers say "general cargo." Outfitting a slaver in this port is against the law — and the law is rarely enforced. His cargo is people.`,
        question: `Can you build power inside a system without being stained by it — and if the money frees people, does the stain matter?`,
        options: [
          { label: 'A', text: `Refuse.`,
            consequence: `Conscience intact, money gone; word spreads that Forten turns away business on principle. Admired by some, "difficult" to others.`,
            meters: { community: +8, economic: -6 } },
          { label: 'B', text: `Take it; funnel the profit to freedom purchases and the Society.`,
            consequence: `You turn the master's money against the trade — pragmatism, or a compromise you'll carry?`,
            meters: { economic: +8, community: +2 } },
          { label: 'C', text: `Take it quietly.`,
            consequence: `The debt won't wait for your principles. The ledger balances. Something in you files it away.`,
            meters: { economic: +10, community: -6 } },
        ],
      },
    ],
    hingeQuestion: {
      question: `Pennsylvania's Gradual Abolition Act (1780) and the growth of a free Black community in Philadelphia BEST show that —`,
      options: [
        `slavery ended immediately throughout the North after the Revolution`,
        `freedom in the North often developed gradually while the nation's economy remained tied to slavery`,
        `the federal government required every state to abolish slavery`,
        `free Black Americans faced no legal or economic restrictions in Northern cities`,
      ],
      correctIndex: 1,
      explanation: `Pennsylvania's 1780 law freed no one immediately — it applied only to children born to enslaved mothers after the law, and only once they reached adulthood. Emancipation in the North was gradual and partial, and even a free, prosperous Black Philadelphian like Forten made his living in an Atlantic economy still bound to slavery and the slave trade. This is a continuity-and-change point: freedom expanded in the North over time, but the nation's ties to slavery persisted alongside it.`,
      regentsSkill: 'Continuity & Change',
    },
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 3 — The Petition
  // ═══════════════════════════════════════════════════════
  {
    id: 3, title: 'The Petition', accentColor: ACCENT,
    roleId: 'forten', subtitle: 'Philadelphia · 1799–1800',
    role: 'James Forten, 33 — now the owner',
    years: '1799–1800',
    quote: `"No person held to service or labour in one state, under the laws thereof, escaping into another, shall … be discharged from such service or labour."`,
    quoteSource: 'U.S. Constitution, Article IV, Section 2 (the Fugitive Slave Clause), 1787',
    context: [
      `Absalom Jones is drafting a petition to Congress against the 1793 Fugitive Slave Act and the slave trade, signed by free Black Philadelphians — one of the first Black petitions Congress will ever debate.`,
      `Some warn it will enrage the Southern bloc and endanger every free Black person in the city. And Congress is about to leave for Washington. This is the last chance to be heard in your own town.`,
    ],
    decisions: [
      {
        year: '1799–1800',
        situation: `Jones needs signatures — and needs weight behind them.`,
        question: `When you're denied the rights of a citizen, is claiming them anyway an act of citizenship — or a provocation that sets your people back?`,
        options: [
          { label: 'A', text: `Sign openly and help organize.`,
            consequence: `A Black master sailmaker's name behind the document gives it weight — and paints a target on your loft.`,
            meters: { community: +14, economic: -6, partisan: +5 } },
          { label: 'B', text: `Fund it, organize quietly, keep your name off.`,
            consequence: `It still moves; you're protected. But leadership seen is leadership that counts, and yours stays half-hidden.`,
            meters: { community: +5, economic: +2 } },
        ],
      },
      {
        year: '1799–1800',
        situation: `The words matter as much as the names. How does the petition ask?`,
        question: `Is the first time you are refused still worth the asking — because it is written down, and cannot be unwritten?`,
        options: [
          { label: 'A', text: `A demand — rights owed to men who bled for this country.`,
            consequence: `Dignified and dangerous. Southern congressmen erupt. The House votes 85 to 1 to condemn its call for emancipation, and the rest dies in committee — but it is on the record.`,
            meters: { community: +10, federal: -4, partisan: +8 } },
          { label: 'B', text: `A humble appeal to mercy.`,
            consequence: `It "humbly sheweth" — the very words the real petition opens with — and Congress erupts anyway. Deference buys nothing: the House votes 85 to 1 to condemn its call for emancipation, and the rest dies in committee.`,
            meters: { community: -2, federal: +2, partisan: +6 } },
        ],
      },
    ],
    hingeQuestion: {
      question: `In 1800, the House of Representatives voted 85 to 1 that a petition from free Black Philadelphians against the slave trade and the Fugitive Slave Act deserved "no encouragement or countenance" where it asked for emancipation. This response BEST demonstrates —`,
      options: [
        `that Congress had no constitutional authority over the slave trade`,
        `the limits placed on free Black Americans' political voice even when they exercised the right to petition`,
        `that the petition succeeded in changing federal law`,
        `that most members of Congress supported the immediate abolition of slavery`,
      ],
      correctIndex: 1,
      explanation: `The right to petition Congress belongs to the people, yet when free Black Philadelphians used it, the House voted 85 to 1 that its call for emancipation deserved "no encouragement or countenance," and sent the rest to a committee, where it died. Exercising a constitutional right did not translate into political power for people the founding had excluded. The document mattered anyway: it entered the record as an early, documented Black claim to citizenship — evidence students can use to argue how narrow that citizenship remained.`,
      regentsSkill: 'Argumentation & Evidence',
    },
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 4 — The First Handoff
  // ═══════════════════════════════════════════════════════
  {
    id: 4, title: 'The First Handoff', accentColor: ACCENT,
    roleId: 'forten', subtitle: 'Philadelphia · 1800–1801',
    role: 'James Forten, 34',
    years: '1800–1801',
    quote: `"We are all Republicans, we are all Federalists."`,
    quoteSource: 'Thomas Jefferson, First Inaugural Address, 1801',
    context: [
      `The election of 1800 deadlocks, then breaks: power passes from Adams's Federalists to Jefferson's Republicans — the first time the young republic's ruling party surrenders control to its rival without bloodshed. A genuine miracle of self-government.`,
      `It also installs a Virginia slaveholder who wrote that all men are created equal and owns more than a hundred people. The republic survives its first transfer of power. The question is which republic.`,
    ],
    decisions: [
      {
        year: '1800–1801',
        situation: `The city argues over what just happened. So must you.`,
        question: `The peaceful transfer of power is democracy's rarest achievement. Is it still a triumph when what it preserves is your exclusion?`,
        options: [
          { label: 'A', text: `Affirm it.`,
            consequence: `A government that changes hands by ballot, not blood, is worth defending — even by those it excludes. Some think you too forgiving of a slaveholders' peace.`,
            meters: { federal: +10, community: +2, partisan: -6 } },
          { label: 'B', text: `Withhold.`,
            consequence: `Say it plainly: the system held, and it still doesn't hold you. Honest — and it deepens the sense that neither party is theirs.`,
            meters: { community: +8, federal: -6, partisan: +6 } },
        ],
      },
      {
        year: '1800–1801',
        situation: `Federal shipping contracts run through the new administration's networks.`,
        question: `Federal contracts could feed your causes. Does taking the government's money make you a partner in the system that shuts you out?`,
        options: [
          { label: 'A', text: `Pursue them.`,
            consequence: `Money is money, and the loft feeds your causes. Business grows; you've made a kind of peace with the men in power.`,
            meters: { economic: +10, community: -3 } },
          { label: 'B', text: `Keep your distance; private trade only.`,
            consequence: `Cleaner conscience, thinner ledger.`,
            meters: { economic: -4, community: +5 } },
        ],
      },
    ],
    hingeQuestion: {
      question: `The election of 1800 is often called the "Revolution of 1800" PRIMARILY because it —`,
      options: [
        `ended the system of political parties in the United States`,
        `expanded the right to vote to all adult men`,
        `marked the first peaceful transfer of power between opposing parties in the new republic`,
        `abolished the Electoral College`,
      ],
      correctIndex: 2,
      explanation: `After a bitter, deadlocked contest, the Federalists under John Adams handed control of the government to Jefferson's Democratic-Republicans by ballot rather than by force. That peaceful transfer of power between rival parties was unprecedented for the young republic and is why the election is treated as a turning point. It did not end parties, broaden suffrage, or touch the Electoral College — and, as Forten's chapter underscores, the republic it preserved still excluded him.`,
      regentsSkill: 'Turning Points',
    },
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 5 — Letters from a Man of Colour
  // ═══════════════════════════════════════════════════════
  {
    id: 5, title: 'Letters from a Man of Colour', accentColor: ACCENT,
    roleId: 'forten', subtitle: 'Philadelphia · 1813',
    role: 'James Forten, 46 — one of the wealthiest Black men in America',
    years: '1813',
    quote: `"We hold this truth to be self-evident, that God created all men equal."`,
    quoteSource: 'James Forten, Letters from a Man of Colour, 1813',
    context: [
      `The Pennsylvania legislature debates a bill requiring every free Black person entering the state to register with authorities — a step toward treating free Black residents as suspects, not citizens.`,
      `You have the money, the standing, and the pen to answer it. But a public attack on a bill before the legislature invites retaliation, so you write as "A Man of Colour" — a veil that may not hold.`,
    ],
    decisions: [
      {
        year: '1813',
        situation: `The pamphlet is written. Now — how loud?`,
        question: `Does a leader's power come from being heard, or from being safe enough to keep leading?`,
        options: [
          { label: 'A', text: `Publish.`,
            consequence: `Put the argument in every reader's hands. Some will guess "A Man of Colour" is Forten. Admired widely, marked permanently.`,
            meters: { community: +12, partisan: +4, economic: -4 } },
          { label: 'B', text: `Lobby quietly through white allies.`,
            consequence: `Effective, invisible; your head — and business — stay down.`,
            meters: { community: +3, economic: +3 } },
        ],
      },
      {
        year: '1813',
        situation: `Two ways to move a legislature. Which do you trust?`,
        question: `When you argue for your rights, do you appeal to what's right — or to what your opponents will find useful?`,
        options: [
          { label: 'A', text: `From principle.`,
            consequence: `Pennsylvania's own constitution promises freedom and equality — hold the state to its founding words. The loft-boy's argument from 1787, now in print. The bill stalls and dies.`,
            meters: { community: +10, federal: +4 } },
          { label: 'B', text: `From expedience.`,
            consequence: `Registration will drive away industrious taxpayers and shame the state. Less noble, maybe more persuasive to lawmakers who don't care about principle.`,
            meters: { community: +2, economic: +6, federal: +2 } },
        ],
      },
    ],
    hingeQuestion: {
      question: `In Letters from a Man of Colour (1813), James Forten opposed a bill to register and restrict free Black residents by appealing CHIEFLY to —`,
      options: [
        `the economic interests of Southern slaveholders`,
        `the founding principles of liberty and equality in the nation's and Pennsylvania's own founding documents`,
        `the authority of the British crown over the colonies`,
        `the enforcement provisions of the Fugitive Slave Act`,
      ],
      correctIndex: 1,
      explanation: `Forten turned the founders' own language against the registration bill, insisting that the self-evident equality proclaimed in the Declaration and promised in Pennsylvania's constitution had to apply to free Black residents too. Rather than plead for mercy, he argued that the bill betrayed the state's own founding principles. This is a sourcing-and-argument move: a writer using his audience's most revered documents as the basis of his claim.`,
      regentsSkill: 'Sourcing & Argumentation',
    },
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 6 — The War Again
  // ═══════════════════════════════════════════════════════
  {
    id: 6, title: 'The War Again', accentColor: ACCENT,
    roleId: 'forten', subtitle: 'Philadelphia · 1814–1815',
    role: 'James Forten, 48 — community pillar',
    years: '1814–1815',
    quote: `"Many of our fathers, many of ourselves, have fought and bled for the Independence of our country."`,
    quoteSource: 'James Forten, Letters from a Man of Colour, 1813',
    context: [
      `War with Britain. In September 1814 a British fleet threatens the coast and Philadelphia braces for attack. The committee of defense needs labor to throw up fortifications at Gray's Ferry on the Schuylkill.`,
      `You, Richard Allen, and Absalom Jones can raise a Black volunteer brigade — thousands of men. Thirty years ago you bled for a country that then wrote you out of its founding. It's asking again.`,
    ],
    decisions: [
      {
        year: '1814',
        situation: `The committee waits on your answer, and so do thousands of men who will follow your lead.`,
        question: `Is loyalty freely given a gift — or a debt someone finally has to pay?`,
        options: [
          { label: 'A', text: `Raise it, no conditions.`,
            consequence: `Answer as citizens and let the deed make the argument. Some 2,500 Black men march to dig the defenses. The city cheers. Whether it remembers when the danger passes is another matter.`,
            meters: { community: +10, federal: +8 } },
          { label: 'B', text: `Raise it, but press for a promise of rights in return.`,
            consequence: `Real leverage in a moment of need — and the risk of the charge that you'd bargain over the city's safety.`,
            meters: { community: +6, federal: -4, partisan: +6 } },
          { label: 'C', text: `Decline to organize.`,
            consequence: `You've bled for empty thanks before. Some respect it; others call it a dangerous time to stand apart.`,
            meters: { community: -6, federal: -6, economic: +2 } },
        ],
      },
      {
        year: '1815',
        situation: `The British never come. The threat passes.`,
        question: `How many times must a people prove their loyalty before a country owes them anything back?`,
        options: [
          { label: 'A', text: `Press the claim now.`,
            consequence: `"We defended you, now recognize us" — while the memory is fresh. Some in the city call it presumption. A few doors open; more close.`,
            meters: { community: +8, partisan: +6, federal: -2 } },
          { label: 'B', text: `Bank the goodwill; spend it quietly on specific gains.`,
            consequence: `Patient, unglamorous, effective in small ways.`,
            meters: { community: +4, economic: +4 } },
        ],
      },
    ],
    hingeQuestion: {
      question: `Free Black Philadelphians helped build the city's defenses during the War of 1812. Their service is BEST understood as part of a long pattern in which African Americans —`,
      options: [
        `were automatically granted full citizenship in exchange for military service`,
        `refused to take part in the nation's wars`,
        `used military and civic service to press claims to the rights of citizens, even as the nation withheld them`,
        `were legally barred from every form of wartime labor`,
      ],
      correctIndex: 2,
      explanation: `From the Revolution through the War of 1812 and beyond, Black Americans repeatedly served the nation — as soldiers, laborers, and volunteers — and used that service as evidence for their claim to full citizenship. That service was real, but it did not automatically produce equal rights; Forten himself had bled for the republic in the Revolution only to be excluded from its founding. This is a continuity-and-change pattern the Regents expects students to trace across American history.`,
      regentsSkill: 'Continuity & Change',
    },
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 7 — Stay or Sail
  // ═══════════════════════════════════════════════════════
  {
    id: 7, title: 'Stay or Sail', accentColor: ACCENT,
    roleId: 'forten', subtitle: 'Mother Bethel Church, Philadelphia · 1817–1820',
    role: 'James Forten, 50–54 — elder statesman',
    years: '1817–1820',
    quote: `"Resolved, That we never will separate ourselves voluntarily from the slave population in this country; they are our brethren by the ties of consanguinity, of suffering, and of wrongs…"`,
    quoteSource: 'Resolutions of the People of Colour, Mother Bethel Church, Philadelphia, January 1817 (James Forten, chairman)',
    context: [
      `Two doors open at once. The new American Colonization Society proposes to send free Black Americans "back" to Africa — and you once saw a sliver of promise in emigration through Paul Cuffee, and part of you still does. But slaveholders are pushing it hard, and the people in the pews smell what it is: a plan to remove the free Black people whose very existence unsettles slavery.`,
      `In January 1817, three thousand free Black Philadelphians pack Mother Bethel Church to decide their answer. Three years later, in Washington, the Missouri Compromise will draw a line across the map fixing where slavery may spread for a generation.`,
      `The republic offers you the exit at the very moment it entrenches the thing you'd be fleeing.`,
    ],
    decisions: [
      {
        year: '1817',
        situation: `Three thousand faces turn to the front of the church. They are waiting for you.`,
        question: `When your country offers you the door, is walking through it surrender — or is staying the deeper defiance?`,
        options: [
          { label: 'A', text: `Lead the rejection.`,
            consequence: `This is our country — bought with our labor and our blood — and we will not be shipped from it. The hall roars agreement. You've bound the community to a future here, however hard. The 1787 promise, claimed at last, out loud.`,
            meters: { community: +16, federal: +2, partisan: +4 } },
          { label: 'B', text: `Argue realism.`,
            consequence: `For some, dignity elsewhere may beat contempt here — keep the door open. It is what you privately believe. The room answers with silence: not one voice for Africa. Honest about America's cruelty, and it hands colonizers a Black leader who agrees.`,
            meters: { community: -8, partisan: +2 } },
          { label: 'C', text: `Stay neutral; let the people decide.`,
            consequence: `Principled restraint — or a failure to lead when leadership was the whole point?`,
            meters: { community: -2 } },
        ],
      },
      {
        year: '1820',
        situation: `News of the Missouri Compromise reaches Philadelphia. What do you tell the young?`,
        question: `The republic hands you an exit and a boundary in the same breath. Do you stake your children's future on a country that keeps writing you out — and are you a fool, or the truest patriot in the room?`,
        options: [
          { label: 'A', text: `A rotten bargain.`,
            consequence: `Proof the republic will always trade Black freedom for white peace, and a line that just guarantees the fight goes on. You name it plainly and ready the next generation for a longer war.`,
            meters: { community: +8, federal: -6, partisan: +8 } },
          { label: 'B', text: `A fragile hope.`,
            consequence: `The system bent without breaking, and a Union preserved can still be pushed toward justice. You choose the long game and faith in the instrument, flaws and all.`,
            meters: { federal: +8, partisan: -6 } },
        ],
      },
    ],
    hingeQuestion: {
      question: `The 1817 rejection of the American Colonization Society at Mother Bethel and the Missouri Compromise of 1820 together reveal that, by 1820, the nation was —`,
      options: [
        `moving toward the immediate and peaceful abolition of slavery`,
        `successfully removing sectional tensions over slavery`,
        `increasingly divided over slavery's future, even as free Black Americans insisted the United States was their country`,
        `unanimous in supporting the colonization of free Black Americans in Africa`,
      ],
      correctIndex: 2,
      explanation: `The Missouri Compromise drew a line across the map to manage — not resolve — the spread of slavery, a sign of deepening sectional division. At the same time, free Black Philadelphians packed Mother Bethel to reject colonization and declare the United States their own country. Read together, the two events show a nation splitting over slavery's future while the people it tried to remove insisted on their place in it — a contextualization-and-argument point about the early republic's unresolved course.`,
      regentsSkill: 'Contextualization & Argumentation',
    },
  },
]

export const game = {
  meta: {
    slug: 'early-republic-game',
    standard: '11.2',
    title: '1800',
    subtitle: 'The Fragile Republic',
    accent: ACCENT, // #6B9BD1 — accentFor("11.2"), Federal blue (token file)
    period: 'US History · 11R · Regents Aligned',
    saveKey: 'early_republic_save_v1',
    subdomain: 'early-republic-game.flashpointhistory.com',
    standardsLine: '11.2 · The Early Republic',
    deck: `Seven chapters, one life. James Forten — free-born sailmaker, Revolutionary War veteran, and perhaps the wealthiest Black man in America — living in the gap between a republic's founding promises and the people those promises actually claimed.`,
    tagline: `Can a republic survive its first transfer of power — and survive as what, and for whom?`,
    roles: ['James Forten'],
    // Verdict = highest gauge at game end; tie → first verdict listed (brief §5).
    verdictMode: 'highestGauge',
  },

  meters: { init, config: meterConfig },

  // Text-first ship — art is a separate backlog track (brief §6). Empty slots
  // render the exact text-only path; any key added here flips that slot to art.
  images: {
    hero: '',
    chapterBackdrops: {},
    portraits: {},
    inserts: {},
  },

  chapters,
  verdicts,
}

export default game
