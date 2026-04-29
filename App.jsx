import { useState, useMemo } from "react";

const VEHICLES = [
  { id:"v2424", prefix:"2424", type:"15 Lugares", category:"Van",       icon:"🚐", color:"#06B6D4" },
  { id:"v2584", prefix:"2584", type:"15 Lugares", category:"Van",       icon:"🚐", color:"#06B6D4" },
  { id:"v2561", prefix:"2561", type:"15 Lugares", category:"Van",       icon:"🚐", color:"#06B6D4" },
  { id:"v2614", prefix:"2614", type:"15 Lugares", category:"Van",       icon:"🚐", color:"#06B6D4" },
  { id:"v2622", prefix:"2622", type:"15 Lugares", category:"Van",       icon:"🚐", color:"#06B6D4" },
  { id:"v2652", prefix:"2652", type:"15 Lugares", category:"Van",       icon:"🚐", color:"#06B6D4" },
  { id:"v2613", prefix:"2613", type:"15 Lugares", category:"Van",       icon:"🚐", color:"#06B6D4" },
  { id:"v2442", prefix:"2442", type:"18 Lugares", category:"Van",       icon:"🚐", color:"#8B5CF6" },
  { id:"v2492", prefix:"2492", type:"18 Lugares", category:"Van",       icon:"🚐", color:"#8B5CF6" },
  { id:"v2574", prefix:"2574", type:"18 Lugares", category:"Van",       icon:"🚐", color:"#8B5CF6" },
  { id:"v2571", prefix:"2571", type:"18 Lugares", category:"Van",       icon:"🚐", color:"#8B5CF6" },
  { id:"v2642", prefix:"2642", type:"18 Lugares", category:"Van",       icon:"🚐", color:"#8B5CF6" },
  { id:"v2662", prefix:"2662", type:"18 Lugares", category:"Van",       icon:"🚐", color:"#8B5CF6" },
  { id:"v2541", prefix:"2541", type:"Micro",      category:"Micro",     icon:"🚌", color:"#10B981" },
  { id:"v2551", prefix:"2551", type:"Micro",      category:"Micro",     icon:"🚌", color:"#10B981" },
  { id:"v2581", prefix:"2581", type:"Micro",      category:"Micro",     icon:"🚌", color:"#10B981" },
  { id:"v2632", prefix:"2632", type:"Micro",      category:"Micro",     icon:"🚌", color:"#10B981" },
  { id:"v2431", prefix:"2431", type:"Micro WC",   category:"Micro WC",  icon:"🚌", color:"#F59E0B" },
  { id:"v2623", prefix:"2623", type:"Micro WC",   category:"Micro WC",  icon:"🚌", color:"#F59E0B" },
  { id:"v1039", prefix:"1039", type:"Executivo",  category:"Executivo", icon:"🚌", color:"#F97316" },
  { id:"v1471", prefix:"1471", type:"Executivo",  category:"Executivo", icon:"🚌", color:"#F97316" },
  { id:"v2076", prefix:"2076", type:"Executivo",  category:"Executivo", icon:"🚌", color:"#F97316" },
  { id:"v1513", prefix:"1513", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v1925", prefix:"1925", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v1958", prefix:"1958", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v1992", prefix:"1992", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v2441", prefix:"2441", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v2591", prefix:"2591", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v2522", prefix:"2522", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v2531", prefix:"2531", type:"Semi Leito", category:"Semi Leito",icon:"🚌", color:"#EC4899" },
  { id:"v2501", prefix:"2501", type:"DD 64",      category:"DD",        icon:"🚌", color:"#EF4444" },
  { id:"v1647", prefix:"1647", type:"DD 58",      category:"DD",        icon:"🚌", color:"#EF4444" },
  { id:"v2512", prefix:"2512", type:"DD 58",      category:"DD",        icon:"🚌", color:"#EF4444" },
];

const PAYMENT_OPTS    = ["PIX","Cartão de Crédito","Cartão de Débito","Boleto","Dinheiro","Transferência"];
const CHECKLIST_ITEMS = ["Lançado Fretatech","ARTESP/ANTT","Nota Fiscal","Pasta no Ônibus","Pagamento","Roteiro","Motorista Avisado","Autorização"];
const MONTHS          = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const DAYS_SHORT      = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];

const DEMO = [
  { id:"bk1", vehicleId:"v1039", code:"TM-001", client:"João Silva",
    dateOut:"2025-05-03", timeStart:"07:00", originCity:"Limeira - SP",
    dateReturn:"2025-05-05", timeEnd:"20:00", destination:"Aparecida do Norte - SP",
    driver1:"Carlos Souza", driver2:"Marcos Lima", canal:"Anúncio", value:"3500", payment:"PIX", checklist:{} },
  { id:"bk2", vehicleId:"v2424", code:"TM-002", client:"Maria Fernanda",
    dateOut:"2025-05-03", timeStart:"08:00", originCity:"Campinas - SP",
    dateReturn:"2025-05-03", timeEnd:"18:00", destination:"São Paulo - SP",
    driver1:"Paulo Henrique", driver2:"", canal:"Indicação", value:"1200", payment:"Cartão de Crédito", checklist:{"Lançado Fretatech":true,"Pagamento":true} },
  // Mesmo veículo, mesmo dia — Semi Leito 1513: viagem 1 sai 08h retorna 14h, viagem 2 sai 16h (livre após 15h30)
  { id:"bk3", vehicleId:"v1513", code:"TM-003", client:"Empresa ABC Ltda",
    dateOut:"2025-05-08", timeStart:"08:00", originCity:"Limeira - SP",
    dateReturn:"2025-05-08", timeEnd:"14:00", destination:"Campinas - SP",
    driver1:"André Costa", driver2:"", canal:"Orgânico", value:"2200", payment:"PIX", checklist:{"Lançado Fretatech":true,"Pagamento":true} },
  { id:"bk4", vehicleId:"v1513", code:"TM-004", client:"Grupo Escolar Limeira",
    dateOut:"2025-05-08", timeStart:"16:00", originCity:"Limeira - SP",
    dateReturn:"2025-05-08", timeEnd:"21:00", destination:"Hortolândia - SP",
    driver1:"Roberto Dias", driver2:"", canal:"Anúncio", value:"1800", payment:"PIX", checklist:{} },
  { id:"bk5", vehicleId:"v2501", code:"TM-005", client:"Paróquia São José",
    dateOut:"2025-05-15", timeStart:"05:30", originCity:"Americana - SP",
    dateReturn:"2025-05-17", timeEnd:"21:00", destination:"Aparecida do Norte - SP",
    driver1:"Fábio Alves", driver2:"Diego Santos", canal:"Anúncio", value:"7200", payment:"PIX", checklist:{} },
  { id:"bk6", vehicleId:"v1513", code:"TM-006", client:"Igreja Renovação",
    dateOut:"2025-05-29", timeStart:"06:00", originCity:"Limeira - SP",
    dateReturn:"2025-06-01", timeEnd:"22:00", destination:"Campos do Jordão - SP",
    driver1:"André Costa", driver2:"Roberto Dias", canal:"Anúncio", value:"5800", payment:"Transferência", checklist:{"Lançado Fretatech":true,"ARTESP/ANTT":true} },
];

