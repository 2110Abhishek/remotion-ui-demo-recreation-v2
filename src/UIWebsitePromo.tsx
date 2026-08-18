import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const C = {
  ink: "#151515",
  purple: "#b979ff",
  deep: "#0b0912",
  orange: "#ffad45",
};

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const between = (f:number, a:number, b:number) =>
  f >= a && f < b;

const fade = (f:number, a:number, b:number) =>
  interpolate(f,[a,b],[0,1],clamp);

const out = (f:number, a:number, b:number, from:number, to:number) =>
  interpolate(f,[a,b],[from,to],{
    ...clamp,
    easing:Easing.out(Easing.cubic),
  });

const inOut = (f:number, a:number, b:number, from:number, to:number) =>
  interpolate(f,[a,b],[from,to],{
    ...clamp,
    easing:Easing.inOut(Easing.cubic),
  });

const Glow = ({
  dark=false,
  warm=false,
}: {dark?:boolean; warm?:boolean}) => (
  <AbsoluteFill style={{
    background: dark
      ? "radial-gradient(circle at 50% 45%, #171021 0%, #08070d 52%, #050509 100%)"
      : warm
        ? "radial-gradient(circle at 50% 48%, #fff 0%, #fff9f1 28%, #fff0e2 55%, #f8eefa 100%)"
        : "radial-gradient(circle at 50% 45%, #fff 0%, #fff 35%, #faf1ff 72%, #fff7ef 100%)",
    overflow:"hidden",
  }}>
    <div style={{
      position:"absolute",width:700,height:700,left:-260,top:40,borderRadius:"50%",
      background:warm ? "rgba(255,181,83,.28)" : "rgba(218,155,255,.22)",
      filter:"blur(100px)",
    }}/>
    <div style={{
      position:"absolute",width:700,height:700,right:-260,bottom:-160,borderRadius:"50%",
      background:warm ? "rgba(255,109,56,.22)" : "rgba(188,107,255,.18)",
      filter:"blur(110px)",
    }}/>
  </AbsoluteFill>
);

const Grid = () => (
  <AbsoluteFill style={{
    backgroundColor:"#08070d",
    backgroundImage:
      "linear-gradient(rgba(115,92,150,.14) 1px, transparent 1px),linear-gradient(90deg,rgba(115,92,150,.14) 1px,transparent 1px)",
    backgroundSize:"74px 74px",
  }}/>
);

const TinyBack = () => (
  <div style={{
    position:"absolute",left:54,top:45,fontSize:50,fontWeight:300,lineHeight:1,
    color:"#171717",
  }}>←</div>
);

const Pill = ({
  children, dark=false, purple=false,
}: {children:React.ReactNode;dark?:boolean;purple?:boolean}) => (
  <div style={{
    display:"inline-flex",alignItems:"center",justifyContent:"center",
    padding:"12px 20px",borderRadius:14,
    background:dark?"#16131b":purple?"#f0e3ff":"#fff",
    color:dark?"#fff":"#202020",
    border:dark?"none":"1px solid rgba(0,0,0,.08)",
    boxShadow:"0 8px 24px rgba(0,0,0,.08)",
    fontSize:18,
  }}>{children}</div>
);

