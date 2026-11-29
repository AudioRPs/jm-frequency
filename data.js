/* Every quote below is Joel McCleoud's own words, copied from his YouTube captions,
   with the video id and the second he says it. Checked by verify.py. */

var JM = window.JM = {};

/* ---------- THE STATIONS. His radio dial, his words. ---------- */
JM.stations = [
  { id:"lack",   min:0,  name:"Lack FM",              freq:"88.2",
    line:"You're working hard and still hearing static. The music is already playing. You're just tuned to the wrong station.",
    q:"Unfortunately, a lot of people are tuned into lack FM and they're expecting to attract the music that is on abundance", v:"paVhJAHVVK0", t:854 },
  { id:"worry",  min:40, name:"Worry FM",             freq:"92.6",
    line:"You know the material. Your inner talk is still full of tension, doubt and waiting.",
    q:"But if your mind is still stuck on worry FM or just getting by radio, then you're never going to hear the music of abundance.", v:"xu7sewtTAzs", t:120 },
  { id:"getby",  min:55, name:"Just Getting By Radio", freq:"97.4",
    line:"Some days you're on it. Then the old paradigm pulls you back to normal.",
    q:"But if your mind is still stuck on worry FM or just getting by radio, then you're never going to hear the music of abundance.", v:"xu7sewtTAzs", t:120 },
  { id:"having", min:70, name:"Tuned Into Having",    freq:"102.8",
    line:"Your inner talk sounds like the person who already has it. Now it's repetition until it hardens into fact.",
    q:"But when you're tuned into having, the tone is completely different. It's calm. It assumes that the results already done.", v:"BZOsnEXAmiU", t:162 },
  { id:"abund",  min:85, name:"The Music Of Abundance", freq:"106.9",
    line:"You're living from the end. Relief, naturalness, done. Keep returning to it.",
    q:"You don't get excited about it. You don't wonder if it'll still be yours tomorrow. You just know it's yours. And that's the feeling. relief, naturalness, done.", v:"0uw8eigeYsE", t:446 }
];

/* ---------- THE AREAS. ---------- */
JM.areas = [
  { id:"goal",  name:"The Goal",            short:"Goal",
    step:"Turn your yearly income into a monthly income. Write what you earn a year on one sheet. On another write: I am so happy and grateful now that I earn that number a month. Burn the first sheet.",
    q:"Why don't you turn your yearly income into a monthly income?", v:"vzzBxE0E9V4", t:83 },
  { id:"rep",   name:"Repetition",          short:"Repetition",
    step:"Record your self-image script in your own voice. Listen four times a day for 90 days. Miss one day and you start again.",
    q:"for 90 days in a row and if you miss one day, you start again", v:"ZMl3wYBZcIc", t:412 },
  { id:"inner", name:"Inner Conversation",  short:"Inner talk",
    step:"Set an alarm every hour for 7 days. When it goes off, ask yourself the question below.",
    q:"Am I saying in my head what I would say out loud if it was already done?", v:"Qh2MpvijWzE", t:483 },
  { id:"self",  name:"Self-Image",          short:"Self-image",
    step:"Write down the most you have ever earned in a month. That is your setting. Then write one page, present tense, about the person who earns your goal.",
    q:"that number is your setting", v:"7qn64T2ZTD4", t:328 },
  { id:"feel",  name:"The Feeling",         short:"Feeling",
    step:"Tonight, lights off, step into your end scene through your own eyes. Loop it until it feels a bit boring and fall asleep in it.",
    q:"Boring is good. Boring means normal.", v:"0uw8eigeYsE", t:485 },
  { id:"money", name:"Money",               short:"Money",
    step:"Write money comes to me easily and frequently 15 times when you wake up and 15 times before bed.",
    q:"money comes to me easily and frequently", v:"MuIkjwauxOA", t:374 },
  { id:"act",   name:"Action",              short:"Action",
    step:"Write three things you've been putting off. Circle the one that made your stomach drop. Do it within 24 hours and tell someone when.",
    q:"That's just unfamiliar. It's not dangerous. It's unfamiliar.", v:"BOqqJ0ty9bY", t:113 },
  { id:"env",   name:"Environment & Mentor", short:"Environment",
    step:"Write down the five people you spend the most time with. Then put yourself in one room this week that feels like your goal.",
    q:"That's what environments do. Rooms create emotion. Emotions create decisions. And decisions create income.", v:"R0C3763T9OA", t:282 }
];

