import type { Topic } from '../types';

/**
 * 25 starter topics seeded into IndexedDB on first load.
 * Every topic has exactly 3 answer lines (definition / how it works / practical example)
 * and exactly 3 "Know 3 More" insights.
 */
export const STARTER_TOPICS: Topic[] = [
  /* ---------------- Interview Prep ---------------- */
  {
    id: 'rest-apis',
    t: 'REST APIs',
    c: 'Interview Prep',
    k: 'rest api http endpoint json get post put delete interview',
    a: [
      'A REST API exposes resources over HTTP, where each URL identifies something and standard verbs act on it.',
      'Clients send GET, POST, PUT or DELETE requests and receive stateless JSON responses, so any server instance can handle any request.',
      'In an interview: GET /users/42 returns one user, POST /users creates one, and DELETE /users/42 removes one — the verb carries the intent.'
    ],
    m: [
      ['Idempotency', 'Repeating a GET, PUT or DELETE gives the same result; repeating a POST does not.'],
      ['Status codes', '200 success, 201 created, 400 bad request, 404 missing, 500 server error.'],
      ['Statelessness', 'Each request carries all the context it needs; the server keeps no session.']
    ],
    x: 'REST is a style, not a protocol. The constraints that matter in practice are statelessness, a uniform interface, and resources identified by URLs. Version your API (for example /v1/users), paginate list endpoints, and return consistent error bodies. The most common interview follow-up is REST versus GraphQL: REST returns fixed shapes per endpoint, while GraphQL lets the client ask for exactly the fields it needs.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/REST']]
  },
  {
    id: 'star-method',
    t: 'STAR Method',
    c: 'Interview Prep',
    k: 'star method interview behavioural questions situation task action result',
    a: [
      'STAR is a structure for answering behavioural interview questions: Situation, Task, Action, Result.',
      'It keeps an answer to roughly 90 seconds and forces you to finish on measurable impact instead of trailing off.',
      'Example: “Our mobile checkout kept failing (S); I owned the fix (T); I traced it to a timeout and shipped a retry (A); conversion recovered 12% (R).”'
    ],
    m: [
      ['Situation and Task', 'Two short sentences of context — no more than 20% of the answer.'],
      ['Action', 'Say “I”, not “we”, so the interviewer can see your specific contribution.'],
      ['Result', 'End with a number, a decision, or a lesson learned.']
    ],
    x: 'Prepare six to eight STAR stories that you can adapt to different questions: a conflict, a failure, a tight deadline, a leadership moment, a technical trade-off, and a time you changed your mind. Rehearse them aloud but do not memorise word for word — the structure should be automatic, the wording fresh. If the interviewer asks a follow-up, stay in the same story rather than starting a new one.'
  },
  {
    id: 'microservices',
    t: 'Microservices',
    c: 'Interview Prep',
    k: 'microservices architecture services distributed monolith scaling',
    a: [
      'Microservices split an application into small independent services, each owning one business capability and its own data.',
      'Services communicate over the network — usually HTTP or a message queue — so each can be deployed and scaled separately.',
      'The trade-off to mention: you gain independent scaling and deployment, but take on distributed complexity such as latency, retries and eventual consistency.'
    ],
    m: [
      ['Bounded context', 'The boundary that decides what belongs inside one service.'],
      ['API gateway', 'A single entry point that routes, authenticates and rate-limits requests.'],
      ['Distributed monolith', 'The anti-pattern: many services that must still be deployed together.']
    ],
    x: 'Start with a monolith unless you have a concrete reason not to — a modular monolith is far cheaper to operate. Split a service when a part of the system has genuinely different scaling, release cadence or team ownership. Once distributed, you need observability (traces, correlation ids), idempotent retries, and a plan for what happens when a dependency is slow rather than down.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Microservices']]
  },
  {
    id: 'tell-me-about-yourself',
    t: 'Tell Me About Yourself',
    c: 'Interview Prep',
    k: 'tell me about yourself interview introduction pitch summary',
    a: [
      'This is a 60–90 second professional summary, not your life story: who you are, what you do well, and why this role.',
      'Structure it as present (current role and strongest skill), past (one concrete proof point), future (why this job, why now).',
      'Example: “I am a backend engineer focused on payment systems. Last year I cut checkout latency by 40%. I want to do that at larger scale, which is why this role fits.”'
    ],
    m: [
      ['Lead with relevance', 'Open with the skill the job description asks for, not your degree history.'],
      ['One proof point', 'A single number or outcome is more convincing than a list of responsibilities.'],
      ['Close with intent', 'End on why this company and role, so the conversation has a direction.']
    ],
    x: 'Write it out, cut it to 120 words, then say it aloud until it sounds like speech rather than recitation. Avoid chronology (“I was born…, then I studied…”). If you are changing careers, name the transferable skill explicitly so the interviewer does not have to infer it. This answer sets the agenda for the next twenty minutes, so choose what you want to be asked about.'
  },
  {
    id: 'sql-vs-nosql',
    t: 'SQL vs NoSQL',
    c: 'Interview Prep',
    k: 'sql nosql database relational document mongodb postgres transactions',
    a: [
      'SQL databases store rows in tables with a fixed schema and enforce relationships; NoSQL stores documents, key-value pairs or graphs with flexible shapes.',
      'SQL gives strong consistency and joins, while NoSQL gives flexible schemas and horizontal scale for very high write volume.',
      'Choose SQL for money, inventory and anything needing transactions; choose NoSQL for variable documents, caches or huge event streams.'
    ],
    m: [
      ['ACID', 'Atomicity, consistency, isolation, durability — the guarantees SQL engines are known for.'],
      ['Denormalisation', 'Storing duplicate data to avoid joins, common in document databases.'],
      ['Polyglot persistence', 'Using several database types in one system, each for what it does best.']
    ],
    x: 'The honest answer in an interview is “it depends on access patterns”. Model the queries first: if you need multi-row transactions and ad-hoc reporting, relational wins. If you need to store millions of differently shaped events and read them by key, a document or wide-column store is simpler. Many production systems use both — a relational core for correctness plus a search index or cache alongside it.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/NoSQL']]
  },

  /* ---------------- Artificial Intelligence ---------------- */
  {
    id: 'artificial-intelligence',
    t: 'Artificial Intelligence',
    c: 'Artificial Intelligence',
    k: 'ai artificial intelligence machine intelligence automation',
    a: [
      'Artificial Intelligence is technology that enables machines to perform tasks that normally require human intelligence.',
      'It learns patterns from data rather than following hand-written rules, which is why it can handle language, images and messy real-world input.',
      'It is already in daily use: search ranking, spam filtering, maps routing, voice assistants and medical imaging.'
    ],
    m: [
      ['Machine Learning', 'The technique behind most modern AI: learning patterns from examples.'],
      ['Narrow vs general AI', 'Today’s systems are narrow — excellent at one task, with no general understanding.'],
      ['Generative AI', 'A subset that creates new text, images, audio or code.']
    ],
    x: 'AI is an umbrella term. Classical AI used explicit rules; modern AI is mostly statistical, trained on large datasets. That shift explains both its strengths (handling ambiguity) and its weaknesses (confident errors, inherited bias, no real understanding). Wherever output has consequences, keep a human decision-maker and verify the facts rather than trusting fluency.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Artificial_intelligence']]
  },
  {
    id: 'machine-learning',
    t: 'Machine Learning',
    c: 'Artificial Intelligence',
    k: 'machine learning ml model training data supervised unsupervised',
    a: [
      'Machine learning builds software that improves by finding patterns in data instead of following fixed rules.',
      'A model is trained on examples, then used to predict or classify data it has never seen.',
      'It powers recommendations, fraud detection, translation, forecasting and voice assistants.'
    ],
    m: [
      ['Supervised learning', 'Learning from labelled examples where the correct answer is known.'],
      ['Overfitting', 'When a model memorises the training data and fails on new data.'],
      ['Training data', 'The examples the model learns from — their quality decides the result.']
    ],
    x: 'The workflow is collect and clean data, split into training and test sets, train, then measure on data the model has never seen. Most failures are data failures: biased, incomplete or mislabelled examples. A simple model with good data usually beats a complex model with bad data, which is why feature quality matters more than algorithm choice early on.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Machine_learning']]
  },
  {
    id: 'generative-ai',
    t: 'Generative AI',
    c: 'Artificial Intelligence',
    k: 'generative ai genai text image video creation diffusion',
    a: [
      'Generative AI creates new content — text, images, audio, video or code — in response to a prompt.',
      'It learns the statistical patterns of huge amounts of existing material, then produces something new in that style.',
      'It is used for drafting, design, summarising, coding assistance and conversation.'
    ],
    m: [
      ['Prompt', 'The instruction that steers what gets generated.'],
      ['Diffusion model', 'A technique that builds images by removing noise step by step.'],
      ['Training data', 'The material the model learned from, which shapes its biases and limits.']
    ],
    x: 'Generative models do not look up answers; they predict what is most plausible given the prompt. That is why output can be fluent and still wrong. Treat generated content as a first draft: verify facts, check rights and licences, and keep a human responsible for anything published or acted on. Grounding the model in your own verified documents is the most reliable way to reduce invented detail.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Generative_artificial_intelligence']]
  },
  {
    id: 'prompt-engineering',
    t: 'Prompt Engineering',
    c: 'Artificial Intelligence',
    k: 'prompt engineering prompting instructions context examples format',
    a: [
      'Prompt engineering is the practice of writing instructions that get more reliable output from an AI model.',
      'Clear context, a defined role, an explicit output format and a couple of examples improve results far more than clever wording.',
      'Example: instead of “explain APIs”, ask “explain REST APIs to a junior developer in exactly three bullet points, no jargon”.'
    ],
    m: [
      ['Few-shot prompting', 'Including two or three worked examples inside the prompt.'],
      ['System prompt', 'Standing instructions that shape every response in a session.'],
      ['Output format', 'Asking for a table, JSON or three bullets removes ambiguity.']
    ],
    x: 'A strong prompt states the task, the audience, the constraints and the shape of the answer. Say what to avoid as well as what to include. Iterate by changing one variable at a time and keep what works. Prompting cannot fix a model that lacks the information — for factual work, supply the source text or use retrieval rather than hoping the model remembers.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Prompt_engineering']]
  },
  {
    id: 'large-language-models',
    t: 'Large Language Models',
    c: 'Artificial Intelligence',
    k: 'large language model llm gpt transformer tokens context window',
    a: [
      'A large language model is an AI trained on enormous amounts of text to predict and generate language.',
      'It works in tokens — chunks of words — and uses a context window to keep track of what has been said.',
      'It can write, summarise, translate and answer questions, but it does not truly know facts and can be confidently wrong.'
    ],
    m: [
      ['Token', 'A small piece of text, roughly part of a word, that the model processes.'],
      ['Context window', 'How much text the model can consider at one time.'],
      ['Fine-tuning', 'Further training that adapts a general model to a specific job.']
    ],
    x: 'LLMs are built on the transformer architecture, which lets the model weigh how relevant each part of the input is to every other part. Because they generate likely text rather than retrieve verified facts, grounding them in your own documents — or checking sources — is the practical fix for invented detail. Context window size limits how much material you can supply at once, which is why retrieval systems exist.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Large_language_model']]
  },

  /* ---------------- Technology ---------------- */
  {
    id: 'cloud-computing',
    t: 'Cloud Computing',
    c: 'Technology',
    k: 'cloud computing aws azure servers hosting infrastructure scaling',
    a: [
      'Cloud computing means renting computing power, storage and software over the internet instead of owning servers.',
      'A provider runs the hardware in data centres and you pay for what you use, scaling up or down on demand.',
      'It is what lets a small team launch a global product without buying a single machine.'
    ],
    m: [
      ['Virtualisation', 'The technology that lets one physical server act like many machines.'],
      ['Serverless', 'Running code without managing servers at all.'],
      ['Data centre', 'The physical building full of servers that makes the cloud possible.']
    ],
    x: 'Cloud comes in three common shapes: infrastructure as a service (raw servers and storage), platform as a service (a ready runtime), and software as a service (finished apps you log into). The trade-off is control versus convenience. Costs are pay-as-you-go, so unused capacity is not wasted — but unmonitored usage grows quietly, which is why budgets and alerts matter.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Cloud_computing']]
  },
  {
    id: 'java-spring-boot',
    t: 'Java Spring Boot',
    c: 'Technology',
    k: 'java spring boot framework backend api rest microservices',
    a: [
      'Spring Boot is a Java framework that makes building production-ready web applications and APIs fast.',
      'It removes most manual setup with auto-configuration, an embedded server and managed dependencies.',
      'It is widely used for backend services, REST APIs and microservices in enterprise software.'
    ],
    m: [
      ['Dependency injection', 'Objects receive what they need instead of creating it themselves.'],
      ['@RestController', 'The annotation that exposes a class as an HTTP endpoint.'],
      ['Embedded server', 'The app ships with Tomcat, so it runs as a plain jar.']
    ],
    x: 'A project usually starts from Spring Initializr, which generates a Maven or Gradle build with one main class. Annotations such as @RestController, @Service and @Repository wire the layers together, while application.properties holds configuration. Because the server is embedded, the app runs as a single jar, which makes containerising and deploying it straightforward.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Spring_Boot']]
  },
  {
    id: 'docker',
    t: 'Docker',
    c: 'Technology',
    k: 'docker container image dockerfile deployment devops virtualization',
    a: [
      'Docker packages an application with everything it needs to run, so it behaves the same on every machine.',
      'A Dockerfile describes how to build an image, and a container is a running instance of that image.',
      'It removes the “works on my machine” problem and makes deployment predictable.'
    ],
    m: [
      ['Image', 'The read-only template a container is created from.'],
      ['Volume', 'Storage that survives when a container is deleted.'],
      ['Kubernetes', 'The orchestration tool that runs many containers across machines.']
    ],
    x: 'Containers are lighter than virtual machines because they share the host operating system kernel. They are disposable, so state belongs in a database or a volume, never inside the container. Keep images small by using slim base images and multi-stage builds, and pin versions so a rebuild does not silently change your runtime.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Docker_(software)']]
  },
  {
    id: 'blockchain',
    t: 'Blockchain',
    c: 'Technology',
    k: 'blockchain crypto distributed ledger bitcoin smart contracts',
    a: [
      'A blockchain is a shared digital ledger that records transactions in blocks linked by cryptography.',
      'Copies are held by many computers, so no single party can quietly rewrite history.',
      'It is used for cryptocurrencies, but also for supply-chain tracking, digital identity and smart contracts.'
    ],
    m: [
      ['Distributed ledger', 'The same record kept in sync across many independent machines.'],
      ['Smart contract', 'Code on a blockchain that runs automatically when conditions are met.'],
      ['Consensus', 'The rules computers follow to agree on what is true.']
    ],
    x: 'Each block holds a batch of transactions plus a fingerprint of the previous block, which is what chains them together. Changing an old block changes every fingerprint after it, so tampering is detected. The trade-offs are real: blockchains are usually slower and more energy-intensive than a normal database, and they are only as trustworthy as their consensus design.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Blockchain']]
  },
  {
    id: 'git-version-control',
    t: 'Git & Version Control',
    c: 'Technology',
    k: 'git version control commit branch merge repository github',
    a: [
      'Git records snapshots of a project so you can see what changed, when, and by whom.',
      'Branches let you try ideas safely, then merge them back when they work.',
      'It is the standard way teams collaborate on code without overwriting each other.'
    ],
    m: [
      ['Commit', 'A saved snapshot with a message describing the change.'],
      ['Branch', 'An independent line of work that can be merged later.'],
      ['Merge conflict', 'When two changes touch the same lines and a human must decide.']
    ],
    x: 'The everyday loop is pull, edit, stage with git add, commit with a clear message, push. A remote host such as GitHub or GitLab stores the shared copy. Because history is a graph of commits, you can always return to a known-good state — which is what makes experimentation low risk. Commit small and often; a readable history is a debugging tool.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Git']]
  },

  /* ---------------- Science & Health ---------------- */
  {
    id: 'human-heart',
    t: 'How the Human Heart Works',
    c: 'Science & Health',
    k: 'heart circulation blood oxygen pump cardiac anatomy',
    a: [
      'The heart is a muscular pump that pushes blood through the body, delivering oxygen and nutrients and carrying waste away.',
      'Its four chambers work in two pairs: the right side sends blood to the lungs, the left side sends oxygen-rich blood to the body.',
      'A resting adult heart beats roughly 60 to 100 times a minute, moving about five litres of blood every minute.'
    ],
    m: [
      ['Cardiac cycle', 'One full beat: the chambers fill, then contract.'],
      ['Valves', 'One-way flaps that stop blood flowing backwards.'],
      ['Coronary arteries', 'The vessels that supply the heart muscle itself with blood.']
    ],
    x: 'Electrical signals from the sinoatrial node set the rhythm, which is why a pacemaker can restore a regular beat. Blood pressure is the pressure in the arteries when the heart contracts (systolic) and relaxes (diastolic). Chest pain, breathlessness or fainting are medical matters — this is general education and cannot assess an individual, so seek professional care for symptoms.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Heart']]
  },
  {
    id: 'sleep-and-memory',
    t: 'Sleep & Memory',
    c: 'Science & Health',
    k: 'sleep memory consolidation learning brain rest rem',
    a: [
      'Sleep is when the brain consolidates what you learned during the day into longer-term memory.',
      'Deep sleep replays and stabilises new information, while REM sleep supports pattern-finding and creativity.',
      'Cutting sleep to study is self-defeating: you keep the notes but lose much of the retention.'
    ],
    m: [
      ['Consolidation', 'The process that moves fragile new memories into stable storage.'],
      ['Deep sleep', 'The slow-wave stage most tied to factual memory.'],
      ['REM sleep', 'The dreaming stage linked to emotional processing and insight.']
    ],
    x: 'Adults generally need seven to nine hours. A short review before bed, followed by a normal night’s sleep, beats a late-night cram. Consistent bed and wake times, darkness and less screen light in the evening all support the cycle. Persistent insomnia or heavy snoring with daytime exhaustion deserves professional assessment rather than self-treatment.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Sleep_and_memory']]
  },
  {
    id: 'photosynthesis',
    t: 'Photosynthesis',
    c: 'Science & Health',
    k: 'photosynthesis plants chlorophyll sunlight oxygen glucose',
    a: [
      'Photosynthesis is how plants, algae and some bacteria turn sunlight into chemical energy.',
      'They take in carbon dioxide and water and use light to make glucose, releasing oxygen as a by-product.',
      'It is the foundation of almost every food chain and the source of the oxygen we breathe.'
    ],
    m: [
      ['Chlorophyll', 'The green pigment that captures light energy.'],
      ['Chloroplast', 'The structure inside plant cells where the reaction happens.'],
      ['Carbon cycle', 'How carbon moves between air, plants, animals and soil.']
    ],
    x: 'There are two stages. Light-dependent reactions split water and release oxygen while capturing energy; the Calvin cycle then uses that energy to fix carbon dioxide into sugar. Because photosynthesis removes carbon dioxide from the air, forests and oceans are central to the climate system — which is why deforestation has effects well beyond the land itself.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Photosynthesis']]
  },
  {
    id: 'immune-system-basics',
    t: 'Immune System Basics',
    c: 'Science & Health',
    k: 'immune system immunity white blood cells antibodies infection defence',
    a: [
      'The immune system is the body’s defence network against bacteria, viruses, parasites and other threats.',
      'It has fast innate defences and slower adaptive defences that learn and remember specific invaders.',
      'Sleep, nutrition and vaccination all support how well it works — no supplement can simply “boost” it.'
    ],
    m: [
      ['White blood cells', 'The main cells that detect and attack threats.'],
      ['Antibody', 'A protein that locks onto one specific target.'],
      ['Inflammation', 'A normal response that brings defences to a site.']
    ],
    x: 'The adaptive system keeps memory cells, which is why you rarely catch the same virus twice in the same form and why vaccines work. An overactive immune response can itself cause harm, so “boosting” the immune system is not a meaningful goal. Persistent infections, unexplained weight loss or unusual symptoms need medical assessment — this is education, not diagnosis.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Immune_system']]
  },
  {
    id: 'hydration-and-focus',
    t: 'Hydration & Focus',
    c: 'Science & Health',
    k: 'hydration water focus concentration dehydration brain performance',
    a: [
      'Even mild dehydration — around 1–2% of body weight — measurably worsens concentration, mood and short-term memory.',
      'Water carries nutrients and regulates temperature, and the brain is especially sensitive to fluid loss.',
      'A practical habit: keep water within reach, drink with meals, and check that urine is pale yellow.'
    ],
    m: [
      ['Dehydration', 'Water loss outpacing intake, causing thirst, dark urine and fatigue.'],
      ['Electrolytes', 'Minerals such as sodium and potassium that carry nerve signals.'],
      ['Urine colour', 'A simple everyday hydration indicator.']
    ],
    x: 'Needs vary with body size, activity and climate, and thirst is a reasonable everyday guide. Water is usually the best choice; very long or intense exercise may need electrolytes. More is not always better — drinking extreme amounts quickly can dangerously dilute sodium. People with heart or kidney conditions should follow medical advice on fluid limits.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Dehydration']]
  },

  /* ---------------- Animals & Pet Care ---------------- */
  {
    id: 'dog-nutrition-basics',
    t: 'Dog Nutrition Basics',
    c: 'Animals & Pet Care',
    k: 'dog nutrition food diet protein feeding puppy pet health',
    a: [
      'Dogs are omnivores and need a complete diet with protein, fat, carbohydrates, vitamins and minerals.',
      'Feed an amount based on body condition, age and activity — not just the suggestion printed on the bag.',
      'Some human foods are dangerous to dogs, including chocolate, grapes and raisins, onions, alcohol and xylitol.'
    ],
    m: [
      ['Body condition score', 'A hands-on check of ribs and waist to judge weight.'],
      ['Life-stage diet', 'Food formulated for puppy, adult or senior needs.'],
      ['Toxic foods', 'Chocolate, grapes, onions, xylitol, alcohol, macadamia nuts.']
    ],
    x: 'Choose a diet labelled complete and balanced for your dog’s life stage, and transition foods gradually over about a week to avoid digestive upset. Treats should stay a small share of daily calories. Sudden appetite loss, weight change or persistent digestive upset warrants a veterinary visit — this is educational information, not a feeding prescription or a diagnosis.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Dog_food']]
  },
  {
    id: 'recognizing-pet-stress',
    t: 'Recognizing Pet Stress',
    c: 'Animals & Pet Care',
    k: 'pet stress anxiety dog body language calming signals fear',
    a: [
      'Pets show stress through body language long before they act out: lip licking, yawning, tucked tail, flattened ears and turning away.',
      'These are “calming signals” — early warnings that the animal wants more distance or less noise.',
      'Ignoring them is how a stressed pet becomes a reactive one, so respond to the first signal, not the growl.'
    ],
    m: [
      ['Calming signals', 'Small appeasement behaviours such as lip licking and slow blinking.'],
      ['Trigger stacking', 'Several small stressors adding up until the animal reacts.'],
      ['Threshold', 'The point where an animal can no longer think or learn.']
    ],
    x: 'Common triggers are unfamiliar people, loud noise, car travel, vet visits and being approached head-on. Give the animal an escape route and never punish a growl — it removes the warning without removing the fear. If stress is frequent or severe, a qualified behaviourist or veterinarian can build a desensitisation plan; this article is education, not a behavioural diagnosis.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Dog_communication']]
  },
  {
    id: 'puppy-vaccination-schedule',
    t: 'Puppy Vaccination Schedule',
    c: 'Animals & Pet Care',
    k: 'puppy vaccination schedule vaccines core rabies booster immunity',
    a: [
      'Puppies receive a series of vaccinations starting at around six to eight weeks of age, repeated every few weeks until about sixteen weeks.',
      'The series matters because antibodies from the mother fade at an unpredictable rate, so a single dose may not protect.',
      'Your veterinarian sets the exact schedule, products and boosters for your country, breed and lifestyle.'
    ],
    m: [
      ['Core vaccines', 'Those recommended for every dog, such as distemper, parvovirus and hepatitis.'],
      ['Rabies', 'A fatal disease that is legally required in many countries.'],
      ['Booster', 'A repeat dose that maintains protection into adulthood.']
    ],
    x: 'Until the puppy series is complete, many vets advise avoiding areas with unknown vaccination status. Mild lethargy or soreness for a day after a dose is common; swelling, vomiting or difficulty breathing needs urgent veterinary care. This is general education — it deliberately gives no product names or doses, because those decisions belong with your veterinarian.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Vaccination_of_dogs']]
  },
  {
    id: 'canine-dental-care',
    t: 'Canine Dental Care',
    c: 'Animals & Pet Care',
    k: 'dog dental care teeth brushing plaque tartar gums bad breath',
    a: [
      'Dental disease is one of the most common health problems in dogs, affecting most adults by middle age.',
      'Plaque hardens into tartar within days, irritates the gums and can lead to infection and tooth loss.',
      'Daily brushing with pet-safe toothpaste is the most effective home prevention; human toothpaste must never be used.'
    ],
    m: [
      ['Periodontal disease', 'Infection of the tissues that hold the teeth in place.'],
      ['Tartar', 'Hardened plaque that brushing alone cannot remove.'],
      ['Bad breath', 'Usually a sign of dental disease, not just a nuisance.']
    ],
    x: 'Start brushing gradually, reward tolerance, and build up to the back teeth. Dental chews and prescription dental diets help but do not replace brushing. Professional cleaning under anaesthetic is a veterinary decision. Persistent bad breath, drooling or dropping food deserves an examination — this is education, not a diagnosis.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Periodontal_disease_in_dogs']]
  },
  {
    id: 'heatstroke-prevention-dogs',
    t: 'Heatstroke Prevention in Dogs',
    c: 'Animals & Pet Care',
    k: 'heatstroke dogs heat summer overheating emergency cooling',
    a: [
      'Dogs cool mainly by panting, so they overheat far faster than people — flat-faced breeds, thick coats and older dogs are most at risk.',
      'Never leave a dog in a parked car, and walk in the cool parts of the day with water available.',
      'Heavy panting, drooling, wobbling or collapse is an emergency: move the dog to shade, cool with water and contact a veterinarian immediately.'
    ],
    m: [
      ['Brachycephalic risk', 'Flat-faced breeds such as pugs and bulldogs struggle most in heat.'],
      ['Hot pavement', 'If it burns your hand, it burns their paws.'],
      ['Cooling method', 'Room-temperature water on the body, plus airflow — not ice-cold immersion.']
    ],
    x: 'Early signs include exaggerated panting, restlessness and seeking shade; later signs include vomiting, confusion and collapse. Cool gradually and get veterinary help — heatstroke can cause organ damage even after the dog appears to recover. This is educational information and not a substitute for emergency veterinary care.',
    s: [['Wikipedia', 'https://en.wikipedia.org/wiki/Heat_stroke']]
  }
];
