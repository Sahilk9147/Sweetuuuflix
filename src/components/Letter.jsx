import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Letter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="mx-12 my-8 relative overflow-hidden rounded-2xl border border-[#e50914]/25 p-12 text-center"
      style={{ background: 'linear-gradient(135deg, rgba(229,9,20,0.07), rgba(245,197,24,0.04))' }}
    >
      <div className="absolute inset-0 flex items-center justify-center text-[10rem] opacity-[0.04] pointer-events-none select-none">💖</div>
      <motion.h2
        initial={{ scale: 0.8, opacity: 0 }} animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
        className="font-bebas text-4xl text-[#f5c518] mb-8"
      >
        💌 Happy 20th Birthday, My Loveee! 🎂🎉❤️
      </motion.h2>
      <div className="text-gray-300 text-base leading-8 max-w-3xl mx-auto space-y-6 text-left">
        <p>You have turned <strong>20 years old today</strong> 🥹❤️. So gorgeous, so beautiful, so smart, and so mature. 😍✨ I love you so much and I miss you every moment of my life. 🫶❤️</p>
        
        <p>On this beautiful day, I just want to tell you one thing... <strong>Follow your passion and love me more and more.</strong> 🫶🥹❤️ And obviously, I love you moreeee, my babyyy. 😚✨</p>
        
        <p>Ane me keva mangu chu ke <strong>I love you so muchhh... more than anything.</strong> ❤️ Like literally, more than anything in this whole world. 🌍🥹 I want you every second of my life. ⏳💖</p>
        
        <p>Pehla thi badhu kahu to... it's like I was lost somewhere. 😔 I don't know me kya hato, pan jya hato tya hu khush noto. I didn't even know what I was doing with my life. Everything just felt empty. 🥺</p>
        
        <p>Ane pachi achanak me tari story joi... 📱❤️ and my heart literally skipped a beat. 😭💘 I don't know what happened to me. Hu tya j tara ma khovai gyo. 🫠💖 Pachi bas e je taro photo hato ne... e roj mara dimag ma aavto. 🥹</p>
        
        <p>Ane pachi jyare me tane <strong>saree ma pela vaar joi</strong>... 😭❤️ OMG! You were sooooo beautiful, so gorgeous, so elegant. 😍✨ Every time I tried talking to you, hu badhi stories no reply apto, pan tu deti j nai. 😂😭 Bahu ochha replies aapti. Tu to dhyan pan na aapti ke hu chu ke nai. 🤭</p>
        
        <p>Pan pachi koi miracle thayu. ✨❤️ Badhu badlai gayu. Apde vaat karva lagya. Ane honestly, mane bas tane malvu htu. ❤️ Bas biju kai nai. Hu roj tane e saree ma imagine karto hato. 😭🥹</p>
        
        <p>Pachi jyare apde <strong>pela vaar malya</strong>... 😭❤️ Bhaiii... hu etlo nervous hato ke shu kahu! 😂 Mara legs badlata hata, hu alag alag vaat karto hato, kai samaj padti j nati ke shu bolu. 🤦🏻♂️❤️ Mara dimag ma bas ek j song chaltu htu... <strong>"My Pretty Woman in the Ball Gown."</strong> 🎶💕</p>
        
        <p>Tane joine mane bas ek j feeling avti hati... <strong>"Atyare j tane tight hug karu ane kiss karu."</strong> 😭❤️ Pan hu mand mand potane control karto hato. 😂 Tu etli beautiful lagti hati ke hu bas tane j joya karto. 🥹😍 Hu lal thai gyo hato, sharmato hato, ane andar thi etlo happy hato ke explain j nai kari saku. ❤️</p>
        
        <p>Pachi jyare tu gai... ane e side hug apyu ne... 😭🫂 Ughhhh gurllll... I was like, <strong>"I really like this small human."</strong> 🥹❤️ Hu etlo khush hato. Mane lagyu ke have badhu saru thase.</p>
        
        <p>Pachi apde <strong>second time malya</strong>... ❤️ Ane tane mane hug karyo. 🫂😭 Hu thodo thodo badhu mess up karto hato, pan still everything felt so special. ❤️</p>
        
        <p>Pachi <strong>third time</strong> apde Diwali ma sathe hata. 🪔✨ Our bond became so easy and natural. Diwali hoy ke New Year, apde ek bija ne malva avta. ❤️ It felt so special.</p>
        
        <p>Pachi thoda ups and downs pan avya. 🥺 Mane tara mate feelings hati, pan tane hati ke nai eni mane khabar nati. Me kidhu pan nathu. Hu potane tara thi dur karto hato. 😔</p>
        
        <p>Pan pachi... <strong>tu avi mara mate.</strong> 🥹❤️ Tane mane manavyo. It was the cutest thing ever. 😭💖 Tane mane flowers pan apya. 💐❤️ Honestly, after that I just melted. Hu pighli gyo. 🫠❤️ Pachi pacho ej raste chalto ryo ane mane pachu javanu j nathu.</p>
        
        <p>I just love you yaar... ❤️😭</p>
        
        <p>Pachi tane pan badhu kidhu... ke tu shu feel karti hati, hu tane ketlo affect karto hato. 🌙❤️ Apde e raat bhar vaat kari. Ek bija ne badhu kahi didhu. ❤️ Ane pachi apde vadhare close thai gaya.</p>
        
        <p>Pachi badhu normal chaltu htu... ane ek divas <strong>tame mane pela kiss kari.</strong> 😭💋 Bhaiii! Hu shock ma pan hato ane duniya no happiest person pan. 😂❤️ Hu to darto hato ke jo hu pela kiss karis to lafo padse. 🤣 Pan tane j kari didhu.</p>
        
        <p>Tyare mane lagyu... <strong>"Have to gates open thai gaya."</strong> 😂❤️ Pachi me pan tane kiss kari... ane tane pan mane kiss back kari. 💋😭❤️</p>
        
        <p>Bas... e pachi badhu badlai gayu. 🥹💕 Apde cutest love birds bani gaya. 🕊️❤️ Apde prem karyo, care kari, hasi, radiya, fight kari, patch up karyu... literally everything together. 🥹🫶</p>
        
        <p>Pachi fari thoda ups and downs avya... pan badhu pachu track par avi gayu. ❤️</p>
        
        <p>Mara birthday par hu tane malva avyo. 🎂❤️ Honestly... <strong>that was our golden period.</strong> ✨🥹 E badha divaso je hu tari sathe hato ne... mara life na sauthi beautiful memories che.</p>
        
        <p>Apde ek real couple ni jem jivya. ❤️ Tu sick hati to hu tane food banavi ne apto. 🍜💊 Hugs, kisses, medicines, feeding you... everything. 🥹🫂💋 It was sooo cute.</p>
        
        <p>Apde ketla time sudhi sathe reta hata... ane honestly e feeling hu words ma explain j nai kari saku. ❤️😭 It was sooo sooo sooo special.</p>
        
        <p>Pachi movie jovaa gaya. 🎥🍿 Ane <strong>Dhurandhar</strong> ma gaya tyare... 😭 Tu maro haath pakdi ne hati. 🤝❤️ E warmth... uff! Hu bas etlu j ichhto hato ke tu em j maro haath pakdi rakh ane kyarey na chhod. 🥹❤️</p>
        
        <p>Bike par tu mari pachhal besi hati. 🏍️❤️ Pachi mara papa ane kaka e joi lidha ane apdi fatvi bhagvi. 😂🤣</p>
        
        <p>Pachi Bor Talav par betha. 🌅❤️ Kai khas bolya pan nai. Pan aankho aankho ma ghanu kahi didhu. 🥹✨ Silence pan etlu beautiful hoy sake e pehli vaar feel thayu.</p>
        
        <p>Pachi second part jovaa gaya. 🎬 Tu thodi sari nati feel karti, pan still we enjoyed so much. ❤️ Hu bas tari care karto hato. 🥹</p>
        
        <p>Pachi mane pachu Bangalore javanu htu. 😭✈️ Apde banne radiya, pan khush pan hata ke apde ek bija pase hata.</p>
        
        <p>Pachi fari malya ghare. 🏡❤️ Ane honestly... jyare jyare mare javanu time ave ne... mane bilkul gamtu nathi. 😭</p>
        
        <p>Pachi fari long distance... pan apde ek bija na j hata. ❤️</p>
        
        <p>Hu mara kaam ma thodo busy thai gyo ane tane etlo time nai api shakyo. 😔 Ena lidhe ghani fights thai. Pan jo... aaje pan apde sathe chie. ❤️ Stronger than ever. 🫶</p>
        
        <p>Everything happened between us for a reason. ❤️ Ane hu bas etlu j ichhu chu ke apde aam j hamesha happy rahiye. 🥹❤️</p>
        
        <p>Hu tari sathe lagna karva mangu chu. 💍🤍 Apda cute babies hoy. 👶❤️ Ane koi shant jagya par apde sathe rehie... mast life enjoy kariye... travel kariye... laugh kariye... ane old thaiye pan sathe j. 🌅🏡❤️</p>
        
        <p>I promise to love you, support you, annoy you, tease you, protect you, and choose you every single day. 🫶❤️</p>
        
        <p className="text-xl mt-8"><strong>I love you sooooo muchhhhhhh, my prettiest human.</strong> 😭❤️ You are my home, my peace, my happiness, and my favorite person. 🥹✨</p>
        
        <p className="text-xl"><strong>Happy 20th Birthday once again, my loveee.</strong> 🎂🎉❤️</p>
        
        <p className="text-xl font-bold text-[#e50914] pt-4 text-center">Ummahhhhhhhhh 😘😘😘❤️❤️❤️</p>
      </div>
    </motion.div>
  );
}