/* ---------- THE FREQUENCY TEST. ----------
   dir  1 = the new you. 10 means a high frequency.
   dir -1 = the old paradigm. 10 means a low frequency. */
JM.test = [
  /* THE GOAL */
  { a:"goal", d:1,  s:"I have a C type goal. It's what I really want, not what I know I can do.",
    q:"Now, a C type goal is what you want. It's not what you know you can do. It's not what you think you can do. It's what you really want.", v:"0zUhdhvssKE", t:1073 },
  { a:"goal", d:1,  s:"My goal excites me and scares me at the same time.",
    q:"this fear, it's not a red light, it's a green light", v:"ccJPziw1__4", t:48 },
  { a:"goal", d:1,  s:"I carry my goal card everywhere. It starts with I am so happy and grateful now that.",
    q:"If you're not carrying your goal card, you're carrying your old paradigm.", v:"Khiri4ln3ik", t:491 },
  { a:"goal", d:1,  s:"When I decide, I don't ask if I can afford it. I ask if I want it.",
    q:"I don't ask myself if I can afford it. I ask myself, do I want it?", v:"onvxJxts86U", t:625 },
  { a:"goal", d:1,  s:"My goal is my own love story. Not my partner's, not my parents'.",
    q:"if you make your goal a love story it has to happen", v:"4CAfkEnxjZ8", t:484 },
  { a:"goal", d:-1, s:"If I'm honest, I already know exactly how to reach my goal.",
    q:"If you know how to achieve your goal, it's not a goal. It's a to-do list.", v:"vzzBxE0E9V4", t:43 },
  { a:"goal", d:-1, s:"My goal is about getting away from what I don't want.",
    q:"When you say, \"I don't want to struggle,\" all the universe hears is, \"I struggle.\"", v:"tSSGgCXGF9U", t:78 },
  { a:"goal", d:-1, s:"I keep putting the decision off until I have more information.",
    q:"The only prerequisite to making a decision is, do I want to?", v:"GTtHwCL1j4A", t:165 },

  /* REPETITION */
  { a:"rep", d:1,  s:"I read my goal card many times a day, not just when I remember.",
    q:"You do not have an information problem. You've got a repetition problem.", v:"1xT6fEAqxew", t:0 },
  { a:"rep", d:1,  s:"I write my goal every morning and every evening.",
    q:"last month I had my best month and all I did was this written statement every morning and every evening", v:"d00tWyEL9Vc", t:199 },
  { a:"rep", d:1,  s:"I've recorded my self-image script in my own voice and I listen to it four times a day.",
    q:"record it on your phone in your own voice. Listen to it at least four times a day.", v:"7qn64T2ZTD4", t:907 },
  { a:"rep", d:1,  s:"When I listen, I give it my full attention. It's never in the background.",
    q:"don't play it in the background while you're scrolling on TikTok.", v:"1xT6fEAqxew", t:745 },
  { a:"rep", d:1,  s:"I say my affirmation with feeling, not just the words.",
    q:"I would rather you repeat your affirmation once a day with so much feeling so much gratitude then say it a thousand times with just unemotional words", v:"V8ZNzyQLk7M", t:248 },
  { a:"rep", d:-1, s:"I do it for a few days, then I stop.",
    q:"Guys, your goal isn't failing, okay? It's being out repeated.", v:"1xT6fEAqxew", t:954 },
  { a:"rep", d:-1, s:"I look for the next book or video instead of repeating what I already know.",
    q:"You don't have an information problem. You have an implementation problem.", v:"68cqbcZEJss", t:734 },
  { a:"rep", d:-1, s:"My affirmations feel like I'm lying to myself.",
    q:"Affirmations aren't spells. They're mental reps.", v:"QhlPh5q9ROQ", t:85 },

  /* INNER CONVERSATION */
  { a:"inner", d:1,  s:"In my head I talk as if my goal is already done.",
    q:"Does your inner talking match what you would say audibly had you achieved your goal?", v:"yEWj0FcZxrE", t:0 },
  { a:"inner", d:1,  s:"When the old voice shows up, I say I see you, but that's not who I am anymore. Then I go back to my goal.",
    q:"I see you, but that's not who I am anymore.", v:"5eEsIRMIMfU", t:1720 },
  { a:"inner", d:1,  s:"When I drift, I come back quickly.",
    q:"the skill isn't that you don't hear the old voice. The skill is how quickly you come back.", v:"0uw8eigeYsE", t:726 },
  { a:"inner", d:1,  s:"I ask myself, how does it feel now that it's done?",
    q:"How does it feel now that it's done?", v:"zN6F1KnSKzM", t:287 },
  { a:"inner", d:1,  s:"The first five minutes after I wake up and the last five before bed go on my goal, not my phone.",
    q:"The first five minutes when you wake up in the morning and the last five minutes before you go to bed, they're the portal to your subconscious mind.", v:"o3ZgjKg1u0A", t:553 },
  { a:"inner", d:-1, s:"I catch myself saying I can't wait until, or when am I going to.",
    q:"Thinking of the goal is, I can't wait to earn £10,000 a month. Thinking from the goal is, do you know what? How amazing is it now that I'm earning £10,000 a month? One of those is a wish. The other one is an identity.", v:"7qn64T2ZTD4", t:659 },
  { a:"inner", d:-1, s:"When I slip out of the state, I beat myself up about it.",
    q:"persisting doesn't mean staying in a new state perfectly. I don't. Nobody does. It means returning to it.", v:"0uw8eigeYsE", t:966 },
  { a:"inner", d:-1, s:"I say things like I hope it works, or if I get lucky.",
    q:"So catch yourself when you say things like, \"I hope it works.\" Or, \"If I get lucky,\" and swap those for this is happening or I am making it happen.", v:"xu7sewtTAzs", t:155 },

  /* SELF-IMAGE */
  { a:"self", d:1,  s:"I see myself as the person who already earns my goal.",
    q:"you don't really attract what you want you attract what you are so what you've really got to do is you've got to create a version of you that already has what you want", v:"7k28VIuyjsI", t:0 },
  { a:"self", d:1,  s:"Before a decision I ask, would my future self say yes or no?",
    q:"Would my future self say yes or would my future self say no?", v:"RK5v3kwQIlc", t:791 },
  { a:"self", d:1,  s:"What I put after I am is who I want to become.",
    q:"Now, those two words are I am. Like, whatever you put after I am, you become.", v:"IXMzhvVWC-8", t:49 },
  { a:"self", d:1,  s:"The income I want already feels normal to me.",
    q:"Normal is subconscious.", v:"QjZ8csoCjHA", t:907 },
  { a:"self", d:-1, s:"After a big month, something always pulls me back down.",
    q:"Look, you cannot outperform your self-image. And that's what my mentor Bob Proctor used to say.", v:"7qn64T2ZTD4", t:242 },
  { a:"self", d:-1, s:"I earn about the same as I did last year.",
    q:"97 out of every hundred people make the same amount of money year in and year out", v:"qBoMohWBq-k", t:242 },
  { a:"self", d:-1, s:"Deep down I'm not the kind of person who earns a lot.",
    q:"Your self-image is the financial thermostat of your life.", v:"2nAR4IWvluc", t:74 },

  /* THE FEELING */
  { a:"feel", d:1,  s:"I can feel my goal as done. Relief, naturalness, done.",
    q:"You don't get excited about it. You don't wonder if it'll still be yours tomorrow. You just know it's yours. And that's the feeling. relief, naturalness, done.", v:"0uw8eigeYsE", t:446 },
  { a:"feel", d:1,  s:"I write what I'm grateful for when I wake up, before my phone.",
    q:"You don't get rich and then become grateful. You become grateful and then get rich.", v:"Td6UlMc2VLk", t:320 },
  { a:"feel", d:1,  s:"I thank the universe for my goal before it shows up.",
    q:"you can only be thankful for something that you feel like you have", v:"nkvjBAczPyo", t:84 },
  { a:"feel", d:1,  s:"I see the money in my imagination before I see it in my account.",
    q:"If you do not see large amounts of money in your imagination, you will never see large amounts of money in your bank account.", v:"BoBwMnK6bDA", t:0 },
  { a:"feel", d:1,  s:"My current results don't decide what I think about.",
    q:"Ignoring your reality does not mean pretending circumstances don't exist. It means refusing to let your senses control what you think about.", v:"9t9qW9Nr70g", t:406 },
  { a:"feel", d:-1, s:"I keep checking my bank account, my calendar or my DMs for proof.",
    q:"If you keep checking your calendar or your bank account to confirm your result, then you're not living from the feeling of the wish fulfilled, you're living from the feeling of the wish denied.", v:"MR_4k5KraIM", t:0 },
  { a:"feel", d:-1, s:"My mood goes up and down with what my bank app shows.",
    q:"if you let your present results register in your mind your income cannot change this is a law", v:"8IJyL5A2ydw", t:199 },
  { a:"feel", d:-1, s:"I need this next sale or client badly.",
    q:"Money and clients are always going to move towards the people that don't need them.", v:"GIcEXmGE7e0", t:325 },

  /* MONEY */
  { a:"money", d:1,  s:"I love money, and I say it out loud.",
    q:"Anything that we love increases and anything that we criticize moves out of our lives", v:"XdhRd_bezC0", t:0 },
  { a:"money", d:1,  s:"When money leaves me, I release it with joy.",
    q:"I use it with wisdom. I release it with joy. I send it forth without fear. For I know that under a divine law, it always comes back to me increased and multiplied.", v:"eaNv1mCwiNI", t:1713 },
  { a:"money", d:1,  s:"I know my income is in direct ratio to the service I give.",
    q:"The money you earn is in direct ratio to the service that you give.", v:"OXvbt4mhIg0", t:3209 },
  { a:"money", d:1,  s:"Money comes to me easily and frequently.",
    q:"money comes to me easily and frequently", v:"MuIkjwauxOA", t:374 },
  { a:"money", d:-1, s:"I say I can't afford it.",
    q:"When you make a decision, you find the resources every single time.", v:"onvxJxts86U", t:292 },
  { a:"money", d:-1, s:"Part of me believes money is hard to make.",
    q:"money's hard to make I have to work long and hard for money money's hard to come by money is the root of all evil", v:"q5qWTTGN9mU", t:127 },
  { a:"money", d:-1, s:"I think the answer is to work harder and longer.",
    q:"Money responds to belief, not hard work, not effort, but belief.", v:"HFxnfzWtlOs", t:245 },

  /* ACTION */
  { a:"act", d:1,  s:"I write my goal achieving activities the night before and start on number one.",
    q:"before I go to bed at night I write down six goal achieving activities for the next day and then I wake up I get dressed and I start on number one and I don't move on to the next task until I've done number one.", v:"do-F1-DLqI8", t:0 },
  { a:"act", d:1,  s:"When I feel the fear, I do it scared.",
    q:"Ready means familiar. That's it.", v:"BOqqJ0ty9bY", t:399 },
  { a:"act", d:1,  s:"I make decisions fast and I cut off the other options.",
    q:"the word decide comes from a word that means to cut off. A decision is the death of every other option", v:"PRHRgjJ8j8A", t:331 },
  { a:"act", d:1,  s:"I ask for the sale with belief.",
    q:"Because sales is not about the script. Sales is a transfer of belief. It's not a transfer of information.", v:"7v-_prmzrBU", t:354 },
  { a:"act", d:-1, s:"I wait until I feel ready and confident.",
    q:"But confidence does not come before the action. Confidence is developed through the action.", v:"RK5v3kwQIlc", t:209 },
  { a:"act", d:-1, s:"I've been thinking about the same goal for years.",
    q:"When is enough going to be enough, man?", v:"5eEsIRMIMfU", t:2425 },
  { a:"act", d:-1, s:"I have ideas I never act on.",
    q:"ideas are worthless unless we act on them", v:"q-FS2nWcvMk", t:619 },

  /* ENVIRONMENT & MENTOR */
  { a:"env", d:1,  s:"The five people I spend the most time with are going where I'm going.",
    q:"you're the average of The Five People You spend the most time with and the books that you read", v:"01H4rcd4dxs", t:0 },
  { a:"env", d:1,  s:"Someone holds me accountable to my goal.",
    q:"mentorship is taking out insurance on your goals because accountability is an insurance policy against failure.", v:"4PDMdBcjWNc", t:957 },
  { a:"env", d:1,  s:"I put myself in rooms that feel like my goal.",
    q:"That's what environments do. Rooms create emotion. Emotions create decisions. And decisions create income.", v:"R0C3763T9OA", t:282 },
  { a:"env", d:1,  s:"I only take advice from people who have the results I want.",
    q:"Never take advice of anyone that has not got the results that you want.", v:"6anCvOeIkxc", t:1374 },
  { a:"env", d:-1, s:"I'm trying to do all of this on my own.",
    q:"The only reliable way of changing your programming is through constant spaced repetition of new ideas combined with the help of an experienced mentor.", v:"5eEsIRMIMfU", t:1232 },
  { a:"env", d:-1, s:"The people around me tell me to be realistic.",
    q:"I don't want to catch what they've got", v:"01H4rcd4dxs", t:210 },
  { a:"env", d:-1, s:"My phone is the first thing I touch in the morning.",
    q:"So, here's the rule. No phone for the first 30 minutes when you wake up.", v:"2skeGJV_JPE", t:249 }
];

