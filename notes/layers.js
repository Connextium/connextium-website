(()=>{
 const reading=$('.reading'),copy=$('.copy'),anchors=all('.copy [data-layer]');
 const labels=anchors.map(el=>el.dataset.layer);
 const articles={
  research:{tag:"RESEARCH",desc:"Explore Connextium’s four research themes",records:[
   ["Tokenized assets","Who owns it?","Ownership","Holder register","Custody","Underlying assets","Entitlements","Dividend rights"],
   ["Payments and settlement","Cash received?","Transfer","Confirmation","Settlement","Available funds","Reconciliation","Invoice reference"],
   ["Invoice financing","$20,400","Accepted amount","$24,000","Advance rate","85%","Reserve","$3,600"],
   ["AI governance","Who decides?","Buyer","Defines the mandate","Agent","Compares offers","Approver","Accepts terms"]
  ]},
  "stablecoin-settlement":{"tag": "STABLECOINS", "desc": "Stablecoin transfer and redemption example", "records": [["Payment agreement", "What is due?", "Token delivery", "Designated wallet", "Dollar payment", "Bank account", "Evidence", "Agreed receipt"],
   ["Three timestamps", "Transfer sent", "Network", "Confirmation", "Invoice", "Agreed event", "Cash", "Available balance"],
   ["Friday redemption", "$49,975 net", "Tokens", "50,000", "Value per token", "$1.00", "Payout fee", "$25"],
   ["Monday payroll", "$25 gap", "Payroll due", "$50,000", "If credited", "$49,975", "If delayed", "Trace payout"]]},
  "payment-rail-reconciliation":{"tag": "PAYMENT RAILS", "desc": "Invoice allocation across two payment networks", "records": [["Invoice matching", "Two invoices", "Each claim", "$12,000", "One debit", "$12,000", "Missing link", "Allocation"],
   ["Split payment", "INV-204", "Invoice total", "$12,000", "Bank transfer", "$9,000", "Second payment", "$3,000"],
   ["Data visibility", "Private record", "Invoice details", "Restricted", "Provider link", "Opaque reference", "Public ledger", "No invoice terms"],
   ["Matching review", "Two matches", "Remittance", "Missing", "Auto-match", "Paused", "Next step", "Manual review"]]},
  "invoice-financing":{"tag": "INVOICE FINANCE", "desc": "Invoice eligibility, funding and credit example", "records": [["Supplier claim", "$25,000", "Units shipped", "500", "Unit price", "$50", "Damaged units", "20"],
   ["Buyer approval", "$24,000", "Accepted units", "480", "Unit price", "$50", "Disputed value", "$1,000"],
   ["Illustrative advance", "$20,400", "Eligible value", "$24,000", "Advance rate", "85%", "Holdback before fees", "$3,600"],
   ["Credit allocation", "$1,000 credit", "Disputed goods", "Close dispute", "Accepted goods", "Review funding", "Evidence", "Invoice lines"]]},
  "ai-agent-authority":{"tag": "AI GOVERNANCE", "desc": "Supplier discount and payment approval example", "records": [["Offer comparison", "$1,000 saving", "Order", "$50,000", "Discount", "2%", "Earlier payment", "20 days"],
   ["Cash forecast", "$5,000 gap", "Revised payment", "$49,000", "Cash available", "$44,000", "Decision", "Treasury review"],
   ["Beneficiary change", "New account", "Source", "Supplier email", "Verify via", "Known contact", "Evidence", "Call record"],
   ["Release controls", "Fresh review", "Beneficiary changed", "Stop release", "Amount changed", "Reapprove", "Duplicate request", "Prior result"]]},
  "token-structure-programme-101":{"tag": "TSP–01", "desc": "Token ownership and dividend payment example", "records": [["Holder register", "250 receipts", "Monday close", "Maya", "Tuesday transfer", "Maya → Leo", "After transfer", "Leo"],
   ["Custody record", "1,000 shares", "Backing", "1,000 shares", "Receipts per share", "10", "Total receipts", "10,000"],
   ["Dividend allocation", "$20 due to Maya", "Per share", "$0.80", "Per receipt", "$0.08", "Eligible receipts", "250"],
   ["Payment reconciliation", "$780 paid", "Distribution", "$800", "Returned", "$20", "Outstanding", "$20"]]}
 };
 const {tag,desc,records}=articles[reading.dataset.note];
 function sheet(i){
  const [title,amount,...rows]=records[i];
  const blue=i===2,ink=blue?'#ffffff':'#171b25',accent=blue?'#c6d7ff':'#304b99';
  return `<svg viewBox="0 0 1000 625" aria-hidden="true" style="--y:${(1.5-i)*30}%" fill="${ink}" font-family="G,sans-serif">
   <rect width="1000" height="625" fill="${blue?'#284897':'#f4f5f1'}"/>
   <g fill="${accent}" font-family="M,monospace" font-size="23">
    <text x="50" y="60">CONNEXTIUM   /   ${tag}</text><text x="950" y="60" text-anchor="end">0${i+1}   /   ${labels[i].toUpperCase()}</text>
   </g>
   <path d="M50 90H950M50 320H950M50 410H950M50 500H950M50 590H950" stroke="${ink}" stroke-opacity=".32" stroke-width="2"/>
   <text x="50" y="164" font-size="39">${title}</text>
   <text x="48" y="267" font-size="78" font-weight="550">${amount}</text>
   ${many(30,j=>`<rect x="${756+j%6*33}" y="${128+Math.floor(j/6)*32}" width="24" height="23" fill="${accent}" opacity="${j<6*(i+1)?1:.2}"/>`)}
   ${many(3,j=>`<g font-size="32" transform="translate(50 ${377+90*j})"><text>${rows[2*j]}</text><text x="900" text-anchor="end" font-weight="550">${rows[2*j+1]}</text></g>`)}
  </svg>`;
 }
 const pin=document.createElement('div'),stack=document.createElement('div');
 reading.classList.add('journey');
 pin.className='pin';
 pin.append(stack);
 copy.before(pin);
 stack.innerHTML=many(4,sheet);
 const select=bindLayers(pin,stack,labels,true);
 pin.setAttribute('aria-label',desc);
 let frame=0;
 function update(){
  frame=0;
  const mobile=innerWidth<810;
  const top=mobile?pin.offsetHeight:0;
  let line=top+(innerHeight-top)*.43;
  if(reading.dataset.note==='research'){
   // Short lists can reach the footer before the final row crosses the reading line.
   const remaining=document.documentElement.scrollHeight-innerHeight-scrollY;
   const last=anchors[anchors.length-1].getBoundingClientRect().top;
   line=Math.max(mobile?top+80:innerHeight*.36,last-remaining+90);
  }
  let stage=0;
  anchors.forEach((anchor,i)=>{if(anchor.getBoundingClientRect().top<=line)stage=i});
  select(stage);
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 document.fonts.ready.then(schedule);
 update();
})();
