const WORDS = [];
function add(level, category, lines){for(const line of lines.trim().split('\n')){const [word,ipa,type,meaning,ar,example,note]=line.split('|'); WORDS.push({id:'w'+(WORDS.length+1),level,category,word,ipa,type,meaning,ar,example,note:note||''});}}
add('A1','Vocabulary',`
Arrive|əˈraɪv|verb|To reach a place.|يصل|I arrive at university at nine.|arrive at a place; arrive in a city
Borrow|ˈbɒrəʊ|verb|To take something and return it later.|يستعير|Can I borrow your pen?|borrow from someone; lend to someone
Choose|tʃuːz|verb|To decide which thing you want.|يختار|Choose your favourite colour.
Early|ˈɜːli|adjective / adverb|Before the usual time.|مبكر|I woke up early today.
Enough|ɪˈnʌf|determiner|As much as you need.|كافٍ|We have enough time.
Forget|fəˈɡet|verb|To not remember something.|ينسى|Don't forget your keys.
Friendly|ˈfrendli|adjective|Kind and pleasant to others.|ودود|Our teacher is very friendly.
Hungry|ˈhʌŋɡri|adjective|Wanting to eat.|جائع|I'm hungry. Let's eat.
Improve|ɪmˈpruːv|verb|To become or make something better.|يحسن|I want to improve my English.
Invite|ɪnˈvaɪt|verb|To ask someone to come to an event.|يدعو|I'll invite my friends to the party.
Leave|liːv|verb|To go away from a place.|يغادر|I have to leave now.
Usually|ˈjuːʒuəli|adverb|In most situations.|عادةً|I usually drink tea in the morning.
Spend|spend|verb|To use money or time.|ينفق / يقضي|I spend an hour reading every day.
Quiet|ˈkwaɪət|adjective|Making little or no noise.|هادئ|This room is quiet.
Ready|ˈredi|adjective|Prepared for something.|مستعد|Are you ready to go?
Need|niːd|verb|To require something.|يحتاج|I need some help.
Wait|weɪt|verb|To stay until something happens.|ينتظر|Wait for me outside.
Busy|ˈbɪzi|adjective|Having many things to do.|مشغول|I'm busy this afternoon.
`);
add('A2','Vocabulary',`
Advice|ədˈvaɪs|noun|A suggestion about what to do.|نصيحة|Thanks for your advice.|Uncountable: some advice, not an advice.
Allow|əˈlaʊ|verb|To let someone do something.|يسمح|They allow us to use our phones.
Attend|əˈtend|verb|To go to an event or class.|يحضر|I attend lectures every week.
Avoid|əˈvɔɪd|verb|To stay away from something.|يتجنب|Try to avoid making the same mistake.|avoid + verb-ing
Comfortable|ˈkʌmftəbl|adjective|Feeling relaxed or physically at ease.|مريح|These shoes are comfortable.
Compare|kəmˈpeə|verb|To examine how things are similar or different.|يقارن|Let's compare the two prices.
Crowded|ˈkraʊdɪd|adjective|Full of people.|مزدحم|The train was crowded.
Depend|dɪˈpend|verb|To be affected by something else.|يعتمد|It depends on the weather.|depend on
Explain|ɪkˈspleɪn|verb|To make something clear.|يشرح|Can you explain this rule to me?|explain something to someone
Experience|ɪkˈspɪəriəns|noun|Knowledge gained by doing something.|خبرة / تجربة|She has experience in marketing.
Manage|ˈmænɪdʒ|verb|To succeed in doing something difficult.|يتمكن من|I managed to finish on time.|manage to + verb
Prefer|prɪˈfɜː|verb|To like one thing more than another.|يفضل|I prefer tea to coffee.
Prepare|prɪˈpeə|verb|To make yourself or something ready.|يجهز|I need to prepare for my exam.
Suggest|səˈdʒest|verb|To offer an idea.|يقترح|I suggest taking a taxi.|suggest + verb-ing
Worry|ˈwʌri|verb|To feel anxious about something.|يقلق|Don't worry about the test.
Available|əˈveɪləbl|adjective|Free to use or meet.|متاح|Are you available tomorrow?
Instead|ɪnˈsted|adverb|In place of something else.|بدلاً من ذلك|Let's walk instead.
Journey|ˈdʒɜːni|noun|An act of travelling from one place to another.|رحلة|The journey took two hours.
`);
add('B1','Vocabulary',`
Achieve|əˈtʃiːv|verb|To succeed in reaching a goal.|يحقق|She worked hard to achieve her goals.
Assume|əˈsjuːm|verb|To believe something without proof.|يفترض|Don't assume everyone agrees with you.
Aware|əˈweə|adjective|Knowing that something exists.|مدرك|I'm aware of the risks.|aware of / aware that
Benefit|ˈbenɪfɪt|noun / verb|An advantage; to gain an advantage.|فائدة / يستفيد|Regular practice has many benefits.
Challenge|ˈtʃælɪndʒ|noun|Something difficult that tests your ability.|تحدٍ|Speaking English is a challenge for me.
Confident|ˈkɒnfɪdənt|adjective|Sure about your own ability.|واثق|I feel more confident when I practise.
Consider|kənˈsɪdə|verb|To think carefully about something.|يفكر في|I'm considering changing my course.|consider + verb-ing
Effort|ˈefət|noun|Energy used to do something.|مجهود|Learning a language takes effort.
Encourage|ɪnˈkʌrɪdʒ|verb|To give someone support or confidence.|يشجع|My friends encourage me to keep going.
Expect|ɪkˈspekt|verb|To think something will happen.|يتوقع|I expect the results tomorrow.
Opportunity|ˌɒpəˈtjuːnəti|noun|A chance to do something.|فرصة|This is a great opportunity to learn.
Reliable|rɪˈlaɪəbl|adjective|Able to be trusted.|موثوق|We need a reliable supplier.
Require|rɪˈkwaɪə|verb|To need something.|يتطلب|This job requires experience.
Responsible|rɪˈspɒnsəbl|adjective|Having a duty to do something.|مسؤول|I'm responsible for the team's work.|responsible for
Struggle|ˈstrʌɡl|verb|To find something difficult.|يكافح / يواجه صعوبة|I struggle to express my ideas.
Concern|kənˈsɜːn|noun|A feeling of worry about something.|قلق|Cost is my main concern.
Likely|ˈlaɪkli|adjective|Expected to happen.|محتمل|It's likely to rain later.
Achievable|əˈtʃiːvəbl|adjective|Possible to achieve.|قابل للتحقيق|Set an achievable goal.
`);
add('B2','Vocabulary',`
Approach|əˈprəʊtʃ|noun / verb|A way of dealing with something; to move closer.|أسلوب / يقترب|We need a different approach to the problem.
Compelling|kəmˈpelɪŋ|adjective|Very convincing or interesting.|مقنع للغاية|She made a compelling argument.
Consistent|kənˈsɪstənt|adjective|Behaving or happening in the same way over time.|ثابت / منتظم|Be consistent with your practice.
Contribute|kənˈtrɪbjuːt|verb|To give something to help achieve a result.|يساهم|Everyone can contribute to the project.
Convince|kənˈvɪns|verb|To make someone believe or agree.|يقنع|I tried to convince him to join us.
Crucial|ˈkruːʃl|adjective|Extremely important.|حاسم|Communication is crucial to teamwork.
Efficient|ɪˈfɪʃnt|adjective|Working well without wasting resources.|كفء|We need a more efficient process.
Emphasise|ˈemfəsaɪz|verb|To give special importance to something.|يؤكد على|The report emphasises the importance of safety.|US spelling: emphasize
Evaluate|ɪˈvæljueɪt|verb|To judge the quality or value of something.|يقيم|We need to evaluate the results.
Frustrated|frʌˈstreɪtɪd|adjective|Annoyed because you cannot achieve something.|محبط|I get frustrated when I can't find the right word.
Overwhelmed|ˌəʊvəˈwelmd|adjective|Feeling unable to deal with too much at once.|مثقل بالضغوط|I've been feeling overwhelmed lately.
Reluctant|rɪˈlʌktənt|adjective|Not willing or eager to do something.|متردد / غير راغب|I'm reluctant to make that decision.
Significant|sɪɡˈnɪfɪkənt|adjective|Important or large enough to notice.|ملحوظ / مهم|We made significant progress this month.
Tendency|ˈtendənsi|noun|A usual way of behaving.|ميل|I have a tendency to overthink things.
Underlying|ˌʌndəˈlaɪɪŋ|adjective|Existing as the basic cause beneath something.|كامن / أساسي|We must identify the underlying problem.
Perspective|pəˈspektɪv|noun|A particular way of thinking about something.|وجهة نظر|Try to see it from her perspective.
Sustainable|səˈsteɪnəbl|adjective|Able to continue over a long time.|مستدام|We need a sustainable business model.
Acknowledge|əkˈnɒlɪdʒ|verb|To accept that something is true or exists.|يقر بـ|We should acknowledge our mistakes.
`);
add('C1','Vocabulary',`
Ambiguous|æmˈbɪɡjuəs|adjective|Having more than one possible meaning.|ملتبس|The wording is ambiguous.
Coherent|kəʊˈhɪərənt|adjective|Logical and easy to understand as a whole.|مترابط|She presented a coherent argument.
Comprehensive|ˌkɒmprɪˈhensɪv|adjective|Covering all or nearly all relevant details.|شامل|We conducted a comprehensive review.
Convey|kənˈveɪ|verb|To communicate an idea or feeling.|ينقل / يعبر عن|It's hard to convey my feelings in words.
Diminish|dɪˈmɪnɪʃ|verb|To become or make something smaller or less important.|يقلل|The impact may diminish over time.
Discrepancy|dɪˈskrepənsi|noun|A difference between things that should agree.|تباين / اختلاف|There's a discrepancy in the figures.
Feasible|ˈfiːzəbl|adjective|Possible and practical to do.|قابل للتنفيذ|Is this plan financially feasible?
Implicit|ɪmˈplɪsɪt|adjective|Suggested rather than directly stated.|ضمني|There was an implicit warning in his message.
Incentive|ɪnˈsentɪv|noun|Something that motivates someone to act.|حافز|The company offers financial incentives.
Inevitable|ɪnˈevɪtəbl|adjective|Certain to happen; impossible to avoid.|حتمي|Some mistakes are inevitable.
Mitigate|ˈmɪtɪɡeɪt|verb|To make something harmful less severe.|يخفف|We need to mitigate the risks.
Nuance|ˈnjuːɑːns|noun|A small but meaningful difference.|فرق دقيق|It's important to understand the nuances of slang.
Profound|prəˈfaʊnd|adjective|Very great, deep or intense.|عميق|The experience had a profound effect on me.
Scrutinise|ˈskruːtənaɪz|verb|To examine something very carefully.|يدقق في|Investors scrutinise financial reports.|US spelling: scrutinize
Substantial|səbˈstænʃl|adjective|Large or considerable in amount or importance.|كبير / جوهري|The project requires substantial investment.
Undermine|ˌʌndəˈmaɪn|verb|To gradually weaken something.|يقوض|Poor communication can undermine trust.
Viable|ˈvaɪəbl|adjective|Capable of working successfully.|قابل للنجاح|We need a viable alternative.
Articulate|ɑːˈtɪkjəleɪt|verb|To express an idea clearly in words.|يعبر بوضوح|She articulated her concerns clearly.
`);
add('C2','Vocabulary',`
Anachronistic|əˌnækrəˈnɪstɪk|adjective|Belonging to a different historical period.|غير ملائم للعصر|The reference felt anachronistic.
Arbitrary|ˈɑːbɪtrəri|adjective|Based on choice rather than a clear reason.|اعتباطي|The deadline seemed arbitrary.
Circumvent|ˌsɜːkəmˈvent|verb|To find a way around a rule or obstacle.|يلتف على / يتجاوز|They found a way to circumvent the restriction.
Conundrum|kəˈnʌndrəm|noun|A difficult and confusing problem.|معضلة|This presents a legal conundrum.
Disingenuous|ˌdɪsɪnˈdʒenjuəs|adjective|Not completely honest or sincere.|غير صادق|His apology sounded disingenuous.
Eloquent|ˈeləkwənt|adjective|Fluent and persuasive in speaking or writing.|بليغ|She gave an eloquent speech.
Ephemeral|ɪˈfemərəl|adjective|Lasting for a very short time.|عابر|Online trends can be ephemeral.
Exacerbate|ɪɡˈzæsəbeɪt|verb|To make a bad situation worse.|يفاقم|Ignoring the issue could exacerbate it.
Fastidious|fæˈstɪdiəs|adjective|Very attentive to accuracy and detail.|شديد التدقيق|He is fastidious about presentation.
Incongruous|ɪnˈkɒŋɡruəs|adjective|Strange because it does not fit its surroundings.|غير متناسق|The cheerful music felt incongruous.
Insidious|ɪnˈsɪdiəs|adjective|Harmful in a gradual and less obvious way.|خفي الضرر|The policy had an insidious effect.
Meticulous|məˈtɪkjələs|adjective|Showing great attention to detail.|دقيق للغاية|Her research was meticulous.
Obfuscate|ˈɒbfʌskeɪt|verb|To make something difficult to understand.|يغمض المعنى / يعقده|Technical jargon can obfuscate a simple idea.
Pragmatic|præɡˈmætɪk|adjective|Dealing with problems in a practical way.|عملي / واقعي|We took a pragmatic approach.
Quintessential|ˌkwɪntɪˈsenʃl|adjective|Representing the most typical example of something.|نموذجي / جوهري|It's a quintessential British tradition.
Reconcile|ˈrekənsaɪl|verb|To make different ideas or facts compatible.|يوفق بين|How can we reconcile these two views?
Ubiquitous|juːˈbɪkwɪtəs|adjective|Present or found everywhere.|واسع الانتشار|Smartphones have become ubiquitous.
Unprecedented|ʌnˈpresɪdentɪd|adjective|Never having happened before.|غير مسبوق|The team faced an unprecedented challenge.
`);
add('','Gen Z Slang',`
No cap|nəʊ kæp|phrase|Honestly; I'm not lying.|من غير كذب / بجد|That was the best game ever, no cap.|Very casual; common online.
Lowkey|ˌləʊˈkiː|adverb|Somewhat or secretly, without making a big deal of it.|نوعاً ما / في السر|I lowkey want to stay home tonight.|Casual; also written low-key in standard English.
Highkey|ˌhaɪˈkiː|adverb|Openly or strongly.|بصراحة وبشدة|I highkey love this song.|Casual; opposite of lowkey.
Cooked|kʊkt|adjective|In trouble, exhausted or unlikely to succeed.|في ورطة / انتهيت|I didn't study for the exam. I'm cooked.|Context matters; can be playful.
Let him cook|let hɪm kʊk|phrase|Let him continue; he might be doing something good.|سيبه يكمل|Wait, let him cook. This idea might work.|Playful encouragement.
Delulu|dɪˈluːluː|adjective|Unrealistically hopeful or delusional.|واهم بطريقة فكاهية|I'm delulu if I think he'll text me back.|Playful; can be insulting.
Bet|bet|interjection|Okay; agreed; sure.|تمام / اتفقنا|Meet at eight? Bet.|Casual; not the literal gambling sense.
Mid|mɪd|adjective|Average or disappointing.|عادي / مش مميز|The film was kind of mid.|Dismissive; avoid when giving formal feedback.
Rizz|rɪz|noun|Charm or skill at attracting someone romantically.|جاذبية في الغزل|He's got serious rizz.|Very casual.
Locked in|lɒkt ɪn|phrase|Fully focused or committed.|مركز تماماً|I'm locked in for my exam tomorrow.|Common in study, gaming and sports.
Slay|sleɪ|verb / interjection|To do something extremely well or look amazing.|أبدعت|You absolutely slayed that presentation.|Enthusiastic, informal praise.
Ate|et|verb|Did something exceptionally well.|أبدع / عملها بإتقان|She ate that performance.|Informal praise; pronunciation can also be eɪt.
It's giving|ɪts ˈɡɪvɪŋ|phrase|It has the vibe or impression of something.|بيدي إحساس بـ|It's giving main character energy.|Usually followed by a description.
Sus|sʌs|adjective|Suspicious or untrustworthy.|مريب / مشكوك فيه|That message looks sus.|Common in gaming and texting.
Ghost|ɡəʊst|verb|To suddenly stop communicating without explanation.|يختفي ويقطع التواصل|He ghosted me after our first date.|Informal, especially dating.
Ick|ɪk|noun|A sudden feeling of dislike or loss of attraction.|نفور مفاجئ|That gave me the ick.|Dating and casual chat.
Touch grass|tʌtʃ ɡrɑːs|phrase|Go outside and reconnect with real life.|ابعد عن النت شوية|You've been arguing online all day. Touch grass.|Can sound rude or teasing.
Rent-free|ˌrent ˈfriː|phrase|Constantly on someone's mind without effort.|مسيطر على تفكيرك|That song lives rent-free in my head.|Usually used with live in someone's head.
Main character energy|meɪn ˈkærəktər ˈenədʒi|phrase|Acting confident as if you are the star of your own story.|إحساس بطل القصة|She's giving main character energy.|Often playful, not literal.
Valid|ˈvælɪd|adjective|Reasonable, understandable or acceptable.|مفهوم / مقبول|That's a valid reason to feel upset.|Also standard English; context changes tone.
NGL|en dʒiː el|abbreviation|Not gonna lie.|مش هكدب|NGL, that was impressive.|Texting; say the full phrase aloud if preferred.
FR|ef ɑː|abbreviation|For real; seriously.|بجد|That was so good, FR.|Informal texting.
IDK|aɪ diː keɪ|abbreviation|I don't know.|معرفش|IDK what to say.|Texting only in most contexts.
IYKYK|aɪ waɪ keɪ waɪ keɪ|abbreviation|If you know, you know.|اللي فاهم فاهم|That feeling after finals. IYKYK.|Refers to shared experiences or inside jokes.
DM|diː em|noun / verb|A private direct message; to send one.|رسالة خاصة|DM me the details.|Common on social media.
W|ˈdʌbljuː|noun|A win or a positive outcome.|مكسب|Getting the internship was a huge W.|Gaming and online chat.
L|el|noun|A loss or a bad outcome.|خسارة|Missing the train was an L.|Gaming and online chat.
Cringe|krɪndʒ|adjective / verb|Embarrassing or making you feel awkward.|محرج / يكسف|That joke was so cringe.|Informal adjective use; can sound harsh.
Aura|ˈɔːrə|noun|An impression of coolness or presence.|هيبة / حضور|He gained aura points for that move.|Playful online usage; not literal points.
Brain rot|breɪn rɒt|noun|Silly repetitive online content, or its perceived effect on thinking.|محتوى عبثي مدمن|My feed is full of brain rot.|Humorous, not a medical diagnosis.
NPC|en piː siː|noun|Someone seen as acting predictably or without independent thought.|شخص بيتصرف بشكل آلي|He called the repetitive replies NPC behaviour.|Can be dehumanising or insulting; avoid targeting people.
GNG|dʒiː en dʒiː|abbreviation|Gang; a casual way to address a friend or group.|يا صاحبي / يا جماعة|What's up, gng?|Meaning depends on context; common in informal chat.
`);
add('','British English',`
Cheers|tʃɪəz|interjection|Thanks; sometimes goodbye.|شكراً / سلام|Cheers for your help.|Informal British English.
Mate|meɪt|noun|A friend; a friendly form of address.|صاحب / يا صاحبي|You alright, mate?|Casual; tone matters.
Knackered|ˈnækəd|adjective|Extremely tired.|مرهق جداً|I'm absolutely knackered after work.|Informal British English.
Chuffed|tʃʌft|adjective|Very pleased or proud.|مبسوط جداً|I'm chuffed with my results.|Informal British English.
Gutted|ˈɡʌtɪd|adjective|Extremely disappointed.|محبط جداً|I'm gutted we lost the match.|Informal British English.
Fancy|ˈfænsi|verb|To feel like having or doing something.|نفسك في|Fancy a cup of tea?|fancy + noun / verb-ing
Dodgy|ˈdɒdʒi|adjective|Unreliable, suspicious or potentially unsafe.|مش مضمون / مشبوه|That website looks a bit dodgy.|Informal British English.
Proper|ˈprɒpə|adverb|Really or very (informal use).|جداً|That was proper good.|Regional and informal; not standard formal usage.
Taking the mick|ˈteɪkɪŋ ðə mɪk|phrase|Making fun of someone or teasing them.|بيتريق|Are you taking the mick?|Informal British expression.
You alright?|juː ɔːlˈraɪt|phrase|A casual greeting, similar to How are you?|عامل إيه؟|You alright, mate? Yeah, you?|Often a greeting, not a serious health question.
Can't be bothered|kɑːnt bi ˈbɒðəd|phrase|Not willing to make the effort.|مليش خلق|I can't be bothered to cook tonight.|Casual; may sound dismissive.
Fair enough|feər ɪˈnʌf|phrase|I accept your explanation or opinion.|ماشي / منطقي|You need more time? Fair enough.|Natural in casual and neutral speech.
`);
add('','Phrasal Verbs',`
Figure out|ˈfɪɡər aʊt|phrasal verb|To understand or find a solution.|يفهم / يحل|I can't figure out this question.
Come across|kʌm əˈkrɒs|phrasal verb|To find something by chance.|يصادف|I came across an interesting article.
Put off|pʊt ɒf|phrasal verb|To delay something.|يؤجل|Don't put off studying until tomorrow.
Run out of|rʌn aʊt əv|phrasal verb|To use all of something.|ينفد منه|We've run out of milk.
Look forward to|lʊk ˈfɔːwəd tuː|phrasal verb|To feel excited about a future event.|يتطلع إلى|I'm looking forward to meeting you.|to + noun or verb-ing
Get along|ɡet əˈlɒŋ|phrasal verb|To have a good relationship.|يتفاهم|I get along well with my classmates.
Bring up|brɪŋ ʌp|phrasal verb|To introduce a topic in conversation.|يفتح موضوع|She brought up an important point.
Turn down|tɜːn daʊn|phrasal verb|To reject an offer or request.|يرفض|He turned down the job offer.
Catch up|kætʃ ʌp|phrasal verb|To reach the same level or exchange recent news.|يلحق / يتبادل الأخبار|Let's catch up over coffee.
Work out|wɜːk aʊt|phrasal verb|To exercise, solve something or end successfully.|يتمرن / يحل|I hope everything works out.
Give up|ɡɪv ʌp|phrasal verb|To stop trying or doing something.|يستسلم / يتوقف|Don't give up on your goals.
Put up with|pʊt ʌp wɪð|phrasal verb|To tolerate something unpleasant.|يتحمل|I can't put up with this noise.
`);
add('','Idioms',`
Break the ice|breɪk ði aɪs|idiom|To make people feel more comfortable socially.|يكسر حاجز الصمت|He told a joke to break the ice.
Under the weather|ˈʌndə ðə ˈweðə|idiom|Feeling slightly ill.|تعبان شوية|I'm feeling under the weather today.
On the same page|ɒn ðə seɪm peɪdʒ|idiom|Having the same understanding or agreement.|متفقين / فاهمين بعض|Let's make sure we're on the same page.
A piece of cake|ə piːs əv keɪk|idiom|Something very easy.|سهل جداً|The first question was a piece of cake.
Call it a day|kɔːl ɪt ə deɪ|idiom|To stop working for the day.|نكتفي بكده النهارده|We've finished the report. Let's call it a day.
Get the hang of|ɡet ðə hæŋ əv|idiom|To learn how to do something.|يتعود على / يتقن|I'm getting the hang of speaking English.
Out of the blue|aʊt əv ðə bluː|idiom|Suddenly and unexpectedly.|فجأة ومن غير مقدمات|He called me out of the blue.
Hit the nail on the head|hɪt ðə neɪl ɒn ðə hed|idiom|To describe the exact issue correctly.|جاب من الآخر|You hit the nail on the head.
Once in a blue moon|wʌns ɪn ə bluː muːn|idiom|Very rarely.|نادراً جداً|I eat fast food once in a blue moon.
Take it with a pinch of salt|teɪk ɪt wɪð ə pɪntʃ əv sɒlt|idiom|To not completely believe something.|ما تصدقش الكلام بالكامل|Take online rumours with a pinch of salt.|British form; US: grain of salt.
Cost an arm and a leg|kɒst ən ɑːm ənd ə leɡ|idiom|To be very expensive.|غالي جداً|That phone costs an arm and a leg.
The ball is in your court|ðə bɔːl ɪz ɪn jɔː kɔːt|idiom|It is your turn to decide or act.|الدور عليك|I've sent the proposal. The ball is in your court.
`);
const GRAMMAR=[
{level:'A1',title:'Present simple',rule:'Use the base verb for routines and facts. Add -s or -es with he, she and it.',example:'I study every day. She studies every day.',q:'He ___ English every day.',options:['study','studies','studying'],answer:1,why:'He is third-person singular, so study becomes studies.'},
{level:'A1',title:'Present continuous',rule:'am / is / are + verb-ing: actions happening now or around now.',example:'I am studying right now.',q:'They ___ dinner at the moment.',options:['are having','has','have had'],answer:0,why:'Use are + having for an action happening now.'},
{level:'A2',title:'Past simple',rule:'Use the past form for finished actions at a definite past time.',example:'I went to university yesterday.',q:'We ___ the film last night.',options:['see','have seen','saw'],answer:2,why:'Last night is a finished past time. The past of see is saw.'},
{level:'A2',title:'Comparatives',rule:'Use -er for many short adjectives, and more with most longer adjectives. Use than to compare.',example:'This course is more useful than the last one.',q:'This bag is ___ than mine.',options:['more cheap','cheaper','cheapest'],answer:1,why:'Cheap is a short adjective: cheaper than.'},
{level:'B1',title:'Present perfect',rule:'have / has + past participle: past experience or a past action connected to now.',example:'I have never visited London.',q:'I ___ my keys, so I cannot open the door.',options:['have lost','lose','am losing'],answer:0,why:'The past action has a present result.'},
{level:'B1',title:'First conditional',rule:'If + present simple, will + base verb: a real future possibility.',example:'If I practise daily, I will improve.',q:'If it rains, we ___ at home.',options:['stayed','will stay','would stay'],answer:1,why:'Use will in the result clause for a real future possibility.'},
{level:'B1',title:'Gerunds and infinitives',rule:'Some verbs take -ing (enjoy, avoid, suggest); others take to + verb (want, decide, manage).',example:'I enjoy reading. I decided to read more.',q:'She suggested ___ a break.',options:['to take','take','taking'],answer:2,why:'Suggest normally takes a gerund, taking.'},
{level:'B2',title:'Second conditional',rule:'If + past simple, would + base verb: imaginary or unlikely present/future situations.',example:'If I had more time, I would travel.',q:'If I were you, I ___ apologise.',options:['will','would','can'],answer:1,why:'The imaginary situation uses would in the result clause.'},
{level:'B2',title:'Passive voice',rule:'be + past participle. Focus on the action or its receiver rather than the person doing it.',example:'The report was written yesterday.',q:'The documents ___ yesterday.',options:['sent','were sending','were sent'],answer:2,why:'The documents received the action: were sent.'},
{level:'C1',title:'Inversion for emphasis',rule:'After negative or restrictive opening adverbs, invert the subject and auxiliary in formal English.',example:'Never have I seen such a beautiful view.',q:'Rarely ___ such a clear explanation.',options:['I hear','do I hear','I do hear'],answer:1,why:'Rarely at the start triggers subject–auxiliary inversion.'},
{level:'C1',title:'Mixed conditional',rule:'Use a past condition with a present result: if + past perfect, would + base verb.',example:'If I had studied harder, I would know the answer now.',q:'If I had slept earlier, I ___ tired now.',options:['would not be','will not be','had not been'],answer:0,why:'The condition is in the past; the result is in the present.'},
{level:'C2',title:'Advanced concessive clauses',rule:'Use much as, however + adjective, or adjective + though for contrast.',example:'Much as I admire his work, I disagree with his argument.',q:'___ difficult it may seem, we must try.',options:['Although','However','Despite'],answer:1,why:'However + adjective introduces a concessive clause.'}
];