/* ---------- THE DAILY CHECK. ---------- */
JM.daily = [
  { id:"wake",  s:"Goal card before the phone", sub:"First thing you saw this morning was your goal card.",
    q:"If you're not carrying your goal card, you're carrying your old paradigm.", v:"Khiri4ln3ik", t:491 },
  { id:"grat",  s:"10 things I'm grateful for", sub:"Written on waking. Five you have, five as if they're done.",
    q:"You don't get rich and then become grateful. You become grateful and then get rich.", v:"Td6UlMc2VLk", t:320 },
  { id:"rec",   s:"Self-image recording, four times", sub:"Morning, mid morning, afternoon, before sleep.", count:4,
    q:"all my clients, they have to repeat their self-image script four times every single day.", v:"Oxo0qYKE4_Y", t:2308 },
  { id:"gaa",   s:"Goal achieving activities", sub:"Written last night. Number one done first.",
    q:"before I go to bed at night I write down six goal achieving activities for the next day and then I wake up I get dressed and I start on number one and I don't move on to the next task until I've done number one.", v:"do-F1-DLqI8", t:0 },
  { id:"scared",s:"One thing that scared me", sub:"Done today, not planned for tomorrow.",
    q:"That's just unfamiliar. It's not dangerous. It's unfamiliar.", v:"BOqqJ0ty9bY", t:113 },
  { id:"rev",   s:"Revision before bed", sub:"One moment where the old you took over, replayed the way you wanted it.",
    q:"Every night before bed, pick one moment from the day where the old you took over.", v:"0uw8eigeYsE", t:966 },
  { id:"scene", s:"Fell asleep in the end scene", sub:"Through your own eyes, until it felt boring.",
    q:"Boring is good. Boring means normal.", v:"0uw8eigeYsE", t:485 }
];

