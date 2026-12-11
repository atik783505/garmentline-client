import type { DashboardData, RiskAlert, Row } from "./types";
export const demoDashboard: DashboardData = {
  factory: "Demo Apparels Ltd. (Demo data)", date: "Today",
  kpis: [
    { label: "Today's production", value: "18,420 pcs", sub: "Target 21,000 · 87.7%" },
    { label: "Average efficiency", value: "68.4%", sub: "+3.1% vs yesterday" },
    { label: "Defect rate (DHU)", value: "3.8%", sub: "Target below 3%" },
    { label: "Orders at risk", value: "2", sub: "1 shipment in 4 days" },
    { label: "Workers present", value: "612 / 648", sub: "94.4% attendance" },
    { label: "Downtime today", value: "95 min", sub: "Mostly Line 4 machine fault" },
  ],
  lines: [
    { id:"l1", name:"Line 1", style:"Men's polo · PO-1042", workers:42, target:4200, produced:3980, efficiency:82, defects:96, status:"On track" },
    { id:"l2", name:"Line 2", style:"Ladies tee · PO-1051", workers:40, target:3900, produced:3410, efficiency:74, defects:121, status:"On track" },
    { id:"l3", name:"Line 3", style:"Hoodie · PO-1037", workers:48, target:2600, produced:1985, efficiency:61, defects:88, status:"Watch" },
    { id:"l4", name:"Line 4", style:"Denim jacket · PO-1029", workers:52, target:1800, produced:1120, efficiency:48, defects:74, status:"At risk" },
    { id:"l5", name:"Line 5", style:"Kids set · PO-1060", workers:38, target:4500, produced:4215, efficiency:86, defects:79, status:"On track" },
    { id:"l6", name:"Line 6", style:"Sweatshirt · PO-1055", workers:44, target:4000, produced:2710, efficiency:59, defects:142, status:"Watch" },
  ],
  hourly: ["8am","9am","10am","11am","12pm","2pm","3pm","4pm","5pm"].map((hour,i)=>({hour,target:2400,actual:[1980,2210,2350,2280,2040,1860,2140,2260,1890][i]})),
  defects: [
    {type:"Broken stitch",count:148,percent:25},{type:"Skip stitch",count:112,percent:19},
    {type:"Oil spot",count:86,percent:14},{type:"Uneven seam",count:71,percent:12},
    {type:"Measurement",count:58,percent:10},{type:"Others",count:125,percent:20},
  ],
  risks: [
    {id:"r1",orderId:"PO-1029",buyer:"NordWear (EU)",style:"Denim jacket",level:"high",reason:"Line 4 at 48% efficiency, 62% sewing done, shipment in 4 days",shipmentDate:"In 4 days",progress:62},
    {id:"r2",orderId:"PO-1037",buyer:"UrbanThread (US)",style:"Hoodie",level:"medium",reason:"Fabric for balance quantity arrives tomorrow; finishing capacity tight",shipmentDate:"In 7 days",progress:71},
    {id:"r3",orderId:"PO-1060",buyer:"KidsCo (UK)",style:"Kids set",level:"low",reason:"Ahead of plan; final inspection booked",shipmentDate:"In 9 days",progress:88},
  ],
};
export const demoRows: Record<string, Row[]> = {
  buyers:[{Buyer:"NordWear (EU)",Country:"Germany","Open orders":3,Terms:"LC 60 days"},{Buyer:"UrbanThread (US)",Country:"USA","Open orders":2,Terms:"TT 30 days"},{Buyer:"KidsCo (UK)",Country:"UK","Open orders":1,Terms:"LC at sight"}],
  orders:[{Order:"PO-1029",Buyer:"NordWear",Style:"Denim jacket",Qty:"24,000",Shipment:"In 4 days",Progress:"62%",Status:"At risk"},{Order:"PO-1037",Buyer:"UrbanThread",Style:"Hoodie",Qty:"36,000",Shipment:"In 7 days",Progress:"71%",Status:"Watch"},{Order:"PO-1042",Buyer:"NordWear",Style:"Men's polo",Qty:"48,000",Shipment:"In 11 days",Progress:"54%",Status:"On track"},{Order:"PO-1060",Buyer:"KidsCo",Style:"Kids set",Qty:"30,000",Shipment:"In 9 days",Progress:"88%",Status:"On track"}],
  styles:[{Style:"ST-221",Item:"Denim jacket",SMV:38.5,Buyer:"NordWear"},{Style:"ST-198",Item:"Hoodie",SMV:24.2,Buyer:"UrbanThread"},{Style:"ST-240",Item:"Men's polo",SMV:14.8,Buyer:"NordWear"}],
  lines:demoDashboard.lines.map(l=>({Line:l.name,Style:l.style,Workers:l.workers,Target:l.target,Produced:l.produced,Efficiency:`${l.efficiency}%`,Status:l.status})),
  workers:[{Name:"Rahima Khatun",Line:"Line 1",Operation:"Collar attach",Grade:"A",Efficiency:"91%"},{Name:"Md. Sumon",Line:"Line 4",Operation:"Pocket set",Grade:"B",Efficiency:"64%"},{Name:"Fatema Begum",Line:"Line 5",Operation:"Hemming",Grade:"A",Efficiency:"94%"}],
  production:demoDashboard.lines.map(l=>({Line:l.name,Hour:"4pm–5pm",Target:Math.round(l.target/9),Actual:Math.round(l.produced/9),Cumulative:l.produced})),
  attendance:[{Line:"Line 1",Present:41,Absent:1,Late:2},{Line:"Line 4",Present:47,Absent:5,Late:4},{Line:"Line 5",Present:38,Absent:0,Late:1}],
  defects:demoDashboard.defects.map(d=>({Defect:d.type,Count:d.count,Share:`${d.percent}%`,Line:"Line 6 (highest)"})),
  downtime:[{Line:"Line 4",Reason:"Machine fault — bartack",Minutes:45,Time:"10:20am"},{Line:"Line 3",Reason:"Waiting for trims",Minutes:30,Time:"11:05am"},{Line:"Line 6",Reason:"Power dip",Minutes:20,Time:"2:40pm"}],
  reports:[{Report:"Daily production",Period:"Today",Value:"18,420 pcs",Note:"87.7% of target"},{Report:"Efficiency",Period:"This week",Value:"66.9%",Note:"+2.4% vs last week"},{Report:"DHU",Period:"This week",Value:"3.8%",Note:"Broken stitch is top defect"},{Report:"Shipment risk",Period:"Next 7 days",Value:"2 orders",Note:"PO-1029 high risk"}],
};
export const demoRisk: RiskAlert[] = demoDashboard.risks;
export const demoUsers: Record<string,{name:string;role:import("./types").Role}> = {
  "owner@demo.garmentline":{name:"Demo Owner",role:"owner"},
  "manager@demo.garmentline":{name:"Demo Manager",role:"manager"},
  "supervisor@demo.garmentline":{name:"Demo Supervisor",role:"supervisor"},
  "qc@demo.garmentline":{name:"Demo QC",role:"qc"},
  "hr@demo.garmentline":{name:"Demo HR",role:"hr"},
  "merchandiser@demo.garmentline":{name:"Demo Merchandiser",role:"merchandiser"},
};
