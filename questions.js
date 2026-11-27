// VivaMitra question bank: C-programming viva questions for first-year students.
// Each question has Telugu + English text, a model answer, and key points.
// A key point is "covered" when the student's spoken answer contains any of its terms.

const TOPICS = [
  { id: "basics", name: "C Basics & Data Types", nameTe: "సి బేసిక్స్ & డేటా టైప్స్" },
  { id: "control", name: "Control Flow & Loops", nameTe: "కంట్రోల్ ఫ్లో & లూప్స్" },
  { id: "arrays", name: "Arrays & Strings", nameTe: "అర్రేస్ & స్ట్రింగ్స్" },
  { id: "pointers", name: "Pointers", nameTe: "పాయింటర్స్" },
  { id: "functions", name: "Functions & Storage Classes", nameTe: "ఫంక్షన్స్ & స్టోరేజ్ క్లాసెస్" },
  { id: "structs", name: "Structures, Unions & Files", nameTe: "స్ట్రక్చర్స్, యూనియన్స్ & ఫైల్స్" }
];

const QUESTIONS = [
  // ---- C Basics & Data Types ----
  {
    id: "basics-1", topic: "basics",
    te: "C లో ప్రాథమిక డేటా టైప్స్ ఏమిటి?",
    en: "What are the basic data types in C?",
    answerEn: "The basic data types in C are int for integers, float and double for decimal numbers, char for single characters, and void for no value.",
    answerTe: "C లో ప్రాథమిక డేటా టైప్స్: int (పూర్తి సంఖ్యలు), float మరియు double (దశాంశ సంఖ్యలు), char (అక్షరాలు), void (విలువ లేదు).",
    keywords: [
      { label: "int", terms: ["int", "integer", "ఇంట్", "ఇంటిజర్", "పూర్తి సంఖ్య"] },
      { label: "float / double", terms: ["float", "double", "ఫ్లోట్", "డబుల్", "దశాంశ"] },
      { label: "char", terms: ["char", "character", "క్యారెక్టర్", "క్యార్", "అక్షర"] },
      { label: "void", terms: ["void", "వాయిడ్"] }
    ]
  },
  {
    id: "basics-2", topic: "basics",
    te: "= మరియు == ఆపరేటర్ల మధ్య తేడా ఏమిటి?",
    en: "What is the difference between the = and == operators?",
    answerEn: "= is the assignment operator, it stores a value in a variable. == is the equality comparison operator, it checks whether two values are equal and returns true or false.",
    answerTe: "= అనేది అసైన్మెంట్ ఆపరేటర్, ఇది వేరియబుల్ లో విలువను నిల్వ చేస్తుంది. == అనేది పోలిక ఆపరేటర్, ఇది రెండు విలువలు సమానంగా ఉన్నాయా అని తనిఖీ చేస్తుంది.",
    keywords: [
      { label: "= is assignment", terms: ["assignment", "assign", "అసైన్మెంట్", "అసైన్", "నిల్వ", "store"] },
      { label: "== is comparison / equality", terms: ["==", "comparison", "compare", "equal", "పోలిక", "సమాన"] }
    ]
  },
  {
    id: "basics-3", topic: "basics",
    te: "వేరియబుల్ అంటే ఏమిటి? C లో దాన్ని ఎలా డిక్లేర్ చేస్తారు?",
    en: "What is a variable and how is it declared in C?",
    answerEn: "A variable is a named memory location that stores a value. In C it is declared by writing the data type followed by the variable name, for example int age; and it can be initialized in the same line.",
    answerTe: "వేరియబుల్ అనేది విలువను నిల్వ చేసే పేరుగల మెమరీ లొకేషన్. C లో డేటా టైప్ తర్వాత పేరు రాసి డిక్లేర్ చేస్తారు, ఉదాహరణకు int age;",
    keywords: [
      { label: "named memory location", terms: ["memory location", "memory", "named", "మెమరీ", "లొకేషన్", "పేరు"] },
      { label: "declaration syntax (type + name)", terms: ["data type", "type", "declar", "డేటా టైప్", "డిక్లేర్"] },
      { label: "stores a value", terms: ["store", "value", "hold", "విలువ", "నిల్వ"] }
    ]
  },
  {
    id: "basics-4", topic: "basics",
    te: "printf లో int, float, char కోసం ఫార్మాట్ స్పెసిఫయర్స్ ఏమిటి?",
    en: "What are the format specifiers for int, float and char in printf?",
    answerEn: "The format specifier for int is percent d, for float it is percent f, and for char it is percent c. Strings use percent s.",
    answerTe: "int కోసం %d, float కోసం %f, char కోసం %c వాడతారు. స్ట్రింగ్స్ కోసం %s.",
    keywords: [
      { label: "%d for int", terms: ["%d", "పర్సెంట్ డి", "పర్సెంట్ d"] },
      { label: "%f for float", terms: ["%f", "పర్సెంట్ ఎఫ్", "పర్సెంట్ f"] },
      { label: "%c for char", terms: ["%c", "పర్సెంట్ సి", "పర్సెంట్ c"] }
    ]
  },
  {
    id: "basics-5", topic: "basics",
    te: "సాధారణంగా int మరియు char సైజులు ఎంత? ఇది దేనిపై ఆధారపడుతుంది?",
    en: "What are the typical sizes of int and char, and what do they depend on?",
    answerEn: "A char is always 1 byte. An int is typically 4 bytes on most modern systems, but the size of int depends on the compiler and the machine architecture, which is why we use the sizeof operator to check.",
    answerTe: "char ఎల్లప్పుడూ 1 బైట్. int సాధారణంగా 4 బైట్స్, కానీ ఇది కంపైలర్ మరియు మెషిన్ ఆర్కిటెక్చర్ పై ఆధారపడుతుంది. sizeof ఆపరేటర్ తో తనిఖీ చేయవచ్చు.",
    keywords: [
      { label: "char is 1 byte", terms: ["1 byte", "one byte", "ఒక బైట్", "1 బైట్"] },
      { label: "int typically 4 bytes", terms: ["4 byte", "4 bytes", "four byte", "4 బైట్", "నాలుగు బైట్"] },
      { label: "depends on compiler / machine", terms: ["compiler", "machine", "architecture", "కంపైలర్", "మెషిన్", "ఆర్కిటెక్చర్", "sizeof"] }
    ]
  },

  // ---- Control Flow & Loops ----
  {
    id: "control-1", topic: "control",
    te: "if-else మరియు switch స్టేట్మెంట్ మధ్య తేడా ఏమిటి?",
    en: "What is the difference between if-else and switch statements?",
    answerEn: "if-else can test any relational or logical condition and ranges of values. switch tests a single integer or character expression against constant cases, and it is faster and cleaner when there are many fixed choices.",
    answerTe: "if-else లో ఏ కండిషన్ నైనా, రేంజ్ విలువలను కూడా పరీక్షించవచ్చు. switch ఒకే ఇంటిజర్ లేదా క్యారెక్టర్ ఎక్స్ ప్రెషన్ ను స్థిరమైన కేసులతో పోలుస్తుంది; చాలా ఎంపికలు ఉన్నప్పుడు ఇది సులభం.",
    keywords: [
      { label: "if-else handles any condition / range", terms: ["condition", "range", "relational", "logical", "కండిషన్", "రేంజ్"] },
      { label: "switch tests constant cases", terms: ["constant", "case", "స్థిర", "కేస్"] },
      { label: "switch on int / char expression", terms: ["integer", "int", "character", "char", "expression", "ఇంటిజర్", "క్యారెక్టర్"] }
    ]
  },
  {
    id: "control-2", topic: "control",
    te: "while లూప్ మరియు do-while లూప్ మధ్య తేడా ఏమిటి?",
    en: "What is the difference between a while loop and a do-while loop?",
    answerEn: "A while loop checks the condition before executing the body, so it is entry controlled and may run zero times. A do-while loop checks the condition after the body, so it is exit controlled and always executes at least once.",
    answerTe: "while లూప్ ముందు కండిషన్ చెక్ చేస్తుంది, కాబట్టి అది ఎంట్రీ కంట్రోల్డ్, ఒక్కసారి కూడా రన్ కాకపోవచ్చు. do-while లూప్ బాడీ తర్వాత కండిషన్ చెక్ చేస్తుంది, కాబట్టి అది ఎగ్జిట్ కంట్రోల్డ్ మరియు కనీసం ఒక్కసారైనా రన్ అవుతుంది.",
    keywords: [
      { label: "while = entry controlled / condition first", terms: ["entry", "before", "ముందు", "ఎంట్రీ", "first check", "పరీక్షించి"] },
      { label: "do-while = exit controlled / condition after", terms: ["exit", "after", "తర్వాత", "ఎగ్జిట్", "later"] },
      { label: "do-while runs at least once", terms: ["at least once", "one time", "ఒక్కసారైనా", "కనీసం ఒక్కసారి", "once"] }
    ]
  },
  {
    id: "control-3", topic: "control",
    te: "break మరియు continue స్టేట్మెంట్ల తేడా ఏమిటి?",
    en: "What is the difference between break and continue?",
    answerEn: "break terminates the entire loop or switch immediately and control moves to the statement after the loop. continue skips only the current iteration and jumps to the next iteration of the loop.",
    answerTe: "break మొత్తం లూప్ లేదా switch ను వెంటనే ఆపివేస్తుంది. continue ప్రస్తుత ఇటరేషన్ ను మాత్రమే దాటవేసి తదుపరి ఇటరేషన్ కు వెళ్తుంది.",
    keywords: [
      { label: "break ends the loop", terms: ["break", "terminat", "end the loop", "exit the loop", "ఆపివే", "బయటకు"] },
      { label: "continue skips current iteration", terms: ["continue", "skip", "current iteration", "దాటవే", "ప్రస్తుత"] },
      { label: "next iteration", terms: ["next iteration", "తదుపరి ఇటరేషన్", "next"] }
    ]
  },
  {
    id: "control-4", topic: "control",
    te: "ఇన్ ఫినైట్ లూప్ అంటే ఏమిటి? ఒక ఉదాహరణ చెప్పండి.",
    en: "What is an infinite loop? Give an example.",
    answerEn: "An infinite loop is a loop whose condition never becomes false, so it runs forever. For example while(1) or for(;;) with no break statement inside.",
    answerTe: "ఇన్ ఫినైట్ లూప్ లో కండిషన్ ఎప్పుడూ అసత్యం కాదు, కాబట్టి అది ఎప్పటికీ ఆగదు. ఉదాహరణ: while(1) లేదా for(;;) లో break లేకపోవడం.",
    keywords: [
      { label: "condition never false", terms: ["never false", "always true", "never becomes false", "ఎప్పుడూ అసత్యం", "ఎల్లప్పుడూ నిజం", "ఆగదు", "forever"] },
      { label: "example while(1) / for(;;)", terms: ["while(1)", "while (1)", "for(;;)", "for (;;)", "while1", "వైల్ వన్"] }
    ]
  },
  {
    id: "control-5", topic: "control",
    te: "నెస్టెడ్ లూప్ అంటే ఏమిటి? ఇది ఎక్కడ వాడతారు?",
    en: "What is a nested loop and where is it used?",
    answerEn: "A nested loop is a loop inside another loop. The inner loop runs completely for every iteration of the outer loop. It is used for two-dimensional arrays, matrices, pattern printing and table-like processing.",
    answerTe: "ఒక లూప్ లోపల మరో లూప్ ఉంటే దాన్ని నెస్టెడ్ లూప్ అంటారు. అవుటర్ లూప్ ప్రతి ఇటరేషన్ కు ఇన్నర్ లూప్ పూర్తిగా రన్ అవుతుంది. ఇది 2D అర్రేలు, మ్యాట్రిక్స్, ప్యాటర్న్ ప్రింటింగ్ లో వాడతారు.",
    keywords: [
      { label: "loop inside a loop", terms: ["inside", "loop within", "లూప్ లోపల", "మరో లూప్"] },
      { label: "inner completes per outer iteration", terms: ["inner", "outer", "ఇన్నర్", "అవుటర్"] },
      { label: "use: 2D arrays / patterns / matrix", terms: ["2d", "two-dimensional", "matrix", "pattern", "మ్యాట్రిక్స్", "ప్యాటర్న్", "2 డి"] }
    ]
  },

  // ---- Arrays & Strings ----
  {
    id: "arrays-1", topic: "arrays",
    te: "అర్రే అంటే ఏమిటి? C లో దాన్ని ఎలా డిక్లేర్ చేస్తారు?",
    en: "What is an array and how is it declared in C?",
    answerEn: "An array is a collection of elements of the same data type stored in contiguous memory locations, accessed using an index starting from zero. It is declared like int marks[10]; which creates space for ten integers.",
    answerTe: "అర్రే అనేది ఒకే డేటా టైప్ గల ఎలిమెంట్ల సమూహం, ఇది వరుస మెమరీ లోకేషన్లలో నిల్వ ఉంటుంది, ఇండెక్స్ సున్నా నుండి మొదలవుతుంది. డిక్లరేషన్: int marks[10];",
    keywords: [
      { label: "same data type collection", terms: ["same type", "same data type", "collection", "ఒకే డేటా టైప్", "సమూహం", "group"] },
      { label: "contiguous memory", terms: ["contiguous", "consecutive", "sequential", "వరుస", "కంటిగ్యూస్"] },
      { label: "index from zero", terms: ["index", "zero", "0", "ఇండెక్స్", "సున్నా"] }
    ]
  },
  {
    id: "arrays-2", topic: "arrays",
    te: "C లో స్ట్రింగ్స్ ఎలా నిల్వ చేయబడతాయి?",
    en: "How are strings stored in C?",
    answerEn: "C has no built-in string type. A string is stored as an array of characters ending with a special null character, backslash zero, which marks the end of the string.",
    answerTe: "C లో అంతర్గత స్ట్రింగ్ టైప్ లేదు. స్ట్రింగ్ అనేది క్యారెక్టర్ల అర్రే, చివర నల్ క్యారెక్టర్ \\0 తో ముగుస్తుంది.",
    keywords: [
      { label: "array of characters", terms: ["array of char", "character array", "char array", "characters", "క్యారెక్టర్ల అర్రే", "క్యారెక్టర్ అర్రే"] },
      { label: "null terminator \\0", terms: ["null", "\\0", "terminat", "నల్", "/0", "backslash zero", "సున్నా"] },
      { label: "no built-in string type", terms: ["no built", "no string type", "టైప్ లేదు", "లేదు"] }
    ]
  },
  {
    id: "arrays-3", topic: "arrays",
    te: "టు డైమెన్షనల్ అర్రే అంటే ఏమిటి? దాని ఉపయోగం ఏమిటి?",
    en: "What is a two-dimensional array and where is it used?",
    answerEn: "A two-dimensional array is an array of arrays, arranged in rows and columns like a table, for example int matrix[3][3]. It is used for matrices, tables, board games and image pixels.",
    answerTe: "2D అర్రే అనేది అర్రేల అర్రే, అది వరుసలు మరియు నిలువు వరుసల రూపంలో ఉంటుంది, ఉదాహరణ: int matrix[3][3]. ఇది మ్యాట్రిక్స్, టేబుల్స్, బోర్డ్ గేమ్స్ లో వాడతారు.",
    keywords: [
      { label: "rows and columns", terms: ["row", "column", "వరుసలు", "నిలువు", "టేబుల్", "table"] },
      { label: "array of arrays", terms: ["array of arrays", "అర్రేల అర్రే"] },
      { label: "use: matrix / table", terms: ["matrix", "మ్యాట్రిక్స్", "board", "image", "పిక్సెల్"] }
    ]
  },
  {
    id: "arrays-4", topic: "arrays",
    te: "అర్రే బౌండ్స్ దాటి యాక్సెస్ చేస్తే ఏమవుతుంది?",
    en: "What happens if you access an array out of its bounds?",
    answerEn: "C does not check array bounds, so accessing beyond the limit leads to undefined behaviour. You may read garbage values, corrupt other memory, crash the program, or sometimes appear to work, which makes it a dangerous bug.",
    answerTe: "C అర్రే బౌండ్స్ చెక్ చేయదు. లిమిట్ దాటి యాక్సెస్ చేస్తే అన్ డిఫైన్డ్ బిహేవియర్ వస్తుంది: గార్బేజ్ విలువలు, మెమరీ కరప్షన్ లేదా ప్రోగ్రామ్ క్రాష్ కావచ్చు.",
    keywords: [
      { label: "no bounds checking in C", terms: ["no check", "not check", "does not check", "చెక్ చేయదు", "బౌండ్ చెక్ లేదు"] },
      { label: "undefined behaviour", terms: ["undefined", "అన్ డిఫైన్డ్", "unpredictable"] },
      { label: "garbage / crash / corruption", terms: ["garbage", "crash", "corrupt", "గార్బేజ్", "క్రాష్", "కరప్"] }
    ]
  },
  {
    id: "arrays-5", topic: "arrays",
    te: "అర్రేని ఫంక్షన్ కు ఎలా పంపుతారు?",
    en: "How do you pass an array to a function?",
    answerEn: "An array is passed to a function by passing its name, which acts as a pointer to its first element, so the function receives the address and can modify the original array. We usually also pass the size as a separate argument.",
    answerTe: "అర్రే పేరును పంపిస్తే అది మొదటి ఎలిమెంట్ యొక్క పాయింటర్ గా వెళ్తుంది, కాబట్టి ఫంక్షన్ అసలు అర్రేని మార్చగలదు. సాధారణంగా సైజ్ ను కూడా వేరుగా పంపుతారు.",
    keywords: [
      { label: "array name = pointer to first element", terms: ["pointer", "address", "పాయింటర్", "అడ్రస్", "చిరునామా"] },
      { label: "function can modify original", terms: ["modify", "change", "original", "మార్చ", "అసలు"] },
      { label: "size passed separately", terms: ["size", "length", "సైజ్", "పొడవు"] }
    ]
  },

  // ---- Pointers ----
  {
    id: "pointers-1", topic: "pointers",
    te: "పాయింటర్ అంటే ఏమిటి?",
    en: "What is a pointer?",
    answerEn: "A pointer is a variable that stores the memory address of another variable. It is declared with a star, like int *p, and it lets us access and modify data indirectly through its address.",
    answerTe: "పాయింటర్ అనేది మరో వేరియబుల్ యొక్క మెమరీ చిరునామాను నిల్వ చేసే వేరియబుల్. దీన్ని స్టార్ తో డిక్లేర్ చేస్తారు, ఉదాహరణ: int *p.",
    keywords: [
      { label: "stores memory address", terms: ["address", "memory address", "చిరునామా", "అడ్రస్", "మెమరీ"] },
      { label: "of another variable", terms: ["another variable", "వేరియబుల్"] },
      { label: "declared with * (star)", terms: ["*", "star", "స్టార్", "asterisk"] }
    ]
  },
  {
    id: "pointers-2", topic: "pointers",
    te: "* మరియు & ఆపరేటర్ల పనితీరు ఏమిటి?",
    en: "What do the * and & operators do with pointers?",
    answerEn: "The ampersand operator gives the address of a variable. The star operator, called the dereference or indirection operator, accesses the value stored at the address the pointer holds.",
    answerTe: "& ఆపరేటర్ వేరియబుల్ యొక్క చిరునామాను ఇస్తుంది. * ఆపరేటర్, దీన్ని డీరిఫరెన్స్ ఆపరేటర్ అంటారు, పాయింటర్ ఉంచిన చిరునామాలోని విలువను యాక్సెస్ చేస్తుంది.",
    keywords: [
      { label: "& gives address", terms: ["address of", "address", "చిరునామా", "అడ్రస్"] },
      { label: "* dereferences to value", terms: ["dereference", "indirection", "value at", "డీరిఫరెన్స్", "విలువ"] }
    ]
  },
  {
    id: "pointers-3", topic: "pointers",
    te: "నల్ పాయింటర్ అంటే ఏమిటి? ఇది ఎందుకు ఉపయోగపడుతుంది?",
    en: "What is a NULL pointer and why is it useful?",
    answerEn: "A NULL pointer is a pointer that points to nothing, it has the special value NULL or zero. It is used to show that a pointer is not yet assigned, and checking for NULL prevents crashes from dereferencing invalid memory.",
    answerTe: "నల్ పాయింటర్ దేనికీ పాయింట్ చేయని పాయింటర్, దాని విలువ NULL లేదా సున్నా. పాయింటర్ ఇంకా కేటాయించబడలేదని చూపించడానికి ఇది వాడతారు; NULL చెక్ చేయడం వల్ల క్రాష్ లు తప్పుతాయి.",
    keywords: [
      { label: "points to nothing / zero", terms: ["null", "nothing", "zero", "సున్నా", "నల్", "ఏమీ"] },
      { label: "safety / validity check", terms: ["check", "valid", "prevent", "crash", "చెక్", "క్రాష్", "నివార"] }
    ]
  },
  {
    id: "pointers-4", topic: "pointers",
    te: "పాయింటర్ అరిత్మెటిక్ అంటే ఏమిటి?",
    en: "What is pointer arithmetic?",
    answerEn: "Pointer arithmetic means adding or subtracting integers on a pointer. The pointer moves in units of the data type it points to, not single bytes, so p plus one on an int pointer moves forward by four bytes to the next element.",
    answerTe: "పాయింటర్ అరిత్మెటిక్ అంటే పాయింటర్ పై సంఖ్యలను కూడడం లేదా తీసివేయడం. పాయింటర్ దాని డేటా టైప్ యూనిట్లలో కదుతుంది; int పాయింటర్ లో p+1 అంటే 4 బైట్లు ముందుకు, తదుపరి ఎలిమెంట్ కు.",
    keywords: [
      { label: "add/subtract on pointer", terms: ["add", "adding", "subtract", "subtracting", "increment", "కూడ", "తీసివే"] },
      { label: "moves in units of data type", terms: ["data type", "type", "bytes", "యూనిట్", "బైట్", "size"] },
      { label: "next element", terms: ["next element", "తదుపరి ఎలిమెంట్", "next"] }
    ]
  },
  {
    id: "pointers-5", topic: "pointers",
    te: "కాల్ బై వ్యాలూ మరియు కాల్ బై రిఫరెన్స్ మధ్య తేడా ఏమిటి?",
    en: "What is the difference between call by value and call by reference?",
    answerEn: "In call by value, a copy of the argument is passed, so changes inside the function do not affect the original variable. In call by reference, the address is passed using pointers, so the function can modify the original variable.",
    answerTe: "కాల్ బై వ్యాలూ లో ఆర్గ్యుమెంట్ యొక్క కాపీ వెళ్తుంది, కాబట్టి ఫంక్షన్ లోని మార్పులు అసలు వేరియబుల్ ను ప్రభావితం చేయవు. కాల్ బై రిఫరెన్స్ లో పాయింటర్ల ద్వారా చిరునామా వెళ్తుంది, కాబట్టి ఫంక్షన్ అసలు వేరియబుల్ ను మార్చగలదు.",
    keywords: [
      { label: "call by value passes a copy", terms: ["copy", "కాపీ"] },
      { label: "original unchanged in call by value", terms: ["not affect", "no change", "unchanged", "ప్రభావితం చేయవు", "మారదు", "does not affect"] },
      { label: "call by reference passes address via pointers", terms: ["address", "reference", "pointer", "చిరునామా", "రిఫరెన్స్", "పాయింటర్"] }
    ]
  },

  // ---- Functions & Storage Classes ----
  {
    id: "functions-1", topic: "functions",
    te: "ఫంక్షన్ అంటే ఏమిటి? ఫంక్షన్లు ఎందుకు వాడతారు?",
    en: "What is a function and why do we use functions?",
    answerEn: "A function is a named, reusable block of code that performs a specific task. We use functions for modularity, to avoid repeating code, to make programs easier to read, test and debug.",
    answerTe: "ఫంక్షన్ అనేది ఒక నిర్దిష్ట పని చేసే పేరుగల, తిరిగి వాడగల కోడ్ బ్లాక్. మాడ్యులారిటీ కోసం, కోడ్ పునరావృతం తగ్గించడానికి, చదవడానికి మరియు డీబగ్ చేయడానికి సులభం చేయడానికి ఫంక్షన్లు వాడతారు.",
    keywords: [
      { label: "reusable block of code", terms: ["reusable", "reuse", "block", "తిరిగి", "బ్లాక్", "code"] },
      { label: "specific task", terms: ["specific task", "task", "పని"] },
      { label: "modularity / avoid repetition", terms: ["modular", "repeat", "repetition", "మాడ్యులారిటీ", "పునరావృత"] }
    ]
  },
  {
    id: "functions-2", topic: "functions",
    te: "ఫంక్షన్ డిక్లరేషన్, డెఫినిషన్ మరియు కాల్ మధ్య తేడా ఏమిటి?",
    en: "What is the difference between function declaration, definition and call?",
    answerEn: "The declaration, also called the prototype, tells the compiler the function name, return type and parameters. The definition contains the actual body of the function. The call is where the function is executed with arguments.",
    answerTe: "డిక్లరేషన్ లేదా ప్రోటోటైప్ కంపైలర్ కు ఫంక్షన్ పేరు, రిటర్న్ టైప్ మరియు పారామీటర్లను చెబుతుంది. డెఫినిషన్ లో ఫంక్షన్ యొక్క అసలు బాడీ ఉంటుంది. కాల్ అనేది ఫంక్షన్ ను ఆర్గ్యుమెంట్లతో ఎక్జిక్యూట్ చేసే చోటు.",
    keywords: [
      { label: "declaration = prototype (signature)", terms: ["prototype", "declaration", "ప్రోటోటైప్", "డిక్లరేషన్", "signature"] },
      { label: "definition = body", terms: ["definition", "body", "డెఫినిషన్", "బాడీ"] },
      { label: "call executes with arguments", terms: ["call", "execute", "arguments", "కాల్", "ఆర్గ్యుమెంట్"] }
    ]
  },
  {
    id: "functions-3", topic: "functions",
    te: "యాక్చువల్ మరియు ఫార్మల్ పారామీటర్ల మధ్య తేడా ఏమిటి?",
    en: "What is the difference between actual and formal parameters?",
    answerEn: "Actual parameters are the real values or variables passed in the function call. Formal parameters are the variables listed in the function definition that receive those values.",
    answerTe: "యాక్చువల్ పారామీటర్లు ఫంక్షన్ కాల్ లో పంపే అసలు విలువలు. ఫార్మల్ పారామీటర్లు ఫంక్షన్ డెఫినిషన్ లో ఆ విలువలను స్వీకరించే వేరియబుల్స్.",
    keywords: [
      { label: "actual = values in the call", terms: ["actual", "call", "యాక్చువల్", "కాల్", "passed"] },
      { label: "formal = variables in definition", terms: ["formal", "definition", "ఫార్మల్", "డెఫినిషన్", "receive"] }
    ]
  },
  {
    id: "functions-4", topic: "functions",
    te: "రికర్షన్ అంటే ఏమిటి? ఒక ఉదాహరణ చెప్పండి.",
    en: "What is recursion? Give an example.",
    answerEn: "Recursion is when a function calls itself to solve a smaller part of the problem. Every recursive function needs a base case to stop. A classic example is factorial, where factorial of n is n times factorial of n minus one, stopping at one.",
    answerTe: "ఒక ఫంక్షన్ స్వయంచాలకంగా తనను తాను పిలుస్తే దాన్ని రికర్షన్ అంటారు. ప్రతి రికర్సివ్ ఫంక్షన్ కు ఆగడానికి బేస్ కేస్ అవసరం. ఉదాహరణ: ఫ్యాక్టోరియల్, factorial(n) = n * factorial(n-1).",
    keywords: [
      { label: "function calls itself", terms: ["itself", "calls itself", "తనను తాను", "స్వయం"] },
      { label: "base case to stop", terms: ["base case", "బేస్ కేస్", "stop", "ఆగ", "terminat"] },
      { label: "example factorial / fibonacci", terms: ["factorial", "fibonacci", "ఫ్యాక్టోరియల్", "ఫిబొనాచి"] }
    ]
  },
  {
    id: "functions-5", topic: "functions",
    te: "స్టోరేజ్ క్లాస్ అంటే ఏమిటి? C లో స్టోరేజ్ క్లాసెస్ ఏమిటి?",
    en: "What is a storage class? Name the storage classes in C.",
    answerEn: "A storage class defines the scope, lifetime and default initial value of a variable. C has four storage classes: auto, register, static and extern.",
    answerTe: "స్టోరేజ్ క్లాస్ వేరియబుల్ యొక్క స్కోప్, లైఫ్ టైమ్ మరియు డిఫాల్ట్ విలువను నిర్వచిస్తుంది. C లో నాలుగు స్టోరేజ్ క్లాసెస్: auto, register, static, extern.",
    keywords: [
      { label: "scope and lifetime", terms: ["scope", "lifetime", "స్కోప్", "లైఫ్", "visibility"] },
      { label: "auto", terms: ["auto", "ఆటో"] },
      { label: "register", terms: ["register", "రిజిస్టర్"] },
      { label: "static", terms: ["static", "స్టాటిక్"] },
      { label: "extern", terms: ["extern", "ఎక్స్టర్న్"] }
    ]
  },

  // ---- Structures, Unions & Files ----
  {
    id: "structs-1", topic: "structs",
    te: "స్ట్రక్చర్ అంటే ఏమిటి? ఇది అర్రే నుండి ఎలా భిన్నం?",
    en: "What is a structure and how is it different from an array?",
    answerEn: "A structure is a user-defined data type that groups variables of different data types under one name, using the struct keyword. An array stores many elements of the same type, while a structure stores members of different types.",
    answerTe: "స్ట్రక్చర్ అనేది విభిన్న డేటా టైప్ల వేరియబుల్స్ ను ఒకే పేరుతో గ్రూప్ చేసే యూజర్ డిఫైన్డ్ టైప్, struct కీవర్డ్ తో వ్రాస్తారు. అర్రే ఒకే టైప్ ఎలిమెంట్లను, స్ట్రక్చర్ వేర్వేరు టైప్ల మెంబర్లను నిల్వ చేస్తుంది.",
    keywords: [
      { label: "groups different types", terms: ["different type", "విభిన్న", "వేర్వేరు", "group"] },
      { label: "user-defined with struct keyword", terms: ["struct", "user-defined", "user defined", "యూజర్ డిఫైన్డ్"] },
      { label: "array = same type", terms: ["same type", "ఒకే టైప్", "array"] }
    ]
  },
  {
    id: "structs-2", topic: "structs",
    te: "స్ట్రక్చర్ మరియు యూనియన్ మధ్య తేడా ఏమిటి?",
    en: "What is the difference between a structure and a union?",
    answerEn: "In a structure every member gets its own memory, so all members can hold values at the same time. In a union all members share the same memory location, so only one member can hold a value at a time, and its size equals the largest member.",
    answerTe: "స్ట్రక్చర్ లో ప్రతి మెంబర్ కు ప్రత్యేక మెమరీ ఉంటుంది, కాబట్టి అన్ని మెంబర్లు ఒకేసారి విలువలు కలిగి ఉంటాయి. యూనియన్ లో అన్ని మెంబర్లు ఒకే మెమరీని పంచుకుంటాయి, కాబట్టి ఒకేసారి ఒక మెంబర్ మాత్రమే విలువ కలిగి ఉంటుంది. దాని సైజు అతిపెద్ద మెంబర్ సైజుకు సమానం.",
    keywords: [
      { label: "struct: separate memory per member", terms: ["separate", "own memory", "ప్రత్యేక", "each member"] },
      { label: "union: shared memory", terms: ["share", "same memory", "పంచుకు", "ఒకే మెమరీ"] },
      { label: "union size = largest member", terms: ["largest", "biggest", "అతిపెద్ద", "size", "సైజు"] }
    ]
  },
  {
    id: "structs-3", topic: "structs",
    te: "స్ట్రక్చర్ మెంబర్లను ఎలా యాక్సెస్ చేస్తారు?",
    en: "How do you access structure members?",
    answerEn: "Structure members are accessed with the dot operator when using a structure variable, like student.marks. When using a pointer to a structure, members are accessed with the arrow operator, like ptr arrow marks.",
    answerTe: "స్ట్రక్చర్ వేరియబుల్ తో డాట్ ఆపరేటర్ వాడతారు, ఉదాహరణ: student.marks. స్ట్రక్చర్ పాయింటర్ తో యారో ఆపరేటర్ (->) వాడతారు.",
    keywords: [
      { label: "dot operator for variables", terms: ["dot", "డాట్", "."] },
      { label: "arrow operator for pointers", terms: ["arrow", "->", "యారో", "pointer"] }
    ]
  },
  {
    id: "structs-4", topic: "structs",
    te: "C లో ఫైల్ ను ఎలా ఓపెన్ చేస్తారు? ఫైల్ మోడ్స్ ఏమిటి?",
    en: "How do you open a file in C and what are the file modes?",
    answerEn: "Files are opened with the fopen function, which returns a FILE pointer. Common modes are r for reading, w for writing which erases the old content, a for appending, and adding plus gives both read and write access. The file must be closed with fclose.",
    answerTe: "fopen ఫంక్షన్ తో ఫైల్ ఓపెన్ చేస్తారు, ఇది FILE పాయింటర్ ఇస్తుంది. మోడ్స్: r (చదవడం), w (రాయడం, పాత కంటెంట్ తొలగు), a (జోడించడం). fclose తో మూసివేయాలి.",
    keywords: [
      { label: "fopen returns FILE pointer", terms: ["fopen", "file pointer", "file *", "ఫోపెన్", "ఫైల్ పాయింటర్"] },
      { label: "modes r / w / a", terms: ["r", "w", "a", "read", "write", "append", "చదవ", "రాయ", "జోడించ"] },
      { label: "close with fclose", terms: ["fclose", "close", "మూసివే", "క్లోజ్"] }
    ]
  },
  {
    id: "structs-5", topic: "structs",
    te: "typedef అంటే ఏమిటి? ఇది ఎందుకు వాడతారు?",
    en: "What is typedef and why is it used?",
    answerEn: "typedef creates a new name, an alias, for an existing data type. It makes code more readable and shortens long declarations, especially with structures, for example typedef struct Student Student lets you write Student instead of struct Student.",
    answerTe: "typedef ఇప్పటికే ఉన్న డేటా టైప్ కు కొత్త పేరు లేదా అలియాస్ ఇస్తుంది. ఇది కోడ్ ను చదవడానికి సులభం చేస్తుంది మరియు పొడవైన డిక్లరేషన్లను తగ్గిస్తుంది, ముఖ్యంగా స్ట్రక్చర్లతో.",
    keywords: [
      { label: "alias / new name for a type", terms: ["alias", "new name", "అలియాస్", "కొత్త పేరు", "rename"] },
      { label: "readability / shorter declarations", terms: ["readable", "readability", "short", "చదవ", "సులభ", "తగ్గ"] }
    ]
  }
];

module.exports = { TOPICS, QUESTIONS };