JM.scoreboard = {
  state: { s:"Did you live from the state today?", q:"persisting doesn't mean staying in a new state perfectly. I don't. Nobody does. It means returning to it.", v:"0uw8eigeYsE", t:966 },
  invest:{ s:"Did I invest today?", q:"Did I invest today? Yes or no? That's the entire scoreboard", v:"Aze2iIAF3tk", t:577 },
  restart:{ q:"for 90 days in a row and if you miss one day, you start again", v:"ZMl3wYBZcIc", t:412 },
  alarms:{ q:"So, you can do 9:00 a.m., 12:00 p.m., 3:00 p.m., 6:00 p.m., and 9:00 p.m. That's five alarms throughout the day. Okay? Then, when that alarm goes off, you're going to look at your goal card and you're going to say it in your mind 10 times.", v:"SUXq3b0gQSE", t:332 },
  love:{ q:"you've got to fall in love with boring and repetition because that's what's going to get you the result.", v:"SUXq3b0gQSE", t:453 }
};

JM.oldvoice = {
  q:"Look, I acknowledge you, but that's not the person that I am anymore.", v:"IXMzhvVWC-8", t:404,
  q2:"Every time you do it, you're giving nutrients to the new branch and you're starving the old one", v2:"IXMzhvVWC-8", t2:404
};