// ── utils ─────────────────────────────────────────────────────────────────────
function getDays(y,m){ return new Date(y,m+1,0).getDate(); }
function getFirst(y,m){ return new Date(y,m,1).getDay(); }
function isoDate(y,m,d){ return `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`; }
function todayStr(){ const t=new Date(); return isoDate(t.getFullYear(),t.getMonth(),t.getDate()); }
function fmtDate(d){ return new Date(d+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"}); }
function fmtDateShort(d){ return new Date(d+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"short"}); }
function fmtCurrency(v){ return Number(v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}); }
function getVehicle(id){ return VEHICLES.find(v=>v.id===id); }

// Converte "HH:MM" em minutos desde meia-noite
function timeToMin(t){ if(!t) return 0; const [h,m]=t.split(":").map(Number); return h*60+m; }

// Adiciona minutos a "HH:MM", retorna "HH:MM"
function addMinutes(t, mins){
  const total = timeToMin(t) + mins;
  const h = Math.floor(total/60)%24;
  const m = total%60;
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`;
}

// Bookings que cobrem uma data (saída <= date <= retorno)
function bookingsOnDate(dateStr, bookings){
  return bookings.filter(b => dateStr >= b.dateOut && dateStr <= b.dateReturn);
}

// Verifica se um veículo tem conflito num período proposto (excluindo editId)
function hasConflict(vehicleId, dateOut, timeStart, dateReturn, timeEnd, bookings, excludeId=null){
  const candidates = bookings.filter(b => b.vehicleId===vehicleId && b.id!==excludeId);
  for(const b of candidates){
    // Verifica sobreposição de datas
    if(dateOut > b.dateReturn || dateReturn < b.dateOut) continue;
    // Mesmo dia: verifica buffer de 1h30
    if(dateOut === b.dateReturn && dateOut === b.dateOut){
      // Mesma data única — checa horários com buffer
      const existEnd   = timeToMin(b.timeEnd);
      const newStart   = timeToMin(timeStart);
      const newEnd     = timeToMin(timeEnd);
      const existStart = timeToMin(b.timeStart);
      // Nova começa antes do buffer após fim da existente?
      if(newStart < existEnd + 90 && newEnd > existStart) return b;
    } else if(dateOut > b.dateOut || dateReturn < b.dateReturn){
      // Datas diferentes mas sobrepostas — conflito total
      return b;
    } else {
      return b;
    }
  }
  return null;
}

// Status do veículo numa data: null | "saida" | "viagem" | "retorno"
// Para múltiplas viagens no mesmo dia, retorna o status mais relevante
// Se há viagem nova após buffer de outra, mostra "saida"
function getVehicleStatus(vehicleId, dateStr, bookings){
  const bks = bookings
    .filter(b => b.vehicleId===vehicleId && dateStr>=b.dateOut && dateStr<=b.dateReturn)
    .sort((a,b)=>timeToMin(a.timeStart)-timeToMin(b.timeStart));

  if(bks.length===0) return null;

  // Múltiplas viagens no mesmo dia
  if(bks.length > 1){
    // Pegar a última viagem que começou (mais recente saída)
    const last = bks[bks.length-1];
    if(last.dateOut===dateStr) return "saida";
    if(last.dateReturn===dateStr) return "retorno";
    return "viagem";
  }

  const b = bks[0];
  if(b.dateOut===dateStr && b.dateReturn===dateStr) return "saida";
  if(b.dateOut===dateStr) return "saida";
  if(b.dateReturn===dateStr) return "retorno";
  return "viagem";
}

const STATUS = {
  saida:   { bg:"#0b1a0d", border:"#22c55e44", dot:"#22c55e", label:"Saída",     icon:"🟢" },
  viagem:  { bg:"#140f08", border:"#F9731644", dot:"#F97316", label:"Em Viagem", icon:"🟠" },
  retorno: { bg:"#1a1508", border:"#facc1544", dot:"#facc15", label:"Retorno",   icon:"🟡" },
};

const emptyForm = {
  vehicleId:"", code:"", client:"",
  dateOut:todayStr(), timeStart:"08:00", originCity:"Limeira - SP",
  dateReturn:todayStr(), timeEnd:"18:00", destination:"",
  driver1:"", driver2:"", canal:"Orgânico", value:"", payment:"PIX", checklist:{}
};

export default function App() {
  const [view, setView]         = useState("agenda");
  const [month, setMonth]       = useState(4);
  const [year, setYear]         = useState(2025);
  const [selected, setSelected] = useState("2025-05-08");
  const [bookings, setBookings] = useState(DEMO);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId]     = useState(null);
  const [form, setForm]         = useState(emptyForm);
  const [conflictWarning, setConflictWarning] = useState(null);
  const [expandedBk, setExpandedBk] = useState(null);
  const [filterCanal, setFilterCanal]     = useState("Todos");
  const [filterVehicle, setFilterVehicle] = useState("Todos");
  const [filterDate, setFilterDate]       = useState("");
  // Relatório por período
  const [reportFrom, setReportFrom] = useState(`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,"0")}-01`);
  const [reportTo, setReportTo]     = useState(todayStr());

  const days=getDays(year,month), firstDay=getFirst(year,month);
  const categories=[...new Set(VEHICLES.map(v=>v.category))];
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  function openNew(date=selected){ setForm({...emptyForm,dateOut:date,dateReturn:date}); setEditId(null); setConflictWarning(null); setShowForm(true); }
  function openEdit(bk){ setForm({...bk}); setEditId(bk.id); setConflictWarning(null); setShowForm(true); }

  function save(){
    if(!form.vehicleId||!form.client||!form.dateOut) return;
    const dateReturn = form.dateReturn>=form.dateOut ? form.dateReturn : form.dateOut;
    const entry = {...form, dateReturn};
    // Check conflict
    const conflict = hasConflict(entry.vehicleId, entry.dateOut, entry.timeStart, entry.dateReturn, entry.timeEnd, bookings, editId);
    if(conflict){
      const v=getVehicle(conflict.vehicleId);
      setConflictWarning(`Conflito com viagem #${conflict.code} (${v?.prefix}) — ${fmtDate(conflict.dateOut)} ${conflict.timeStart} → ${fmtDate(conflict.dateReturn)} ${conflict.timeEnd}. Verifique o intervalo de 1h30 entre viagens.`);
      return;
    }
    if(editId) setBookings(bs=>bs.map(b=>b.id===editId?{...b,...entry}:b));
    else       setBookings(bs=>[...bs,{id:"bk"+Date.now(),...entry}]);
    setShowForm(false);
    setConflictWarning(null);
  }

  function deleteBk(id){ setBookings(bs=>bs.filter(b=>b.id!==id)); }
  function toggleCheck(bkId,item){ setBookings(bs=>bs.map(b=>b.id!==bkId?b:{...b,checklist:{...b.checklist,[item]:!b.checklist[item]}})); }

  const filteredBookings=useMemo(()=>bookings.filter(b=>{
    if(filterCanal!=="Todos"&&b.canal!==filterCanal) return false;
    if(filterVehicle!=="Todos"&&b.vehicleId!==filterVehicle) return false;
    if(filterDate&&!(filterDate>=b.dateOut&&filterDate<=b.dateReturn)) return false;
    return true;
  }).sort((a,b)=>a.dateOut.localeCompare(b.dateOut)),[bookings,filterCanal,filterVehicle,filterDate]);

  // Relatório por período
  const reportBookings=useMemo(()=>{
    return bookings.filter(b=>{
      if(b.canal!=="Anúncio") return false;
      return b.dateOut>=reportFrom && b.dateOut<=reportTo;
    }).sort((a,b)=>a.dateOut.localeCompare(b.dateOut));
  },[bookings,reportFrom,reportTo]);
  const reportTotal=reportBookings.reduce((s,b)=>s+Number(b.value||0),0);

  function exportCSV(){
    const h="Código,Cliente,Saída,Origem,Retorno,Destino,Veículo,Valor,Pagamento,Motorista 1,Motorista 2,Canal";
    const rows=reportBookings.map(b=>{
      const v=getVehicle(b.vehicleId);
      return[b.code,b.client,fmtDate(b.dateOut),b.originCity,fmtDate(b.dateReturn),b.destination,`${v?.category} ${v?.prefix}`,b.value,b.payment,b.driver1,b.driver2,b.canal].join(",");
    });
    const blob=new Blob([h+"\n"+rows.join("\n")],{type:"text/csv"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`leads-anuncio-${reportFrom}-a-${reportTo}.csv`; a.click();
  }

  const selBks = bookingsOnDate(selected, bookings).sort((a,b)=>timeToMin(a.timeStart)-timeToMin(b.timeStart));

  // ── design tokens
  const C={bg:"#080808",surf:"#0f0f0f",surf2:"#141414",surf3:"#1a1a1a",border:"#1e1e1e",border2:"#262626",text:"#f0f0f0",muted:"#4a4a4a",muted2:"#666",accent:"#F97316"};
  const I={width:"100%",background:C.surf3,border:`1px solid ${C.border2}`,borderRadius:6,padding:"8px 10px",color:C.text,fontSize:12,boxSizing:"border-box",outline:"none"};
  const SEL={...I,cursor:"pointer"};
  const LBL={fontSize:10,color:C.muted2,fontWeight:700,marginBottom:3,display:"block",textTransform:"uppercase",letterSpacing:"0.6px"};
  const BTN=(col=C.accent,sm=false)=>({background:col,color:"#fff",border:"none",borderRadius:6,padding:sm?"4px 10px":"7px 14px",fontSize:sm?10:12,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"});
  const GHOST=(sm=false)=>({background:"transparent",color:C.muted2,border:`1px solid ${C.border2}`,borderRadius:6,padding:sm?"4px 8px":"6px 12px",fontSize:sm?10:12,cursor:"pointer"});

  const NAV=[
    {id:"agenda",icon:"📅",label:"Agenda"},
    {id:"frota",icon:"🚌",label:"Frota"},
    {id:"filtros",icon:"🔍",label:"Filtros"},
    {id:"relatorio",icon:"📊",label:"Relatório"},
  ];

  // ── Booking card (reutilizado em mobile e desktop)
  function BookingCard({bk, compact=false}){
    const v=getVehicle(bk.vehicleId);
    const exp=expandedBk===bk.id;
    const checkDone=Object.values(bk.checklist).filter(Boolean).length;
    const st=getVehicleStatus(bk.vehicleId,selected,bookings);
    const S=st?STATUS[st]:STATUS.saida;
    const multi=bk.dateOut!==bk.dateReturn;
    // Para múltiplas viagens no mesmo dia, a "saída nova" é identificada pelo timeStart
    const isNewTripSameDay = selBks.filter(x=>x.vehicleId===bk.vehicleId).length>1 && bk.dateOut===selected;
    const displayStatus = isNewTripSameDay ? STATUS.saida : S;

    return(
      <div style={{marginBottom:8,borderRadius:8,overflow:"hidden",border:`1px solid ${C.border2}`,borderLeft:`3px solid ${v?.color}`}}>
        <div style={{background:C.surf2,padding:compact?"8px 10px":"10px 12px",cursor:"pointer"}} onClick={()=>setExpandedBk(exp?null:bk.id)}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:4}}>
                <span style={{background:v?.color+"22",color:v?.color,border:`1px solid ${v?.color}33`,borderRadius:4,padding:"1px 6px",fontSize:9,fontWeight:700}}>{v?.category} {v?.prefix}</span>
                <span style={{background:displayStatus.bg,color:displayStatus.dot,border:`1px solid ${displayStatus.border}`,borderRadius:4,padding:"1px 6px",fontSize:9,fontWeight:700}}>{displayStatus.icon} {displayStatus.label}</span>
                {bk.canal==="Anúncio"&&<span style={{background:"#facc1515",color:"#facc15",border:"1px solid #facc1533",borderRadius:4,padding:"1px 6px",fontSize:9,fontWeight:700}}>📢 Anúncio</span>}
                <span style={{fontSize:9,color:C.muted}}>#{bk.code}</span>
              </div>
              <div style={{fontWeight:700,fontSize:compact?12:13,marginBottom:3,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{bk.client}</div>
              <div style={{fontSize:11,color:C.muted2,lineHeight:1.7}}>
                <div>📍 {bk.originCity} → {bk.destination}</div>
                {multi?(
                  <div>🟢 {fmtDateShort(bk.dateOut)} {bk.timeStart} &nbsp;·&nbsp; 🟡 {fmtDateShort(bk.dateReturn)} {bk.timeEnd}</div>
                ):(
                  <div>🕐 {bk.timeStart} → {bk.timeEnd} <span style={{color:C.muted,fontSize:10}}>(livre após {addMinutes(bk.timeEnd,90)})</span></div>
                )}
                <div>💰 {fmtCurrency(bk.value)} · {bk.payment} &nbsp;·&nbsp; 🚗 {bk.driver1}{bk.driver2?" / "+bk.driver2:""}</div>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end",marginLeft:8,flexShrink:0}}>
              <div style={{fontSize:10,color:checkDone===CHECKLIST_ITEMS.length?"#22c55e":C.muted2,fontWeight:700}}>✅ {checkDone}/{CHECKLIST_ITEMS.length}</div>
              <div style={{display:"flex",gap:4}}>
                <button onClick={e=>{e.stopPropagation();openEdit(bk);}} style={GHOST(true)}>✏️</button>
                <button onClick={e=>{e.stopPropagation();deleteBk(bk.id);}} style={{...BTN("#7f1d1d",true)}}>🗑</button>
              </div>
            </div>
          </div>
        </div>
        {exp&&(
          <div style={{background:"#0c0c0c",padding:"10px 12px",borderTop:`1px solid ${C.border}`}}>
            <div style={{fontSize:10,fontWeight:700,color:C.muted,marginBottom:7,textTransform:"uppercase",letterSpacing:"0.5px"}}>Checklist</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
              {CHECKLIST_ITEMS.map(item=>{
                const done=!!bk.checklist[item];
                return(
                  <div key={item} onClick={()=>toggleCheck(bk.id,item)} style={{display:"flex",alignItems:"center",gap:7,background:done?"#0b1a0d":"#161616",border:`1px solid ${done?"#1e3a22":C.border}`,borderRadius:6,padding:"6px 8px",cursor:"pointer"}}>
                    <div style={{width:14,height:14,borderRadius:3,background:done?"#22c55e":"#1e1e1e",border:`1.5px solid ${done?"#22c55e":"#2a2a2a"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      {done&&<span style={{fontSize:9,color:"#fff"}}>✓</span>}
                    </div>
                    <span style={{fontSize:10,fontWeight:600,color:done?"#4ade80":C.muted2}}>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── Form Modal
  function FormModal(){
    return(
      <div style={{position:"fixed",inset:0,background:"#000000cc",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={e=>{if(e.target===e.currentTarget){setShowForm(false);setConflictWarning(null);}}}>
        <div style={{background:"#111",border:`1px solid ${C.border2}`,borderRadius:12,padding:"20px",width:"100%",maxWidth:640,maxHeight:"90vh",overflowY:"auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div style={{fontWeight:800,fontSize:15}}>{editId?"Editar Viagem":"Nova Viagem"}</div>
            <button style={GHOST(true)} onClick={()=>{setShowForm(false);setConflictWarning(null);}}>✕</button>
          </div>
          {conflictWarning&&(
            <div style={{background:"#2a0a0a",border:"1px solid #ef444455",borderRadius:8,padding:"10px 12px",marginBottom:12,fontSize:11,color:"#fca5a5"}}>⚠️ {conflictWarning}</div>
          )}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div style={{gridColumn:"1/-1"}}><label style={LBL}>Veículo *</label>
              <select style={SEL} value={form.vehicleId} onChange={e=>setForm(f=>({...f,vehicleId:e.target.value}))}>
                <option value="">Selecione um veículo...</option>
                {categories.map(cat=>(
                  <optgroup key={cat} label={cat}>
                    {VEHICLES.filter(v=>v.category===cat).map(v=>(
                      <option key={v.id} value={v.id}>{v.category} — Prefixo {v.prefix}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div><label style={LBL}>Código da Viagem</label><input style={I} value={form.code} onChange={e=>setForm(f=>({...f,code:e.target.value}))} placeholder="Ex: TM-001"/></div>
            <div><label style={LBL}>Canal *</label>
              <select style={SEL} value={form.canal} onChange={e=>setForm(f=>({...f,canal:e.target.value}))}>
                <option>Orgânico</option><option>Anúncio</option><option>Indicação</option>
              </select>
            </div>
            <div style={{gridColumn:"1/-1"}}><label style={LBL}>Nome do Cliente *</label><input style={I} value={form.client} onChange={e=>setForm(f=>({...f,client:e.target.value}))} placeholder="Nome completo ou empresa"/></div>
            <div><label style={LBL}>🟢 Cidade de Origem</label><input style={I} value={form.originCity} onChange={e=>setForm(f=>({...f,originCity:e.target.value}))} placeholder="Ex: Limeira - SP"/></div>
            <div><label style={LBL}>🏁 Destino</label><input style={I} value={form.destination} onChange={e=>setForm(f=>({...f,destination:e.target.value}))} placeholder="Ex: Aparecida - SP"/></div>
            <div><label style={LBL}>🟢 Data de Saída</label>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                <input type="date" style={I} value={form.dateOut} onChange={e=>setForm(f=>({...f,dateOut:e.target.value}))}/>
                <input type="time" style={I} value={form.timeStart} onChange={e=>setForm(f=>({...f,timeStart:e.target.value}))}/>
              </div>
            </div>
            <div><label style={LBL}>🟡 Data de Retorno</label>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                <input type="date" style={I} value={form.dateReturn} min={form.dateOut} onChange={e=>setForm(f=>({...f,dateReturn:e.target.value}))}/>
                <input type="time" style={I} value={form.timeEnd} onChange={e=>setForm(f=>({...f,timeEnd:e.target.value}))}/>
              </div>
            </div>
            <div><label style={LBL}>Valor (R$)</label><input type="number" style={I} value={form.value} onChange={e=>setForm(f=>({...f,value:e.target.value}))} placeholder="0,00"/></div>
            <div><label style={LBL}>Pagamento</label>
              <select style={SEL} value={form.payment} onChange={e=>setForm(f=>({...f,payment:e.target.value}))}>
                {PAYMENT_OPTS.map(p=><option key={p}>{p}</option>)}
              </select>
            </div>
            <div><label style={LBL}>Motorista 1</label><input style={I} value={form.driver1} onChange={e=>setForm(f=>({...f,driver1:e.target.value}))} placeholder="Nome do motorista"/></div>
            <div><label style={LBL}>Motorista 2</label><input style={I} value={form.driver2} onChange={e=>setForm(f=>({...f,driver2:e.target.value}))} placeholder="Opcional"/></div>
            <div style={{gridColumn:"1/-1"}}><label style={LBL}>Checklist</label>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6}}>
                {CHECKLIST_ITEMS.map(item=>{
                  const done=!!form.checklist[item];
                  return(
                    <div key={item} onClick={()=>setForm(f=>({...f,checklist:{...f.checklist,[item]:!f.checklist[item]}}))} style={{display:"flex",alignItems:"center",gap:6,background:done?"#0b1a0d":"#161616",border:`1px solid ${done?"#1e3a22":C.border}`,borderRadius:6,padding:"7px 8px",cursor:"pointer"}}>
                      <div style={{width:14,height:14,borderRadius:3,background:done?"#22c55e":"#1e1e1e",border:`1.5px solid ${done?"#22c55e":"#2a2a2a"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                        {done&&<span style={{fontSize:9,color:"#fff"}}>✓</span>}
                      </div>
                      <span style={{fontSize:10,fontWeight:600,color:done?"#4ade80":C.muted2,lineHeight:1.2}}>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{gridColumn:"1/-1",display:"flex",gap:10,justifyContent:"flex-end",marginTop:4}}>
              <button style={GHOST()} onClick={()=>{setShowForm(false);setConflictWarning(null);}}>Cancelar</button>
              <button style={BTN()} onClick={save}>Salvar Viagem</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return(
    <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",minHeight:"100vh",background:C.bg,color:C.text,display:"flex",flexDirection:"column"}}>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
      <style>{`
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:#222;border-radius:4px}
        @media(max-width:767px){.desktop-only{display:none!important}.mobile-only{display:flex!important}}
        @media(min-width:768px){.mobile-only{display:none!important}}
      `}</style>

      {/* ── TOP BAR */}
      <div style={{background:C.surf,borderBottom:`1px solid ${C.border}`,padding:"0 16px",height:50,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,zIndex:50}}>
        <div style={{display:"flex",alignItems:"center",gap:20}}>
          <div>
            <div style={{fontWeight:800,fontSize:13}}>Painel de Viagens</div>
            <div style={{fontSize:9,color:C.muted}}>Transmega Turismo · <span style={{color:"#2a2a2a"}}>by Viceus</span></div>
          </div>
          {/* Desktop nav */}
          <nav className="desktop-only" style={{display:"flex",gap:2}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setView(n.id)} style={{background:view===n.id?"#1e1e1e":"transparent",color:view===n.id?C.text:C.muted2,border:"none",borderRadius:6,padding:"6px 12px",fontSize:12,fontWeight:view===n.id?700:500,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
                {n.icon} {n.label}
              </button>
            ))}
          </nav>
        </div>
        <button style={BTN()} onClick={()=>openNew()}>+ Nova Viagem</button>
      </div>

      {/* ── MOBILE BOTTOM NAV */}
      <div className="mobile-only" style={{position:"fixed",bottom:0,left:0,right:0,background:C.surf,borderTop:`1px solid ${C.border}`,zIndex:100,display:"none",justifyContent:"space-around",padding:"8px 0 12px"}}>
        {NAV.map(n=>(
          <button key={n.id} onClick={()=>setView(n.id)} style={{background:"none",border:"none",color:view===n.id?C.accent:C.muted,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,fontSize:18,padding:"0 8px"}}>
            <span>{n.icon}</span>
            <span style={{fontSize:9,fontWeight:700,color:view===n.id?C.accent:C.muted2}}>{n.label}</span>
          </button>
        ))}
      </div>

      {/* ── BODY */}
      <div style={{flex:1,overflow:"hidden",display:"flex",paddingBottom:0}}>

        {/* ═════════ AGENDA ═════════ */}
        {view==="agenda" && (
          <>
            {/* DESKTOP */}
            <div className="desktop-only" style={{flex:1,display:"grid",gridTemplateColumns:"1fr 340px",overflow:"hidden"}}>
              {/* Left: calendar */}
              <div style={{display:"flex",flexDirection:"column",overflow:"hidden",borderRight:`1px solid ${C.border}`}}>
                <div style={{padding:"14px 20px 10px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <button onClick={()=>month===0?(setMonth(11),setYear(y=>y-1)):setMonth(m=>m-1)} style={GHOST(true)}>‹</button>
                    <span style={{fontWeight:800,fontSize:15,minWidth:150}}>{MONTHS[month]} {year}</span>
                    <button onClick={()=>month===11?(setMonth(0),setYear(y=>y+1)):setMonth(m=>m+1)} style={GHOST(true)}>›</button>
                    <button onClick={()=>{setMonth(new Date().getMonth());setYear(new Date().getFullYear());setSelected(todayStr());}} style={{...GHOST(true),fontSize:10}}>Hoje</button>
                  </div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    {[...new Set(VEHICLES.map(v=>v.category))].map(cat=>{const v=VEHICLES.find(x=>x.category===cat);return(
                      <div key={cat} style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:7,height:7,borderRadius:"50%",background:v?.color}}/><span style={{fontSize:10,color:C.muted2}}>{cat}</span></div>
                    );})}<div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:7,height:7,borderRadius:2,background:"#facc15"}}/><span style={{fontSize:10,color:C.muted2}}>Retorno</span></div>
                  </div>
                </div>
                <div style={{padding:"10px 20px",flex:1,overflow:"auto"}}>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:4}}>
                    {DAYS_SHORT.map(d=><div key={d} style={{textAlign:"center",fontSize:10,color:C.muted,fontWeight:700}}>{d}</div>)}
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4}}>
                    {Array.from({length:firstDay}).map((_,i)=><div key={"e"+i}/>)}
                    {Array.from({length:days}).map((_,i)=>{
                      const day=i+1,dateStr=isoDate(year,month,day);
                      const bks=bookingsOnDate(dateStr,bookings);
                      const isSel=dateStr===selected,isT=dateStr===todayStr();
                      return(
                        <div key={day} onClick={()=>setSelected(dateStr)} style={{background:isSel?C.accent:isT?"#1a0e06":"#111",border:`1.5px solid ${isSel?C.accent:isT?C.accent+"55":bks.length>0?"#2a2a2a":C.border}`,borderRadius:8,padding:"7px 6px",minHeight:68,cursor:"pointer",position:"relative"}}>
                          <div style={{fontSize:12,fontWeight:700,color:isSel?"#fff":isT?C.accent:C.muted2,marginBottom:4}}>{day}</div>
                          <div style={{display:"flex",flexWrap:"wrap",gap:3}}>
                            {bks.map(b=>{const v=getVehicle(b.vehicleId),isRet=b.dateReturn===dateStr&&b.dateOut!==dateStr;return(
                              <div key={b.id} title={`${v?.prefix} — ${b.client}`} style={{width:7,height:7,borderRadius:isRet?2:"50%",background:isRet?"#facc15":v?.color||"#888"}}/>
                            );})}
                          </div>
                          {bks.length>0&&<div style={{position:"absolute",bottom:4,right:5,fontSize:9,color:isSel?"#ffffff88":C.muted,fontWeight:700}}>{bks.length}</div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* Fleet strip */}
                <div style={{borderTop:`1px solid ${C.border}`,padding:"8px 20px",flexShrink:0}}>
                  <div style={{fontSize:10,fontWeight:700,color:C.muted,marginBottom:6,textTransform:"uppercase",letterSpacing:"0.6px"}}>
                    Disponibilidade — {new Date(selected+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})}
                  </div>
                  <div style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:4}}>
                    {VEHICLES.map(v=>{
                      const st=getVehicleStatus(v.id,selected,bookings);
                      const S=st?STATUS[st]:null;
                      return(
                        <div key={v.id} style={{flexShrink:0,background:S?S.bg:"#0b160d",border:`1px solid ${S?S.border:"#1a2e1d"}`,borderRadius:7,padding:"5px 8px",minWidth:70,textAlign:"center"}}>
                          <div style={{fontSize:11,fontWeight:800,color:S?S.dot:"#4ade80"}}>{v.prefix}</div>
                          <div style={{fontSize:8,color:S?S.dot:"#4ade80",fontWeight:600,marginTop:1,lineHeight:1.2}}>{S?S.icon+" "+S.label:"✅ Livre"}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              {/* Right: day detail */}
              <div style={{display:"flex",flexDirection:"column",overflow:"hidden",background:C.surf}}>
                <div style={{padding:"14px 14px 10px",borderBottom:`1px solid ${C.border}`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div>
                    <div style={{fontWeight:800,fontSize:13}}>{new Date(selected+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}</div>
                    <div style={{fontSize:11,color:C.muted2,marginTop:1}}>{selBks.length} agendamento{selBks.length!==1?"s":""}</div>
                  </div>
                  <button style={BTN(C.accent,true)} onClick={()=>openNew()}>+ Novo</button>
                </div>
                <div style={{flex:1,overflowY:"auto",padding:"10px 12px"}}>
                  {selBks.length===0?(
                    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",color:C.muted,gap:8}}>
                      <div style={{fontSize:36}}>📭</div>
                      <div style={{fontWeight:700,fontSize:13}}>Nenhum agendamento</div>
                    </div>
                  ):selBks.map(bk=><BookingCard key={bk.id} bk={bk} compact/>)}
                </div>
              </div>
            </div>

            {/* MOBILE */}
            <div className="mobile-only" style={{flex:1,flexDirection:"column",overflow:"hidden",display:"none",paddingBottom:60}}>
              <div style={{padding:"12px 14px 8px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <button onClick={()=>month===0?(setMonth(11),setYear(y=>y-1)):setMonth(m=>m-1)} style={GHOST(true)}>‹</button>
                  <span style={{fontWeight:800,fontSize:15}}>{MONTHS[month]} {year}</span>
                  <button onClick={()=>month===11?(setMonth(0),setYear(y=>y+1)):setMonth(m=>m+1)} style={GHOST(true)}>›</button>
                </div>
                <button onClick={()=>{setMonth(new Date().getMonth());setYear(new Date().getFullYear());setSelected(todayStr());}} style={{...GHOST(true),fontSize:10}}>Hoje</button>
              </div>
              <div style={{padding:"8px 12px",overflowY:"auto",flex:1}}>
                <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:3}}>
                  {DAYS_SHORT.map(d=><div key={d} style={{textAlign:"center",fontSize:9,color:C.muted,fontWeight:700}}>{d}</div>)}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:14}}>
                  {Array.from({length:firstDay}).map((_,i)=><div key={"e"+i}/>)}
                  {Array.from({length:days}).map((_,i)=>{
                    const day=i+1,dateStr=isoDate(year,month,day);
                    const bks=bookingsOnDate(dateStr,bookings);
                    const isSel=dateStr===selected,isT=dateStr===todayStr();
                    return(
                      <div key={day} onClick={()=>setSelected(dateStr)} style={{background:isSel?C.accent:isT?"#1a0e06":"#111",border:`1.5px solid ${isSel?C.accent:isT?C.accent+"55":C.border}`,borderRadius:7,padding:"5px 4px",minHeight:46,cursor:"pointer"}}>
                        <div style={{fontSize:10,fontWeight:700,color:isSel?"#fff":isT?C.accent:C.muted2,marginBottom:2}}>{day}</div>
                        <div style={{display:"flex",flexWrap:"wrap",gap:2}}>
                          {bks.slice(0,4).map(b=>{const v=getVehicle(b.vehicleId),isRet=b.dateReturn===dateStr&&b.dateOut!==dateStr;return(
                            <div key={b.id} style={{width:5,height:5,borderRadius:isRet?1:"50%",background:isRet?"#facc15":v?.color||"#888"}}/>
                          );})}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* Mobile fleet strip */}
                <div style={{marginBottom:12}}>
                  <div style={{fontSize:10,fontWeight:700,color:C.muted,marginBottom:6,textTransform:"uppercase",letterSpacing:"0.5px"}}>Disponibilidade — {new Date(selected+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"short"})}</div>
                  <div style={{display:"flex",gap:5,overflowX:"auto",paddingBottom:4}}>
                    {VEHICLES.map(v=>{
                      const st=getVehicleStatus(v.id,selected,bookings);
                      const S=st?STATUS[st]:null;
                      return(
                        <div key={v.id} style={{flexShrink:0,background:S?S.bg:"#0b160d",border:`1px solid ${S?S.border:"#1a2e1d"}`,borderRadius:7,padding:"5px 8px",minWidth:66,textAlign:"center"}}>
                          <div style={{fontSize:10,fontWeight:800,color:S?S.dot:"#4ade80"}}>{v.prefix}</div>
                          <div style={{fontSize:8,color:S?S.dot:"#4ade80",fontWeight:600,marginTop:1}}>{S?S.icon+" "+S.label:"✅ Livre"}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
                  <div style={{fontWeight:700,fontSize:13}}>{new Date(selected+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"short",day:"numeric",month:"short"})}</div>
                  <button style={BTN(C.accent,true)} onClick={()=>openNew()}>+ Novo</button>
                </div>
                {selBks.length===0?(
                  <div style={{textAlign:"center",color:C.muted,padding:"24px 0"}}>
                    <div style={{fontSize:28}}>📭</div>
                    <div style={{fontWeight:700,marginTop:6,fontSize:12}}>Nenhum agendamento</div>
                  </div>
                ):selBks.map(bk=><BookingCard key={bk.id} bk={bk} compact/>)}
              </div>
            </div>
          </>
        )}

        {/* ═════════ FROTA ═════════ */}
        {view==="frota" && (
          <div style={{flex:1,overflow:"auto",padding:"16px",paddingBottom:70}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10,marginBottom:16}}>
              <div>
                <div style={{fontWeight:800,fontSize:16}}>Frota Transmega</div>
                <div style={{fontSize:11,color:C.muted2}}>{VEHICLES.length} veículos · {bookings.length} viagens</div>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {[
                  {label:"Viagens",value:bookings.length,icon:"🗓"},
                  {label:"Faturamento",value:fmtCurrency(bookings.reduce((s,b)=>s+Number(b.value||0),0)),icon:"💰"},
                  {label:"Via Anúncio",value:bookings.filter(b=>b.canal==="Anúncio").length,icon:"📢"},
                ].map(s=>(
                  <div key={s.label} style={{background:C.surf,border:`1px solid ${C.border}`,borderRadius:8,padding:"8px 12px",textAlign:"center"}}>
                    <div style={{fontSize:16}}>{s.icon}</div>
                    <div style={{fontWeight:800,fontSize:14}}>{s.value}</div>
                    <div style={{fontSize:9,color:C.muted2}}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {categories.map(cat=>{
              const vlist=VEHICLES.filter(v=>v.category===cat);
              const catColor=vlist[0]?.color;
              return(
                <div key={cat} style={{marginBottom:20}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,paddingBottom:6,borderBottom:`1px solid ${C.border}`}}>
                    <div style={{width:9,height:9,borderRadius:"50%",background:catColor}}/>
                    <span style={{fontWeight:800,fontSize:12,color:catColor}}>{cat}</span>
                    <span style={{fontSize:10,color:C.muted}}>{vlist.length} veículos</span>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:8}}>
                    {vlist.map(v=>{
                      const bks=bookings.filter(b=>b.vehicleId===v.id);
                      const next=bks.filter(b=>b.dateOut>=todayStr()).sort((a,b)=>a.dateOut.localeCompare(b.dateOut))[0];
                      const st=getVehicleStatus(v.id,todayStr(),bookings);
                      const S=st?STATUS[st]:null;
                      return(
                        <div key={v.id} style={{background:C.surf,border:`1px solid ${S?catColor+"44":C.border}`,borderRadius:9,padding:"10px 12px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                            <div style={{width:32,height:32,background:catColor+"15",border:`1.5px solid ${catColor}33`,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>{v.icon}</div>
                            <div><div style={{fontWeight:800,fontSize:14}}>{v.prefix}</div><div style={{fontSize:9,color:C.muted2}}>{v.type}</div></div>
                          </div>
                          {S&&<div style={{fontSize:9,color:S.dot,fontWeight:700,marginBottom:3}}>{S.icon} {S.label} hoje</div>}
                          <div style={{fontSize:9,color:C.muted}}>{bks.length} viagem{bks.length!==1?"s":""}</div>
                          {next&&<div style={{fontSize:9,color:"#444",marginTop:2}}>↳ {fmtDateShort(next.dateOut)} · {next.destination.split(" -")[0]}</div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ═════════ FILTROS ═════════ */}
        {view==="filtros" && (
          <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
            {/* filters bar */}
            <div style={{padding:"12px 16px",borderBottom:`1px solid ${C.border}`,background:C.surf,display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end",flexShrink:0}}>
              <div style={{minWidth:140}}>
                <label style={LBL}>Canal</label>
                <select style={SEL} value={filterCanal} onChange={e=>setFilterCanal(e.target.value)}>
                  <option>Todos</option><option>Anúncio</option><option>Orgânico</option><option>Indicação</option>
                </select>
              </div>
              <div style={{minWidth:200}}>
                <label style={LBL}>Veículo</label>
                <select style={SEL} value={filterVehicle} onChange={e=>setFilterVehicle(e.target.value)}>
                  <option value="Todos">Todos</option>
                  {VEHICLES.map(v=><option key={v.id} value={v.id}>{v.category} — {v.prefix}</option>)}
                </select>
              </div>
              <div>
                <label style={LBL}>Data</label>
                <input type="date" style={{...I,width:140}} value={filterDate} onChange={e=>setFilterDate(e.target.value)}/>
              </div>
              {(filterCanal!=="Todos"||filterVehicle!=="Todos"||filterDate)&&(
                <button style={GHOST()} onClick={()=>{setFilterCanal("Todos");setFilterVehicle("Todos");setFilterDate("");}}>Limpar</button>
              )}
              <div style={{marginLeft:"auto",fontSize:11,color:C.muted2,alignSelf:"center"}}>{filteredBookings.length} resultado{filteredBookings.length!==1?"s":""}</div>
            </div>
            <div style={{flex:1,overflow:"auto",padding:"14px 16px",paddingBottom:70}}>
              {filteredBookings.length===0?(
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"60%",color:C.muted,gap:8}}>
                  <div style={{fontSize:36}}>🔍</div>
                  <div style={{fontWeight:700}}>Nenhum resultado</div>
                </div>
              ):(
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:10}}>
                  {filteredBookings.map(bk=>{
                    const v=getVehicle(bk.vehicleId);
                    const multi=bk.dateOut!==bk.dateReturn;
                    return(
                      <div key={bk.id} style={{background:C.surf,border:`1px solid ${C.border}`,borderLeft:`3px solid ${v?.color}`,borderRadius:9,padding:"12px 14px"}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                          <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                            <span style={{background:v?.color+"22",color:v?.color,border:`1px solid ${v?.color}33`,borderRadius:4,padding:"2px 7px",fontSize:9,fontWeight:700}}>{v?.category} {v?.prefix}</span>
                            {bk.canal==="Anúncio"&&<span style={{background:"#facc1515",color:"#facc15",border:"1px solid #facc1533",borderRadius:4,padding:"2px 7px",fontSize:9,fontWeight:700}}>📢</span>}
                          </div>
                          <button onClick={()=>openEdit(bk)} style={GHOST(true)}>✏️</button>
                        </div>
                        <div style={{fontWeight:700,fontSize:13,marginBottom:4}}>{bk.client}</div>
                        <div style={{fontSize:11,color:C.muted2,lineHeight:1.8}}>
                          <div>📍 {bk.originCity} → {bk.destination}</div>
                          <div>{multi?`🗓 ${fmtDate(bk.dateOut)} → ${fmtDate(bk.dateReturn)}`:`🕐 ${fmtDate(bk.dateOut)} · ${bk.timeStart}–${bk.timeEnd}`}</div>
                          <div>💰 {fmtCurrency(bk.value)} · {bk.payment}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ═════════ RELATÓRIO ═════════ */}
        {view==="relatorio" && (
          <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
            {/* period bar */}
            <div style={{padding:"12px 16px",borderBottom:`1px solid ${C.border}`,background:C.surf,display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end",flexShrink:0}}>
              <div>
                <label style={LBL}>📅 De</label>
                <input type="date" style={{...I,width:150}} value={reportFrom} onChange={e=>setReportFrom(e.target.value)}/>
              </div>
              <div>
                <label style={LBL}>📅 Até</label>
                <input type="date" style={{...I,width:150}} value={reportTo} min={reportFrom} onChange={e=>setReportTo(e.target.value)}/>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
                {[
                  {label:"Leads",value:reportBookings.length,icon:"📢"},
                  {label:"Faturamento",value:fmtCurrency(reportTotal),icon:"💰"},
                  {label:"Ticket Médio",value:reportBookings.length?fmtCurrency(reportTotal/reportBookings.length):"R$ 0",icon:"📈"},
                ].map(s=>(
                  <div key={s.label} style={{background:C.surf3,border:`1px solid ${C.border}`,borderRadius:7,padding:"6px 12px",display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:16}}>{s.icon}</span>
                    <div>
                      <div style={{fontWeight:800,fontSize:13}}>{s.value}</div>
                      <div style={{fontSize:9,color:C.muted2}}>{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              {reportBookings.length>0&&(
                <button style={{...BTN("#22c55e"),marginLeft:"auto"}} onClick={exportCSV}>⬇ Exportar CSV</button>
              )}
            </div>
            <div style={{flex:1,overflow:"auto",padding:"14px 16px",paddingBottom:70}}>
              <div style={{fontSize:10,fontWeight:700,color:C.muted,marginBottom:12,textTransform:"uppercase",letterSpacing:"0.6px"}}>
                Leads via Anúncio — {fmtDate(reportFrom)} a {fmtDate(reportTo)}
              </div>
              {reportBookings.length===0?(
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"60%",color:C.muted,gap:8}}>
                  <div style={{fontSize:36}}>📭</div>
                  <div style={{fontWeight:700}}>Nenhum lead neste período</div>
                </div>
              ):(
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:10}}>
                  {reportBookings.map(bk=>{
                    const v=getVehicle(bk.vehicleId);
                    return(
                      <div key={bk.id} style={{background:C.surf,border:"1px solid #facc1522",borderLeft:"3px solid #facc15",borderRadius:9,padding:"12px 14px"}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
                          <div style={{fontWeight:700,fontSize:13}}>{bk.client}</div>
                          <div style={{fontWeight:800,fontSize:14,color:"#4ade80"}}>{fmtCurrency(bk.value)}</div>
                        </div>
                        <div style={{fontSize:11,color:C.muted2,lineHeight:1.8}}>
                          <div>📍 {bk.originCity} → {bk.destination}</div>
                          <div>🗓 {fmtDate(bk.dateOut)}{bk.dateOut!==bk.dateReturn?` → ${fmtDate(bk.dateReturn)}`:""}</div>
                          <div>{v?.category} {v?.prefix} · #{bk.code} · {bk.payment}</div>
                          <div>🚗 {bk.driver1}{bk.driver2?" / "+bk.driver2:""}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {showForm&&<FormModal/>}
    </div>
  );
}