const Browser = ({
  purple=false,
  portfolio=false,
  y=0,
  scale=1,
  opacity=1,
}: {
  purple?:boolean; portfolio?:boolean; y?:number; scale?:number; opacity?:number;
}) => (
  <div style={{
    position:"absolute",left:"50%",top:"54%",width:1420,height:650,
    transform:`translate(-50%,-50%) translateY(${y}px) scale(${scale})`,
    borderRadius:42,overflow:"hidden",opacity,
    background:"#fff",
    border:`2px solid ${purple?"#dca6ff":"#f0c18b"}`,
    boxShadow:purple
      ?"0 48px 120px rgba(102,52,160,.35)"
      :"0 48px 120px rgba(220,139,61,.22)",
  }}>
    <div style={{
      height:78,display:"flex",alignItems:"center",gap:28,padding:"0 42px",
      borderBottom:"1px solid #eee",fontSize:19,color:"#222",
    }}>
      <strong style={{fontSize:25,letterSpacing:-1}}>[LOGO]</strong>
      <span style={{color:purple?"#bd72ff":"#ee9a32"}}>✦</span>
      <span>Explore</span><span>Images</span><span>Text</span>
      {portfolio && <span>Models</span>}
      <span style={{marginLeft:"auto",color:"#777"}}>⌕</span>
    </div>

    {portfolio ? (
      <div style={{padding:"44px 56px"}}>
        <div style={{display:"flex",gap:18,marginBottom:28}}>
          <Pill>Static</Pill><Pill purple>Animated</Pill>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:24}}>
          {[
            ["Save More","on Trades","#c9f1a5"],
            ["Postme","#d9d1ff","#d9d1ff"],
            ["Meet TradeZing","#20202a","#20202a"],
            ["Imperial Metals","#b9e5ff","#b9e5ff"],
            ["Mobile product","#d6a9ff","#d6a9ff"],
            ["Brand system","#f3d5a0","#f3d5a0"],
          ].map((x,i)=>(
            <div key={i} style={{
              height:170,borderRadius:22,padding:22,
              background:x[2] as string,
              color:i===2?"#fff":"#151515",
              boxShadow:"0 10px 30px rgba(0,0,0,.08)",
              fontSize:24,fontWeight:500,
            }}>
              {x[0]}<br/>{x[1]}
            </div>
          ))}
        </div>
      </div>
    ) : (
      <div style={{padding:"70px 74px"}}>
        <div style={{fontSize:56,fontWeight:600,letterSpacing:-2,marginBottom:35}}>
          Your website promo starts here.
        </div>
        <div style={{
          height:74,border:"1px solid #ddd",borderRadius:18,padding:"0 24px",
          display:"flex",alignItems:"center",fontSize:20,color:"#444",
        }}>
          Fully customized video editing.
          <span style={{
            marginLeft:"auto",width:38,height:38,borderRadius:10,
            background:"#111",color:"#fff",display:"grid",placeItems:"center",
          }}>↑</span>
        </div>
      </div>
    )}
  </div>
);

const ChatLine = ({
  text,x,y,width,mine=false,delay,
}: {
  text:string;x:number;y:number;width:number;mine?:boolean;delay:number;
}) => {
  const frame = useCurrentFrame();
  const {fps}=useVideoConfig();
  const s=spring({
    frame:Math.max(0,frame-delay),
    fps,
    config:{damping:18,stiffness:150,mass:.7},
  });
  return (
    <div style={{
      position:"absolute",left:x,top:y,width,
      padding:"18px 26px",borderRadius:22,
      background:mine?"#17131c":"#fff",
      color:mine?"#fff":"#17131c",
      boxShadow:"0 16px 42px rgba(0,0,0,.10)",
      fontSize:25,lineHeight:1.3,
      transform:`translateY(${interpolate(s,[0,1],[35,0])}px) scale(${interpolate(s,[0,1],[.96,1])})`,
      opacity:s,
    }}>{text}</div>
  );
};

const Avatar = ({x,y,size=92}:{x:number;y:number;size?:number}) => (
  <div style={{
    position:"absolute",left:x,top:y,width:size,height:size,borderRadius:"50%",
    background:"linear-gradient(135deg,#ffb17a,#b5e6ff)",
    display:"grid",placeItems:"center",
    boxShadow:"0 12px 30px rgba(0,0,0,.12)",
    overflow:"hidden",
  }}>
    <div style={{fontSize:size*.58}}>👩🏻</div>
  </div>
);