/* ---------- THE WEEKLY CHECK-IN. Score the last 7 days, 1 to 10. ---------- */
JM.weekly = [
  { a:"rep",   s:"Read my goal card with feeling, many times a day" },
  { a:"rep",   s:"Wrote my goal morning and night" },
  { a:"rep",   s:"Listened to my self-image recording four times a day" },
  { a:"inner", s:"Talked FROM the goal, not OF it" },
  { a:"inner", s:"Came back fast when the old voice showed up" },
  { a:"inner", s:"Protected my first five and last five minutes" },
  { a:"feel",  s:"Felt relief, naturalness, done" },
  { a:"feel",  s:"Stopped checking the bank, calendar and DMs for proof" },
  { a:"feel",  s:"Fell asleep in my end scene" },
  { a:"money", s:"Loved money and released it with joy" },
  { a:"act",   s:"Did one thing a day that scared me" },
  { a:"act",   s:"Started on goal achieving activity number one" },
  { a:"self",  s:"Asked would my future self say yes or no" },
  { a:"env",   s:"Kept away from people and content that pull me back" }
];

/* ---------- THE INNER WEATHER CHECK. His feeling words. ---------- */
JM.weather = {
  q:"what's the weather inside of me right now", v:"XOnb4-XXiws", t:199,
  lack:   ["stress","worry","tension","doubt","waiting","fear","need","hope","frustration","struggle"],
  mid:    ["excitement","hype","motivation","trying"],
  having: ["calm","relief","naturalness","done","satisfaction","gratitude","faith","certainty","confidence","love"],
  changers:[
    { id:"song", name:"A song",                 secs:0 },
    { id:"vis",  name:"60 seconds visualising", secs:60 },
    { id:"grat", name:"One gratitude",          secs:0 },
    { id:"move", name:"30 seconds of movement", secs:30 }
  ],
  qtop:"Step one, write down the top three feelings you have about money. Is it stress? Is it worry? Is it excitement?", vtop:"xu7sewtTAzs", ttop:120,
  qmid:"You don't get excited about it. You don't wonder if it'll still be yours tomorrow. You just know it's yours. And that's the feeling. relief, naturalness, done.", vmid:"0uw8eigeYsE", tmid:446,
  qhope:"Hope says it might happen or maybe it will happen. Faith says it will happen.", vhope:"PiRIMzcc-0s", thope:42
};

