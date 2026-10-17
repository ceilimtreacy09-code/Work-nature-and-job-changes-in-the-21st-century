(function(){
  /* theme toggle */
  var root=document.documentElement, tbtn=document.getElementById("theme");
  function isDark(){var t=root.getAttribute("data-theme");if(t)return t==="dark";return window.matchMedia("(prefers-color-scheme: dark)").matches}
  function label(){tbtn.textContent=isDark()?"Light mode":"Dark mode"}
  tbtn.addEventListener("click",function(){root.setAttribute("data-theme",isDark()?"light":"dark");label()});
  label();


  /* tabs helper */
  function makeTabs(container,items,render,labelKey){
    var btns=[];
    items.forEach(function(it,idx){
      var b=document.createElement("button");
      b.type="button";b.setAttribute("role","tab");b.textContent=it[labelKey];
      b.className=container.id==="tabs"?"tab":"sector";
      b.addEventListener("click",function(){select(idx)});
      b.addEventListener("keydown",function(e){
        var n=null;
        if(e.key==="ArrowRight"||e.key==="ArrowDown")n=(idx+1)%items.length;
        if(e.key==="ArrowLeft"||e.key==="ArrowUp")n=(idx-1+items.length)%items.length;
        if(n!==null){e.preventDefault();select(n);btns[n].focus()}
      });
      container.appendChild(b);btns.push(b);
    });
    function select(n){
      btns.forEach(function(b,k){b.setAttribute("aria-selected",String(k===n));b.tabIndex=k===n?0:-1});
      render(items[n]);
    }
    select(0);
  }

  var forces=[
    {n:"Automation",
     t:"Machines took over repetitive physical work first. Software and robots now take over repetitive thinking tasks too: data entry, basic scheduling, till work. Jobs rarely vanish overnight. The tasks inside them disappear and the job changes shape.",
     l:"Self-checkouts in supermarkets, online forms replacing counter service."},
    {n:"Remote and hybrid",
     t:"Covid-19 proved that a lot of office work can be done from anywhere. Hybrid is now common for desk jobs, and Irish law lets employees request remote working. Where you live and where you work no longer have to match.",
     l:"Co-working hubs in smaller towns, and a lighter commute on some days of the week."},
    {n:"Gig and flexible work",
     t:"Apps match workers to short jobs. That brings freedom and no boss over your shoulder, but also no guaranteed hours, and less built-in sick pay or pension. The risk moves from the business to the worker.",
     l:"Delivery riders and drivers on apps, and contract workers paid per job or per shift."},
    {n:"Globalisation",
     t:"Ireland's economy is closely tied to multinational firms. A decision made in another country can create hundreds of local jobs or remove them. Careers depend on markets you cannot see from your own street.",
     l:"Dublin's tech, finance and pharma employers draw workers from Wicklow, Kildare and beyond."},
    {n:"Green transition",
     t:"Climate targets change what work is needed: retrofitting homes, heat pumps, solar panels, EV charging, energy management. Some old skills fade while new technical ones are in demand.",
     l:"Growing demand for electricians, plumbers and building-energy skills."},
    {n:"AI tools",
     t:"AI tools can now draft, summarise, translate, code and design. Entry-level work is hit first because that is where routine tasks sit. People who can direct these tools and check the output gain ground. People who only do what the tool does lose it.",
     l:"Office and customer-service roles change first. Hands-on trades and care work are less exposed for now."}
  ];
  var tp=document.getElementById("tabpanel");
  makeTabs(document.getElementById("tabs"),forces,function(f){
    tp.innerHTML="";
    var h=document.createElement("h3");h.textContent=f.n;
    var p=document.createElement("p");p.textContent=f.t;
    var l=document.createElement("p");l.className="local";
    l.innerHTML="<b>Local sign:</b> ";l.appendChild(document.createTextNode(f.l));
    tp.appendChild(h);tp.appendChild(p);tp.appendChild(l);
  },"n");

  var sectors=[
    {n:"Retail",
     a:"Counters, till operators, small local shops, fixed shop-floor hours.",
     b:"Self-checkouts, click-and-collect, online competition, flexible rosters, and outside contractors handling shelf stocking and displays.",
     c:"Fewer till roles, more work in stock, data and solving customer problems. Comfort with technology becomes a basic requirement."},
    {n:"Hospitality and tourism",
     a:"Seasonal, informal hiring, often through who you knew.",
     b:"Strong tourism demand on the east coast, recurring staff shortages, online bookings and public reviews as part of the job.",
     c:"Multi-skilled staff, language skills and customer experience matter more. Clear career paths will decide who stays."},
    {n:"Trades and construction",
     a:"Apprenticeships mainly in traditional crafts, work centred on new builds.",
     b:"Housing demand, retrofitting, heat pumps, solar and EV charging. Digital tools on site. Apprenticeships now cover more than the traditional crafts.",
     c:"Green and energy skills in demand. Tradespeople who add digital skills will have the most options."},
    {n:"Office, tech and services",
     a:"A fixed nine-to-five desk job, with a long daily commute into Dublin.",
     b:"Hybrid working, many multinational employers in Dublin, DART and bus commuters, and collaboration tools doing the job of the meeting room.",
     c:"AI tools reshape entry-level tasks. People who can work with them and explain their results will stand out."},
    {n:"Farming and food",
     a:"Family labour, local markets, little data.",
     b:"Precision technology, tighter margins, diversification into farm shops and agri-tourism.",
     c:"Sustainability rules and data skills shape who can make a living from the land."},
    {n:"Public service and defence",
     a:"Stable, pensionable, hierarchical, paper-based.",
     b:"Digital services, recruitment and retention challenges, and technical and cyber roles joining traditional ones.",
     c:"Security and technology skills sit alongside discipline and physical fitness in demand."}
  ];
  var sp=document.getElementById("sectorpanel");
  makeTabs(document.getElementById("sectors"),sectors,function(s){
    sp.innerHTML="";
    var h=document.createElement("h3");h.textContent=s.n;
    var dl=document.createElement("dl");
    [["Then",s.a],["Now",s.b],["Next",s.c]].forEach(function(r){
      var dt=document.createElement("dt");dt.textContent=r[0];
      var dd=document.createElement("dd");dd.textContent=r[1];
      dl.appendChild(dt);dl.appendChild(dd);
    });
    sp.appendChild(h);sp.appendChild(dl);
  },"n");

  /* stances */
  var stances=[
    {q:"A job you do for pay should not be your main identity.",
     pro:"Jobs end. Companies close, roles get automated, people get let go. An identity built on values, skills and relationships survives a bad year at work.",
     con:"Work takes up a huge share of your waking life. Pretending it is separate from who you are ignores how much it shapes your habits, friends and pride."},
    {q:"Remote work is good for local communities.",
     pro:"People who work from home spend money in local shops and cafes, and stay in the area instead of moving to the city.",
     con:"Remote workers can be isolated and tied to employers elsewhere. Local businesses that relied on commuter footfall may lose out, and not every job can be remote."},
    {q:"AI will make entry-level jobs harder to get.",
     pro:"Entry-level work is full of routine tasks, which are exactly what AI tools do well. If employers need fewer beginners, the first rung of the ladder gets thinner.",
     con:"New tools also create new jobs, and employers still need people who can learn on the job. The beginners who learn to use AI well may be hired ahead of those who don't."}
  ];
  var host=document.getElementById("stances");
  stances.forEach(function(s){
    var d=document.createElement("div");d.className="stance";
    var q=document.createElement("p");q.className="q";q.textContent=s.q;
    var c=document.createElement("div");c.className="choices";
    var r=document.createElement("div");r.className="reply";r.setAttribute("aria-live","polite");
    var btns=[];
    ["Agree","Not sure","Disagree"].forEach(function(lab){
      var b=document.createElement("button");b.type="button";b.className="choice";b.textContent=lab;b.setAttribute("aria-pressed","false");
      b.addEventListener("click",function(){
        btns.forEach(function(x){x.setAttribute("aria-pressed","false")});
        b.setAttribute("aria-pressed","true");
        r.innerHTML="";
        function line(head,txt){var p=document.createElement("p");p.style.margin="0 0 .6rem";var bb=document.createElement("b");bb.textContent=head+" ";p.appendChild(bb);p.appendChild(document.createTextNode(txt));r.appendChild(p)}
        if(lab==="Agree")line("The best case against:",s.con);
        else if(lab==="Disagree")line("The best case for:",s.pro);
        else{line("The case for:",s.pro);line("The case against:",s.con)}
      });
      c.appendChild(b);btns.push(b);
    });
    d.appendChild(q);d.appendChild(c);d.appendChild(r);host.appendChild(d);
  });
})();