const PortfolioGrid = () => (
  <div style={{
    position:"absolute",left:"50%",top:250,width:1280,
    transform:"translateX(-50%)",
  }}>
    <div style={{
      display:"grid",gridTemplateColumns:"1fr 1fr",gap:22,
    }}>
      <div style={{
        height:260,borderRadius:30,padding:45,
        background:"#c9f2a8",fontSize:46,lineHeight:1.05,
        display:"flex",alignItems:"center",
      }}>Save More<br/>on Trades</div>
      <div style={{
        height:260,borderRadius:30,padding:45,
        background:"linear-gradient(135deg,#c9f0ff,#dfc5ff)",
        fontSize:32,
      }}>Postme</div>
      <div style={{
        height:260,borderRadius:30,
        background:"#11111a",
        color:"#fff",display:"grid",placeItems:"center",
        fontSize:42,
      }}>Meet <span style={{color:"#756bff"}}>TradeZing</span></div>
      <div style={{
        height:260,borderRadius:30,
        background:"#eef1f7",display:"grid",placeItems:"center",
        fontSize:32,
      }}>Product work</div>
    </div>
  </div>
);

const ProfileCard = () => (
  <div style={{
    position:"absolute",left:"50%",top:"53%",transform:"translate(-50%,-50%)",
    width:1050,height:540,borderRadius:28,background:"#fff",
    boxShadow:"0 35px 90px rgba(0,0,0,.45)",padding:"46px 55px",
  }}>
    <div style={{fontSize:34,fontWeight:700,marginBottom:30}}>Overview</div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:40}}>
      <div><div style={{fontSize:26}}>★★★★★ <strong>4.9</strong></div><div style={{color:"#777",marginTop:10}}>323 reviews</div></div>
      <div><strong style={{fontSize:32}}>529</strong><div style={{color:"#777",marginTop:8}}>Total orders</div></div>
      <div><strong style={{fontSize:32}}>7 years</strong><div style={{color:"#777",marginTop:8}}>On Fiverr</div></div>
    </div>
    <div style={{marginTop:60,fontSize:23}}>↻ &nbsp; Clients keep coming back</div>
    <div style={{marginTop:25,fontSize:23}}>◷ &nbsp; Average response time: 1 hour</div>
  </div>
);

