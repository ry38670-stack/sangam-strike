// Bhasha. Game ka text Hinglish me likha hai; yahan se chuni hui bhasha me badalta hai.
// Nayi bhasha jodni ho to LANGS me naam aur har line me ek aur anuvaad jodo.
(function (G) {
'use strict';
const LANGS = [['hl', 'Hinglish'], ['hi', 'हिन्दी'], ['en', 'English'], ['bn', 'বাংলা'], ['mr', 'मराठी']];
const R = `Control badlo (button khincho, chhota-bada karo)|कंट्रोल बदलो (बटन खींचो, छोटा-बड़ा करो)|Edit controls (drag and resize buttons)|কন্ট্রোল বদলান (বোতাম টানুন, ছোট-বড় করুন)|कंट्रोल बदला (बटणे ओढा, लहान-मोठी करा)
Kisi button ko chhuo aur khincho|किसी बटन को छुओ और खींचो|Touch a button and drag it|কোনো বোতাম ছুঁয়ে টানুন|बटणाला स्पर्श करून ओढा
Chalna aur ladna|चलना और लड़ना|On foot|চলা ও লড়াই|चालणे आणि लढणे
Size|साइज़|Size|আকার|आकार
Halka|हल्का|Fade|হালকা|फिकट
Pehle jaisa|पहले जैसा|Reset|আগের মতো|पूर्वीसारखे
Cancel|कैंसल|Cancel|বাতিল|रद्द करा
Chalne ka gola|चलने का गोला|Joystick|চলার গোল|चालण्याचा गोल
Baayan fire|बायां फायर|Left fire|বাঁ দিকের গুলি|डावा फायर
Bandook|बंदूक|Guns|বন্দুক|बंदूक
Dawai|दवाई|Healing|ওষুধ|औषध
Slide|स्लाइड|Slide|স্লাইড|स्लाइड
Peek baayein|पीक बाएं|Peek left|বাঁয়ে পিক|डावीकडे पीक
Peek daayein|पीक दाएं|Peek right|ডানে পিক|उजवीकडे पीक
Gas|गैस|Gas|গ্যাস|गॅस
Koodo|कूदो|Jump|লাফ|उडी
Naam 2 se 16 akshar ka likho. Sirf akshar, number, space ya _ chalega.|नाम 2 से 16 अक्षर का लिखो। सिर्फ अक्षर, नंबर, स्पेस या _ चलेगा।|Use a name of 2 to 16 letters, numbers, spaces or _.|২ থেকে ১৬ অক্ষরের নাম লিখুন। শুধু অক্ষর, সংখ্যা, স্পেস বা _ চলবে।|2 ते 16 अक्षरांचे नाव लिहा. फक्त अक्षरे, अंक, स्पेस किंवा _ चालेल.
Ye naam kisi ne le liya hai. Doosra naam likho.|यह नाम किसी ने ले लिया है। दूसरा नाम लिखो।|That name is taken. Try another one.|এই নাম কেউ নিয়ে নিয়েছে। অন্য নাম লিখুন।|हे नाव कोणीतरी घेतले आहे. दुसरे नाव लिहा.
Is naam se koi account nahi hai. Naya account dabao.|इस नाम से कोई अकाउंट नहीं है। नया अकाउंट दबाओ।|No account has this name. Tap New account.|এই নামে কোনো অ্যাকাউন্ট নেই। নতুন অ্যাকাউন্ট চাপুন।|या नावाचे खाते नाही. नवीन खाते दाबा.
Password galat hai. Dobara likho.|पासवर्ड गलत है। दोबारा लिखो।|Wrong password. Try again.|পাসওয়ার্ড ভুল। আবার লিখুন।|पासवर्ड चुकीचा आहे. पुन्हा लिहा.
Password (6+ akshar)|पासवर्ड (6+ अक्षर)|Password (6+ letters)|পাসওয়ার্ড (৬+ অক্ষর)|पासवर्ड (6+ अक्षरे)
Dikhao|दिखाओ|Show|দেখান|दाखवा
Chhupao|छुपाओ|Hide|লুকান|लपवा
Account ban raha hai...|अकाउंट बन रहा है...|Creating your account...|অ্যাকাউন্ট তৈরি হচ্ছে...|खाते तयार होत आहे...
Server se jud rahe hain, 1 minute tak lag sakta hai...|सर्वर से जुड़ रहे हैं, 1 मिनट तक लग सकता है...|Connecting to the server, this can take a minute...|সার্ভারে যুক্ত হচ্ছে, ১ মিনিট লাগতে পারে...|सर्व्हरशी जोडत आहे, 1 मिनिट लागू शकतो...
Server se jawab nahi aaya. Dobara dabao.|सर्वर से जवाब नहीं आया। दोबारा दबाओ।|The server did not answer. Tap again.|সার্ভার উত্তর দেয়নি। আবার চাপুন।|सर्व्हरकडून उत्तर आले नाही. पुन्हा दाबा.
Server se connection nahi ho pa raha. Internet dekhkar dobara dabao.|सर्वर से कनेक्शन नहीं हो पा रहा। इंटरनेट देखकर दोबारा दबाओ।|Cannot reach the server. Check your internet and tap again.|সার্ভারে যুক্ত হওয়া যাচ্ছে না। ইন্টারনেট দেখে আবার চাপুন।|सर्व्हरशी जोडता येत नाही. इंटरनेट तपासून पुन्हा दाबा.
Server se connection nahi ho pa raha. Internet dekhkar Login dabao.|सर्वर से कनेक्शन नहीं हो पा रहा। इंटरनेट देखकर लॉगिन दबाओ।|Cannot reach the server. Check your internet and tap Login.|সার্ভারে যুক্ত হওয়া যাচ্ছে না। ইন্টারনেট দেখে লগইন চাপুন।|सर्व्हरशी जोडता येत नाही. इंटरनेट तपासून लॉगिन दाबा.
Server se connection toot gaya. Login dabao, khud jud jayega.|सर्वर से कनेक्शन टूट गया। लॉगिन दबाओ, खुद जुड़ जाएगा।|Connection lost. Tap Login to reconnect.|সংযোগ বিচ্ছিন্ন। লগইন চাপুন, নিজেই যুক্ত হবে।|कनेक्शन तुटले. लॉगिन दाबा, आपोआप जोडेल.
Teen nadiyan. Ek yuddh. Ek Mahayoddha.|तीन नदियां। एक युद्ध। एक महायोद्धा।|Three rivers. One battle. One great warrior.|তিন নদী। এক যুদ্ধ। এক মহাযোদ্ধা।|तीन नद्या. एक युद्ध. एक महायोद्धा.
Created by|निर्माता|Created by|নির্মাতা|निर्माता
Trailer|ट्रेलर|Trailer|ট্রেলার|ट्रेलर
Trailer dekho|ट्रेलर देखो|Watch the trailer|ট্রেলার দেখুন|ट्रेलर पहा
Kaise khelein|कैसे खेलें|How to play|কীভাবে খেলবেন|कसे खेळायचे
Samajh gaya|समझ गया|Got it|বুঝেছি|समजले
Ab khelo|अब खेलो|Play now|এবার খেলুন|आता खेळा
Dobara dekho|दोबारा देखो|Watch again|আবার দেখুন|पुन्हा पहा
Skip|छोड़ो|Skip|এড়িয়ে যান|वगळा
Chalo aur daudo|चलो और दौड़ो|Move and sprint|হাঁটুন ও দৌড়ান|चाला आणि धावा
Baayein gole ko khincho. Zor se upar khincho to daud lock ho jaati hai.|बाएं गोले को खींचो। ज़ोर से ऊपर खींचो तो दौड़ लॉक हो जाती है।|Drag the left stick. Push it far up to lock the sprint.|বাঁ দিকের গোলটি টানুন। জোরে উপরে টানলে দৌড় লক হয়।|डावा गोल ओढा. जोरात वर ओढल्यास धावणे लॉक होते.
Nishana aur fire|निशाना और फायर|Aim and fire|নিশানা ও গুলি|नेम आणि फायर
Screen par ungli ghumakar dekho, laal button se goli chalao, gol nishaan se scope kholo.|स्क्रीन पर उंगली घुमाकर देखो, लाल बटन से गोली चलाओ, गोल निशान से स्कोप खोलो।|Swipe the screen to look, tap red to fire, tap the target icon to aim.|স্ক্রিনে আঙুল ঘুরিয়ে দেখুন, লাল বোতামে গুলি, গোল চিহ্নে স্কোপ।|स्क्रीनवर बोट फिरवून पहा, लाल बटणाने गोळी, गोल चिन्हाने स्कोप.
Slide aur peek|स्लाइड और पीक|Slide and peek|স্লাইড ও পিক|स्लाइड आणि पीक
Daudte hue slide dabao. Deewar ke peeche se jhaankne ke liye peek dabao.|दौड़ते हुए स्लाइड दबाओ। दीवार के पीछे से झांकने के लिए पीक दबाओ।|Tap slide while sprinting. Tap peek to lean out from cover.|দৌড়ানোর সময় স্লাইড চাপুন। আড়াল থেকে উঁকি দিতে পিক চাপুন।|धावताना स्लाइड दाबा. आडोशातून डोकावण्यासाठी पीक दाबा.
Loot uthao|लूट उठाओ|Grab loot|লুট তুলুন|लूट उचला
Plane se koodo, gun, vest aur helmet uthao. Laal ghere (zone) ke andar raho.|प्लेन से कूदो, गन, वेस्ट और हेलमेट उठाओ। लाल घेरे (ज़ोन) के अंदर रहो।|Jump from the plane, pick up a gun, vest and helmet. Stay inside the red zone line.|প্লেন থেকে ঝাঁপ দিন, বন্দুক, ভেস্ট ও হেলমেট নিন। লাল বৃত্তের (জোন) ভিতরে থাকুন।|विमानातून उडी घ्या, गन, वेस्ट आणि हेल्मेट घ्या. लाल वर्तुळाच्या (झोन) आत रहा.
Khud ko bachao|खुद को बचाओ|Stay alive|নিজেকে বাঁচান|स्वतःला वाचवा
Patti, first aid aur Josh Drink se jaan wapas lao. Gire hue saathi ko uthao.|पट्टी, फर्स्ट एड और जोश ड्रिंक से जान वापस लाओ। गिरे हुए साथी को उठाओ।|Heal with bandages, first aid and Josh Drink. Revive knocked teammates.|ব্যান্ডেজ, ফার্স্ট এইড ও জোশ ড্রিংকে সুস্থ হোন। পড়ে যাওয়া সঙ্গীকে তুলুন।|पट्टी, फर्स्ट एड आणि जोश ड्रिंकने बरे व्हा. पडलेल्या साथीदाराला उठवा.
Dosto ke saath|दोस्तों के साथ|With friends|বন্ধুদের সঙ্গে|मित्रांसोबत
Private room banao, code WhatsApp par bhejo aur mic se baat karo.|प्राइवेट रूम बनाओ, कोड WhatsApp पर भेजो और माइक से बात करो।|Make a private room, send the code on WhatsApp and talk on the mic.|প্রাইভেট রুম বানান, কোড WhatsApp-এ পাঠান, মাইকে কথা বলুন।|प्रायव्हेट रूम बनवा, कोड WhatsApp वर पाठवा आणि माइकवर बोला.
Jahan teen nadiyan milti hain|जहां तीन नदियां मिलती हैं|Where three rivers meet|যেখানে তিন নদী মেলে|जिथे तीन नद्या मिळतात
Asli jagah, asli jung|असली जगह, असली जंग|Real places, real battle|আসল জায়গা, আসল যুদ্ধ|खरी जागा, खरी लढाई
50 khiladi|50 खिलाड़ी|50 players|৫০ খেলোয়াড়|50 खेळाडू
Ek plane. Ek hi team bachegi.|एक प्लेन। एक ही टीम बचेगी।|One plane. Only one team survives.|এক প্লেন। একটাই দল বাঁচবে।|एक विमान. एकच संघ वाचेल.
Daudo. Slide karo.|दौड़ो। स्लाइड करो।|Sprint. Slide.|দৌড়াও। স্লাইড করো।|धावा. स्लाइड करा.
Peek karke nishana lagao|पीक करके निशाना लगाओ|Peek and take the shot|উঁকি দিয়ে নিশানা করো|डोकावून नेम धरा
Gaadi bhagao|गाड़ी भगाओ|Hit the road|গাড়ি ছোটাও|गाडी पळवा
11 tarah ki gaadiyan|11 तरह की गाड़ियां|11 kinds of vehicles|১১ রকমের গাড়ি|11 प्रकारच्या गाड्या
Pehle 40 kill, wahi jeeta|पहले 40 किल, वही जीता|First to 40 kills wins|আগে ৪০ কিল, সেই জয়ী|आधी 40 किल, तोच विजेता
Dhamaka|धमाका|Boom|বিস্ফোরণ|धमाका
Phislo|फिसलो|Slide|স্লাইড|घसरा
Dushman ki laal kinari|दुश्मन की लाल किनारी|Red enemy outline|শত্রুর লাল রেখা|शत्रूची लाल कडा
Q / T jhaanko, X gun rakho|Q / T झांको, X गन रखो|Q / T peek, X holster|Q / T উঁকি, X বন্দুক রাখুন|Q / T डोकवा, X बंदूक ठेवा
Prayagraj ka map ban raha hai...|प्रयागराज का नक्शा बन रहा है...|Building the Prayagraj map...|প্রয়াগরাজের মানচিত্র তৈরি হচ্ছে...|प्रयागराजचा नकाशा तयार होत आहे...
Ganga aur Yamuna me paani bhar raha hai...|गंगा और यमुना में पानी भर रहा है...|Filling the Ganga and Yamuna...|গঙ্গা ও যমুনায় জল ভরছে...|गंगा आणि यमुनेत पाणी भरत आहे...
Khiladi aur kapde aa rahe hain... {0}|खिलाड़ी और कपड़े आ रहे हैं... {0}|Loading players and outfits... {0}|খেলোয়াড় ও পোশাক আসছে... {0}|खेळाडू आणि कपडे येत आहेत... {0}
Server dhoondh rahe hain...|सर्वर ढूंढ रहे हैं...|Looking for the server...|সার্ভার খোঁজা হচ্ছে...|सर्व्हर शोधत आहे...
Is device par 3D graphics (WebGL) nahi chal paaya. Chrome update karke dekho.|इस डिवाइस पर 3D ग्राफ़िक्स (WebGL) नहीं चला। Chrome अपडेट करके देखें।|3D graphics (WebGL) did not start on this device. Try updating Chrome.|এই ডিভাইসে 3D গ্রাফিক্স (WebGL) চলেনি। Chrome আপডেট করে দেখুন।|या डिव्हाइसवर 3D ग्राफिक्स (WebGL) चालले नाही. Chrome अपडेट करून पहा.
50 khiladi, ek Prayagraj, aakhri team jeetegi.|50 खिलाड़ी, एक प्रयागराज, आख़िरी टीम जीतेगी।|50 players, one Prayagraj, last team standing wins.|৫০ জন খেলোয়াড়, একটাই প্রয়াগরাজ, শেষ দলই জিতবে।|50 खेळाडू, एक प्रयागराज, शेवटचा संघ जिंकेल.
Naam aur password se login|नाम और पासवर्ड से लॉगिन|Log in with name and password|নাম ও পাসওয়ার্ড দিয়ে লগইন|नाव आणि पासवर्डने लॉगिन
Khiladi ka naam|खिलाड़ी का नाम|Player name|খেলোয়াড়ের নাম|खेळाडूचे नाव
Password|पासवर्ड|Password|পাসওয়ার্ড|पासवर्ड
Login|लॉगिन|Log in|লগইন|लॉगिन
Naya account|नया खाता|New account|নতুন অ্যাকাউন্ট|नवीन खाते
Khelna shuru karo|खेलना शुरू करें|Start playing|খেলা শুরু করুন|खेळायला सुरू करा
Naam badlo|नाम बदलें|Change name|নাম বদলান|नाव बदला
Sikke|सिक्के|Coins|কয়েন|नाणी
Mode|मोड|Mode|মোড|मोड
Squad|स्क्वाड|Squad|স্কোয়াড|स्क्वॉड
Duo|डुओ|Duo|ডুও|ड्युओ
Solo|सोलो|Solo|সোলো|सोलो
Dosto ka code|दोस्तों का कोड|Friends' code|বন্ধুদের কোড|मित्रांचा कोड
jaise NAINI7|जैसे NAINI7|like NAINI7|যেমন NAINI7|जसे NAINI7
Dosto ko bulao|दोस्तों को बुलाएं|Invite friends|বন্ধুদের ডাকুন|मित्रांना बोलवा
Khelo|खेलो|Play|খেলুন|खेळा
Plane taiyaar ho raha hai|विमान तैयार हो रहा है|The plane is getting ready|বিমান তৈরি হচ্ছে|विमान तयार होत आहे
Sab aa gaye, shuru karo|सब आ गए, शुरू करो|Everyone is here, start|সবাই এসে গেছে, শুরু করুন|सगळे आले, सुरू करा
Wapas lobby|वापस लॉबी|Back to lobby|লবিতে ফিরুন|परत लॉबी
Lobby|लॉबी|Lobby|লবি|लॉबी
Band karo|बंद करें|Close|বন্ধ করুন|बंद करा
Phone ko tedha karke khelo (tap: chhupao)|फ़ोन को आड़ा करके खेलें (टैप: छुपाएं)|Turn your phone sideways (tap to hide)|ফোন আড়াআড়ি করে খেলুন (ট্যাপ: লুকান)|फोन आडवा करून खेळा (टॅप: लपवा)
Khiladi ka naam chuno|खिलाड़ी का नाम चुनें|Choose your player name|খেলোয়াড়ের নাম বাছুন|खेळाडूचे नाव निवडा
Save karo|सेव करें|Save|সেভ করুন|सेव्ह करा
Baad me|बाद में|Later|পরে|नंतर
Bhasha|भाषा|Language|ভাষা|भाषा
Server se connection toot gaya. Page dobara kholo.|सर्वर से कनेक्शन टूट गया। पेज दोबारा खोलें।|Lost connection to the server. Reload the page.|সার্ভারের সংযোগ কেটে গেছে। পেজ আবার খুলুন।|सर्व्हरशी कनेक्शन तुटले. पेज पुन्हा उघडा.
Server se connection nahi ho pa raha. Internet dekhkar page dobara kholo.|सर्वर से कनेक्शन नहीं हो पा रहा। इंटरनेट देखकर पेज दोबारा खोलें।|Cannot reach the server. Check your internet and reload.|সার্ভারে সংযোগ হচ্ছে না। ইন্টারনেট দেখে পেজ আবার খুলুন।|सर्व्हरशी कनेक्ट होत नाही. इंटरनेट तपासून पेज पुन्हा उघडा.
Connection toota, wapas jod rahe hain...|कनेक्शन टूटा, वापस जोड़ रहे हैं...|Connection lost, reconnecting...|সংযোগ কেটে গেছে, আবার জোড়া হচ্ছে...|कनेक्शन तुटले, पुन्हा जोडत आहे...
Match se connection toot gaya tha. Result save ho gaya.|मैच से कनेक्शन टूट गया था। नतीजा सेव हो गया।|You were disconnected from the match. Your result was saved.|ম্যাচের সংযোগ কেটে গিয়েছিল। ফলাফল সেভ হয়েছে।|मॅचशी कनेक्शन तुटले होते. निकाल सेव्ह झाला.
Voice chat dosto ke saath online match me chalti hai|वॉइस चैट दोस्तों के साथ ऑनलाइन मैच में चलती है|Voice chat works in online matches with friends|ভয়েস চ্যাট বন্ধুদের সঙ্গে অনলাইন ম্যাচে চলে|व्हॉइस चॅट मित्रांसोबत ऑनलाइन मॅचमध्ये चालते
Mic ki permission nahi mili|माइक की अनुमति नहीं मिली|Microphone permission was denied|মাইকের অনুমতি মেলেনি|माइकची परवानगी मिळाली नाही
Dosto ko bulao, sab ek hi code daalkar saath me Khelo dabao.|दोस्तों को बुलाएं, सब एक ही कोड डालकर साथ में खेलो दबाएं।|Invite friends: everyone enters the same code and presses Play together.|বন্ধুদের ডাকুন, সবাই একই কোড দিয়ে একসঙ্গে খেলুন চাপুন।|मित्रांना बोलवा, सगळ्यांनी एकच कोड टाकून एकत्र खेळा दाबा.
Akele mode: tum aur 49 bots. Progress isi device par save hota hai.|अकेले मोड: आप और 49 बॉट। प्रगति इसी डिवाइस पर सेव होती है।|Offline mode: you and 49 bots. Progress is saved on this device.|একা মোড: আপনি আর ৪৯ বট। অগ্রগতি এই ডিভাইসেই সেভ হয়।|एकट्याचा मोड: तुम्ही आणि 49 बॉट. प्रगती याच डिव्हाइसवर सेव्ह होते.
{0} match, {1} jeet, {2} kills|{0} मैच, {1} जीत, {2} किल|{0} matches, {1} wins, {2} kills|{0} ম্যাচ, {1} জয়, {2} কিল|{0} मॅच, {1} विजय, {2} किल
{0} sikke|{0} सिक्के|{0} coins|{0} কয়েন|{0} नाणी
Outfit|पोशाक|Outfit|পোশাক|पोशाख
Sar par|सिर पर|Headwear|মাথায়|डोक्यावर
Khiladi|खिलाड़ी|Player|খেলোয়াড়|खेळाडू
Ladka|लड़का|Male|ছেলে|मुलगा
Ladki|लड़की|Female|মেয়ে|मुलगी
Rang {0}|रंग {0}|Tone {0}|রং {0}|रंग {0}
Google login is app ke andar nahi khulta. Upar menu se "Chrome me kholo" chuno.|Google लॉगिन इस ऐप के अंदर नहीं खुलता। ऊपर मेन्यू से "Chrome में खोलें" चुनें।|Google login does not open inside this app. Choose "Open in Chrome" from the menu.|এই অ্যাপের ভিতরে Google লগইন খোলে না। মেনু থেকে Chrome-এ খুলুন।|Google लॉगिन या अॅपमध्ये उघडत नाही. मेनूमधून Chrome मध्ये उघडा.
Login ho raha hai...|लॉगिन हो रहा है...|Logging in...|লগইন হচ্ছে...|लॉगिन होत आहे...
Google ka button load nahi hua. Internet dekho ya neeche password se login karo.|Google बटन लोड नहीं हुआ। इंटरनेट देखें या नीचे पासवर्ड से लॉगिन करें।|The Google button did not load. Check your internet or use a password below.|Google বোতাম লোড হয়নি। ইন্টারনেট দেখুন বা নিচে পাসওয়ার্ড দিয়ে লগইন করুন।|Google बटण लोड झाले नाही. इंटरनेट तपासा किंवा खाली पासवर्डने लॉगिन करा.
Yehi naam match aur ranking me dikhega.|यही नाम मैच और रैंकिंग में दिखेगा।|This name is shown in matches and rankings.|এই নামই ম্যাচ ও র‍্যাঙ্কিংয়ে দেখাবে।|हेच नाव मॅच आणि रँकिंगमध्ये दिसेल.
Kam se kam 2 akshar ka naam likho.|कम से कम 2 अक्षर का नाम लिखें।|Enter a name of at least 2 letters.|অন্তত ২ অক্ষরের নাম লিখুন।|किमान 2 अक्षरांचे नाव लिहा.
Link copy ho gaya. Dosto ko bhejo, phir sab saath me Khelo dabao.|लिंक कॉपी हो गया। दोस्तों को भेजें, फिर सब साथ में खेलो दबाएं।|Link copied. Send it to friends, then all press Play together.|লিঙ্ক কপি হয়েছে। বন্ধুদের পাঠান, তারপর সবাই একসঙ্গে খেলুন চাপুন।|लिंक कॉपी झाली. मित्रांना पाठवा, मग सगळ्यांनी एकत्र खेळा दाबा.
Dosto ko ye code do: {0}|दोस्तों को यह कोड दें: {0}|Give your friends this code: {0}|বন্ধুদের এই কোড দিন: {0}|मित्रांना हा कोड द्या: {0}
{0} sikke chahiye. Match khelkar kamao!|{0} सिक्के चाहिए। मैच खेलकर कमाएं!|You need {0} coins. Play matches to earn them!|{0} কয়েন লাগবে। ম্যাচ খেলে অর্জন করুন!|{0} नाणी हवीत. मॅच खेळून कमवा!
{0} asli khiladi jud chuke. Baaki jagah bots bharenge, total {1}.|{0} असली खिलाड़ी जुड़ चुके। बाकी जगह बॉट भरेंगे, कुल {1}।|Real players: {0}. Bots fill the rest, {1} in total.|{0} জন আসল খেলোয়াড় যুক্ত। বাকি জায়গা বট ভরবে, মোট {1}।|{0} खरे खेळाडू आले. उरलेल्या जागी बॉट, एकूण {1}.
Leaderboard|लीडरबोर्ड|Leaderboard|লিডারবোর্ড|लीडरबोर्ड
Fullscreen|फ़ुल स्क्रीन|Fullscreen|ফুলস্ক্রিন|फुलस्क्रीन
Settings|सेटिंग्स|Settings|সেটিংস|सेटिंग्ज
Sabse aage kaun|सबसे आगे कौन|Top players|সবার আগে কে|सर्वात पुढे कोण
Rank|रैंक|Rank|র‍্যাঙ্ক|रँक
Jeet|जीत|Wins|জয়|विजय
Kills|किल|Kills|কিল|किल
Match|मैच|Matches|ম্যাচ|मॅच
Theek hai|ठीक है|OK|ঠিক আছে|ठीक आहे
Graphics|ग्राफ़िक्स|Graphics|গ্রাফিক্স|ग्राफिक्स
Smooth (halka phone)|स्मूद (हल्का फ़ोन)|Smooth (basic phone)|স্মুথ (সাধারণ ফোন)|स्मूद (साधा फोन)
Frame rate|फ़्रेम रेट|Frame rate|ফ্রেম রেট|फ्रेम रेट
Jitna ho sake|जितना हो सके|As high as possible|যত বেশি সম্ভব|जितके जास्त शक्य
Camera sensitivity|कैमरा सेंसिटिविटी|Camera sensitivity|ক্যামেরা সেনসিটিভিটি|कॅमेरा सेन्सिटिव्हिटी
Scope sensitivity|स्कोप सेंसिटिविटी|Scope sensitivity|স্কোপ সেনসিটিভিটি|स्कोप सेन्सिटिव्हिटी
Camera smoothness|कैमरा स्मूदनेस|Camera smoothness|ক্যামেরা স্মুথনেস|कॅमेरा स्मूदनेस
Button ka size|बटन का साइज़|Button size|বোতামের আকার|बटणाचा आकार
Aim assist (touch)|एम असिस्ट (टच)|Aim assist (touch)|এইম অ্যাসিস্ট (টাচ)|एम असिस्ट (टच)
Chalu|चालू|On|চালু|चालू
Band|बंद|Off|বন্ধ|बंद
Auto pickup|ऑटो पिकअप|Auto pickup|অটো পিকআপ|ऑटो पिकअप
Music|संगीत|Music|সঙ্গীত|संगीत
Khoon ka effect|खून का असर|Blood effect|রক্তের প্রভাব|रक्ताचा परिणाम
Awaaz|आवाज़|Sound|শব্দ|आवाज
Match chhodo|मैच छोड़ें|Leave match|ম্যাচ ছাড়ুন|मॅच सोडा
Logout|लॉगआउट|Log out|লগআউট|लॉगआउट
Map|नक्शा|Map|মানচিত্র|नकाशा
{0} ko knock kiya|{0} को नॉक किया|You knocked {0}|{0}-কে নক করেছেন|{0} ला नॉक केले
{0} ko out kiya|{0} को आउट किया|You eliminated {0}|{0}-কে আউট করেছেন|{0} ला आउट केले
Airdrop aa raha hai! Map par laal nishaan dekho|एयरड्रॉप आ रहा है! नक्शे पर लाल निशान देखें|Airdrop incoming! Look for the red mark on the map|এয়ারড্রপ আসছে! মানচিত্রে লাল চিহ্ন দেখুন|एअरड्रॉप येत आहे! नकाशावर लाल खूण पहा
Zone sikud raha hai, andar bhaago!|ज़ोन सिकुड़ रहा है, अंदर भागो!|The zone is shrinking, run inside!|জোন ছোট হচ্ছে, ভিতরে দৌড়ান!|झोन लहान होत आहे, आत पळा!
Naya safe zone map par hai|नया सेफ़ ज़ोन नक्शे पर है|New safe zone is on the map|নতুন সেফ জোন মানচিত্রে|नवीन सेफ झोन नकाशावर आहे
Tum wapas khade ho gaye!|आप वापस खड़े हो गए!|You are back on your feet!|আপনি আবার উঠে দাঁড়িয়েছেন!|तुम्ही पुन्हा उभे राहिलात!
SANGAM KE MAHAYODDHA! Tum jeet gaye|संगम के महायोद्धा! आप जीत गए|CHAMPION OF THE SANGAM! You won|সঙ্গমের মহাযোদ্ধা! আপনি জিতেছেন|संगमचे महायोद्धा! तुम्ही जिंकलात
Kood jao|कूद जाओ|Jump out|ঝাঁপ দিন|उडी मारा
{0} me baitho|{0} में बैठो|Get in: {0}|{0}-এ উঠুন|{0} मध्ये बसा
{0} ko uthao|{0} को उठाओ|Revive {0}|{0}-কে তুলুন|{0} ला उठवा
Knock! Saathi ke paas rengkar jao|नॉक! साथी के पास रेंगकर जाओ|Knocked! Crawl to a teammate|নক! সঙ্গীর কাছে হামাগুড়ি দিয়ে যান|नॉक! साथीदाराकडे रांगत जा
Map dekho aur apni jagah chunkar kood jao|नक्शा देखो और अपनी जगह चुनकर कूद जाओ|Check the map, pick your spot and jump|মানচিত্র দেখে জায়গা বেছে ঝাঁপ দিন|नकाशा पाहून जागा निवडा आणि उडी मारा
Sangam ke Mahayoddha!|संगम के महायोद्धा!|Champion of the Sangam!|সঙ্গমের মহাযোদ্ধা!|संगमचे महायोद्धा!
Bahut badhiya, bas thoda sa reh gaya|बहुत बढ़िया, बस थोड़ा सा रह गया|Great run, so close|দারুণ, একটুর জন্য হলো না|खूप छान, थोडक्यात राहिले
Koi baat nahi, agli baar pakka|कोई बात नहीं, अगली बार पक्का|No worries, next time for sure|কোনো ব্যাপার না, পরের বার নিশ্চয়ই|काही हरकत नाही, पुढच्या वेळी नक्की
Damage|डैमेज|Damage|ড্যামেজ|डॅमेज
Samay|समय|Time|সময়|वेळ
Rank badh gayi!|रैंक बढ़ गई!|Rank up!|র‍্যাঙ্ক বেড়েছে!|रँक वाढली!
Rank gir gayi|रैंक गिर गई|Rank down|র‍্যাঙ্ক কমেছে|रँक घसरली
Phir se khelo|फिर से खेलो|Play again|আবার খেলুন|पुन्हा खेळा
{0} RP. {1} ke liye {2} RP aur|{0} RP. {1} के लिए {2} RP और|{0} RP. {2} more RP for {1}|{0} RP. {1}-এর জন্য আরও {2} RP|{0} RP. {1} साठी अजून {2} RP
{0} RP. Sabse upar ho!|{0} RP. आप सबसे ऊपर हैं!|{0} RP. You are at the top!|{0} RP. আপনি সবার উপরে!|{0} RP. तुम्ही सर्वात वर आहात!
Mic|माइक|Mic|মাইক|माइक
Speaker|स्पीकर|Speaker|স্পিকার|स्पीकर
Chat|चैट|Chat|চ্যাট|चॅट
Message|संदेश|Message|বার্তা|संदेश
Message likho|संदेश लिखें|Type a message|বার্তা লিখুন|संदेश लिहा
Team|टीम|Team|দল|संघ
Sab|सब|All|সবাই|सगळे
Yahan se {0} m door|यहां से {0} मी दूर|{0} m from here|এখান থেকে {0} মি দূরে|इथून {0} मी दूर
Phone ke liye graphics halka kiya|फ़ोन के लिए ग्राफ़िक्स हल्का किया|Graphics lowered to keep the game smooth|ফোনের জন্য গ্রাফিক্স কমানো হলো|फोनसाठी ग्राफिक्स हलके केले
Gun rakho|गन रखो|Holster|বন্দুক রাখুন|बंदूक ठेवा
Gun nikaalo|गन निकालो|Draw gun|বন্দুক বের করুন|बंदूक काढा
Baayein jhaanko|बाएं झांको|Peek left|বাঁ দিকে উঁকি|डावीकडे डोकवा
Daayein jhaanko|दाएं झांको|Peek right|ডান দিকে উঁকি|उजवीकडे डोकवा
Nishane me Q / T jhaanko, X gun rakho|निशाने में Q / T झांको, X गन रखो|While aiming Q / T peek, X holster|নিশানায় Q / T উঁকি, X বন্দুক রাখুন|नेम धरताना Q / T डोकवा, X बंदूक ठेवा
Kisko|किसको|Send to|কাকে|कोणाला
Bhejo|भेजो|Send|পাঠান|पाठवा
Fire|फ़ायर|Fire|ফায়ার|फायर
Nishana|निशाना|Aim|নিশানা|नेम
Kood|कूदो|Jump|লাফ|उडी
Jhuko|झुको|Crouch|নিচু হন|वाका
Leto|लेटो|Prone|শুয়ে পড়ুন|झोपा
Reload|रीलोड|Reload|রিলোড|रीलोड
Reload {0}|रीलोड {0}|Reload {0}|রিলোড {0}|रीलोड {0}
Bomb|बम|Grenade|বোমা|बॉम्ब
Race|रेस|Accelerate|গতি|वेग
Brake|ब्रेक|Brake|ব্রেক|ब्रेक
Utro|उतरो|Get out|নামুন|उतरा
Seat badlo|सीट बदलो|Switch seat|সিট বদলান|सीट बदला
Patti laga rahe ho {0}|पट्टी लगा रहे हो {0}|Bandaging {0}|ব্যান্ডেজ লাগাচ্ছেন {0}|पट्टी लावत आहात {0}
First-aid laga rahe ho {0}|फ़र्स्ट-एड लगा रहे हो {0}|Using first aid {0}|ফার্স্ট-এইড নিচ্ছেন {0}|प्रथमोपचार करत आहात {0}
Chai pi rahe ho {0}|चाय पी रहे हो {0}|Drinking chai {0}|চা খাচ্ছেন {0}|चहा पीत आहात {0}
Saathi ko utha rahe ho {0}|साथी को उठा रहे हो {0}|Reviving teammate {0}|সঙ্গীকে তুলছেন {0}|साथीदाराला उठवत आहात {0}
Aakhri zone|आख़िरी ज़ोन|Final zone|শেষ জোন|शेवटचा झोन
Zone ruka: {0}|ज़ोन रुका: {0}|Zone waits: {0}|জোন থেমে: {0}|झोन थांबला: {0}
Zone sikud raha: {0}|ज़ोन सिकुड़ रहा: {0}|Zone shrinks: {0}|জোন ছোট হচ্ছে: {0}|झोन लहान होतोय: {0}
{0} (tum bahar ho)|{0} (आप बाहर हैं)|{0} (you are outside)|{0} (আপনি বাইরে)|{0} (तुम्ही बाहेर आहात)
Slot {0}|स्लॉट {0}|Slot {0}|স্লট {0}|स्लॉट {0}
khaali|खाली|empty|খালি|रिकामा
Helmet {0} ({1})|हेलमेट {0} ({1})|Helmet {0} ({1})|হেলমেট {0} ({1})|हेल्मेट {0} ({1})
Vest {0} ({1})|वेस्ट {0} ({1})|Vest {0} ({1})|ভেস্ট {0} ({1})|वेस्ट {0} ({1})
Dekh rahe ho: {0}|देख रहे हो: {0}|Watching: {0}|দেখছেন: {0}|पाहत आहात: {0}
{0} [{1}, headshot] {2} knock|{0} [{1}, हेडशॉट] {2} नॉक|{0} [{1}, headshot] {2} knocked|{0} [{1}, হেডশট] {2} নক|{0} [{1}, हेडशॉट] {2} नॉक
{0} [{1}, headshot] {2}|{0} [{1}, हेडशॉट] {2}|{0} [{1}, headshot] {2}|{0} [{1}, হেডশট] {2}|{0} [{1}, हेडशॉट] {2}
{0} [{1}] {2} knock|{0} [{1}] {2} नॉक|{0} [{1}] {2} knocked|{0} [{1}] {2} নক|{0} [{1}] {2} नॉक
{0} [{1}] {2}|{0} [{1}] {2}|{0} [{1}] {2}|{0} [{1}] {2}|{0} [{1}] {2}
{0} [{1}]|{0} [{1}]|{0} [{1}]|{0} [{1}]|{0} [{1}]
Zone|ज़ोन|Zone|জোন|झोन
Oonchai|ऊंचाई|Fall|উঁচু থেকে|उंची
Dhamaka|धमाका|Blast|বিস্ফোরণ|स्फोट
Gaadi|गाड़ी|Vehicle|গাড়ি|गाडी
Aag|आग|Fire|আগুন|आग
Chhod gaya|छोड़ गया|Left|চলে গেছে|सोडून गेला
Nadi|नदी|River|নদী|नदी
WASD chalo, Shift daudo, Space kood|WASD चलो, Shift दौड़ो, Space कूदो|WASD move, Shift sprint, Space jump|WASD চলা, Shift দৌড়, Space লাফ|WASD चाला, Shift धावा, Space उडी
Click fire, right click nishana, R reload|क्लिक फ़ायर, राइट क्लिक निशाना, R रीलोड|Click fire, right click aim, R reload|ক্লিক ফায়ার, রাইট ক্লিক নিশানা, R রিলোড|क्लिक फायर, राइट क्लिक नेम, R रीलोड
C jhuko, daudte hue C phislo, Z leto, F uthao, E gaadi / saathi|C झुको, दौड़ते हुए C फिसलो, Z लेटो, F उठाओ, E गाड़ी / साथी|C crouch (slide while running), Z prone, F pick up, E vehicle / teammate|C বসুন (দৌড়ে C স্লাইড), Z শুয়ে পড়ুন, F তুলুন, E গাড়ি / সঙ্গী|C वाका (धावताना C घसरा), Z झोपा, F उचला, E गाडी / साथीदार
G bomb, H patti, J kit, K chai, L energy drink, 1 / 2 gun|G बम, H पट्टी, J किट, K चाय, L drink, 1 / 2 गन|G grenade, H bandage, J kit, K chai, L drink, 1 / 2 gun|G বোমা, H ব্যান্ডেজ, J কিট, K চা, L drink, 1 / 2 বন্দুক|G बॉम्ब, H पट्टी, J किट, K चहा, L drink, 1 / 2 बंदूक
M map, B message, V mic, Esc cursor|M नक्शा, B संदेश, V माइक, Esc कर्सर|M map, B message, V mic, Esc cursor|M মানচিত্র, B বার্তা, V মাইক, Esc কার্সর|M नकाशा, B संदेश, V माइक, Esc कर्सर
Chalo, mere peeche aao!|चलो, मेरे पीछे आओ!|Come on, follow me!|চলো, আমার পিছনে এসো!|चला, माझ्या मागे या!
Dushman dikha, savdhaan!|दुश्मन दिखा, सावधान!|Enemy spotted, careful!|শত্রু দেখা গেছে, সাবধান!|शत्रू दिसला, सावध!
Mujhe cover do!|मुझे कवर दो!|Cover me!|আমাকে কভার দাও!|मला कव्हर द्या!
Yahan loot hai|यहां लूट है|Loot here|এখানে লুট আছে|इथे लूट आहे
Goli chahiye bhai|गोली चाहिए भाई|I need ammo|গুলি লাগবে ভাই|गोळ्या हव्यात भाऊ
Madad! Knock ho gaya|मदद! नॉक हो गया|Help! I am knocked|সাহায্য! নক হয়ে গেছি|मदत! नॉक झालो
Zone me bhaago!|ज़ोन में भागो!|Run to the zone!|জোনে দৌড়াও!|झोनमध्ये पळा!
Gaadi le aao|गाड़ी ले आओ|Bring a vehicle|গাড়ি নিয়ে এসো|गाडी घेऊन या
Chai chahiye|चाय चाहिए|I need chai|চা লাগবে|चहा हवा
Badhiya khela bhai!|बढ़िया खेला भाई!|Well played!|দারুণ খেলেছ ভাই!|मस्त खेळलास भाऊ!
Ruko, heal kar raha hoon|रुको, हील कर रहा हूं|Wait, I am healing|দাঁড়াও, হিল করছি|थांबा, हील करतोय
Sangam ki taraf chalo|संगम की तरफ चलो|Head to the Sangam|সঙ্গমের দিকে চলো|संगमाकडे चला
Aa raha hoon bhai!|आ रहा हूं भाई!|On my way!|আসছি ভাই!|येतोय भाऊ!
Dekh liya, taiyaar hoon|देख लिया, तैयार हूं|Seen, I am ready|দেখেছি, তৈরি আছি|पाहिलं, तयार आहे
Cover de raha hoon|कवर दे रहा हूं|Covering you|কভার দিচ্ছি|कव्हर देतोय
Theek hai, aata hoon|ठीक है, आता हूं|OK, coming|ঠিক আছে, আসছি|ठीक आहे, येतो
Ye lo goli|ये लो गोली|Here is ammo|এই নাও গুলি|ह्या घ्या गोळ्या
Ruko, utha raha hoon!|रुको, उठा रहा हूं!|Hold on, reviving you!|দাঁড়াও, তুলছি!|थांब, उठवतोय!
Chalo chalo, zone!|चलो चलो, ज़ोन!|Go go, zone!|চলো চলো, জোন!|चला चला, झोन!
Garam chai bilkul!|गरम चाय बिल्कुल!|Hot chai, of course!|গরম চা অবশ্যই!|गरम चहा नक्की!
Shukriya ustaad!|शुक्रिया उस्ताद!|Thank you, champ!|ধন্যবাদ ওস্তাদ!|धन्यवाद उस्ताद!
Halki goli|हल्की गोली|Light ammo|হালকা গুলি|हलकी गोळी
Bhaari goli|भारी गोली|Heavy ammo|ভারী গুলি|जड गोळी
Sniper goli|स्नाइपर गोली|Sniper ammo|স্নাইপার গুলি|स्नायपर गोळी
Shells|शेल|Shells|শেল|शेल
Vest Lv {0}|वेस्ट लेवल {0}|Vest Lv {0}|ভেস্ট লেভেল {0}|वेस्ट लेव्हल {0}
Helmet Lv {0}|हेलमेट लेवल {0}|Helmet Lv {0}|হেলমেট লেভেল {0}|हेल्मेट लेव्हल {0}
Patti|पट्टी|Bandage|ব্যান্ডেজ|पट्टी
First-aid Kit|फ़र्स्ट-एड किट|First-aid Kit|ফার্স্ট-এইড কিট|प्रथमोपचार किट
Kadak Chai|कड़क चाय|Strong Chai|কড়া চা|कडक चहा
Sutli Bomb|सुतली बम|Sutli Bomb|সুতলি বোমা|सुतळी बॉम्ब
Josh Energy Drink|जोश एनर्जी ड्रिंक|Josh Energy Drink|জোশ এনার্জি ড্রিঙ্ক|जोश एनर्जी ड्रिंक
Josh Drink pi rahe ho {0}|जोश ड्रिंक पी रहे हो {0}|Drinking energy drink {0}|এনার্জি ড্রিঙ্ক খাচ্ছেন {0}|एनर्जी ड्रिंक पीत आहात {0}
Josh Drink piyo|जोश ड्रिंक पियो|Drink energy drink|এনার্জি ড্রিঙ্ক খান|एनर्जी ड्रिंक प्या
Chai piyo|चाय पियो|Drink chai|চা খান|चहा प्या
Patti lagao|पट्टी लगाओ|Use bandage|ব্যান্ডেজ লাগান|पट्टी लावा
Kood kar paar jao|कूद कर पार जाओ|Vault through|লাফিয়ে পার হন|उडी मारून पार जा
Upar chadho|ऊपर चढ़ो|Climb up|উপরে উঠুন|वर चढा
Saans|सांस|Breath|দম|श्वास
Doobna|डूबना|Drowned|ডুবে যাওয়া|बुडणे
TDM maidan taiyaar ho raha hai|TDM मैदान तैयार हो रहा है|Preparing the TDM arena|TDM ময়দান তৈরি হচ্ছে|TDM मैदान तयार होत आहे
Hum|हम|Us|আমরা|आम्ही
Dushman|दुश्मन|Enemy|শত্রু|शत्रू
Lakshya {0}|लक्ष्य {0}|Goal {0}|লক্ষ্য {0}|लक्ष्य {0}
Shuru hone me|शुरू होने में|Starts in|শুরু হতে|सुरू होण्यास
Shuru!|शुरू!|Go!|শুরু!|सुरू!
Gun badlo|गन बदलो|Change gun|বন্দুক বদলান|बंदूक बदला
Score|स्कोर|Score|স্কোর|स्कोअर
ne tumhe maara|ने तुम्हें मारा|killed you|আপনাকে মেরেছে|ने तुम्हाला मारले
Tum out ho gaye|तुम आउट हो गए|You are out|আপনি আউট|तुम्ही आउट झालात
Wapas aa rahe ho|वापस आ रहे हो|Respawning|ফিরে আসছেন|परत येत आहात
Dohra vaar!|दोहरा वार!|Double kill!|ডাবল কিল!|दुहेरी वार!
Tehra vaar!|तिहरा वार!|Triple kill!|ট্রিপল কিল!|तिहेरी वार!
Chaar ek saath!|चार एक साथ!|Quad kill!|চারটি একসাথে!|चार एकत्र!
Toofan aa gaya!|तूफ़ान आ गया!|Unstoppable!|ঝড় এসেছে!|वादळ आले!
Madad: {0}|मदद: {0}|Assist: {0}|সহায়তা: {0}|मदत: {0}
Apni gun chuno|अपनी गन चुनो|Choose your guns|আপনার বন্দুক বাছুন|तुमची बंदूक निवडा
Taiyaar|तैयार|Ready|প্রস্তুত|तयार
Gun 1|गन 1|Gun 1|বন্দুক ১|बंदूक 1
Gun 2|गन 2|Gun 2|বন্দুক ২|बंदूक 2
Sniper|स्नाइपर|Sniper|স্নাইপার|स्नायपर
Shotgun|शॉटगन|Shotgun|শটগান|शॉटगन
Pistol|पिस्तौल|Pistol|পিস্তল|पिस्तूल
{0} goli|{0} गोली|{0} rounds|{0} গুলি|{0} गोळ्या
Chot|चोट|Damage|ক্ষতি|इजा
Fire ki raftaar|फायर की रफ़्तार|Fire rate|গুলির গতি|फायरचा वेग
Doori|दूरी|Range|দূরত্ব|अंतर
Kaabu|काबू|Control|নিয়ন্ত্রণ|नियंत्रण
Scope|स्कोप|Scope|স্কোপ|स्कोप
Bina scope|बिना स्कोप|No scope|স্কোপ ছাড়া|स्कोपशिवाय
Match {0} second me|मैच {0} सेकंड में|Match in {0} seconds|{0} সেকেন্ডে ম্যাচ|{0} सेकंदात सामना
Wapsi {0} second me|वापसी {0} सेकंड में|Back in {0} seconds|{0} সেকেন্ডে ফেরা|{0} सेकंदात परत
Nayi gun agli baar zinda hone par milegi|नई गन अगली बार ज़िंदा होने पर मिलेगी|Your new gun arrives on the next respawn|নতুন বন্দুক পরেরবার পাবেন|नवी बंदूक पुढच्या वेळी मिळेल
Kill|किल|Kills|কিল|किल
Maut|मौत|Deaths|মৃত্যু|मृत्यू
Madad|मदद|Assists|সহায়তা|मदत
Barabari ka muqabla!|बराबरी का मुक़ाबला!|It's a draw!|সমানে সমান!|बरोबरीचा सामना!
Jeet gaye! Maidan hamara|जीत गए! मैदान हमारा|Victory! The arena is ours|জিতেছি! মাঠ আমাদের|जिंकलो! मैदान आपले
Is baar dushman jeeta|इस बार दुश्मन जीता|The enemy won this time|এবার শত্রু জিতেছে|या वेळी शत्रू जिंकला
Barabari!|बराबरी!|Draw!|ড্র!|बरोबरी!
Jeet gaye!|जीत गए!|Victory!|জিতেছি!|जिंकलो!
Haar gaye|हार गए|Defeat|হেরে গেছেন|हरलो
Sikke +{0}. TDM se rank nahi badalti, kills aur jeet jud jaate hain.|सिक्के +{0}। TDM से रैंक नहीं बदलती, किल और जीत जुड़ जाते हैं।|Coins +{0}. TDM does not change your rank; kills and wins still count.|কয়েন +{0}। TDM-এ র‍্যাঙ্ক বদলায় না, কিল ও জয় যোগ হয়।|नाणी +{0}. TDM ने रँक बदलत नाही, किल आणि विजय जोडले जातात.
Normal|नॉर्मल|Normal|সাধারণ|नॉर्मल
Private room|प्राइवेट रूम|Private room|প্রাইভেট রুম|प्रायव्हेट रूम
Private room: sirf code wale dost aayenge. Isme rank nahi badalti.|प्राइवेट रूम: सिर्फ कोड वाले दोस्त आएंगे। इसमें रैंक नहीं बदलती।|Private room: only friends with the code can join. Rank does not change.|প্রাইভেট রুম: শুধু কোড থাকা বন্ধুরা আসবে। র‍্যাঙ্ক বদলায় না।|प्रायव्हेट रूम: फक्त कोड असलेले मित्र येतील. रँक बदलत नाही.
Code|कोड|Code|কোড|कोड
Host|होस्ट|Host|হোস্ট|होस्ट
Team A|टीम A|Team A|টিম A|टीम A
Team B|टीम B|Team B|টিম B|टीम B
Bina team|बिना टीम|No team|টিম ছাড়া|टीमशिवाय
Is team me aao|इस टीम में आओ|Join this team|এই টিমে আসুন|या टीममध्ये या
Koi bhi team|कोई भी टीम|Any team|যেকোনো টিম|कोणतीही टीम
Khali jagah bots bharein|खाली जगह बॉट भरें|Fill empty places with bots|খালি জায়গায় বট|रिकाम्या जागी बॉट
Khali jagah bots bharenge.|खाली जगह बॉट भरेंगे।|Bots will fill the empty places.|খালি জায়গা বট ভরবে।|रिकाम्या जागा बॉट भरतील.
Khali jagah bots bharenge. Host ke shuru karne ka intezaar hai.|खाली जगह बॉट भरेंगे। होस्ट के शुरू करने का इंतज़ार है।|Bots will fill the empty places. Waiting for the host to start.|খালি জায়গা বট ভরবে। হোস্টের শুরু করার অপেক্ষা।|रिकाम्या जागा बॉट भरतील. होस्ट सुरू करण्याची वाट पाहत आहोत.
Bina bots ke match.|बिना बॉट के मैच।|A match without bots.|বট ছাড়া ম্যাচ।|बॉटशिवाय सामना.
Bina bots ke match. Host ke shuru karne ka intezaar hai.|बिना बॉट के मैच। होस्ट के शुरू करने का इंतज़ार है।|A match without bots. Waiting for the host to start.|বট ছাড়া ম্যাচ। হোস্টের শুরু করার অপেক্ষা।|बॉटशिवाय सामना. होस्ट सुरू करण्याची वाट पाहत आहोत.
Match shuru karo|मैच शुरू करो|Start match|ম্যাচ শুরু করুন|सामना सुरू करा
Link copy ho gaya|लिंक कॉपी हो गया|Link copied|লিঙ্ক কপি হয়েছে|लिंक कॉपी झाली
Private room ka code kam se kam 4 akshar ka rakho.|प्राइवेट रूम का कोड कम से कम 4 अक्षर का रखें।|A private room code needs at least 4 characters.|প্রাইভেট রুমের কোড অন্তত ৪ অক্ষরের হোক।|प्रायव्हेट रूमचा कोड किमान 4 अक्षरांचा ठेवा.
Private room me rank nahi badalti, kills aur jeet jud jaate hain.|प्राइवेट रूम में रैंक नहीं बदलती, किल और जीत जुड़ जाते हैं।|Private rooms do not change your rank; kills and wins still count.|প্রাইভেট রুমে র‍্যাঙ্ক বদলায় না, কিল ও জয় যোগ হয়।|प्रायव्हेट रूममध्ये रँक बदलत नाही, किल आणि विजय जोडले जातात.
Mashaal Bottle|मशाल बोतल|Fire Bottle|মশাল বোতল|मशाल बाटली
{0}x Scope|{0}x स्कोप|{0}x Scope|{0}x স্কোপ|{0}x स्कोप
Auto Rickshaw|ऑटो रिक्शा|Auto Rickshaw|অটো রিকশা|ऑटो रिक्षा
Jeep|जीप|Jeep|জিপ|जीप
Bike|बाइक|Bike|বাইক|बाइक
Sports Bike|स्पोर्ट्स बाइक|Sports Bike|স্পোর্টস বাইক|स्पोर्ट्स बाइक
Scooter|स्कूटर|Scooter|স্কুটার|स्कूटर
Nagar Sedan|नगर सेडान|Nagar Sedan|নগর সেডান|नगर सेडान
Toofani GT|तूफ़ानी GT|Toofani GT|তুফানি GT|तुफानी GT
Sardar SUV|सरदार SUV|Sardar SUV|সর্দার SUV|सरदार SUV
Kisan Pickup|किसान पिकअप|Kisan Pickup|কিষান পিকআপ|किसान पिकअप
City Bus|सिटी बस|City Bus|সিটি বাস|सिटी बस
Motor Naav|मोटर नाव|Motor Boat|মোটর নৌকা|मोटर बोट
{0} {1} km/h|{0} {1} किमी/घं|{0} {1} km/h|{0} {1} কিমি/ঘ|{0} {1} किमी/ता
Ghat Ranger|घाट रेंजर|Ghat Ranger|ঘাট রেঞ্জার|घाट रेंजर
Kurta Commando|कुर्ता कमांडो|Kurta Commando|কুর্তা কমান্ডো|कुर्ता कमांडो
Chowk Racer|चौक रेसर|Chowk Racer|চক রেসার|चौक रेसर
Civil Lines Babu|सिविल लाइन्स बाबू|Civil Lines Gentleman|সিভিল লাইনস বাবু|सिव्हिल लाइन्स बाबू
Naini Mistri|नैनी मिस्त्री|Naini Mechanic|নৈনি মিস্ত্রি|नैनी मिस्त्री
Filmy Hero|फ़िल्मी हीरो|Movie Hero|ফিল্মি হিরো|फिल्मी हिरो
Raat Ka Raahi|रात का राही|Night Traveller|রাতের পথিক|रात्रीचा प्रवासी
Shaahi Sherwani|शाही शेरवानी|Royal Sherwani|শাহি শেরওয়ানি|शाही शेरवानी
Wild West Cowboy|वाइल्ड वेस्ट काउबॉय|Wild West Cowboy|ওয়াইল্ড ওয়েস্ট কাউবয়|वाइल्ड वेस्ट काउबॉय
Denim Rocker|डेनिम रॉकर|Denim Rocker|ডেনিম রকার|डेनिम रॉकर
Leather Biker|लेदर बाइकर|Leather Biker|লেদার বাইকার|लेदर बाइकर
Street Hoodie|स्ट्रीट हुडी|Street Hoodie|স্ট্রিট হুডি|स्ट्रीट हुडी
Texas Check|टेक्सास चेक|Texas Check|টেক্সাস চেক|टेक्सास चेक
Bomber Pilot|बॉम्बर पायलट|Bomber Pilot|বোম্বার পাইলট|बॉम्बर पायलट
New York Blazer|न्यूयॉर्क ब्लेज़र|New York Blazer|নিউ ইয়র্ক ব্লেজার|न्यूयॉर्क ब्लेझर
California Tee|कैलिफ़ोर्निया टी|California Tee|ক্যালিফোর্নিয়া টি|कॅलिफोर्निया टी
Khule Baal|खुले बाल|Open hair|খোলা চুল|मोकळे केस
Topi|टोपी|Cap|টুপি|टोपी
Pagdi|पगड़ी|Turban|পাগড়ি|पगडी
Gamcha|गमछा|Gamcha|গামছা|गमछा
Chashma|चश्मा|Sunglasses|চশমা|चष्मा
Beanie|बीनी|Beanie|বিনি|बीनी
Bhusa Hat|भूसा हैट|Straw Hat|খড়ের টুপি|गवती हॅट
Cowboy Hat|काउबॉय हैट|Cowboy Hat|কাউবয় হ্যাট|काउबॉय हॅट
Fedora|फ़ेडोरा|Fedora|ফেডোরা|फेडोरा
Sangam Samrat|संगम सम्राट|Sangam Samrat|সঙ্গম সম্রাট|संगम सम्राट
Civil Lines|सिविल लाइन्स|Civil Lines|সিভিল লাইনস|सिव्हिल लाइन्स
Chowk|चौक|Chowk|চক|चौक
Prayagraj Jn|प्रयागराज जं.|Prayagraj Jn|প্রয়াগরাজ জং|प्रयागराज जं.
University|विश्वविद्यालय|University|বিশ্ববিদ্যালয়|विद्यापीठ
Azad Park|आज़ाद पार्क|Azad Park|আজাদ পার্ক|आझाद पार्क
Anand Bhavan|आनंद भवन|Anand Bhavan|আনন্দ ভবন|आनंद भवन
Sangam Fort|संगम किला|Sangam Fort|সঙ্গম দুর্গ|संगम किल्ला
Sangam Ghat|संगम घाट|Sangam Ghat|সঙ্গম ঘাট|संगम घाट
Daraganj|दारागंज|Daraganj|দারাগঞ্জ|दारागंज
Naini|नैनी|Naini|নৈনি|नैनी
Jhunsi|झूंसी|Jhunsi|ঝুঁসি|झुंसी
Phaphamau|फाफामऊ|Phaphamau|ফাফামৌ|फाफामऊ
Arail|अरैल|Arail|আরৈল|अरैल
Bamrauli Airstrip|बमरौली हवाई पट्टी|Bamrauli Airstrip|বামরৌলি এয়ারস্ট্রিপ|बमरौली धावपट्टी
Khusro Garden|खुसरो बाग|Khusro Garden|খুসরো বাগ|खुसरो बाग
George Town|जॉर्ज टाउन|George Town|জর্জ টাউন|जॉर्ज टाउन
Teliyarganj|तेलियरगंज|Teliyarganj|তেলিয়ারগঞ্জ|तेलियरगंज
Ganga|गंगा|Ganga|গঙ্গা|गंगा
Yamuna|यमुना|Yamuna|যমুনা|यमुना
Patthar Girja|पत्थर गिरजा|All Saints Cathedral|পাথর গির্জা|पत्थर गिरजा
Gothic shaili ka girja, 1887 se khada hai|गॉथिक शैली का गिरजा, 1887 से खड़ा है|A Gothic-style church standing since 1887|গথিক শৈলীর গির্জা, ১৮৮৭ থেকে দাঁড়িয়ে|गॉथिक शैलीचे चर्च, 1887 पासून उभे
Ghantaghar|घंटाघर|Clock Tower|ঘণ্টাঘর|घंटाघर
1913 ka ghantaghar, purane bazaar ke beech|1913 का घंटाघर, पुराने बाज़ार के बीच|A 1913 clock tower in the old bazaar|১৯১৩ সালের ঘণ্টাঘর, পুরোনো বাজারের মাঝে|1913 चे घंटाघर, जुन्या बाजाराच्या मधोमध
Prayagraj Junction|प्रयागराज जंक्शन|Prayagraj Junction|প্রয়াগরাজ জংশন|प्रयागराज जंक्शन
Sheher ka sabse bada railway station|शहर का सबसे बड़ा रेलवे स्टेशन|The city's biggest railway station|শহরের সবচেয়ে বড় রেল স্টেশন|शहरातील सर्वात मोठे रेल्वे स्टेशन
Muir College aur Vizianagram Hall|म्योर कॉलेज और विजयनगरम हॉल|Muir College and Vizianagram Hall|মুইর কলেজ ও বিজয়নগরম হল|म्योर कॉलेज आणि विजयनगरम हॉल
Kabhi Purab ka Oxford kehlati thi|कभी पूरब का ऑक्सफ़ोर्ड कहलाती थी|Once called the Oxford of the East|একসময় প্রাচ্যের অক্সফোর্ড বলা হতো|एकेकाळी पूर्वेचे ऑक्सफर्ड म्हणत
Thornhill Mayne Memorial|थॉर्नहिल मेन मेमोरियल|Thornhill Mayne Memorial|থর্নহিল মেইন মেমোরিয়াল|थॉर्नहिल मेन मेमोरियल
Scottish andaaz ki purani public library|स्कॉटिश अंदाज़ की पुरानी पब्लिक लाइब्रेरी|An old public library in Scottish style|স্কটিশ ধাঁচের পুরোনো পাবলিক লাইব্রেরি|स्कॉटिश शैलीचे जुने सार्वजनिक ग्रंथालय
Nehru parivar ka purana ghar|नेहरू परिवार का पुराना घर|Former home of the Nehru family|নেহরু পরিবারের পুরোনো বাড়ি|नेहरू कुटुंबाचे जुने घर
Akbar ka Qila|अकबर का किला|Akbar's Fort|আকবরের দুর্গ|अकबराचा किल्ला
1583 ka qila, Sangam ke kinaare|1583 का किला, संगम के किनारे|A 1583 fort beside the Sangam|১৫৮৩ সালের দুর্গ, সঙ্গমের ধারে|1583 चा किल्ला, संगमाच्या काठी
Triveni Sangam|त्रिवेणी संगम|Triveni Sangam|ত্রিবেণী সঙ্গম|त्रिवेणी संगम
Yahin Ganga aur Yamuna milti hain|यहीं गंगा और यमुना मिलती हैं|Where the Ganga and Yamuna meet|এখানেই গঙ্গা ও যমুনা মেলে|इथेच गंगा आणि यमुना मिळतात
Ganga ghat aur mandir|गंगा घाट और मंदिर|Ganga ghat and temple|গঙ্গার ঘাট ও মন্দির|गंगा घाट आणि मंदिर
Ganga kinaare ka purana mohalla|गंगा किनारे का पुराना मोहल्ला|An old neighbourhood by the Ganga|গঙ্গার ধারের পুরোনো পাড়া|गंगेकाठची जुनी वस्ती
Naini ki factoriyan|नैनी की फ़ैक्टरियां|Naini factories|নৈনির কারখানা|नैनीचे कारखाने
Purana lohe ka pul yahin utarta hai|पुराना लोहे का पुल यहीं उतरता है|The old iron bridge lands here|পুরোনো লোহার সেতু এখানেই নামে|जुना लोखंडी पूल इथे उतरतो
Ulta Qila|उल्टा किला|The Upside-down Fort|উল্টো দুর্গ|उलटा किल्ला
Teele par ulte qile ke khandahar|टीले पर उल्टे किले के खंडहर|Ruins of a fort on a mound|টিলার উপর দুর্গের ধ্বংসাবশেষ|टेकडीवर किल्ल्याचे अवशेष
Curzon Pul|कर्ज़न पुल|Curzon Bridge|কার্জন সেতু|कर्झन पूल
Ganga par lohe ka purana pul|गंगा पर लोहे का पुराना पुल|An old iron bridge over the Ganga|গঙ্গার উপর পুরোনো লোহার সেতু|गंगेवरील जुना लोखंडी पूल
Arail Ghat|अरैल घाट|Arail Ghat|আরৈল ঘাট|अरैल घाट
Sangam ke saamne ka shaant kinaara|संगम के सामने का शांत किनारा|The quiet bank facing the Sangam|সঙ্গমের সামনের শান্ত তীর|संगमासमोरचा शांत किनारा
Bamrauli Airport|बमरौली एयरपोर्ट|Bamrauli Airport|বামরৌলি বিমানবন্দর|बमरौली विमानतळ
Runway, hangar aur control tower|रनवे, हैंगर और कंट्रोल टावर|Runway, hangars and control tower|রানওয়ে, হ্যাঙ্গার ও কন্ট্রোল টাওয়ার|धावपट्टी, हँगर आणि कंट्रोल टॉवर
Khusro Bagh|खुसरो बाग|Khusro Bagh|খুসরো বাগ|खुसरो बाग
Mughal baag aur balua patthar ke maqbare|मुग़ल बाग़ और बलुआ पत्थर के मक़बरे|A Mughal garden with sandstone tombs|মুঘল বাগান ও বেলেপাথরের সমাধি|मुघल बाग आणि वालुकाश्माच्या कबरी
Purane bungalow|पुराने बंगले|Old bungalows|পুরোনো বাংলো|जुने बंगले
Laal khaprail wale angrezi zamane ke ghar|लाल खपरैल वाले अंग्रेज़ी ज़माने के घर|Red-tiled houses from colonial times|লাল টালির ব্রিটিশ আমলের বাড়ি|लाल कौलांची ब्रिटिशकालीन घरे
Engineering College|इंजीनियरिंग कॉलेज|Engineering College|ইঞ্জিনিয়ারিং কলেজ|इंजिनिअरिंग कॉलेज
Bada gate aur college campus|बड़ा गेट और कॉलेज कैंपस|A grand gate and college campus|বড় গেট ও কলেজ ক্যাম্পাস|मोठे गेट आणि कॉलेज परिसर
Is account se doosri jagah login hua.|इस खाते से दूसरी जगह लॉगिन हुआ।|This account was logged in somewhere else.|এই অ্যাকাউন্টে অন্য জায়গায় লগইন হয়েছে।|या खात्याने दुसरीकडे लॉगिन झाले.
Bahut zyada koshish. 10 minute baad try karo.|बहुत ज़्यादा कोशिश। 10 मिनट बाद कोशिश करें।|Too many attempts. Try again in 10 minutes.|অনেকবার চেষ্টা হয়েছে। ১০ মিনিট পরে চেষ্টা করুন।|खूप प्रयत्न झाले. 10 मिनिटांनी प्रयत्न करा.
Google login nahi hua. Page dobara kholkar try karo.|Google लॉगिन नहीं हुआ। पेज दोबारा खोलकर कोशिश करें।|Google login failed. Reload the page and try again.|Google লগইন হয়নি। পেজ আবার খুলে চেষ্টা করুন।|Google लॉगिन झाले नाही. पेज पुन्हा उघडून प्रयत्न करा.
Google se jaanch nahi ho paayi. Thodi der me try karo.|Google से जांच नहीं हो पाई। थोड़ी देर में कोशिश करें।|Could not verify with Google. Try again shortly.|Google-এ যাচাই করা যায়নি। একটু পরে চেষ্টা করুন।|Google कडून तपासणी झाली नाही. थोड्या वेळाने प्रयत्न करा.
Is server par Google login set nahi hai.|इस सर्वर पर Google लॉगिन सेट नहीं है।|Google login is not set up on this server.|এই সার্ভারে Google লগইন চালু নেই।|या सर्व्हरवर Google लॉगिन सेट नाही.
Match me gadbad hui, dobara khelo.|मैच में गड़बड़ हुई, दोबारा खेलें।|Something went wrong in the match. Play again.|ম্যাচে সমস্যা হয়েছে, আবার খেলুন।|मॅचमध्ये अडचण आली, पुन्हा खेळा.
Naam 3 se 16 akshar ka ho: A-Z, 0-9 ya _|नाम 3 से 16 अक्षर का हो: A-Z, 0-9 या _|Name must be 3 to 16 characters: A-Z, 0-9 or _|নাম ৩ থেকে ১৬ অক্ষর: A-Z, 0-9 বা _|नाव 3 ते 16 अक्षरे: A-Z, 0-9 किंवा _
Naam baar baar badal rahe ho. Thodi der baad try karo.|नाम बार-बार बदल रहे हैं। थोड़ी देर बाद कोशिश करें।|You are changing names too often. Try later.|বারবার নাম বদলাচ্ছেন। একটু পরে চেষ্টা করুন।|नाव वारंवार बदलत आहात. थोड्या वेळाने प्रयत्न करा.
Naam ya password galat hai. Google se bana account ho to Google button dabao.|नाम या पासवर्ड गलत है। Google से बना खाता हो तो Google बटन दबाएं।|Wrong name or password. If you signed up with Google, use the Google button.|নাম বা পাসওয়ার্ড ভুল। Google দিয়ে বানানো হলে Google বোতাম চাপুন।|नाव किंवा पासवर्ड चुकीचा. Google ने बनवलेले खाते असल्यास Google बटण दाबा.
Password kam se kam 6 akshar ka rakho.|पासवर्ड कम से कम 6 अक्षर का रखें।|Password must be at least 6 characters.|পাসওয়ার্ড অন্তত ৬ অক্ষরের রাখুন।|पासवर्ड किमान 6 अक्षरांचा ठेवा.
Server me gadbad, dobara try karo.|सर्वर में गड़बड़, दोबारा कोशिश करें।|Server error, please try again.|সার্ভারে সমস্যা, আবার চেষ্টা করুন।|सर्व्हरमध्ये अडचण, पुन्हा प्रयत्न करा.
Ye naam kisi ne le liya hai.|यह नाम किसी ने ले लिया है।|That name is taken.|এই নাম কেউ নিয়ে নিয়েছে।|हे नाव कोणीतरी घेतले आहे.`;
const TI = [['Kaansa', 'कांसा', 'Bronze', 'ব্রোঞ্জ', 'कांस्य'], ['Chandi', 'चांदी', 'Silver', 'রুপো', 'चांदी'], ['Sona', 'सोना', 'Gold', 'সোনা', 'सोने'], ['Platinum', 'प्लैटिनम', 'Platinum', 'প্ল্যাটিনাম', 'प्लॅटिनम'], ['Heera', 'हीरा', 'Diamond', 'হিরে', 'हिरा'], ['Maharathi', 'महारथी', 'Master', 'মহারথী', 'महारथी']];
const D = new Map(), PT = []; let L = 0, saved = null; try { saved = localStorage.getItem('ss_lang'); } catch (e) { /* private mode */ }
for (const l of R.split('\n')) { const a = l.split('|'); if (a.length !== 5) { console.error('i18n line', l); continue; } if (a[0].includes('{0}')) PT.push([new RegExp('^' + a[0].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\d\}/g, '(.+?)') + '$'), a, [...a[0].matchAll(/\{(\d)\}/g)].map(m => +m[1])]); else D.set(a[0], a); }
for (const t of TI) for (const d of ['III', 'II', 'I']) D.set(t[0] + ' ' + d, t.map(x => x + ' ' + d)); PT.sort((a, b) => b[1][0].replace(/\{\d\}/g, '').length - a[1][0].replace(/\{\d\}/g, '').length);
const cache = new Map();
function T(s) { if (!L || !s) return s; const k = s.trim().replace(/\s+/g, ' '); if (!k) return s; let r = cache.get(k); if (r === undefined) { r = null; const e = D.get(k); if (e) r = e[L]; else for (const [re, a, ix] of PT) { const m = re.exec(k); if (m) { const v = []; ix.forEach((n, i) => v[n] = /^[\d.,:%]+$/.test(m[i + 1]) ? m[i + 1] : T(m[i + 1])); r = a[L].replace(/\{(\d)\}/g, (_, n) => v[n]); break; } } if (cache.size > 3000) cache.clear(); cache.set(k, r); } return r == null ? s : s.replace(/^(\s*)[\s\S]*?(\s*)$/, (_, a, b) => a + r + b); }
// page par jo bhi text aaye, khud badal jaaye. data-nt wale hisse (naam, chat) chhod dete hain.
const src = new WeakMap(), out = new WeakMap(), AT = ['aria-label', 'placeholder', 'title'];
function node(n) { if (n.nodeType === 3) { const v = n.nodeValue; if (out.get(n) === v) return; if (n.parentElement && n.parentElement.closest('[data-nt],script,style')) return; src.set(n, v); const t = T(v); out.set(n, t); if (t !== v) n.nodeValue = t; } else if (n.nodeType === 1) { attr(n); for (const c of n.childNodes) node(c); } }
function attr(e) { if (e.closest('[data-nt]')) return; for (const a of AT) if (e.hasAttribute(a)) { const v = e.getAttribute(a), k = '__' + a; if (e[k] && e[k][1] === v) continue; const t = T(v); e[k] = [v, t]; if (t !== v) e.setAttribute(a, t); } }
const ob = new MutationObserver(l => { for (const m of l) if (m.type === 'childList') m.addedNodes.forEach(node); else if (m.type === 'characterData') node(m.target); else attr(m.target); });
function redo(n) { if (n.nodeType === 3) { if (src.has(n) && out.get(n) === n.nodeValue) { out.delete(n); n.nodeValue = src.get(n); } node(n); } else if (n.nodeType === 1) { for (const a of AT) if (n['__' + a] && n.getAttribute(a) === n['__' + a][1]) { const v = n['__' + a][0]; n['__' + a] = null; n.setAttribute(a, v); } attr(n); for (const c of [...n.childNodes]) redo(c); } }
function set(k, keep) { const i = LANGS.findIndex(l => l[0] === k); if (i < 0) return; L = i; cache.clear(); if (!keep) { saved = k; try { localStorage.setItem('ss_lang', k); } catch (e) { /* ok */ } } document.documentElement.lang = k === 'hl' ? 'hi-Latn' : k; redo(document.body); }
G.I18N = { hi(s) { const e = D.get(s); return e ? e[1] : s; }, T, set, LANGS, get lang() { return LANGS[L][0]; }, get chosen() { return saved; }, start() { if (saved) set(saved, 1); ob.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT }); node(document.body); } };
})(globalThis);
