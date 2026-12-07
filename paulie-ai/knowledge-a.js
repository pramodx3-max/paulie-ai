/* PAULIE AI knowledge library — part 1 of 2
   Technology · Artificial Intelligence · Science · Education · Business
   Curated, plain-language summaries. No invented citations. */
export const TOPICS = [
  /* ---------------- Technology ---------------- */
  {
    id: "cloud-computing", t: "Cloud Computing", c: "Technology",
    k: "cloud computing aws azure google cloud servers hosting infrastructure",
    a: [
      "Cloud computing means renting computing power, storage and software over the internet instead of owning your own servers.",
      "A provider runs the hardware in data centres and you pay only for what you use, scaling up or down on demand.",
      "It powers most modern apps, websites and business tools, from email and backups to AI services."
    ],
    m: [["Virtualisation", "The technology that lets one physical server act like many separate machines."], ["Serverless", "Running code without managing any servers at all — the provider handles it."], ["Data centre", "The physical building full of servers that makes the cloud possible."]],
    x: "Cloud computing comes in three common shapes: infrastructure as a service (raw servers and storage), platform as a service (a ready runtime for your app), and software as a service (finished apps you simply log into). The trade-offs are control versus convenience: the more the provider manages, the less you configure, but also the less you can customise. Costs are usually pay-as-you-go, so unused capacity is not wasted, but poorly monitored usage can grow quietly.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Cloud_computing"]]
  },
  {
    id: "java-spring-boot", t: "Java Spring Boot", c: "Technology",
    k: "java spring boot framework backend api rest microservices",
    a: [
      "Spring Boot is a Java framework that makes building production-ready web applications and APIs fast.",
      "It removes most manual setup by auto-configuring sensible defaults, an embedded server and dependency management.",
      "It is widely used for backend services, REST APIs and microservices in enterprise software."
    ],
    m: [["Spring Framework", "The larger ecosystem Spring Boot is built on top of."], ["Dependency injection", "A design pattern where objects receive what they need instead of creating it."], ["REST API", "A common style for services to exchange data over HTTP."]],
    x: "A typical Spring Boot project is generated from Spring Initializr, which produces a Maven or Gradle build with a single main class. Annotations such as @RestController, @Service and @Repository wire your code together, while application.properties holds configuration. Because the server is embedded, the app runs as a plain jar file, which makes containerising and deploying it straightforward.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Spring_Boot"]]
  },
  {
    id: "blockchain", t: "Blockchain", c: "Technology",
    k: "blockchain crypto distributed ledger bitcoin smart contracts",
    a: [
      "A blockchain is a shared digital ledger that records transactions in blocks linked together by cryptography.",
      "Copies of the ledger are held by many computers, so no single party can quietly rewrite history.",
      "It is used for cryptocurrencies, but also for supply-chain tracking, digital identity and smart contracts."
    ],
    m: [["Distributed ledger", "The same record kept in sync across many independent machines."], ["Smart contract", "Code stored on a blockchain that runs automatically when conditions are met."], ["Consensus", "The rule set computers follow to agree on what is true."]],
    x: "Each block contains a batch of transactions plus a fingerprint of the previous block, which is what chains them together. Changing an old block would change every fingerprint after it, so tampering is detected instantly. The trade-offs are real: blockchains are usually slower and more energy-hungry than a normal database, and they are only as trustworthy as the consensus design behind them.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Blockchain"]]
  },
  {
    id: "http-https", t: "HTTP and HTTPS", c: "Technology",
    k: "http https tls ssl web protocol browser secure connection",
    a: [
      "HTTP is the protocol browsers and servers use to exchange web pages and data.",
      "HTTPS is the same protocol wrapped in TLS encryption, so nobody in between can read or alter the traffic.",
      "Modern browsers mark plain HTTP as not secure, and most sites now run on HTTPS by default."
    ],
    m: [["TLS certificate", "A file that proves a site's identity and enables encryption."], ["Status codes", "Three-digit numbers such as 200, 404 and 500 that describe the result."], ["Request and response", "The basic pattern: the browser asks, the server answers."]],
    x: "An HTTP exchange starts with a request line and headers, optionally followed by a body, and ends with a response carrying a status code and its own headers. HTTPS adds a TLS handshake first, where the server presents a certificate and both sides agree on keys. Encryption protects confidentiality and integrity, but it does not make a site trustworthy — a phishing site can have a valid certificate too.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/HTTPS"]]
  },
  {
    id: "dns", t: "DNS (Domain Name System)", c: "Technology",
    k: "dns domain name system nameservers records a record mx cname resolver",
    a: [
      "DNS is the internet's address book: it translates a name like example.com into an IP address.",
      "Records such as A, AAAA, CNAME, MX and TXT tell the internet where to send traffic and mail.",
      "When DNS is wrong or slow, a site can look down even though the server is perfectly healthy."
    ],
    m: [["Resolver", "The service that looks names up on your behalf, often run by your ISP."], ["TTL", "How long a record may be cached before it is looked up again."], ["Propagation", "The delay while updated records spread through caches worldwide."]],
    x: "A lookup walks a hierarchy: the resolver asks a root server, then the top-level domain server, then the authoritative nameserver for the domain, which returns the record. Because results are cached for the record's TTL, changes are not instant everywhere. Common mistakes are a missing A record, an MX record pointing at the wrong host, or a CNAME placed where the DNS rules do not allow one.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Domain_Name_System"]]
  },
  {
    id: "apis", t: "APIs (Application Programming Interfaces)", c: "Technology",
    k: "api application programming interface rest endpoint integration json",
    a: [
      "An API is a defined way for one piece of software to request data or actions from another.",
      "It hides complexity: you send a request to an endpoint and receive a structured response, usually JSON.",
      "APIs are how apps talk to payment providers, maps, AI models and each other."
    ],
    m: [["Endpoint", "A specific URL that performs one defined operation."], ["Authentication", "How the API knows who is calling, usually a key or token."], ["Rate limit", "A cap on how many requests you may make in a period."]],
    x: "Most modern APIs are REST-style: resources live at URLs and you act on them with GET, POST, PUT and DELETE. Responses carry status codes so the caller knows whether to retry. Good API design includes clear error messages, versioning, pagination and documented rate limits. Never place secret keys in front-end code — proxy the call through your own server instead.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/API"]]
  },
  {
    id: "git-version-control", t: "Git and Version Control", c: "Technology",
    k: "git version control commit branch merge github repository",
    a: [
      "Git records snapshots of your project so you can see what changed, when, and by whom.",
      "Branches let you try ideas safely, then merge them back when they work.",
      "It is the standard way teams collaborate on code without overwriting each other."
    ],
    m: [["Commit", "A saved snapshot with a message describing the change."], ["Branch", "An independent line of work that can be merged later."], ["Merge conflict", "When two changes touch the same lines and a human must decide."]],
    x: "The everyday loop is: pull the latest changes, edit files, stage what you want with git add, commit with a clear message, then push. A remote host such as GitHub or GitLab stores the shared copy. Because history is a graph of commits, you can always return to a known-good state, which makes experimentation low risk.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Git"]]
  },
  {
    id: "docker-containers", t: "Docker and Containers", c: "Technology",
    k: "docker container image kubernetes deployment devops virtualization",
    a: [
      "A container packages an application with everything it needs to run, so it behaves the same everywhere.",
      "Containers are lighter than virtual machines because they share the host operating system kernel.",
      "Docker builds and runs them; orchestration tools like Kubernetes manage many at once."
    ],
    m: [["Image", "The read-only template a container is created from."], ["Dockerfile", "A short recipe describing how to build an image."], ["Volume", "Storage that survives when a container is deleted."]],
    x: "The classic problem containers solve is the difference between a developer's machine and the server. By pinning the runtime, libraries and configuration into an image, deployment becomes predictable. Containers are disposable, so state should live in a database or a volume, not inside the container itself.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Docker_(software)"]]
  },
  {
    id: "databases-sql-nosql", t: "Databases: SQL vs NoSQL", c: "Technology",
    k: "database sql nosql relational table document mongodb postgres",
    a: [
      "A database stores and retrieves structured data reliably, even with many users at once.",
      "SQL databases use tables with fixed columns and are excellent for relationships and accuracy.",
      "NoSQL databases trade strict structure for flexibility and scale, using documents, keys or graphs."
    ],
    m: [["Primary key", "The unique identifier for each row in a table."], ["Index", "A lookup structure that makes queries much faster."], ["Transaction", "A group of changes that either all succeed or all fail."]],
    x: "Choose SQL when your data has clear relationships and you need strong consistency — money, inventory, records. Choose a document or key-value store when the shape of data varies a lot or you need very high write throughput. Many real systems use both: a relational core for correctness plus a fast cache or search index alongside it.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Database"]]
  },
  {
    id: "cybersecurity-basics", t: "Cybersecurity Basics", c: "Technology",
    k: "cybersecurity security password phishing malware two factor encryption",
    a: [
      "Cybersecurity is the practice of protecting systems and data from theft, damage and unauthorised access.",
      "Most real-world breaches start with something simple: a weak password, a phishing link or an unpatched update.",
      "Strong unique passwords, two-factor authentication and timely updates prevent the majority of attacks."
    ],
    m: [["Phishing", "A fake message designed to make you hand over credentials."], ["Two-factor authentication", "A second proof of identity beyond your password."], ["Encryption", "Scrambling data so only the right key can read it."]],
    x: "Think in layers rather than a single wall: protect accounts with a password manager and 2FA, keep software patched, back up important data offline, and limit who has admin rights. Assume any single control can fail. If something looks urgent and asks you to log in through a link, verify it through a channel you chose yourself.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Computer_security"]]
  },

  /* ---------------- Artificial Intelligence ---------------- */
  {
    id: "artificial-intelligence", t: "Artificial Intelligence", c: "Artificial Intelligence",
    k: "ai artificial intelligence machine intelligence automation",
    a: [
      "Artificial Intelligence is technology that enables machines to perform tasks that normally require human intelligence.",
      "It can understand language, recognise patterns, solve problems and generate content.",
      "AI is used in healthcare, education, business, transportation and everyday applications."
    ],
    m: [["Machine Learning", "How computers learn patterns from data instead of being told every rule."], ["Natural Language Processing", "How computers understand and generate human language."], ["Generative AI", "How AI creates text, images, code and other content."]],
    x: "AI is an umbrella term covering many techniques. Classical AI used hand-written rules; modern AI mostly learns from examples. Narrow AI, which is what exists today, is very good at specific tasks but has no general understanding. It can be wrong confidently, so human review still matters wherever the output has consequences.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Artificial_intelligence"]]
  },
  {
    id: "machine-learning", t: "Machine Learning", c: "Artificial Intelligence",
    k: "machine learning ml training model data supervised unsupervised",
    a: [
      "Machine learning is a way of building software that improves by finding patterns in data rather than following fixed rules.",
      "A model is trained on examples, then used to predict or classify new, unseen data.",
      "It powers recommendations, spam filters, fraud detection, translation and voice assistants."
    ],
    m: [["Supervised learning", "Learning from labelled examples where the right answer is known."], ["Overfitting", "When a model memorises training data and fails on new data."], ["Training data", "The examples a model learns from — its quality decides the result."]],
    x: "The workflow is: collect and clean data, split it into training and test sets, train the model, then measure performance on data it has never seen. Most failures are data failures — biased, incomplete or mislabelled examples. A simple model with good data usually beats a complex model with bad data.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Machine_learning"]]
  },
  {
    id: "neural-networks", t: "Neural Networks", c: "Artificial Intelligence",
    k: "neural network deep learning layers neurons weights backpropagation",
    a: [
      "A neural network is a machine learning model loosely inspired by how neurons connect in the brain.",
      "It is made of layers of simple units that adjust their internal weights as they learn from examples.",
      "Deep learning uses many layers and is behind modern image, speech and language systems."
    ],
    m: [["Weights", "Numbers the network tunes during training to reduce error."], ["Backpropagation", "The method that works out how each weight should change."], ["Deep learning", "Neural networks with many hidden layers."]],
    x: "Each layer transforms its input and passes the result forward. During training, the network compares its output with the correct answer, calculates the error, and sends corrections backwards through the layers. More layers allow more abstract features, but they also need more data and compute, and are harder to interpret.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)"]]
  },
  {
    id: "generative-ai", t: "Generative AI", c: "Artificial Intelligence",
    k: "generative ai genai text image video creation diffusion transformer",
    a: [
      "Generative AI creates new content — text, images, audio, video or code — in response to a prompt.",
      "It learns the statistical patterns of huge amounts of existing material, then produces something new in that style.",
      "It is used for drafting, design, summarising, coding assistance and conversation."
    ],
    m: [["Prompt", "The instruction or question that steers what is generated."], ["Diffusion model", "A technique that builds images by removing noise step by step."], ["Training data", "The material the model learned from, which shapes its biases."]],
    x: "Generative models do not look up answers in a database; they predict what is most plausible given the prompt. That is why output can be fluent and still wrong. Treat generated content as a first draft: verify facts, check rights and licences, and keep a human decision-maker in the loop for anything published or acted on.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Generative_artificial_intelligence"]]
  },
  {
    id: "large-language-models", t: "Large Language Models", c: "Artificial Intelligence",
    k: "large language model llm gpt transformer tokens context window",
    a: [
      "A large language model is an AI trained on enormous amounts of text to predict and generate language.",
      "It works in tokens — chunks of words — and uses a context window to keep track of the conversation.",
      "It can write, summarise, translate and answer questions, but it does not truly know facts."
    ],
    m: [["Token", "A small piece of text, roughly part of a word, that the model processes."], ["Context window", "How much text the model can consider at one time."], ["Fine-tuning", "Further training that adapts a general model to a specific job."]],
    x: "LLMs are built on the transformer architecture, which lets the model weigh how relevant each part of the input is to every other part. Because they generate likely text rather than retrieve verified facts, they can produce confident errors. Grounding them in your own documents, or checking sources, is the practical fix.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Large_language_model"]]
  },
  {
    id: "natural-language-processing", t: "Natural Language Processing", c: "Artificial Intelligence",
    k: "nlp natural language processing text speech translation sentiment",
    a: [
      "Natural Language Processing is the field of AI concerned with computers understanding and producing human language.",
      "It covers translation, summarisation, sentiment analysis, speech recognition and chatbots.",
      "Modern NLP is dominated by large language models trained on vast text corpora."
    ],
    m: [["Tokenisation", "Splitting text into the small units a model can process."], ["Sentiment analysis", "Detecting whether text is positive, negative or neutral."], ["Named entity recognition", "Finding names, places, dates and organisations in text."]],
    x: "Older NLP relied on hand-built grammar rules and statistical models. Today, pre-trained language models handle most tasks with a single architecture. The hard parts are not just accuracy: language is ambiguous, sarcastic and culturally loaded, and models inherit the biases of the text they learned from.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Natural_language_processing"]]
  },
  {
    id: "computer-vision", t: "Computer Vision", c: "Artificial Intelligence",
    k: "computer vision image recognition object detection cnn camera",
    a: [
      "Computer vision teaches machines to interpret images and video.",
      "It is used for face unlock, medical imaging, quality inspection, self-driving cars and photo search.",
      "Convolutional neural networks and, more recently, vision transformers do most of the heavy lifting."
    ],
    m: [["Object detection", "Finding and labelling multiple objects in one image."], ["Segmentation", "Classifying every pixel, not just the whole image."], ["Training data", "Labelled images, which are expensive to produce well."]],
    x: "A vision model converts pixels into numbers, extracts features through successive layers, then maps those features to labels or boxes. Performance depends heavily on lighting, angle and diversity in the training set. A model that works in a lab can fail in the real world if conditions differ from its examples.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Computer_vision"]]
  },
  {
    id: "prompt-engineering", t: "Prompt Engineering", c: "Artificial Intelligence",
    k: "prompt engineering prompting instructions context examples ai output",
    a: [
      "Prompt engineering is the practice of writing instructions that get better, more reliable output from an AI model.",
      "Clear context, a defined role, an explicit format and examples improve results far more than clever wording.",
      "It is a practical skill, not magic — the model still needs checking."
    ],
    m: [["Few-shot prompting", "Giving a couple of worked examples inside the prompt."], ["System prompt", "Standing instructions that shape every response."], ["Chain of thought", "Asking the model to reason step by step before answering."]],
    x: "A strong prompt states the task, the audience, the constraints and the output shape. Ask for exactly what you want — three bullets, a table, a 100-word summary — and say what to avoid. Iterate: keep what works, change one thing at a time, and verify factual claims independently.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Prompt_engineering"]]
  },
  {
    id: "ai-hallucination", t: "AI Hallucination", c: "Artificial Intelligence",
    k: "ai hallucination false information made up facts reliability trust",
    a: [
      "An AI hallucination is a confident answer that is simply not true.",
      "It happens because language models generate plausible text rather than checking facts.",
      "The fix is verification: ask for sources, cross-check important claims, and never trust a citation you have not opened."
    ],
    m: [["Confabulation", "Producing invented detail without any intent to deceive."], ["Grounding", "Tying answers to documents or data you can check."], ["Citation check", "Opening the source before you rely on it."]],
    x: "Hallucinations are most likely with specific details: names, numbers, dates, laws, quotes and references. They are a property of how the model works, not a bug that disappears with a bigger model. In high-stakes settings, use retrieval over your own verified documents and keep a human reviewer responsible for the final answer.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)"]]
  },
  {
    id: "ai-ethics", t: "AI Ethics", c: "Artificial Intelligence",
    k: "ai ethics bias fairness transparency accountability privacy",
    a: [
      "AI ethics is about making sure automated systems are fair, transparent and accountable to the people they affect.",
      "The main concerns are bias in training data, lack of explanation, privacy and misuse.",
      "Good practice means documenting decisions, testing for harm and keeping a human able to intervene."
    ],
    m: [["Algorithmic bias", "Systematic unfairness learned from unbalanced data."], ["Explainability", "Being able to say why a system produced its output."], ["Human in the loop", "A person who can review or override automated decisions."]],
    x: "Ethics questions usually appear where AI affects people's lives: hiring, lending, healthcare, policing and education. The practical tools are impact assessments before deployment, diverse test data, clear disclosure that AI is in use, and a route for people to challenge a decision. Regulation is developing quickly and varies by country.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Ethics_of_artificial_intelligence"]]
  },

  /* ---------------- Science ---------------- */
  {
    id: "photosynthesis", t: "Photosynthesis", c: "Science",
    k: "photosynthesis plants chlorophyll sunlight oxygen glucose leaves",
    a: [
      "Photosynthesis is how plants, algae and some bacteria turn sunlight into chemical energy.",
      "They take in carbon dioxide and water, and use light to make glucose while releasing oxygen.",
      "It is the foundation of almost every food chain and the source of the oxygen we breathe."
    ],
    m: [["Chlorophyll", "The green pigment that captures light energy."], ["Chloroplast", "The structure inside plant cells where photosynthesis happens."], ["Carbon cycle", "How carbon moves between air, plants, animals and soil."]],
    x: "The process has two stages. Light-dependent reactions in the thylakoid membranes split water and release oxygen while capturing energy. The Calvin cycle then uses that energy to fix carbon dioxide into sugar. Because photosynthesis removes carbon dioxide from the air, forests and oceans are central to the climate system.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Photosynthesis"]]
  },
  {
    id: "gravity", t: "Gravity", c: "Science",
    k: "gravity force mass acceleration newton einstein spacetime orbit",
    a: [
      "Gravity is the attraction between objects that have mass.",
      "Newton described it as a force; Einstein explained it as the curving of space and time by mass and energy.",
      "It keeps planets in orbit, holds us on the ground and shapes the structure of the universe."
    ],
    m: [["Weight vs mass", "Mass is how much matter you have; weight is gravity acting on it."], ["Orbit", "Falling around a body fast enough to keep missing it."], ["Escape velocity", "The speed needed to break free of a body's gravity."]],
    x: "Newton's law works extremely well for everyday speeds and distances. Einstein's general relativity is needed for precision timing, GPS satellites and extreme gravity such as black holes. Gravity is by far the weakest of the four fundamental forces, but it acts over unlimited distance and never cancels out.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Gravity"]]
  },
  {
    id: "dna", t: "DNA", c: "Science",
    k: "dna genetics genes chromosomes heredity rna protein",
    a: [
      "DNA is the molecule that carries the instructions for building and running living things.",
      "It is written in four chemical letters — A, T, C and G — arranged in a long double helix.",
      "Genes are sections of DNA that code for proteins, and they are passed from parents to offspring."
    ],
    m: [["Gene", "A stretch of DNA that encodes a product, usually a protein."], ["Mutation", "A change in the DNA sequence, which may be harmless, helpful or harmful."], ["RNA", "A working copy that carries DNA instructions to the cell's machinery."]],
    x: "Human DNA is packaged into 46 chromosomes. Proteins are assembled from amino acids according to the genetic code, where three letters specify one amino acid. Modern sequencing lets us read a genome quickly, which underpins medicine, ancestry testing and crop breeding — and raises real privacy questions.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/DNA"]]
  },
  {
    id: "black-holes", t: "Black Holes", c: "Science",
    k: "black hole event horizon singularity gravity space astronomy",
    a: [
      "A black hole is a region of space where gravity is so strong that nothing, not even light, can escape.",
      "It forms when a massive star collapses, compressing its mass into an extremely small volume.",
      "We detect them by their effect on nearby stars and gas, and by the radiation from material falling in."
    ],
    m: [["Event horizon", "The boundary beyond which escape is impossible."], ["Singularity", "The centre where current physics breaks down."], ["Accretion disk", "Hot swirling matter that makes black holes visible."]],
    x: "The first image of a black hole was released in 2019 by the Event Horizon Telescope, using radio dishes across the planet as one virtual telescope. Supermassive black holes sit at the centre of most galaxies, including ours. They are not cosmic vacuum cleaners — at a distance, their gravity behaves like any other mass.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Black_hole"]]
  },
  {
    id: "climate-change", t: "Climate Change", c: "Science",
    k: "climate change global warming greenhouse gas carbon emissions",
    a: [
      "Climate change is the long-term shift in global temperatures and weather patterns.",
      "Burning fossil fuels releases greenhouse gases that trap heat in the atmosphere.",
      "The main responses are cutting emissions, adapting to changes already underway, and restoring carbon sinks."
    ],
    m: [["Greenhouse effect", "Gases trapping outgoing heat and warming the surface."], ["Carbon sink", "Anything that absorbs more carbon than it releases, such as forests."], ["Mitigation vs adaptation", "Preventing further warming versus preparing for its effects."]],
    x: "The science rests on well-established physics: carbon dioxide absorbs infrared radiation. Measured atmospheric concentrations, global temperatures and sea levels all show consistent long-term trends. Impacts are uneven — some regions face drought, others flooding — which is why adaptation matters alongside emissions reduction.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Climate_change"]]
  },
  {
    id: "periodic-table", t: "The Periodic Table", c: "Science",
    k: "periodic table elements chemistry atomic number groups periods",
    a: [
      "The periodic table arranges all known chemical elements by increasing atomic number.",
      "Elements in the same column share similar chemical behaviour because they have the same outer electron pattern.",
      "It lets chemists predict how elements will react before testing them."
    ],
    m: [["Atomic number", "The number of protons in an element's nucleus."], ["Group", "A vertical column of elements with similar properties."], ["Period", "A horizontal row, marking a new electron shell."]],
    x: "Metals sit on the left and centre, non-metals on the right, and the noble gases form the far-right column of almost unreactive elements. Hydrogen is unique and sits alone. The table was first organised by Mendeleev, who left gaps for elements not yet discovered — and they were later found exactly where he predicted.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Periodic_table"]]
  },
  {
    id: "electricity", t: "Electricity", c: "Science",
    k: "electricity current voltage resistance circuit ohm power",
    a: [
      "Electricity is the flow of electric charge, usually electrons moving through a conductor.",
      "Voltage pushes the charge, current is how much flows, and resistance limits it.",
      "Ohm's law ties them together: voltage equals current multiplied by resistance."
    ],
    m: [["Voltage", "The electrical pressure that drives current, measured in volts."], ["Current", "The rate of charge flow, measured in amperes."], ["Power", "Energy used per second, measured in watts."]],
    x: "In a series circuit there is one path, so current is the same everywhere; in a parallel circuit each branch gets the full voltage. Household wiring is parallel so one failed device does not switch off the rest. Safety devices — fuses, circuit breakers and earth connections — exist because current through a body or a fault can be lethal.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Electricity"]]
  },
  {
    id: "vaccines", t: "Vaccines", c: "Science",
    k: "vaccine vaccination immunity immune system immunization antibodies",
    a: [
      "A vaccine trains the immune system to recognise a pathogen without you having to survive the disease.",
      "It exposes the body to a harmless part or blueprint of the germ, so defences are ready in advance.",
      "Widespread vaccination reduces individual illness and can stop diseases spreading through a community."
    ],
    m: [["Antibody", "A protein your body makes to lock onto a specific invader."], ["Herd immunity", "Protection of a population when enough people are immune."], ["Booster", "An extra dose that refreshes waning protection."]],
    x: "Vaccines use several designs: weakened or inactivated germs, protein subunits, or genetic instructions such as mRNA. Common side effects like soreness or mild fever are signs the immune system is responding. Decisions about vaccination are medical ones — speak to a qualified healthcare professional about your own situation.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Vaccine"]]
  },
  {
    id: "quantum-computing", t: "Quantum Computing", c: "Science",
    k: "quantum computing qubit superposition entanglement cryptography",
    a: [
      "Quantum computers use the physics of very small particles to process information in fundamentally new ways.",
      "A qubit can exist in a blend of states and be entangled with others, enabling certain calculations to run far faster.",
      "They are not general-purpose replacements for normal computers — they excel at specific problems."
    ],
    m: [["Superposition", "A qubit holding a combination of 0 and 1 at once."], ["Entanglement", "Linked qubits whose states are correlated."], ["Decoherence", "Loss of quantum behaviour from environmental noise."]],
    x: "Quantum algorithms such as Shor's for factoring and Grover's for search offer theoretical speed-ups that matter for cryptography, chemistry and optimisation. The engineering challenge is error correction: qubits are fragile and need extreme cooling and isolation. Practical, large-scale machines are still a work in progress.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Quantum_computing"]]
  },
  {
    id: "solar-system", t: "The Solar System", c: "Science",
    k: "solar system planets sun orbit mars jupiter astronomy",
    a: [
      "The solar system is the Sun and everything bound to it by gravity: eight planets, moons, asteroids and comets.",
      "The four inner planets are rocky; the four outer planets are gas and ice giants.",
      "The Sun holds over 99 percent of the system's mass and drives its energy."
    ],
    m: [["Astronomical unit", "The average Earth–Sun distance, about 150 million km."], ["Kuiper Belt", "A ring of icy bodies beyond Neptune."], ["Terrestrial vs giant", "Rocky inner planets versus massive outer ones."]],
    x: "Order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. Light takes about eight minutes to reach Earth. The solar system formed roughly 4.6 billion years ago from a collapsing cloud of gas and dust, and leftover material still arrives as meteorites.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Solar_System"]]
  },

  /* ---------------- Education ---------------- */
  {
    id: "active-recall", t: "Active Recall", c: "Education",
    k: "active recall retrieval practice studying memory learning technique",
    a: [
      "Active recall means testing yourself instead of re-reading notes.",
      "Pulling information out of memory strengthens it far more than putting it in again.",
      "Close the book, write what you remember, then check what you missed."
    ],
    m: [["Retrieval practice", "The research term for learning by recalling."], ["Testing effect", "Recall improves memory more than extra study time."], ["Blank page method", "Writing everything you know about a topic from memory."]],
    x: "Re-reading feels productive because the material looks familiar, but familiarity is not recall. Try turning headings into questions, using flashcards, or explaining a topic aloud without notes. The struggle to remember is the mechanism that builds durable memory — so do not look at the answer too early.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Active_recall"]]
  },
  {
    id: "spaced-repetition", t: "Spaced Repetition", c: "Education",
    k: "spaced repetition flashcards anki memory review schedule learning",
    a: [
      "Spaced repetition schedules reviews at growing intervals so you revisit material just before you would forget it.",
      "It exploits the forgetting curve, making long-term memory far more efficient per minute studied.",
      "Flashcard apps automate the scheduling for you."
    ],
    m: [["Forgetting curve", "How quickly memory decays without review."], ["Leitner system", "A simple box-based scheduling method."], ["Interleaving", "Mixing topics in one session to strengthen discrimination."]],
    x: "A typical schedule might be one day, three days, a week, then a month. Cards you get wrong return sooner; cards you know move further out. Keep cards small and specific — one fact per card — and write them in your own words. Combine it with active recall and you have the highest-yield study method available.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Spaced_repetition"]]
  },
  {
    id: "critical-thinking", t: "Critical Thinking", c: "Education",
    k: "critical thinking reasoning evidence bias argument logic",
    a: [
      "Critical thinking is the habit of questioning claims and checking whether the evidence supports them.",
      "It means separating what is observed from what is inferred, and noticing what is missing.",
      "It protects you from bad arguments, misleading statistics and confident nonsense."
    ],
    m: [["Confirmation bias", "Favouring information that agrees with what you already believe."], ["Correlation vs causation", "Two things moving together does not mean one causes the other."], ["Steelmanning", "Arguing the strongest version of the other side."]],
    x: "A practical routine: what exactly is being claimed, what evidence is offered, who benefits if I believe it, and what would change my mind? Ask for the base rate, the sample size and the source. Being able to state the opposing view fairly is the clearest sign you understand the issue.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Critical_thinking"]]
  },
  {
    id: "cornell-notes", t: "Cornell Note-Taking", c: "Education",
    k: "cornell notes note taking method study summary cues",
    a: [
      "The Cornell method divides a page into notes, cues and a summary.",
      "You take notes on the right, write questions or keywords on the left, and summarise at the bottom.",
      "The layout forces review, which turns passive notes into study material."
    ],
    m: [["Cue column", "The narrow left strip holding questions and keywords."], ["Summary block", "A few lines at the bottom capturing the main point."], ["Review cycle", "Covering notes and answering cues from memory."]],
    x: "Draw a vertical line about a third of the way in, and a horizontal line near the bottom. During the lecture write only in the large area. Afterwards, add cues and a summary — that step is where most of the learning happens. To revise, cover the notes and answer the cues aloud.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Cornell_Notes"]]
  },
  {
    id: "learning-styles", t: "Learning Styles (the myth)", c: "Education",
    k: "learning styles visual auditory kinesthetic myth study evidence",
    a: [
      "The idea that people learn best when taught in their preferred style is not supported by evidence.",
      "Studies find no benefit from matching teaching to a so-called visual, auditory or kinesthetic style.",
      "What does work is matching the method to the material and using active techniques."
    ],
    m: [["Neuromyth", "A widely believed claim about the brain that research does not support."], ["Dual coding", "Combining words and images, which helps almost everyone."], ["Modality", "The channel information arrives through."]],
    x: "People do have preferences, but preferring diagrams does not mean you learn more from them. Choose the format that suits the content: a map for geography, a worked example for maths, a diagram for anatomy. Then test yourself. Belief in learning styles can even discourage learners from trying methods that would help them.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Learning_styles"]]
  },
  {
    id: "blooms-taxonomy", t: "Bloom's Taxonomy", c: "Education",
    k: "blooms taxonomy learning objectives remember understand apply analyse evaluate create",
    a: [
      "Bloom's Taxonomy ranks thinking skills from simple recall up to creating something new.",
      "The levels are remember, understand, apply, analyse, evaluate and create.",
      "It helps teachers write clear objectives and helps learners aim higher than memorising."
    ],
    m: [["Lower-order thinking", "Remembering and understanding basic facts."], ["Higher-order thinking", "Analysing, evaluating and creating."], ["Learning objective", "A statement of what a learner should be able to do."]],
    x: "The levels are not strict steps — you can analyse before you have memorised everything — but they are a useful checklist. If all your study stops at remembering definitions, exam questions that ask you to evaluate or design will be hard. Move up deliberately: explain, apply to a new case, then judge and build.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Bloom%27s_taxonomy"]]
  },
  {
    id: "study-planning", t: "Study Planning", c: "Education",
    k: "study plan timetable schedule revision planning goals time",
    a: [
      "A study plan turns a vague intention into scheduled, specific sessions.",
      "Start from the exam or deadline, work backwards, and assign topics to real time slots.",
      "Short focused sessions with breaks beat long unfocused ones."
    ],
    m: [["Time blocking", "Reserving calendar slots for specific tasks."], ["Pomodoro", "Working in focused intervals with short breaks."], ["SMART goal", "Specific, measurable, achievable, relevant and time-bound."]],
    x: "List every topic, estimate the hours each needs, then place them in a weekly timetable with buffer time. Protect sleep and rest — memory consolidates during sleep. Review the plan weekly and adjust rather than abandoning it. A plan you actually follow beats an ambitious one you ignore.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Time_management"]]
  },
  {
    id: "reading-comprehension", t: "Reading Comprehension", c: "Education",
    k: "reading comprehension skimming scanning main idea inference reading skills",
    a: [
      "Reading comprehension is the ability to extract meaning, not just pronounce words.",
      "Skim first for structure, then read closely for detail, then summarise in your own words.",
      "Asking questions before you read makes you notice the answers."
    ],
    m: [["Skimming", "Reading quickly for the main idea and structure."], ["Scanning", "Searching for a specific fact or term."], ["Inference", "Working out meaning that is implied rather than stated."]],
    x: "Preview headings, the first and last paragraph, and any summary. Turn headings into questions. After each section, close the page and say the point aloud. If you cannot summarise it, you have not understood it yet — go back to that paragraph rather than rereading the whole text.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Reading_comprehension"]]
  },
  {
    id: "academic-referencing", t: "Academic Referencing", c: "Education",
    k: "referencing citation apa mla harvard plagiarism bibliography sources",
    a: [
      "Referencing credits the sources you used and lets readers check your evidence.",
      "Common styles are APA, MLA, Harvard and Chicago; each has rules for books, articles and websites.",
      "Citing properly avoids plagiarism and strengthens your argument."
    ],
    m: [["In-text citation", "A short marker in your writing pointing to the full reference."], ["Reference list", "Full details of every source, usually alphabetical."], ["Paraphrasing", "Restating an idea in your own words, still cited."]],
    x: "Record the author, year, title, publisher and URL as you read — reconstructing details later is painful. Use a reference manager to keep entries consistent. Quoting without quotation marks, or paraphrasing without citation, is plagiarism even when unintentional. Check your institution's required style.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Citation"]]
  },
  {
    id: "online-learning", t: "Online Learning", c: "Education",
    k: "online learning e-learning mooc courses remote study digital",
    a: [
      "Online learning delivers courses and materials over the internet, often at your own pace.",
      "It offers flexibility and access, but demands self-discipline and active participation.",
      "Completion rates are low unless learners schedule time and engage with others."
    ],
    m: [["MOOC", "A massive open online course, usually free to audit."], ["Asynchronous", "Content you can study at any time."], ["Cohort", "A group learning together, which improves completion."]],
    x: "Treat an online course like a class: block time in your calendar, take notes by hand, do the exercises and post in the forums. Passive video watching feels like progress but produces little retention. Certificates vary in value — check whether employers in your field recognise the provider.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Distance_education"]]
  },

  /* ---------------- Business ---------------- */
  {
    id: "business-model-canvas", t: "Business Model Canvas", c: "Business",
    k: "business model canvas strategy startup planning value proposition",
    a: [
      "The Business Model Canvas is a one-page map of how a business creates and delivers value.",
      "It has nine blocks, from customer segments and value proposition to revenue streams and costs.",
      "It is fast to draft and easy to revise, which makes it ideal for early-stage planning."
    ],
    m: [["Value proposition", "The specific problem you solve and why you are better."], ["Customer segment", "The group of people you are serving."], ["Revenue stream", "How money actually comes in."]],
    x: "Fill the canvas in this order: customers, value proposition, channels, customer relationships, revenue, key resources, key activities, key partners, costs. Keep each block to a few honest words. Its real value is exposing gaps — for example a strong product with no clear channel or no repeatable revenue.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Business_Model_Canvas"]]
  },
  {
    id: "marketing-funnel", t: "Marketing Funnel", c: "Business",
    k: "marketing funnel awareness consideration conversion retention stages",
    a: [
      "A marketing funnel describes the stages a person moves through before becoming a customer.",
      "Typical stages are awareness, interest, consideration, conversion and retention.",
      "Different stages need different messages: attention early, proof and reassurance later."
    ],
    m: [["Conversion rate", "The percentage of people who take the desired action."], ["Drop-off", "Where people leave the funnel, which shows what to fix."], ["Retention", "Keeping customers after the first purchase."]],
    x: "Measure each stage rather than only the total. If many people visit but few buy, the problem is usually trust or clarity, not traffic. If they buy once and never return, the problem is product or follow-up. Funnels are a simplification — real journeys loop and jump — but they make the numbers actionable.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Purchase_funnel"]]
  },
  {
    id: "cash-flow-vs-profit", t: "Cash Flow vs Profit", c: "Business",
    k: "cash flow profit accounting business finance runway liquidity",
    a: [
      "Profit is what remains after expenses over a period; cash flow is when money actually moves.",
      "A business can be profitable on paper and still run out of cash.",
      "Watch both: profit shows viability, cash flow shows survival."
    ],
    m: [["Runway", "How many months you can operate before cash runs out."], ["Working capital", "Money tied up in stock and unpaid invoices."], ["Accounts receivable", "Money customers owe you but have not paid yet."]],
    x: "Common cash traps include paying suppliers before customers pay you, holding too much stock, and growing fast on credit. A cash flow forecast — money in and out by week — is the single most useful financial tool for a small business. Late invoices are a cash problem even when the sale was profitable.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Cash_flow"]]
  },
  {
    id: "startup-funding-stages", t: "Startup Funding Stages", c: "Business",
    k: "startup funding pre-seed seed series a venture capital bootstrap",
    a: [
      "Startups raise money in stages, each tied to a level of proof and risk.",
      "Typical stages are bootstrapping, pre-seed, seed, Series A and later rounds.",
      "Each round buys time to reach the next milestone, and costs equity."
    ],
    m: [["Bootstrapping", "Funding growth from your own revenue."], ["Valuation", "The price investors assign to the company."], ["Dilution", "The share of the company you give away for investment."]],
    x: "Investors fund milestones, not ideas: a seed round usually needs a working product and early users, while Series A needs evidence of repeatable growth. Raising is slow and distracting, so many founders start with revenue or grants. Take only what you need at terms you understand.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Startup_funding"]]
  },
  {
    id: "customer-acquisition-cost", t: "Customer Acquisition Cost", c: "Business",
    k: "customer acquisition cost cac ltv marketing unit economics",
    a: [
      "Customer acquisition cost is the total spent to win one new customer.",
      "Divide all sales and marketing spend in a period by the number of new customers gained.",
      "It only makes sense next to lifetime value — if CAC approaches LTV, growth destroys money."
    ],
    m: [["LTV", "The total profit a customer brings over their relationship with you."], ["Payback period", "How long it takes to recover the cost of acquiring a customer."], ["Organic channel", "Acquisition that does not cost per customer, such as referrals."]],
    x: "A rough rule of thumb is that lifetime value should be at least three times acquisition cost, with payback inside a year. Blended figures hide problems, so measure by channel. Improving retention often lowers effective CAC more than cutting ad spend.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Customer_acquisition_cost"]]
  },
  {
    id: "pricing-strategies", t: "Pricing Strategies", c: "Business",
    k: "pricing strategy value based cost plus competitor pricing tiers",
    a: [
      "Pricing is one of the fastest levers on profit, and one of the most often neglected.",
      "The three common approaches are cost-plus, competitor-based and value-based pricing.",
      "Value-based pricing usually earns the most, because it is tied to the outcome the customer gets."
    ],
    m: [["Cost-plus", "Adding a fixed margin on top of your costs."], ["Price anchoring", "Showing a higher option to make another look reasonable."], ["Willingness to pay", "The most a customer would accept for the value received."]],
    x: "Ask what the problem costs the customer, not what your product costs you. Test price with real buyers rather than surveys. Tiered plans let customers self-select, and annual billing improves cash flow. Discounting is easy to start and hard to reverse — protect your list price.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Pricing_strategies"]]
  },
  {
    id: "swot-analysis", t: "SWOT Analysis", c: "Business",
    k: "swot analysis strengths weaknesses opportunities threats strategy planning",
    a: [
      "SWOT is a simple framework for assessing strengths, weaknesses, opportunities and threats.",
      "Strengths and weaknesses are internal; opportunities and threats are external.",
      "It is best used as a starting conversation, not as a finished strategy."
    ],
    m: [["Internal factors", "What you control: team, product, cash, brand."], ["External factors", "Market shifts, competitors, regulation, technology."], ["TOWS", "An extension that pairs factors to generate actual actions."]],
    x: "Keep each quadrant to a handful of specific, evidence-based points. The common failure is listing vague items such as good team or strong competition. The useful next step is pairing: how do you use a strength to capture an opportunity, or fix a weakness before a threat lands?",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/SWOT_analysis"]]
  },
  {
    id: "supply-chain", t: "Supply Chain", c: "Business",
    k: "supply chain logistics procurement inventory distribution operations",
    a: [
      "A supply chain is the full path of materials, parts and products from suppliers to customers.",
      "It covers sourcing, manufacturing, storage, transport and delivery.",
      "Weak links cause delays, stockouts and higher costs, even when demand is fine."
    ],
    m: [["Lead time", "How long it takes from order to delivery."], ["Bullwhip effect", "Small demand changes amplified into big swings upstream."], ["Just-in-time", "Ordering stock only as needed, which saves cost but adds fragility."]],
    x: "Modern supply chains optimise for efficiency, which can remove the slack that absorbs shocks. Resilience comes from visibility — knowing where goods are — plus alternative suppliers and some buffer stock for critical items. Map your dependencies before a crisis, not during one.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Supply_chain"]]
  },
  {
    id: "branding", t: "Branding", c: "Business",
    k: "branding brand identity positioning logo messaging trust",
    a: [
      "A brand is the impression people hold about you, not just your logo.",
      "Branding is the deliberate work of shaping that impression through positioning, voice and consistency.",
      "Strong brands reduce the effort customers spend deciding whether to trust you."
    ],
    m: [["Positioning", "The specific place you occupy in a customer's mind."], ["Brand voice", "The consistent tone you use in every message."], ["Brand equity", "The extra value customers attach to a known name."]],
    x: "Start with who you are for and what you are not. Then make the visual and verbal identity consistent everywhere — website, packaging, support replies. Consistency over time is what builds recognition. A rebrand cannot fix a product people do not want.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Brand"]]
  },
  {
    id: "lean-startup", t: "Lean Startup", c: "Business",
    k: "lean startup mvp build measure learn iteration validation pivot",
    a: [
      "The lean startup approach builds the smallest thing that can test a real assumption, then learns from actual use.",
      "The loop is build, measure, learn — repeated quickly and cheaply.",
      "It reduces the risk of spending months building something nobody wants."
    ],
    m: [["MVP", "A minimum viable product: the smallest version that delivers real value."], ["Pivot", "A structured change of direction based on what you learned."], ["Validated learning", "Evidence from real users, not opinions."]],
    x: "An MVP is not a broken product; it is a focused one that answers a specific question. Define the metric before you build, keep the scope small, and talk to users directly. The discipline is in the loop speed, not in the paperwork.",
    s: [["Wikipedia", "https://en.wikipedia.org/wiki/Lean_startup"]]
  }
];