export const UIWebsitePromo: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const sec=frame/fps;

  // 0–2: orange opening
  const openingOpacity=interpolate(frame,[0,10,54,60],[0,1,1,0],clamp);
  const squareRotate=interpolate(frame,[0,55],[0,13],clamp);
  const squareScale=interpolate(frame,[0,20,55],[.3,1,1.08],clamp);

  // 1–3.5: typography
  const looking=fade(frame,25,40)*(1-fade(frame,55,68));
  const youAre=fade(frame,55,72)*(1-fade(frame,86,99));
  const rightPlace=fade(frame,82,100)*(1-fade(frame,108,120));

  // 3–8: browser
  const browserIn=out(frame,92,125,130,0);
  const browserScale=out(frame,92,130,.82,1);

  // 6–8: prompt
  const promptFade=fade(frame,174,188)*(1-fade(frame,238,252));

  // 8–12: avatar / I want it
  const avatarIn=out(frame,255,280,90,0);
  const wantIn=fade(frame,278,295)*(1-fade(frame,325,342));

  // 12–14: dark storytelling
  const storyFade=fade(frame,355,370)*(1-fade(frame,410,425));
  const storyScale=interpolate(frame,[355,425],[.96,1.04],clamp);

  // 14–18: second browser + request
  const purpleIn=out(frame,415,450,100,0);
  const requestFade=fade(frame,455,475)*(1-fade(frame,515,530));

  // 17.5–22: dark portfolio conversation
  const portfolioDark=fade(frame,525,545)*(1-fade(frame,650,665));
  const portfolioCards=fade(frame,565,600);

  // 21–24: purple browser
  const portfolioBrowser=out(frame,635,670,90,0);

  // 23.5–25.5 CTA
  const cta=fade(frame,705,720)*(1-fade(frame,758,775));

  // 25–29 profile
  const darkProfile=fade(frame,750,765);
  const spinner=interpolate(frame,[765,790],[0,360],clamp);
  const profileIn=out(frame,780,825,120,0);

  // 29–32 statement
  const helping=fade(frame,875,890)*(1-fade(frame,930,945));
  const connect=fade(frame,925,945)*(1-fade(frame,990,1005));

  // 32.5–36 outro
  const outro=fade(frame,980,1000);
  const sigY=out(frame,1000,1035,40,0);

  return (
    <AbsoluteFill style={{background:"#fff",overflow:"hidden"}}>

      {openingOpacity>0 && (
        <AbsoluteFill style={{opacity:openingOpacity}}>
          <Glow warm/>
          <div style={{
            position:"absolute",left:"50%",top:"51%",
            width:95,height:95,borderRadius:5,
            background:"linear-gradient(135deg,#ffbc4e,#ff813c)",
            boxShadow:"0 0 90px rgba(255,153,62,.55)",
            transform:`translate(-50%,-50%) rotate(${squareRotate}deg) scale(${squareScale})`,
          }}/>
        </AbsoluteFill>
      )}

      {looking>0 && (
        <AbsoluteFill style={{opacity:looking}}>
          <Glow warm/>
          <div style={{
            position:"absolute",left:"50%",top:"53%",transform:"translate(-50%,-50%)",
            fontSize:58,fontWeight:500,letterSpacing:-2,textAlign:"center",
          }}>Looking for a<br/>Website Promo?</div>
        </AbsoluteFill>
      )}

      {youAre>0 && (
        <AbsoluteFill style={{opacity:youAre}}>
          <Glow/>
          <div style={{
            position:"absolute",left:"50%",top:"55%",transform:"translate(-50%,-50%)",
            fontSize:66,fontWeight:500,letterSpacing:-3,
          }}>You are</div>
        </AbsoluteFill>
      )}

      {rightPlace>0 && (
        <AbsoluteFill style={{opacity:rightPlace}}>
          <Glow/>
          <div style={{
            position:"absolute",left:"50%",top:"55%",transform:"translate(-50%,-50%)",
            fontSize:55,fontWeight:500,letterSpacing:-2,
          }}>You are in the right place</div>
        </AbsoluteFill>
      )}

      {sec>=3 && sec<8.7 && (
        <AbsoluteFill style={{opacity:Math.min(1,fade(frame,92,110))}}>
          <Glow/>
          <Browser y={browserIn} scale={browserScale}/>
          {promptFade>0 && (
            <div style={{
              position:"absolute",left:"50%",top:"66%",transform:"translateX(-50%)",
              width:900,textAlign:"center",fontSize:34,opacity:promptFade,
              color:"#222",
            }}>Fully customized video editing.</div>
          )}
        </AbsoluteFill>
      )}

      {sec>=8.2 && sec<12 && (
        <AbsoluteFill style={{background:"#fff"}}>
          <Glow/>
          <Avatar x={300+avatarIn} y={385} size={125}/>
          {wantIn>0 && (
            <div style={{
              position:"absolute",left:540,top:430,
              fontSize:80,fontWeight:500,letterSpacing:-4,opacity:wantIn,
            }}>I want it</div>
          )}
          <Browser y={35} scale={.88} opacity={fade(frame,315,335)*(1-fade(frame,350,365))}/>
        </AbsoluteFill>
      )}

      {storyFade>0 && (
        <AbsoluteFill style={{opacity:storyFade}}>
          <AbsoluteFill style={{background:"linear-gradient(135deg,#160c21,#080710)"}}/>
          <div style={{
            position:"absolute",left:"50%",top:"50%",
            transform:`translate(-50%,-50%) scale(${storyScale})`,
            color:"#fff",fontSize:68,fontWeight:400,letterSpacing:-3,
            textAlign:"center",
          }}>
            Clear &amp; Creative<br/>Storytelling
          </div>
          <div style={{position:"absolute",right:95,top:70,color:"#fff",fontSize:25}}>✦</div>
        </AbsoluteFill>
      )}

      {sec>=13.8 && sec<18.1 && (
        <AbsoluteFill style={{opacity:Math.min(1,fade(frame,415,435))}}>
          <Glow/>
          <Browser purple y={purpleIn} scale={.94}/>
          {requestFade>0 && (
            <div style={{
              position:"absolute",left:"50%",top:"70%",
              transform:"translateX(-50%)",width:1300,
              fontSize:43,lineHeight:1.15,textAlign:"center",opacity:requestFade,
              color:"#111",
            }}>
              Could you please share some of your amazing portfolio to check?
            </div>
          )}
        </AbsoluteFill>
      )}

      {portfolioDark>0 && (
        <AbsoluteFill style={{opacity:portfolioDark}}>
          <Grid/>
          <Avatar x={300} y={125} size={76}/>
          <div style={{
            position:"absolute",left:400,top:143,color:"#fff",fontSize:42,
          }}>Of course! Here’s my portfolio.</div>
          <div style={{
            position:"absolute",left:"50%",top:180,
            transform:"translateX(-50%)",
            opacity:portfolioCards,
            width:1280,
          }}>
            <PortfolioGrid/>
          </div>
        </AbsoluteFill>
      )}

      {sec>=20.8 && sec<24.5 && (
        <AbsoluteFill style={{opacity:Math.min(1,fade(frame,635,650))}}>
          <Glow/>
          <Browser purple portfolio y={portfolioBrowser} scale={.91}/>
        </AbsoluteFill>
      )}

      {cta>0 && (
        <AbsoluteFill style={{opacity:cta}}>
          <Glow/>
          <div style={{
            position:"absolute",left:"50%",top:"54%",
            transform:"translate(-50%,-50%)",
            fontSize:65,fontWeight:500,letterSpacing:-3,
            whiteSpace:"nowrap",
          }}>
            Want to learn more? Contact <span style={{fontWeight:700}}>“Sandy”</span>
          </div>
          <div style={{
            position:"absolute",left:"50%",top:"68%",transform:"translateX(-50%)",
            width:900,height:3,
            background:"linear-gradient(90deg,transparent,#e6a5ff,transparent)",
          }}/>
        </AbsoluteFill>
      )}

      {sec>=25 && sec<29.8 && (
        <AbsoluteFill style={{opacity:darkProfile}}>
          <Grid/>
          <div style={{
            position:"absolute",left:"50%",top:"50%",
            width:65,height:65,border:"4px solid rgba(255,255,255,.18)",
            borderTopColor:"#fff",borderRadius:"50%",
            transform:`translate(-50%,-50%) rotate(${spinner}deg)`,
          }}/>
          <div style={{
            position:"absolute",left:"50%",top:"50%",
            transform:`translate(-50%,-50%) translateY(${profileIn}px)`,
          }}>
            <ProfileCard/>
          </div>
        </AbsoluteFill>
      )}

      {helping>0 && (
        <AbsoluteFill style={{opacity:helping}}>
          <Glow/>
          <div style={{
            position:"absolute",left:"50%",top:"55%",
            transform:"translate(-50%,-50%)",
            fontSize:65,fontWeight:500,letterSpacing:-3,
          }}>We are helping brands</div>
        </AbsoluteFill>
      )}

      {connect>0 && (
        <AbsoluteFill style={{opacity:connect}}>
          <Glow/>
          <div style={{
            position:"absolute",left:"50%",top:"55%",
            transform:"translate(-50%,-50%)",
            fontSize:65,fontWeight:500,letterSpacing:-3,
          }}>to connect with their audience</div>
        </AbsoluteFill>
      )}

      {outro>0 && (
        <AbsoluteFill style={{opacity:outro}}>
          <Grid/>
          <div style={{
            position:"absolute",left:"50%",top:"58%",
            transform:`translate(-50%,-50%) translateY(${sigY}px)`,
            display:"flex",alignItems:"center",gap:32,color:"#fff",
          }}>
            <div style={{fontFamily:"cursive",fontSize:68}}>Signature</div>
            <div style={{fontSize:68,fontWeight:800,color:"#ff2d2d"}}>9</div>
            <div style={{fontSize:66,fontWeight:800,color:"#21b866"}}>fiverr.</div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
