/* PAULIE AI knowledge library — part 2 of 2
   General Knowledge · Health and Wellness · Animals and Veterinary · Daily Life · Career and Learning
   Health and veterinary content is educational only — it never diagnoses or prescribes. */
export const TOPICS = [
  /* ---------------- General Knowledge ---------------- */
  {
    id: "united-nations", t: "The United Nations", c: "General Knowledge",
    k: "united nations un international peace security council members",
    a: [
      "The United Nations is an international organisation founded in 1945 to maintain peace and cooperation.",
      "It has 193 member states and works through bodies such as the General Assembly and Security Council.",
      "Its agencies coordinate work on health, food, refugees, children and development."
    ],
    m: [["Security Council", "The body with power to impose sanctions and authorise peacekeeping."], ["General Assembly", "Where every member state has one vote."], ["Specialised agency", "Bodies such as WHO, UNICEF and FAO doing technical work."]],
    x: "The UN cannot enforce its decisions like a world government; it depends on member states agreeing. The five permanent Security Council members hold veto power, which is why action on some conflicts stalls. Beyond peace and security, its agencies set standards and coordinate responses to health and humanitarian crises.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/United_Nations"]]
  },
  {
    id: "internet-history", t: "History of the Internet", c: "General Knowledge",
    k: "internet history arpanet tcp ip web invention 1969",
    a: [
      "The internet grew out of ARPANET, a US research network first connected in 1969.",
      "The key breakthrough was TCP/IP, adopted in 1983, which let different networks talk to each other.",
      "The World Wide Web, created at CERN in 1989, made it usable for everyone."
    ],
    m: [["ARPANET", "The experimental network that preceded the internet."], ["TCP/IP", "The addressing and delivery rules the internet still runs on."], ["Tim Berners-Lee", "The inventor of the World Wide Web."]],
    x: "The internet is the network; the web is one service running on it. Open standards rather than a single owner allowed it to grow globally. Commercial access in the 1990s, broadband, mobile and then cloud computing each changed who could get online and what they could do.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/History_of_the_Internet"]]
  },
  {
    id: "human-rights", t: "Human Rights", c: "General Knowledge",
    k: "human rights universal declaration freedoms law equality",
    a: [
      "Human rights are basic entitlements every person holds simply by being human.",
      "The Universal Declaration of Human Rights, adopted in 1948, set out 30 articles covering freedoms and protections.",
      "They are protected in law through national constitutions and international treaties."
    ],
    m: [["Universal Declaration", "The 1948 document that defined modern human rights."], ["Civil and political rights", "Freedoms such as speech, assembly and fair trial."], ["Economic and social rights", "Entitlements such as education, health and work."]],
    x: "Rights are not absolute — most are balanced against the rights of others and limited by law. Enforcement varies widely, which is why courts, independent media and civil society matter as much as the documents themselves. Regional systems in Europe, Africa and the Americas add their own courts and commissions.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Human_rights"]]
  },
  {
    id: "web-vs-internet", t: "The Web vs the Internet", c: "General Knowledge",
    k: "web internet difference world wide web http browsers",
    a: [
      "The internet is the global network of connected computers.",
      "The World Wide Web is a service that runs on top of it, made of pages linked by hyperlinks.",
      "Email, video calls and online games are also on the internet but are not the web."
    ],
    m: [["Hyperlink", "A clickable link from one document to another."], ["Browser", "Software that requests and displays web pages."], ["Protocol", "An agreed set of rules for communication."]],
    x: "The distinction matters when diagnosing problems: if email works but websites do not, the internet connection is fine and the issue is with the web service or DNS. The web uses HTTP and HTTPS; the internet itself runs on TCP/IP and many other protocols.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/World_Wide_Web"]]
  },
  {
    id: "time-zones", t: "Time Zones", c: "General Knowledge",
    k: "time zones utc gmt daylight saving offset clock travel",
    a: [
      "Time zones divide the world into regions that share the same clock time.",
      "Offsets are measured from UTC, the global reference time.",
      "Some countries shift an hour for daylight saving, which changes their offset part of the year."
    ],
    m: [["UTC", "Coordinated Universal Time, the world's time standard."], ["Daylight saving", "Seasonal clock shifts used in some countries."], ["International Date Line", "The boundary where the calendar date changes."]],
    x: "There are roughly 24 standard zones, but real boundaries follow national and regional borders, so some offsets differ by 30 or 45 minutes. When scheduling across countries, always convert to UTC first, then to local time — that avoids daylight-saving mistakes.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Time_zone"]]
  },
  {
    id: "currency-exchange", t: "Currency and Exchange Rates", c: "General Knowledge",
    k: "currency exchange rate forex money trade inflation",
    a: [
      "An exchange rate is the price of one currency expressed in another.",
      "Rates move constantly with trade, interest rates, inflation and market confidence.",
      "A weaker currency makes exports cheaper abroad but imports more expensive at home."
    ],
    m: [["Appreciation", "When a currency gains value against another."], ["Depreciation", "When a currency loses value against another."], ["Spread", "The gap between buying and selling prices at a bureau."]],
    x: "Central banks influence rates through interest rate policy, but no one sets them by decree in a free market. For travellers, the rate you see online is not the rate you get — fees and spreads are hidden in the final price. Compare the total cost, not the headline rate.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Exchange_rate"]]
  },
  {
    id: "democracy", t: "Democracy", c: "General Knowledge",
    k: "democracy government elections voting parliament constitution",
    a: [
      "Democracy is a system where political power comes from the people, usually through elections.",
      "It depends on free and fair votes, rule of law, and protection of minority rights.",
      "Most democracies also rely on an independent judiciary, a free press and peaceful transfer of power."
    ],
    m: [["Rule of law", "Everyone, including the government, is bound by the law."], ["Separation of powers", "Dividing authority between legislature, executive and courts."], ["Universal suffrage", "The right of all adult citizens to vote."]],
    x: "Democracies take many forms — presidential, parliamentary, federal — and no single model fits every country. Elections alone are not enough: without independent courts, free information and the ability to remove leaders peacefully, the label means little. Checks and balances are the practical machinery.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Democracy"]]
  },
  {
    id: "world-languages", t: "Languages of the World", c: "General Knowledge",
    k: "languages world mandarin english spanish language families speakers",
    a: [
      "Around 7,000 languages are spoken today, grouped into families with shared ancestry.",
      "Mandarin Chinese has the most native speakers; English has the most total speakers.",
      "Hundreds of languages have very few speakers left and are at risk of disappearing."
    ],
    m: [["Language family", "A group of languages descended from a common ancestor."], ["Endangered language", "One with few remaining speakers and little transmission to children."], ["Bilingualism", "Using two languages, which has cognitive and practical benefits."]],
    x: "Language diversity is concentrated: a small number of languages account for most speakers worldwide. Writing systems vary independently of language families — Arabic script, for example, is used for many unrelated languages. Documentation projects are racing to record endangered languages before their last speakers are gone.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers"]]
  },
  {
    id: "olympic-games", t: "The Olympic Games", c: "General Knowledge",
    k: "olympic games sports summer winter ioc history medals",
    a: [
      "The modern Olympic Games are an international multi-sport event held every four years.",
      "Summer and Winter Games alternate on a two-year cycle.",
      "They are organised by the International Olympic Committee with a host city chosen years in advance."
    ],
    m: [["IOC", "The International Olympic Committee, which governs the Games."], ["Olympiad", "The four-year period between Summer Games."], ["Paralympics", "The parallel Games for athletes with disabilities."]],
    x: "The ancient Games ran in Greece for centuries before ending in the fourth century. The modern version began in Athens in 1896. Hosting is expensive and often contested, which is why recent bids have focused on using existing venues rather than building new ones.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Olympic_Games"]]
  },
  {
    id: "latitude-longitude", t: "Latitude and Longitude", c: "General Knowledge",
    k: "latitude longitude coordinates maps gps equator meridian navigation",
    a: [
      "Latitude and longitude are a grid of imaginary lines used to locate any point on Earth.",
      "Latitude measures distance north or south of the equator, from 0 to 90 degrees.",
      "Longitude measures distance east or west of the prime meridian, from 0 to 180 degrees."
    ],
    m: [["Equator", "The 0 degree latitude line circling Earth's middle."], ["Prime meridian", "The 0 degree longitude line through Greenwich."], ["GPS", "Satellite navigation that reports your coordinates."]],
    x: "A coordinate pair is written latitude first, then longitude. One degree of latitude is about 111 km everywhere; one degree of longitude shrinks towards the poles. The grid is what makes maps, shipping routes and phone navigation possible.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Geographic_coordinate_system"]]
  },

  /* ---------------- Health and Wellness ---------------- */
  {
    id: "balanced-diet", t: "A Balanced Diet", c: "Health and Wellness",
    k: "balanced diet nutrition food groups vitamins protein vegetables health",
    a: [
      "A balanced diet gives your body the energy and nutrients it needs from a variety of foods.",
      "It centres on vegetables, fruit, whole grains, protein and healthy fats, with limited added sugar and salt.",
      "No single food provides everything — variety and portion size matter more than any superfood."
    ],
    m: [["Macronutrients", "Carbohydrates, protein and fat, which supply energy."], ["Micronutrients", "Vitamins and minerals needed in small amounts."], ["Fibre", "Plant material that supports digestion and gut health."]],
    x: "A practical plate is roughly half vegetables and fruit, a quarter whole grains, and a quarter protein, with water as the default drink. Eating patterns matter more than individual meals. This is general education — for personal advice, especially with a medical condition, speak to a qualified dietitian or doctor.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Healthy_diet"]]
  },
  {
    id: "sleep-hygiene", t: "Sleep Hygiene", c: "Health and Wellness",
    k: "sleep hygiene insomnia rest routine bedtime screen light",
    a: [
      "Sleep hygiene is the set of habits that make good sleep more likely.",
      "Consistent bed and wake times, a dark cool room and less screen light in the evening all help.",
      "Caffeine and alcohol close to bedtime disrupt sleep quality even when you fall asleep quickly."
    ],
    m: [["Circadian rhythm", "Your internal 24-hour body clock."], ["Melatonin", "A hormone released in darkness that signals sleep time."], ["Sleep debt", "The accumulated effect of regularly sleeping too little."]],
    x: "Adults generally need seven to nine hours. Keep the bedroom for sleep, get daylight early in the day, and avoid heavy meals late at night. If poor sleep persists for weeks, or you snore heavily and feel exhausted, that is a medical matter — see a qualified professional rather than self-treating.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Sleep_hygiene"]]
  },
  {
    id: "hydration", t: "Hydration", c: "Health and Wellness",
    k: "hydration water drinking fluids dehydration heat electrolytes",
    a: [
      "Hydration means replacing the water your body loses through breathing, sweating and waste.",
      "Needs vary with body size, activity, climate and diet — thirst is a useful everyday guide.",
      "Water is usually the best choice; very long or intense exercise may need electrolytes."
    ],
    m: [["Dehydration", "When water loss outpaces intake, causing thirst, dark urine and fatigue."], ["Electrolytes", "Minerals such as sodium and potassium that carry electrical signals."], ["Urine colour", "A simple everyday indicator of hydration."]],
    x: "Pale yellow urine and infrequent thirst usually indicate adequate hydration. More is not always better — drinking extreme amounts quickly can dangerously dilute sodium. Older adults and people exercising in heat often need to drink before they feel thirsty. Medical advice should guide fluid limits in heart or kidney conditions.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Drinking_water"]]
  },
  {
    id: "cardiovascular-exercise", t: "Cardiovascular Exercise", c: "Health and Wellness",
    k: "cardio cardiovascular exercise running heart fitness aerobic",
    a: [
      "Cardiovascular exercise raises your heart rate and breathing for a sustained period.",
      "Examples include brisk walking, running, cycling, swimming and dancing.",
      "Regular cardio strengthens the heart, improves stamina and supports mental wellbeing."
    ],
    m: [["Aerobic", "Exercise with oxygen, done at a sustainable pace."], ["Heart rate zones", "Ranges that describe exercise intensity."], ["Recovery", "Rest that lets the body adapt and grow stronger."]],
    x: "A common public-health guideline is around 150 minutes of moderate activity per week, plus strength work twice a week. Start below your limit and build gradually; consistency beats intensity. If you have a heart condition, are pregnant, or have been inactive for years, check with a healthcare professional before starting hard training.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Aerobic_exercise"]]
  },
  {
    id: "stress-management", t: "Stress Management", c: "Health and Wellness",
    k: "stress management anxiety breathing relaxation mental health coping",
    a: [
      "Stress is the body's response to pressure; short bursts help, but prolonged stress wears you down.",
      "Slow breathing, movement, sleep and talking to someone are among the most reliable ways to lower it.",
      "Naming what you can control and what you cannot reduces the load."
    ],
    m: [["Fight or flight", "The automatic response to a perceived threat."], ["Cortisol", "A stress hormone that rises under prolonged pressure."], ["Grounding", "Techniques that bring attention back to the present."]],
    x: "Useful habits include regular exercise, limiting caffeine, protecting sleep and scheduling breaks. Slow breathing — around six breaths a minute — calms the nervous system within a minute or two. If stress is affecting sleep, work or relationships for weeks, that deserves professional support; this is education, not a diagnosis.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Stress_management"]]
  },
  {
    id: "mental-health-basics", t: "Mental Health Basics", c: "Health and Wellness",
    k: "mental health anxiety depression wellbeing support therapy",
    a: [
      "Mental health is about how you think, feel and cope with everyday life.",
      "It exists on a spectrum — everyone moves along it, and difficult periods are common.",
      "Talking to a professional early usually makes things easier, not harder."
    ],
    m: [["Stigma", "Shame attached to a condition, which stops people seeking help."], ["Therapy", "Structured talking treatment with a trained professional."], ["Warning signs", "Persistent low mood, withdrawal or hopelessness that lasts weeks."]],
    x: "Sleep, movement, connection and routine support mental health, but they are not a substitute for treatment when symptoms are significant. If you or someone near you is in crisis, contact local emergency services or a crisis line immediately. This is general education and cannot assess your individual situation.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Mental_health"]]
  },
  {
    id: "immune-system", t: "The Immune System", c: "Health and Wellness",
    k: "immune system immunity white blood cells antibodies infection defence",
    a: [
      "The immune system is the body's defence network against bacteria, viruses and other threats.",
      "It has fast innate defences and slower adaptive defences that remember specific invaders.",
      "Sleep, nutrition and vaccination all support how well it works."
    ],
    m: [["White blood cells", "The main cells that detect and attack threats."], ["Antibody", "A protein that locks onto a specific target."], ["Inflammation", "A normal response that brings defences to a site."]],
    x: "The adaptive system keeps memory cells, which is why you rarely catch the same virus twice in the same form and why vaccines work. You cannot simply boost the immune system with a supplement — an overactive immune response can itself cause harm. Persistent infections or unusual symptoms need medical assessment.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Immune_system"]]
  },
  {
    id: "blood-pressure", t: "Blood Pressure", c: "Health and Wellness",
    k: "blood pressure hypertension systolic diastolic heart measurement",
    a: [
      "Blood pressure is the force of blood pushing against artery walls, written as two numbers.",
      "The first is systolic pressure when the heart beats; the second is diastolic pressure between beats.",
      "Persistently high pressure strains the heart, brain and kidneys, often with no symptoms."
    ],
    m: [["Hypertension", "Chronically high blood pressure, a major risk factor for stroke."], ["Systolic", "The higher number, measured during a heartbeat."], ["Cuff size", "A badly fitting cuff gives inaccurate readings."]],
    x: "Measurements vary through the day, so single readings prove little — trends matter. Salt intake, weight, activity, alcohol and stress all influence blood pressure. Diagnosis and any treatment must come from a qualified clinician; never start, stop or change medication based on an app or an article.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Blood_pressure"]]
  },
  {
    id: "diabetes-basics", t: "Diabetes Basics", c: "Health and Wellness",
    k: "diabetes blood sugar insulin glucose type 1 type 2",
    a: [
      "Diabetes is a condition where blood glucose stays too high because insulin is missing or not working properly.",
      "Type 1 is an autoimmune condition; type 2 is more common and linked to insulin resistance.",
      "Management usually combines monitoring, food choices, activity and prescribed medication."
    ],
    m: [["Insulin", "The hormone that moves glucose from blood into cells."], ["HbA1c", "A blood test showing average glucose over about three months."], ["Hypoglycaemia", "Dangerously low blood sugar, most common with insulin treatment."]],
    x: "Early type 2 diabetes often has no obvious symptoms, which is why screening matters for people at higher risk. Consistent meals, movement and weight management help, but they do not replace prescribed treatment. All decisions about medication and targets belong with a qualified diabetes clinician.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Diabetes"]]
  },
  {
    id: "first-aid-basics", t: "First Aid Basics", c: "Health and Wellness",
    k: "first aid cpr bleeding burns emergency recovery position",
    a: [
      "First aid is the immediate help given before professional medical care arrives.",
      "The priorities are safety, checking response and breathing, calling emergency services, then treating bleeding or injury.",
      "Hands-on training matters — reading about CPR is not the same as practising it."
    ],
    m: [["Recovery position", "Lying someone on their side to keep the airway clear."], ["CPR", "Chest compressions, and rescue breaths if trained, for someone not breathing."], ["DRSABCD", "A common first-aid action sequence: danger, response, send for help, airway, breathing, CPR, defibrillator."]],
    x: "Always check that the scene is safe before helping, and call your local emergency number early. Control severe bleeding with firm direct pressure. Cool burns with running water for around twenty minutes — not ice. Take a certified first-aid course; this summary is education, not a substitute for training.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/First_aid"]]
  },

  /* ---------------- Animals and Veterinary ---------------- */
  {
    id: "dog-nutrition", t: "Dog Nutrition", c: "Animals and Veterinary",
    k: "dog nutrition food diet protein feeding puppy pet health",
    a: [
      "Dogs are omnivores and need a complete diet with protein, fat, carbohydrates, vitamins and minerals.",
      "Feeding amounts should follow body condition, age and activity — not the bag alone.",
      "Some human foods are dangerous to dogs, including chocolate, grapes, onions and xylitol."
    ],
    m: [["Body condition score", "A hands-on check of ribs and waist to judge weight."], ["Life-stage diet", "Food formulated for puppy, adult or senior needs."], ["Toxic foods", "Chocolate, grapes and raisins, onions, xylitol, alcohol."]],
    x: "Choose a diet labelled complete and balanced for your dog's life stage, and transition foods gradually over about a week. Treats should stay a small share of daily calories. Sudden appetite loss, weight change or digestive upset warrants a veterinary visit — this is educational information, not a diagnosis or a feeding prescription.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Dog_food"]]
  },
  {
    id: "cat-nutrition", t: "Cat Nutrition", c: "Animals and Veterinary",
    k: "cat nutrition food diet taurine protein wet food pet health",
    a: [
      "Cats are obligate carnivores and need animal protein, including taurine, in their diet.",
      "They naturally take in water with food, so wet food helps support hydration.",
      "Cats should not be fed dog food, and several human foods are toxic to them."
    ],
    m: [["Taurine", "An amino acid essential for cats' heart and eye health."], ["Obligate carnivore", "An animal that must eat animal tissue to thrive."], ["Toxic foods", "Onions, garlic, chocolate, alcohol, xylitol, lilies."]],
    x: "Portion control matters because obesity is common in indoor cats. Free-feeding dry food makes intake hard to track. Cats hide illness well, so changes in appetite, drinking, litter habits or weight should be checked by a veterinarian. This is general education, not a dietary prescription.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Cat_food"]]
  },
  {
    id: "pet-vaccination", t: "Vaccination in Pets", c: "Animals and Veterinary",
    k: "pet vaccination dogs cats vaccines core rabies schedule immunity",
    a: [
      "Vaccines protect pets from serious infectious diseases and reduce spread to other animals.",
      "Core vaccines are recommended for all dogs or cats; others depend on lifestyle and local risk.",
      "Your veterinarian sets the schedule, including boosters, for your animal and region."
    ],
    m: [["Core vaccine", "One recommended for every animal of that species."], ["Booster", "A repeat dose that maintains protection over time."], ["Rabies", "A fatal disease that is legally controlled in many countries."]],
    x: "Puppies and kittens usually receive a series of doses because maternal antibodies fade at an unpredictable rate. Adult boosters are based on the vaccine type, local law and individual risk. Mild lethargy or soreness for a day is common; a severe reaction needs urgent veterinary care. Never self-vaccinate.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Vaccination_of_dogs"]]
  },
  {
    id: "pet-dental-care", t: "Pet Dental Care", c: "Animals and Veterinary",
    k: "pet dental care teeth brushing periodontal dogs cats gums",
    a: [
      "Dental disease is one of the most common health problems in dogs and cats.",
      "Plaque hardens into tartar, irritates gums and can lead to infection and tooth loss.",
      "Daily brushing with pet-safe toothpaste is the most effective home prevention."
    ],
    m: [["Periodontal disease", "Infection of the tissues around the teeth."], ["Tartar", "Hardened plaque that brushing cannot remove."], ["Bad breath", "Often a sign of dental disease, not just a nuisance."]],
    x: "Never use human toothpaste — it contains fluoride and sweeteners that pets should not swallow. Start brushing gradually and reward tolerance. Dental chews and diets help but do not replace brushing. Professional cleaning under anaesthetic is a veterinary decision, and persistent bad breath deserves an examination.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Periodontal_disease_in_dogs"]]
  },
  {
    id: "common-dog-illnesses", t: "Common Dog Illnesses", c: "Animals and Veterinary",
    k: "dog illness symptoms vomiting diarrhoea arthritis ear infection vet",
    a: [
      "Common canine problems include ear infections, skin allergies, dental disease, arthritis and digestive upsets.",
      "Early signs are often subtle: scratching, limping, changes in appetite or behaviour.",
      "Many conditions are treatable, but they need a proper veterinary examination to identify."
    ],
    m: [["Ear infection", "Head shaking and ear odour are typical signs."], ["Arthritis", "Stiffness that worsens after rest or in cold weather."], ["Parasites", "Fleas, ticks and worms, often preventable with routine treatment."]],
    x: "Never give human medicines to a dog without veterinary advice — several common painkillers are toxic to them. Note when symptoms started and what changed in food or environment, as that history helps the vet. This is educational information and cannot diagnose your animal.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Dog_health"]]
  },
  {
    id: "livestock-care", t: "Livestock Care Basics", c: "Animals and Veterinary",
    k: "livestock care cattle goats sheep farming animal husbandry",
    a: [
      "Good livestock care rests on clean water, adequate feed, shelter and low-stress handling.",
      "Regular observation catches illness early, when treatment is simplest.",
      "Herd health depends on biosecurity — limiting how disease enters the farm."
    ],
    m: [["Biosecurity", "Practices that stop disease entering or spreading."], ["Body condition score", "A hands-on measure of fat cover and health."], ["Quarantine", "Separating new or sick animals to prevent spread."]],
    x: "Record-keeping — feed, treatments, births, losses — turns guesswork into management. Vaccination and parasite programmes should be planned with a veterinarian for your species and region. Withdrawal periods for any medicine must be followed strictly if animals enter the food chain.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Animal_husbandry"]]
  },
  {
    id: "body-condition-score", t: "Body Condition Score", c: "Animals and Veterinary",
    k: "body condition score bcs weight ribs animal obesity assessment",
    a: [
      "Body condition scoring estimates fat cover by feeling the ribs, spine and waist.",
      "It is more reliable than weight alone because ideal weight differs by breed and size.",
      "Scores usually run from 1 (emaciated) to 9 (obese), with 4 to 5 being ideal for most pets."
    ],
    m: [["Rib feel", "Ribs should be easy to feel but not sharply visible."], ["Waist", "A visible tuck behind the ribs when viewed from above."], ["Obesity risk", "Extra weight worsens arthritis, diabetes and heart strain."]],
    x: "Run your hands along the ribcage and look at the animal from above and from the side. Ask your veterinarian to show you the scale once, then check monthly. Sudden weight loss or gain without a diet change is a reason for a veterinary visit, not a home remedy.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Body_condition_score"]]
  },
  {
    id: "parasite-control", t: "Parasite Control in Pets", c: "Animals and Veterinary",
    k: "parasite control fleas ticks worms prevention pets treatment",
    a: [
      "Fleas, ticks, mites and worms are common in pets and some can affect people too.",
      "Prevention is far easier than treatment, and products differ by species, weight and age.",
      "Never use a dog product on a cat — some ingredients are fatal to cats."
    ],
    m: [["Zoonosis", "A disease that can pass from animals to humans."], ["Tick-borne disease", "Illness spread by tick bites, including Lyme disease."], ["Life cycle", "Breaking it is what makes control work long term."]],
    x: "Treat all pets in the household together and follow the product's interval exactly. Wash bedding and vacuum regularly during a flea outbreak. Ask your veterinarian which product suits your pet's age, weight and local risk — dosing errors cause real harm, so this article gives no dosages.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Flea"]]
  },
  {
    id: "pet-first-aid", t: "Pet First Aid", c: "Animals and Veterinary",
    k: "pet first aid emergency dog cat bleeding poisoning choking vet",
    a: [
      "Pet first aid stabilises an animal until a veterinarian can take over.",
      "Priorities are safety for you, then airway, breathing, bleeding and shock.",
      "Call a veterinary practice or emergency clinic immediately — do not wait to see if it improves."
    ],
    m: [["Shock", "Pale gums, weakness and rapid breathing after injury."], ["Poisoning", "Common causes include chocolate, grapes, lilies and antifreeze."], ["Muzzle safety", "An injured animal may bite even if it never has before."]],
    x: "Keep the animal warm and calm, control bleeding with direct pressure, and do not induce vomiting unless a vet tells you to. Bring packaging from anything it may have eaten. This is educational information only; it does not replace veterinary assessment or instruction.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Veterinary_emergency_medicine"]]
  },
  {
    id: "zoonotic-diseases", t: "Zoonotic Diseases", c: "Animals and Veterinary",
    k: "zoonotic disease animals humans rabies ringworm salmonella prevention",
    a: [
      "A zoonotic disease can pass from animals to people.",
      "Examples include rabies, ringworm, salmonella and some parasitic infections.",
      "Hand washing, vaccination and parasite control greatly reduce the risk."
    ],
    m: [["Vector", "An organism such as a tick or mosquito that carries disease."], ["Ringworm", "A fungal skin infection, despite the name."], ["Rabies", "A fatal viral disease preventable by vaccination."]],
    x: "Most transmission is preventable with basic hygiene: wash hands after handling animals, keep food areas separate, and control parasites. Pregnant people and immunocompromised people should take extra care with cat litter and livestock. Any animal bite that breaks the skin needs prompt medical advice.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Zoonosis"]]
  },

  /* ---------------- Daily Life ---------------- */
  {
    id: "budgeting-basics", t: "Budgeting Basics", c: "Daily Life",
    k: "budgeting budget money savings expenses income personal finance",
    a: [
      "A budget is a plan for where your money goes before it goes there.",
      "List income, then fixed costs, then variable spending, and decide what to save first.",
      "Reviewing it monthly is what makes it work — a budget you never check is just a wish."
    ],
    m: [["Fixed vs variable", "Costs that stay the same versus ones you control monthly."], ["Emergency fund", "Savings set aside for unexpected costs."], ["Pay yourself first", "Saving before discretionary spending."]],
    x: "A common starting split is needs, wants and savings, but the right proportions depend on your income and obligations. Track spending for one month to see reality before setting limits. Automating a transfer on payday is more reliable than relying on willpower. This is general education, not financial advice.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Personal_budget"]]
  },
  {
    id: "food-storage-safety", t: "Food Storage Safety", c: "Daily Life",
    k: "food storage safety fridge freezer leftovers expiry bacteria kitchen",
    a: [
      "Most food poisoning comes from food kept too long or at the wrong temperature.",
      "Keep cold food cold, hot food hot, and refrigerate leftovers within about two hours.",
      "When in doubt, throw it out — you cannot smell or taste most harmful bacteria."
    ],
    m: [["Danger zone", "Roughly 5 to 60 degrees Celsius, where bacteria multiply fastest."], ["Cross-contamination", "Raw meat juices reaching ready-to-eat food."], ["Use-by vs best-before", "Safety date versus quality date."]],
    x: "Store raw meat below ready-to-eat food in the fridge, use separate boards, and cool leftovers quickly in shallow containers. Freezing pauses bacteria rather than killing them, so thawed food still needs proper cooking. Follow your local food authority's temperature guidance for your appliances.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Food_safety"]]
  },
  {
    id: "home-fire-safety", t: "Home Fire Safety", c: "Daily Life",
    k: "fire safety smoke alarm home escape plan extinguisher kitchen fire",
    a: [
      "Most home fires start in the kitchen, often from unattended cooking.",
      "Working smoke alarms and a practised escape plan save lives more than anything else.",
      "Never use water on an electrical or oil fire, and never re-enter a burning building."
    ],
    m: [["Smoke alarm", "Early warning device that should be tested monthly."], ["Escape route", "Two ways out of each room, agreed in advance."], ["Fire blanket", "A simple way to smother a small pan fire."]],
    x: "Keep cooking areas clear, never leave a hot pan unattended, and turn off appliances when not in use. Close doors at night to slow fire spread. If a fire starts and does not go out immediately, get everyone out, stay out, and call the fire service.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Fire_safety"]]
  },
  {
    id: "time-management", t: "Time Management", c: "Daily Life",
    k: "time management productivity priorities tasks planning focus",
    a: [
      "Time management is deciding what matters most and protecting time for it.",
      "Prioritise by impact, not by what feels urgent or easy.",
      "Planning tomorrow the night before removes most morning friction."
    ],
    m: [["Eisenhower matrix", "Sorting tasks by urgency and importance."], ["Deep work", "Focused time without interruption for demanding tasks."], ["Parkinson's law", "Work expands to fill the time available."]],
    x: "Write down everything, then choose the two or three things that would make the day a success. Batch small tasks and protect one uninterrupted block for real work. Saying no to low-value requests is the part most people skip — and the part that creates the time.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Time_management"]]
  },
  {
    id: "digital-privacy", t: "Digital Privacy", c: "Daily Life",
    k: "digital privacy data security password tracking permissions online",
    a: [
      "Digital privacy is control over who can see and use information about you.",
      "Most exposure comes from ordinary habits: reused passwords, excessive app permissions and public profiles.",
      "A password manager, two-factor authentication and regular permission reviews cover most of the risk."
    ],
    m: [["Data minimisation", "Sharing only what a service actually needs."], ["Tracking", "Following behaviour across sites and apps."], ["Breach", "When data you gave a company is exposed."]],
    x: "Use a unique password per account, stored in a manager, and turn on two-factor authentication everywhere it is offered. Review app permissions and revoke what is unnecessary. Assume anything you post publicly can be copied permanently. Check whether your email appears in known breaches and change those passwords first.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Internet_privacy"]]
  },
  {
    id: "recycling", t: "Recycling", c: "Daily Life",
    k: "recycling waste plastic paper glass compost environment",
    a: [
      "Recycling turns used materials back into raw material for new products.",
      "Clean, correctly sorted items are far more likely to actually be recycled.",
      "Reducing and reusing come before recycling in order of impact."
    ],
    m: [["Contamination", "Wrong or dirty items spoiling a whole batch."], ["Composting", "Breaking down food and plant waste into soil."], ["Circular economy", "Designing products so materials keep circulating."]],
    x: "Rules differ by council and country, so check local guidance rather than guessing. Rinse containers, keep lids separate if required, and never put plastic bags in kerbside recycling. Food waste in landfill produces methane, so composting has a bigger effect than many people expect.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Recycling"]]
  },
  {
    id: "cooking-temperatures", t: "Safe Cooking Temperatures", c: "Daily Life",
    k: "cooking temperature meat thermometer food safety doneness poultry",
    a: [
      "Cooking meat to a safe internal temperature kills harmful bacteria.",
      "A food thermometer is the only reliable way to check — colour and juices are not enough.",
      "Poultry needs a higher internal temperature than whole cuts of beef."
    ],
    m: [["Internal temperature", "The heat at the centre of the food, not the surface."], ["Resting time", "Minutes after cooking when heat equalises and juices settle."], ["Ground meat", "Needs thorough cooking because bacteria are mixed throughout."]],
    x: "Insert the thermometer into the thickest part, avoiding bone and fat. Ground meat and poultry require higher temperatures than steaks, because contamination is on the surface for whole cuts but throughout for minced meat. Follow your local food safety authority's exact figures for your region.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Food_safety"]]
  },
  {
    id: "emergency-preparedness", t: "Emergency Preparedness", c: "Daily Life",
    k: "emergency preparedness kit plan disaster water supplies evacuation",
    a: [
      "Emergency preparedness means having a plan and supplies before something goes wrong.",
      "Basics are water, non-perishable food, medication, a torch, a power bank and important documents.",
      "Agree a meeting point and know your local emergency alerts and evacuation routes."
    ],
    m: [["Go bag", "A packed bag you can grab in under a minute."], ["Emergency alert", "Official warnings sent to phones in an area."], ["Document copies", "Digital and paper copies of ID and insurance."]],
    x: "Aim for at least several days of water and food per person, plus pet supplies. Store documents in a waterproof bag and keep digital copies somewhere accessible offline. Review the kit twice a year and replace expired items. Follow official local guidance for the risks where you live.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Emergency_management"]]
  },
  {
    id: "car-maintenance", t: "Basic Car Maintenance", c: "Daily Life",
    k: "car maintenance tyres oil brakes service vehicle checks",
    a: [
      "Most breakdowns come from a few neglected basics: tyres, fluids, battery and brakes.",
      "Check tyre pressure monthly and tread depth regularly — both affect safety and fuel use.",
      "Follow the manufacturer's service schedule rather than waiting for a warning light."
    ],
    m: [["Tread depth", "The groove depth that channels water away from the tyre."], ["Coolant", "Fluid that keeps the engine at a safe temperature."], ["Battery terminals", "Corrosion here causes slow or failed starting."]],
    x: "Check oil with the engine cold and on level ground. Look for leaks under the car and listen for new noises. Keep a tyre pressure gauge and a jump-start kit in the boot. Anything involving brakes, steering or suspension should go to a qualified mechanic.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Vehicle_maintenance"]]
  },
  {
    id: "laundry-care", t: "Laundry Care", c: "Daily Life",
    k: "laundry care washing clothes labels fabric detergent stains drying",
    a: [
      "Care labels tell you the maximum temperature, whether to bleach, and how to dry and iron.",
      "Sorting by colour and fabric prevents dye transfer and damage.",
      "Less detergent and cooler washes usually clean just as well and protect clothes longer."
    ],
    m: [["Care label symbols", "Standard icons for washing, bleaching, drying and ironing."], ["Delicates", "Fine fabrics that need gentle cycles or hand washing."], ["Stain timing", "Treating a stain early is far more effective."]],
    x: "Turn garments inside out, close zips, and use a mesh bag for delicates. Hot water shrinks and fades more than cold, so reserve it for bedding and towels. Air drying saves energy and reduces wear. Blot stains rather than rubbing, and check the label before using any treatment.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Laundry"]]
  },

  /* ---------------- Career and Learning ---------------- */
  {
    id: "cv-writing", t: "CV Writing", c: "Career and Learning",
    k: "cv resume writing job application achievements skills layout",
    a: [
      "A CV should show, in seconds, that you can do the job you are applying for.",
      "Lead with achievements and results, not a list of duties.",
      "Keep it to one or two pages, clearly formatted and free of errors."
    ],
    m: [["Achievement statement", "A result with a number attached, such as reduced costs by 15 percent."], ["ATS", "Applicant tracking software that parses your CV before a human sees it."], ["Tailoring", "Adjusting wording to match the specific job advert."]],
    x: "Mirror the language of the job description where it is honest to do so. Use a simple single-column layout so automated systems can read it. Put the most relevant experience first, and cut anything from more than ten years ago unless it is directly relevant. Proofread aloud or have someone else check it.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Curriculum_vitae"]]
  },
  {
    id: "job-interview", t: "Job Interview Preparation", c: "Career and Learning",
    k: "job interview preparation questions star method practice employer",
    a: [
      "Interview preparation is mostly about evidence: specific examples of what you actually did.",
      "The STAR method — situation, task, action, result — keeps answers structured and concise.",
      "Prepare questions to ask; interviews are a two-way assessment."
    ],
    m: [["STAR method", "A structure for answering behavioural questions."], ["Behavioural question", "One that asks for a real past example."], ["Elevator pitch", "A short, clear summary of who you are professionally."]],
    x: "Research the organisation, its customers and recent news, then prepare six to eight strong stories you can adapt to different questions. Rehearse aloud, but do not memorise word for word. At the end, ask about priorities for the first six months — it signals genuine interest.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Job_interview"]]
  },
  {
    id: "salary-negotiation", t: "Salary Negotiation", c: "Career and Learning",
    k: "salary negotiation pay offer benefits raise market value",
    a: [
      "Negotiation works best when you know the market range for the role in your location.",
      "Let the employer make an offer first where possible, then respond with evidence.",
      "Total compensation includes benefits, leave, flexibility and development — not just base pay."
    ],
    m: [["Market rate", "The typical pay range for similar roles in your area."], ["BATNA", "Your best alternative if this offer does not work out."], ["Total compensation", "Base pay plus bonus, benefits and non-cash value."]],
    x: "Anchor on the value you bring, not on your current salary. Ask for the range early and politely, then make one clear, justified counter-offer. Stay collaborative — the goal is agreement, not victory. Get the final package in writing before resigning from your current role.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Negotiation"]]
  },
  {
    id: "linkedin-profile", t: "LinkedIn Profile", c: "Career and Learning",
    k: "linkedin profile professional network headline summary recruiters",
    a: [
      "A strong LinkedIn profile states clearly what you do and who you help.",
      "The headline and first two lines of your summary are what most visitors actually read.",
      "Consistent activity and real connections matter more than keyword stuffing."
    ],
    m: [["Headline", "The line under your name, visible in every search result."], ["Open to work", "A setting that signals availability to recruiters."], ["Social proof", "Recommendations and endorsements from colleagues."]],
    x: "Write your headline as a benefit, not a job title alone. Use the summary to tell a short story with concrete results. Add a clear photo, keep experience entries consistent with your CV, and engage genuinely in your field. Recruiters search by keywords, so use the terms your industry actually uses.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/LinkedIn"]]
  },
  {
    id: "remote-work", t: "Remote Work", c: "Career and Learning",
    k: "remote work working from home productivity communication boundaries",
    a: [
      "Remote work replaces office presence with written communication and clear outcomes.",
      "Over-communicating progress prevents most misunderstandings.",
      "Separating work space and time protects focus and prevents burnout."
    ],
    m: [["Async communication", "Messages answered later rather than in real time."], ["Boundaries", "Deliberate limits between work and personal time."], ["Outcome-based work", "Measuring results rather than hours online."]],
    x: "Agree response-time expectations with your team and write decisions down where everyone can find them. Start the day with a plan and end it with a shutdown routine. Video calls are for discussion; documents are for detail. Watch for isolation — schedule real human contact, not just meetings.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Remote_work"]]
  },
  {
    id: "soft-skills", t: "Soft Skills", c: "Career and Learning",
    k: "soft skills communication teamwork empathy problem solving employability",
    a: [
      "Soft skills are the human abilities that make technical skills usable: communication, teamwork, empathy and reliability.",
      "They are learned through practice and feedback, not talent.",
      "Employers consistently rank them among the hardest qualities to find."
    ],
    m: [["Active listening", "Listening to understand rather than to reply."], ["Feedback", "Specific, timely information that improves performance."], ["Emotional intelligence", "Noticing and managing emotions in yourself and others."]],
    x: "Start with one behaviour: summarise what someone said before responding, or ask a clarifying question instead of assuming. Ask for specific feedback after a project and act on one point. Reliability — doing what you said, when you said — is the most underrated soft skill of all.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Soft_skills"]]
  },
  {
    id: "professional-networking", t: "Professional Networking", c: "Career and Learning",
    k: "networking professional contacts relationships career mentors events",
    a: [
      "Networking is building genuine relationships, not collecting contacts.",
      "The strongest networks are made of people who know what you are good at.",
      "Give help before you need it — reciprocity is what sustains a network."
    ],
    m: [["Weak ties", "Acquaintances who connect you to opportunities outside your circle."], ["Warm introduction", "A referral from someone who knows you both."], ["Follow-up", "A short message after meeting, which most people skip."]],
    x: "Choose a few people to stay in real contact with rather than adding everyone. Share useful things without asking for anything. When you do ask, be specific about the help you need and make it easy to say yes. Maintain a simple note of who you met and what you discussed.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Networking"]]
  },
  {
    id: "career-change", t: "Changing Career", c: "Career and Learning",
    k: "career change transition skills new job retraining planning",
    a: [
      "A career change is usually built on transferable skills rather than starting from zero.",
      "Identify what you already do well, then find roles where those skills are valued.",
      "Small experiments — a course, a side project, a volunteer role — reduce the risk."
    ],
    m: [["Transferable skills", "Abilities that apply across industries, such as analysis or client management."], ["Informational interview", "A conversation with someone doing the job you want."], ["Bridge role", "A position that sits between your old and new field."]],
    x: "Talk to people already in the target field before committing to retraining. Test the work with a small project or short course. Expect a transition period where your title or pay may shift. Frame your background as an advantage — domain knowledge plus new skills is often more valuable than either alone.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Career_change"]]
  },
  {
    id: "freelancing-basics", t: "Freelancing Basics", c: "Career and Learning",
    k: "freelancing freelance clients contracts pricing invoicing self employed",
    a: [
      "Freelancing means selling your skills directly to clients instead of being employed by one.",
      "The work is only half the job — pricing, contracts and invoicing are the other half.",
      "A written agreement and a deposit protect you more than trust alone."
    ],
    m: [["Scope creep", "Work expanding beyond what was agreed and priced."], ["Retainer", "A recurring fee for ongoing availability or work."], ["Cash flow gap", "The delay between doing work and being paid."]],
    x: "Price by the value of the outcome, not just hours. Always agree scope, deliverables, payment terms and revision limits in writing. Invoice promptly and follow up on late payments. Keep business and personal money separate, and set aside money for tax from each payment.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Freelancer"]]
  },
  {
    id: "upskilling", t: "Upskilling", c: "Career and Learning",
    k: "upskilling skills learning career development training future work",
    a: [
      "Upskilling is deliberately learning skills that make you more valuable in your work.",
      "Choose skills at the intersection of what you enjoy, what you are good at and what the market pays for.",
      "Applied practice beats certificates — build something real with what you learn."
    ],
    m: [["Skill gap", "The difference between what a role needs and what you have."], ["T-shaped skills", "Deep in one area, broad across several."], ["Portfolio", "Evidence of real work, which employers trust more than courses."]],
    x: "Pick one skill per quarter and define what finished looks like. Learn enough to build something small, then get feedback from someone more experienced. Public work — a project, a write-up, a talk — compounds your credibility. Reassess every few months rather than collecting courses indefinitely.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Skill"]]
  }
];