/* ---------- COIN OF HEAVEN. ---------- */
JM.coin = {
  q:"You're either spending it on the version of you who hasn't got it yet or investing it in the one who already has it.", v:"Aze2iIAF3tk", t:285,
  q2:"most people land somewhere between 1 and 3 hours every single day", v2:"Aze2iIAF3tk", t2:243,
  spend:["worrying","comparing","defending","replaying"],
  invest:["the end scene","my goal card","gratitude","talking from the goal"]
};

/* ---------- THE PARADIGM TRACKER. ---------- */
JM.paradigm = {
  q:"Your old self is your paradigm.", v:"RK5v3kwQIlc", t:123,
  q2:"That's not you. That's inheritance.", v2:"ss3qxe7VEk8", t2:161,
  q3:"if we tell ourselves a lie over and over again we start to believe that it's true", v3:"V8ZNzyQLk7M", t3:0,
  examples:["Money's hard to make","I have to work long and hard for money","I'm not the kind of person who earns a lot","If I make more then I've got to work harder","I can't afford it"]
};

JM.copy = {
  hero:"Imagine that the money that you want is a radio station. And that station is already playing right now.", heroV:"xu7sewtTAzs", heroT:82,
  dial:"You don't shout at the radio or beg it to play. All you have to do is turn the dial until you're on the right frequency.", dialV:"BZOsnEXAmiU", dialT:162,
  channel:"And that's going to show you what channel you're really tuned into.", channelV:"xu7sewtTAzs", channelT:155,
  knowing:"there's a difference between knowing the path and walking the path.", knowingV:"5eEsIRMIMfU", knowingT:951,
  oldself:"Your old self is your paradigm.", oldselfV:"RK5v3kwQIlc", oldselfT:123,
  call:"I will show you exactly how to get from where you are to where you want to be and I'll help you uncover the blind spots that have been keeping you stuck.", callV:"7UlH3z1ljHU", callT:240,
  results:"Results never lie.", resultsV:"oeB_AY_-dss", resultsT:316,
  card:"This truth is clearly imaged in my conscious mind. It is effectively planted through constant spaced repetition in my subconscious emotional mind. Therefore, it is presently moving into physical form.", cardV:"Khiri4ln3ik", cardT:572,
  stem:"I am so happy and grateful now that",
  date:"And put a date on it. Something like the 1st of March.", dateV:"2yMeL7nXigA", dateT:4090,
  purpose:"make sure that you write something down that you literally don't know how to achieve because that's the real purpose of a goal.", purposeV:"SUXq3b0gQSE", purposeT:293,
  repetition:"You do not have an information problem. You've got a repetition problem.", repetitionV:"1xT6fEAqxew", repetitionT:0,
  persist:"An assumption, even if it's false, if persisted in, will harden into fact.", persistV:"0uw8eigeYsE", persistT:966
};
