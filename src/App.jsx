import React, { useState, useRef, useEffect, useCallback } from "react";

/* ================= ICON PATHS ================= */
const ICON_PATHS = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  alert: <><path d="M12 3 L21 20 L3 20 Z" /><line x1="12" y1="9" x2="12" y2="14" /><circle cx="12" cy="17.1" r="0.7" fill="currentColor" stroke="none" /></>,
  userplus: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><line x1="18" y1="8" x2="18" y2="14" /><line x1="15" y1="11" x2="21" y2="11" /></>,
  bars: <><line x1="6" y1="20" x2="6" y2="10" /><line x1="12" y1="20" x2="12" y2="5" /><line x1="18" y1="20" x2="18" y2="14" /></>,
  filter: <path d="M4 5h16l-6 7.5V19l-4 2v-8.5z" />,
  chevronRight: <polyline points="9 5 16 12 9 19" />,
  edit: <><path d="M4 16.5V20h3.5L18.5 9 15 5.5z" /><line x1="13" y1="7.5" x2="16.5" y2="11" /></>,
  arrowLeft: <><line x1="20" y1="12" x2="5" y2="12" /><polyline points="11 6 5 12 11 18" /></>,
  train: <><rect x="5" y="4" width="14" height="12" rx="3" /><line x1="5" y1="11" x2="19" y2="11" /><line x1="9" y1="4" x2="9" y2="11" /><line x1="15" y1="4" x2="15" y2="11" /><circle cx="8.5" cy="18.2" r="1.3" /><circle cx="15.5" cy="18.2" r="1.3" /><line x1="7" y1="16" x2="5.5" y2="19.5" /><line x1="17" y1="16" x2="18.5" y2="19.5" /></>,
  shield: <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" />,
  check: <><circle cx="12" cy="12" r="9" /><polyline points="8 12.5 11 15.5 16 9" /></>,
  x: <><circle cx="12" cy="12" r="9" /><line x1="9" y1="9" x2="15" y2="15" /><line x1="15" y1="9" x2="9" y2="15" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 16 14" /></>,
  file: <><path d="M7 3h7l4 4v14H7z" /><line x1="10" y1="12" x2="15" y2="12" /><line x1="10" y1="15.5" x2="15" y2="15.5" /></>,
  download: <><line x1="12" y1="4" x2="12" y2="14" /><polyline points="8 10 12 14 16 10" /><path d="M5 18h14" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="1.5" /><path d="M5 15V5a1 1 0 0 1 1-1h10" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="15" rx="1.5" /><line x1="4" y1="10" x2="20" y2="10" /><line x1="8" y1="3.5" x2="8" y2="7" /><line x1="16" y1="3.5" x2="16" y2="7" /></>,
  users: <><circle cx="8.5" cy="8" r="3" /><path d="M3 19c0-3 2.5-5.5 5.5-5.5S14 16 14 19" /><circle cx="16.5" cy="9" r="2.4" /><path d="M14.5 19c0-2.3 1.4-4.2 3.3-5" /></>,
  print: <><polyline points="6 9 6 3 18 3 18 9" /><rect x="4" y="9" width="16" height="8" rx="1.5" /><rect x="7" y="14" width="10" height="6" /></>,
  layers: <><polygon points="12 3 21 8 12 13 3 8" /><polyline points="3 13 12 18 21 13" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  hash: <><line x1="9" y1="3" x2="7" y2="21" /><line x1="16" y1="3" x2="14" y2="21" /><line x1="4" y1="9" x2="20" y2="9" /><line x1="3" y1="15" x2="19" y2="15" /></>,
  badge: <><path d="M12 2l2.5 4.5L19 8l-3 4 .8 5-4.8-2.5L7.2 17l.8-5-3-4 4.5-1.5z" /></>,
  phone: <path d="M6 3h3l1.5 4.5-2 1.7a12 12 0 0 0 5.3 5.3l1.7-2L20 14v3c0 1.1-.9 2-2 2C10.8 19 5 13.2 5 6c0-1.1.9-2 2-2z" />,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="M3.5 6.5 12 13l8.5-6.5" /></>,
  pin: <><path d="M12 21s-6.5-6.1-6.5-11A6.5 6.5 0 0 1 12 3.5A6.5 6.5 0 0 1 18.5 10c0 4.9-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.2" /></>,
  menu: <><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></>,
  bell: <><path d="M12 3.5c-2.4 0-4.2 1.9-4.2 4.3v3c0 1.1-.5 2.1-1.3 2.9l-.7.7h12.4l-.7-.7c-.8-.8-1.3-1.8-1.3-2.9v-3c0-2.4-1.8-4.3-4.2-4.3z" /><path d="M9.7 18.5a2.3 2.3 0 0 0 4.6 0" /></>,
};
function Icon({ name, className = "" }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {ICON_PATHS[name] || null}
    </svg>
  );
}

/* ================= STATIC DATA ================= */
const TODAY = new Date(2026, 6, 23, 19, 0, 0);
const CATEGORIES = ["Theft & Snatching", "Eve Teasing / Harassment", "Suspicious Person / Object", "Lost / Missing Child", "Medical Emergency", "Chain Pulling", "Unauthorized Entry", "Assault", "Ticketless Travel Dispute", "Others"];
const CAT_COLORS = ["#1a6a86", "#e8791e", "#2f9161", "#d64545", "#7a5cc4", "#c9932f", "#3d7fc9", "#8a5a44", "#5b7488", "#1c8bb0"];
const ZONES = ["EC", "NR", "WR", "SR", "ER", "SEC"];

const MODE_MAP = { T: "Train", S: "Station" };
const FLAG_MAP = { P: "PNR", U: "UTS" };
const PLACE_MAP = { T: "Train", S: "Station" };
const CHANNEL_CODE_MAP = { W: "Web", A: "App", C: "Call / Helpline" };

function d(day, h = 10, m = 0) {
  return `2026-07-${String(day).padStart(2, "0")} ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
}

const INITIAL_COMPLAINTS = [
  {
    id: "c1", refNo: "2026072007405", complaintId: "87", subComplaintId: "121",
    category: "Theft & Snatching", complainantName: "Surajit Roy", complainantEmail: null,
    mobile: "9062632225", pnr: "6104112444", pnrFlag: "P",
    trainNo: "19602", trainName: "NJP UDZ EXP [MAIL EXPRESS]", stationName: null, stationCode: null,
    coach: "S5", berth: "58", berthClass: "SL",
    zone: "EC", division: "SEE", department: "RPF",
    complaintMode: "T", channel: "Web", channelType: "W", placeType: "T",
    status: "pending",
    description: "Customer complained that someone had snatched his belongings.",
    remark: "This complaint belongs to GRP of SEE division.",
    incidentDate: d(20, 16, 24), startDate: "19/07/2026 00:25", boardingStation: "",
    physicalCoachNo: "182921", physicalCoachType: "LWSCN1",
    rpfOperatorName: "rpf_ec_see", rpfOperatorMobile: "9999999999",
    timeline: [{ status: "pending", by: "System", at: d(20, 16, 30), note: "Complaint received via Web channel and auto-routed to GRP, SEE division." }],
  },
  { id: "c2", refNo: "2026072103211", category: "Eve Teasing / Harassment", complainantName: "Ananya Ghosh", mobile: "9831044521", pnr: "2410987654", trainNo: "12841", trainName: "HWH CSTM EXP", coach: "B2", berth: "22", berthClass: "3A", zone: "ER", division: "HWH", department: "GRP", channel: "App", status: "fir", description: "Complainant reported repeated verbal harassment by a co-passenger in the same coach during the night journey. Requested immediate action.", remark: "FIR registered at Kharagpur GRP outpost, accused handed over to local police.", incidentDate: d(21, 22, 10), physicalCoachNo: "229104", physicalCoachType: "LWLRRM", timeline: [{ status: "pending", by: "System", at: d(21, 22, 15), note: "Complaint received via mobile app." }, { status: "fir", by: "SI A. Banerjee, GRP HWH", at: d(22, 6, 40), note: "FIR No. 118/2026 registered under relevant sections. Accused detained at Kharagpur." }] },
  { id: "c3", refNo: "2026071904488", category: "Suspicious Person / Object", complainantName: "Manoj Kumar Yadav", mobile: "9415667788", pnr: "", trainNo: "12309", trainName: "RJPB NDLS RAJ", coach: "A1", berth: "", berthClass: "2A", zone: "NR", division: "DLI", department: "RPF", channel: "112 Helpline", status: "action", description: "Caller reported an unattended bag near seat number 12 in coach A1, suspected suspicious object.", remark: "Bag checked and cleared by escort staff; belonged to a passenger who had stepped out. Owner counselled.", incidentDate: d(19, 9, 5), timeline: [{ status: "pending", by: "System", at: d(19, 9, 7), note: "Emergency call logged via 112 helpline." }, { status: "action", by: "HC S. Chauhan, RPF NDLS", at: d(19, 9, 52), note: "Bag verified and cleared. No threat found. Passenger counselled on unattended luggage." }] },
  { id: "c4", refNo: "2026071502217", category: "Lost / Missing Child", complainantName: "Fathima Beevi", mobile: "9944556677", pnr: "8802214567", trainNo: "12623", trainName: "MAS NZM EXP", coach: "S8", berth: "34", berthClass: "SL", zone: "SR", division: "MAS", department: "GRP", channel: "Call", status: "action", description: "Mother reported her 6-year-old child missing near the platform while boarding at Chennai Central.", remark: "Child located within 20 minutes near Platform 5 book stall, safely reunited with family.", incidentDate: d(15, 7, 40), timeline: [{ status: "pending", by: "System", at: d(15, 7, 42), note: "Complaint received via control room call." }, { status: "action", by: "Const. P. Iyer, GRP MAS", at: d(15, 8, 5), note: "Child found safe near Platform 5, reunited with mother. Statement recorded." }] },
  { id: "c5", refNo: "2026072209977", category: "Medical Emergency", complainantName: "Devendra Patil", mobile: "9822114433", pnr: "", trainNo: "12137", trainName: "PUNE HWH EXP", coach: "B4", berth: "11", berthClass: "3A", zone: "WR", division: "BCT", department: "RPF", channel: "App", status: "action", description: "Co-passenger reported a senior citizen experiencing chest pain and breathlessness in coach B4.", remark: "First aid administered, patient stabilised and handed over to railway medical team at next halt.", incidentDate: d(22, 3, 15), timeline: [{ status: "pending", by: "System", at: d(22, 3, 16), note: "Complaint received via mobile app." }, { status: "action", by: "ASI M. Deshmukh, RPF BCT", at: d(22, 3, 55), note: "Medical assistance provided at Nagpur; patient stable and shifted to hospital for observation." }] },
  { id: "c6", refNo: "2026071803355", category: "Chain Pulling", complainantName: "Rakesh Meena", mobile: "9928873321", pnr: "", trainNo: "19666", trainName: "UDZ NJP EXP", coach: "S3", berth: "", berthClass: "SL", zone: "NR", division: "DLI", department: "RPF", channel: "Escort Staff", status: "no-action", description: "Alarm chain pulled between two stations without any visible emergency; reported by TTE.", remark: "No passenger came forward; enquiry conducted, no foul play suspected. Case closed with caution entry.", incidentDate: d(18, 14, 20), timeline: [{ status: "pending", by: "System", at: d(18, 14, 22), note: "Reported by on-duty TTE." }, { status: "no-action", by: "HC V. Rathore, RPF", at: d(18, 15, 10), note: "No passenger identified responsible; no injury or emergency found. Closed as no further action required." }] },
  { id: "c7", refNo: "2026072300142", category: "Theft & Snatching", complainantName: "Ilaiyaraja S.", mobile: "9384021156", pnr: "2298761122", trainNo: "12839", trainName: "MAS HWH MAIL", coach: "S6", berth: "19", berthClass: "SL", zone: "SR", division: "MAS", department: "GRP", channel: "Web", status: "pending", description: "Mobile phone reported stolen from berth while complainant was asleep, between Vizag and Bhubaneswar.", remark: "", incidentDate: d(23, 4, 50), timeline: [{ status: "pending", by: "System", at: d(23, 4, 52), note: "Complaint received via Web channel, pending GRP review." }] },
  { id: "c8", refNo: "2026072210830", category: "Unauthorized Entry", complainantName: "Bishnu Prasad Sahoo", mobile: "9437119922", pnr: "", trainNo: "", trainName: "", coach: "", berth: "", berthClass: "", zone: "EC", division: "SEE", department: "RPF", channel: "CCTV Alert", status: "no-action", description: "CCTV flagged unauthorized entry into the yard area near platform 3, Bhubaneswar station.", remark: "Individual identified as station vendor staff who lost his ID card; verified and allowed with warning.", incidentDate: d(22, 20, 5), timeline: [{ status: "pending", by: "System", at: d(22, 20, 6), note: "CCTV analytics alert auto-logged." }, { status: "no-action", by: "Const. D. Nayak, RPF BBS", at: d(22, 20, 40), note: "Individual verified as authorised vendor staff; ID re-issued. No violation found." }] },
  { id: "c9", refNo: "2026072005511", category: "Assault", complainantName: "Harpreet Singh", mobile: "9876543211", pnr: "6015523441", trainNo: "12013", trainName: "NDLS ASR SHTB", coach: "C1", berth: "", berthClass: "CC", zone: "NR", division: "DLI", department: "GRP", channel: "App", status: "fir", description: "Complainant reported being physically assaulted by another passenger following a seat dispute.", remark: "FIR registered against accused, medical examination conducted, case handed to Ambala GRP for further investigation.", incidentDate: d(20, 11, 30), timeline: [{ status: "pending", by: "System", at: d(20, 11, 32), note: "Complaint received via mobile app." }, { status: "fir", by: "SI N. Kaur, GRP Ambala", at: d(20, 13, 10), note: "FIR No. 96/2026 registered u/s 115(2) BNS. Accused arrested at Ambala Cantt." }] },
  { id: "c10", refNo: "2026071604882", category: "Ticketless Travel Dispute", complainantName: "Ganesh Naik", mobile: "9765432190", pnr: "", trainNo: "11302", trainName: "UDYAN EXP", coach: "General", berth: "", berthClass: "GEN", zone: "WR", division: "BCT", department: "RPF", channel: "Escort Staff", status: "action", description: "TTE reported dispute with a passenger travelling without a valid ticket refusing to pay penalty.", remark: "Penalty realised and receipt issued; passenger handed over to GRP for repeat offence record.", incidentDate: d(16, 18, 45), timeline: [{ status: "pending", by: "System", at: d(16, 18, 46), note: "Reported by on-duty TTE." }, { status: "action", by: "Const. R. Jadhav, RPF", at: d(16, 19, 15), note: "Penalty of Rs.940 realised, passenger counselled and released with warning." }] },
  { id: "c11", refNo: "2026070208871", category: "Suspicious Person / Object", complainantName: "Meera Krishnan", mobile: "9445123390", pnr: "", trainNo: "12695", trainName: "TVC HWH EXP", coach: "S2", berth: "", berthClass: "SL", zone: "SR", division: "MAS", department: "GRP", channel: "Call", status: "no-action", description: "Passenger reported a man behaving suspiciously and repeatedly walking through coaches.", remark: "Individual questioned, found to be a genuine passenger looking for a friend in another coach. No action needed.", incidentDate: d(2, 23, 10), timeline: [{ status: "pending", by: "System", at: d(2, 23, 12), note: "Complaint received via control room call." }, { status: "no-action", by: "Const. T. Nair, GRP MAS", at: d(2, 23, 45), note: "Individual verified as bona fide passenger. No threat found; closed." }] },
  { id: "c12", refNo: "2026070714402", category: "Eve Teasing / Harassment", complainantName: "Priyanka Verma", mobile: "9990011223", pnr: "8871122334", trainNo: "12451", trainName: "SHM NZM SHTB", coach: "C3", berth: "", berthClass: "CC", zone: "NR", division: "DLI", department: "GRP", channel: "App", status: "fir", description: "Complainant reported inappropriate physical contact by a co-passenger in the chair car coach.", remark: "FIR registered, accused detained at New Delhi station on arrival and handed to local police.", incidentDate: d(7, 15, 20), timeline: [{ status: "pending", by: "System", at: d(7, 15, 22), note: "Complaint received via mobile app in-transit." }, { status: "fir", by: "SI K. Malhotra, GRP NDLS", at: d(7, 18, 5), note: "FIR No. 74/2026 registered. Accused detained on arrival at New Delhi." }] },
  { id: "c13", refNo: "2026070911029", category: "Medical Emergency", complainantName: "Abdul Kalam Sheikh", mobile: "9831198877", pnr: "", trainNo: "12321", trainName: "HWH MUMBAI MAIL", coach: "S1", berth: "", berthClass: "SL", zone: "ER", division: "HWH", department: "RPF", channel: "Escort Staff", status: "action", description: "Passenger reported severe dehydration and fainting, assistance requested at next station.", remark: "Passenger provided ORS and shifted to nearest railway hospital at Kharagpur.", incidentDate: d(9, 13, 40), timeline: [{ status: "pending", by: "System", at: d(9, 13, 41), note: "Reported by escort staff." }, { status: "action", by: "HC B. Ghosh, RPF", at: d(9, 14, 20), note: "Medical aid provided, patient stabilised and handed to railway hospital staff." }] },
  { id: "c14", refNo: "2026071105512", category: "Theft & Snatching", complainantName: "Vikram Chauhan", mobile: "9812233445", pnr: "7712345098", trainNo: "12903", trainName: "GOLDEN TEMPLE MAIL", coach: "A2", berth: "12", berthClass: "2A", zone: "WR", division: "BCT", department: "GRP", channel: "Web", status: "no-action", description: "Complainant alleged theft of laptop bag but later found it under the berth misplaced.", remark: "Item recovered by complainant himself under seat. Complaint withdrawn, closed as no action required.", incidentDate: d(11, 6, 10), timeline: [{ status: "pending", by: "System", at: d(11, 6, 12), note: "Complaint received via Web channel." }, { status: "no-action", by: "Const. J. More, GRP BCT", at: d(11, 9, 30), note: "Item recovered by complainant; complaint withdrawn voluntarily." }] },
  { id: "c15", refNo: "2026072301660", category: "Lost / Missing Child", complainantName: "Salma Khatoon", mobile: "9877123344", pnr: "6612378890", trainNo: "12816", trainName: "PURI NZM EXP", coach: "S9", berth: "6", berthClass: "SL", zone: "EC", division: "SEE", department: "GRP", channel: "App", status: "pending", description: "Complainant reports a minor travelling alone appears to be unaccompanied and distressed in adjacent berth.", remark: "", incidentDate: d(23, 10, 5), timeline: [{ status: "pending", by: "System", at: d(23, 10, 6), note: "Complaint received via mobile app, awaiting GRP verification." }] },
  { id: "c16", refNo: "2026071302981", category: "Others", complainantName: "Rajendra Prasad", mobile: "9123456780", pnr: "", trainNo: "", trainName: "", coach: "", berth: "", berthClass: "", zone: "SEC", division: "BZA", department: "RPF", channel: "Call", status: "action", description: "Complainant reported unauthorized vendors selling food items on platform 2 without licence.", remark: "Vendors removed from platform, items seized and challan issued as per commercial rules.", incidentDate: d(13, 17, 25), timeline: [{ status: "pending", by: "System", at: d(13, 17, 27), note: "Complaint received via control room call." }, { status: "action", by: "Const. Y. Rao, RPF BZA", at: d(13, 18, 0), note: "Vendors removed and challaned; platform cleared." }] },
  { id: "c17", refNo: "2026070312455", category: "Assault", complainantName: "Kavita Joshi", mobile: "9765123408", pnr: "5512345098", trainNo: "12951", trainName: "MUMBAI RAJDHANI", coach: "A3", berth: "40", berthClass: "2A", zone: "WR", division: "BCT", department: "GRP", channel: "App", status: "fir", description: "Complainant reported being pushed and verbally abused by a fellow passenger during a luggage dispute.", remark: "FIR registered at Vadodara GRP, accused counselled and warned, case under investigation.", incidentDate: d(3, 20, 35), timeline: [{ status: "pending", by: "System", at: d(3, 20, 37), note: "Complaint received via mobile app." }, { status: "fir", by: "SI P. Solanki, GRP BCT", at: d(4, 1, 10), note: "FIR No. 41/2026 registered under relevant sections. Investigation in progress." }] },
  { id: "c18", refNo: "2026072106023", category: "Suspicious Person / Object", complainantName: "Tenzin Norbu", mobile: "9856471230", pnr: "", trainNo: "12424", trainName: "NDLS DBRT RAJ", coach: "B7", berth: "", berthClass: "3A", zone: "NR", division: "DLI", department: "RPF", channel: "112 Helpline", status: "pending", description: "Caller reports a suspicious package left unattended near the vestibule of coach B7.", remark: "", incidentDate: d(21, 2, 50), timeline: [{ status: "pending", by: "System", at: d(21, 2, 52), note: "Emergency call logged, escort staff alerted, verification pending." }] },
];

const INITIAL_USERS = [
  { id: "u1", name: "Ravi Sharma", mobile: "9876500011", email: "r.sharma@grp.gov.in", role: "GRP Inspector", zone: "EC", division: "SEE", status: "Active", created: "12/03/2024" },
  { id: "u2", name: "Ananya Banerjee", mobile: "9876500022", email: "a.banerjee@grp.gov.in", role: "Sub Inspector", zone: "ER", division: "HWH", status: "Active", created: "04/06/2024" },
  { id: "u3", name: "Vikas Chauhan", mobile: "9876500033", email: "v.chauhan@grp.gov.in", role: "Control Room Operator", zone: "NR", division: "DLI", status: "Active", created: "21/08/2024" },
  { id: "u4", name: "Priya Iyer", mobile: "9876500044", email: "p.iyer@grp.gov.in", role: "Constable", zone: "SR", division: "MAS", status: "Inactive", created: "02/11/2024" },
  { id: "u5", name: "Deepak More", mobile: "9876500055", email: "d.more@grp.gov.in", role: "Sub Inspector", zone: "WR", division: "BCT", status: "Active", created: "15/01/2025" },
  { id: "u6", name: "Yamini Rao", mobile: "9876500066", email: "y.rao@grp.gov.in", role: "Constable", zone: "SEC", division: "BZA", status: "Active", created: "27/02/2025" },
];

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "complaints", label: "Complaints", icon: "alert" },
  { id: "create-user", label: "Create User", icon: "userplus" },
  { id: "reports", label: "Reports", icon: "bars" },
];
const TITLES = { dashboard: "Dashboard", complaints: "Complaints", detail: "Complaint Detail", "create-user": "Create User", reports: "Reports" };

/* ================= HELPERS ================= */
function parseDT(s) { return new Date(s.replace(" ", "T")); }
function fmtDT(s) { const dt = parseDT(s); return dt.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); }
function fmtD(s) { const dt = parseDT(s); return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }); }
function startOfDay(dt) { const x = new Date(dt); x.setHours(0, 0, 0, 0); return x; }
function addDays(dt, n) { const x = new Date(dt); x.setDate(x.getDate() + n); return x; }
function statusLabel(s) { return { pending: "Pending", fir: "FIR Registered", action: "Action Taken", "no-action": "Zero FIR Registered" }[s] || s; }
function isEmpty(v) { return v === undefined || v === null || v === ""; }

function StatusBadge({ status }) {
  return (
    <span className={`badge ${status}`}>
      <span className="badge-dot"></span>{statusLabel(status)}
    </span>
  );
}

/* ================= MAIN COMPONENT ================= */
export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [tab, setTab] = useState("dashboard");
  const [complaints, setComplaints] = useState(INITIAL_COMPLAINTS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [selectedId, setSelectedId] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [remarkText, setRemarkText] = useState("");
  const [toasts, setToasts] = useState([]);

  const [dashFilter, setDashFilter] = useState({ range: "week", from: "", to: "", category: "all" });
  const [listFilter, setListFilter] = useState({ status: "all", category: "all", search: "" });
  const [usersSearch, setUsersSearch] = useState("");
  const [editingUserId, setEditingUserId] = useState(null);
  const [editDraft, setEditDraft] = useState(null);

  const complaintsTableRef = useRef(null);
  const usersTableRef = useRef(null);
  const reportTableRef = useRef(null);

  const toastIdRef = useRef(0);
  const pushToast = useCallback((msg, icoName = "check") => {
    const id = ++toastIdRef.current;
    setToasts((t) => [...t, { id, msg, icoName }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  function goTab(id) { setTab(id); setSelectedId(null); setPendingAction(null); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function viewComplaint(id) { setTab("detail"); setSelectedId(id); setPendingAction(null); window.scrollTo({ top: 0, behavior: "smooth" }); }

  /* ---------- Dashboard filtering ---------- */
  function inDashRange(c) {
    const dt = parseDT(c.incidentDate);
    const f = dashFilter;
    if (f.range === "today") return startOfDay(dt).getTime() === startOfDay(TODAY).getTime();
    if (f.range === "yesterday") return startOfDay(dt).getTime() === startOfDay(addDays(TODAY, -1)).getTime();
    if (f.range === "week") return dt >= addDays(startOfDay(TODAY), -6) && dt <= TODAY;
    if (f.range === "month") return dt.getMonth() === TODAY.getMonth() && dt.getFullYear() === TODAY.getFullYear();
    if (f.range === "custom") {
      if (!f.from && !f.to) return true;
      const fromOk = f.from ? dt >= new Date(f.from + "T00:00:00") : true;
      const toOk = f.to ? dt <= new Date(f.to + "T23:59:59") : true;
      return fromOk && toOk;
    }
    return true;
  }
  const dashList = complaints.filter((c) => inDashRange(c) && (dashFilter.category === "all" || c.category === dashFilter.category));
  function computeMetrics(list) {
    return {
      total: list.length,
      fir: list.filter((c) => c.status === "fir").length,
      action: list.filter((c) => c.status === "action").length,
      noAction: list.filter((c) => c.status === "no-action").length,
      pending: list.filter((c) => c.status === "pending").length,
    };
  }
  const dashMetrics = computeMetrics(dashList);

  const listResults = complaints.filter((c) => {
    if (listFilter.status !== "all" && c.status !== listFilter.status) return false;
    if (listFilter.category !== "all" && c.category !== listFilter.category) return false;
    if (listFilter.search) {
      const s = listFilter.search.toLowerCase();
      if (!(c.refNo.toLowerCase().includes(s) || c.complainantName.toLowerCase().includes(s) || (c.trainNo || "").includes(s) || (c.mobile || "").includes(s))) return false;
    }
    return true;
  }).sort((a, b) => parseDT(b.incidentDate) - parseDT(a.incidentDate));

  /* ---------- Actions ---------- */
  function selectAction(status) {
    const c = complaints.find((x) => x.id === selectedId);
    if (c && c.status !== "pending") return;
    if (pendingAction === status) { setPendingAction(null); setRemarkText(""); }
    else { setPendingAction(status); setRemarkText(status === "fir" ? "FIR No. ___ registered under relevant sections. " : ""); }
  }
  function cancelAction() { setPendingAction(null); setRemarkText(""); }
  function confirmAction(id) {
    const c = complaints.find((x) => x.id === id);
    if (!c || c.status !== "pending") { pushToast("This complaint already has a recorded action", "x"); setPendingAction(null); return; }
    const remark = remarkText.trim();
    if (!remark) { pushToast("Please enter a remark before confirming", "x"); return; }
    const newStatus = pendingAction;
    setComplaints((prev) => prev.map((x) => {
      if (x.id !== id) return x;
      const newEntry = { status: newStatus, by: "Insp. R. Sharma, GRP", at: "2026-07-23 " + TODAY.toTimeString().slice(0, 8), note: remark };
      return { ...x, status: newStatus, remark, timeline: [...x.timeline, newEntry] };
    }));
    pushToast(`Complaint marked as "${statusLabel(newStatus)}"`, "check");
    setPendingAction(null);
    setRemarkText("");
  }

  /* ---------- Create user ---------- */
  function handleCreateUser(e) {
    e.preventDefault();
    const f = e.target;
    const pw = f.password.value, pw2 = f.password2.value;
    if (pw !== pw2) { pushToast("Passwords do not match", "x"); return; }
    if (!f.name.value || !f.mobile.value || !f.role.value || !f.zone.value) { pushToast("Please fill all required fields", "x"); return; }
    const newUser = {
      id: "u" + Date.now(), name: f.name.value, mobile: f.mobile.value,
      email: f.email.value || "—", role: f.role.value, zone: f.zone.value, division: f.division.value || "—",
      status: "Active", created: new Date(2026, 6, 23).toLocaleDateString("en-GB"),
    };
    setUsers((prev) => [newUser, ...prev]);
    pushToast(`User "${newUser.name}" created successfully`, "check");
    f.reset();
  }

  /* ---------- Edit user (popup) ---------- */
  function startEditUser(user) {
    setEditingUserId(user.id);
    setEditDraft({ ...user, newPassword: "", confirmPassword: "" });
  }
  function cancelEditUser() {
    setEditingUserId(null);
    setEditDraft(null);
  }
  function updateEditDraft(field, value) {
    setEditDraft((prev) => ({ ...prev, [field]: value }));
  }
  function saveEditUser() {
    if (!editDraft.name || !editDraft.mobile || !editDraft.role || !editDraft.zone) {
      pushToast("Please fill all required fields", "x");
      return;
    }
    if (editDraft.newPassword || editDraft.confirmPassword) {
      if (editDraft.newPassword !== editDraft.confirmPassword) {
        pushToast("New password and confirmation do not match", "x");
        return;
      }
      if (editDraft.newPassword.length < 4) {
        pushToast("Password must be at least 4 characters", "x");
        return;
      }
    }
    const { newPassword, confirmPassword, ...cleanUser } = editDraft;
    setUsers((prev) => prev.map((u) => (u.id === editingUserId ? { ...cleanUser } : u)));
    pushToast(editDraft.newPassword ? `User "${editDraft.name}" updated and password changed` : `User "${editDraft.name}" updated successfully`, "check");
    setEditingUserId(null);
    setEditDraft(null);
  }
  function deleteUser(user) {
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    if (editingUserId === user.id) { setEditingUserId(null); setEditDraft(null); }
    pushToast(`User "${user.name}" removed`, "x");
  }

  /* ---------- Export helpers ---------- */
  function tableToRows(tableEl) {
    if (!tableEl) return [];
    const rows = [];
    tableEl.querySelectorAll("tr").forEach((tr) => {
      const cells = [...tr.children].map((td) => td.innerText.replace(/\s+/g, " ").trim());
      rows.push(cells);
    });
    return rows;
  }
  function doCopy(tableEl, name) {
    const rows = tableToRows(tableEl);
    const text = rows.map((r) => r.join("\t")).join("\n");
    navigator.clipboard?.writeText(text).then(() => pushToast("Table copied to clipboard", "copy")).catch(() => pushToast("Could not copy — please try again", "x"));
  }
  function doCSV(tableEl, name) {
    const rows = tableToRows(tableEl);
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name + "_export.csv";
    a.click();
    pushToast("Excel (CSV) export downloaded", "download");
  }
  function doPrint() { window.print(); }

  return (
    <div className="grpc-root">
      <Style />
      <div id="app" className={collapsed ? "collapsed" : ""}>
        <aside className="sidebar">
          <div className="side-profile">
            <div className="avatar">RS</div>
            <div>
              <div className="spn">Insp. R. Sharma</div>
              <div className="spr"><span className="dot-online"></span>Online</div>
            </div>
          </div>
          <nav className="nav">
            {NAV.map((n) => {
              const active = tab === n.id || (tab === "detail" && n.id === "complaints");
              const pendingCount = complaints.filter((c) => c.status === "pending").length;
              return (
                <div key={n.id} className={`nav-item ${active ? "active" : ""}`} onClick={() => goTab(n.id)}>
                  <Icon name={n.icon} />
                  <span>{n.label}</span>
                  {n.id === "complaints" && <span className="nav-badge">{pendingCount}</span>}
                </div>
              );
            })}
          </nav>
        </aside>

        <div className="main">
          <div className="topbar">
            <button className="tb-menu" onClick={() => setCollapsed((c) => !c)} title="Toggle menu"><Icon name="menu" /></button>
            <h1>{TITLES[tab]}</h1>
            <div className="topbar-right">
              <button className="tb-icon-btn" title="Notifications"><Icon name="bell" /><span className="tb-dot"></span></button>
              <div className="profile-chip">
                <div className="avatar-sm">RS</div>
                <div><div className="pn">R. Sharma</div><div className="pr">GRP Inspector</div></div>
              </div>
            </div>
          </div>

          <div className="content">
            {tab === "dashboard" && (
              <Dashboard
                dashFilter={dashFilter} setDashFilter={setDashFilter}
                dashList={dashList} dashMetrics={dashMetrics}
                goTab={goTab} viewComplaint={viewComplaint}
              />
            )}
            {tab === "complaints" && (
              <ComplaintsList
                listFilter={listFilter} setListFilter={setListFilter}
                allCount={complaints.length}
                complaints={complaints} listResults={listResults}
                viewComplaint={viewComplaint}
                tableRef={complaintsTableRef}
                onCopy={() => doCopy(complaintsTableRef.current, "complaints")}
                onCSV={() => doCSV(complaintsTableRef.current, "complaints")}
                onPrint={doPrint}
              />
            )}
            {tab === "detail" && (
              <ComplaintDetail
                complaint={complaints.find((c) => c.id === selectedId)}
                goTab={() => goTab("complaints")}
                pendingAction={pendingAction} selectAction={selectAction} cancelAction={cancelAction}
                remarkText={remarkText} setRemarkText={setRemarkText}
                confirmAction={confirmAction}
              />
            )}
            {tab === "create-user" && (
              <CreateUser
                users={users} usersSearch={usersSearch} setUsersSearch={setUsersSearch}
                onSubmit={handleCreateUser}
                tableRef={usersTableRef}
                onCopy={() => doCopy(usersTableRef.current, "users")}
                onCSV={() => doCSV(usersTableRef.current, "users")}
                onPrint={doPrint}
                editingUserId={editingUserId} editDraft={editDraft}
                startEditUser={startEditUser} cancelEditUser={cancelEditUser}
                updateEditDraft={updateEditDraft} saveEditUser={saveEditUser}
                deleteUser={deleteUser}
              />
            )}
            {tab === "reports" && (
              <Reports
                complaints={complaints}
                tableRef={reportTableRef}
                onCopy={() => doCopy(reportTableRef.current, "reportSummary")}
                onCSV={() => doCSV(reportTableRef.current, "reportSummary")}
                onPrint={doPrint}
              />
            )}
          </div>
        </div>
      </div>

      <div id="toast-wrap">
        {toasts.map((t) => (
          <div className="toast" key={t.id}><Icon name={t.icoName} /><span>{t.msg}</span></div>
        ))}
      </div>
    </div>
  );
}

/* ================= DASHBOARD ================= */
function Dashboard({ dashFilter, setDashFilter, dashList, dashMetrics, goTab, viewComplaint }) {
  const m = dashMetrics;
  const rangeLabel = { today: "Today", yesterday: "Yesterday", week: "Last 7 Days", month: "This Month", custom: "Custom Range" }[dashFilter.range];
  const catCounts = CATEGORIES.map((cat, i) => ({ cat, count: dashList.filter((c) => c.category === cat).length, color: CAT_COLORS[i] })).filter((x) => x.count > 0).sort((a, b) => b.count - a.count);
  const maxCat = Math.max(1, ...catCounts.map((c) => c.count));

  const donutData = [
    { label: "Pending", count: m.pending, color: "var(--amber-500)" },
    { label: "FIR Registered", count: m.fir, color: "var(--red-500)" },
    { label: "Action Taken", count: m.action, color: "var(--green-600)" },
    { label: "Zero FIR Registered", count: m.noAction, color: "var(--slate-500)" },
  ];
  let acc = 0;
  const gradParts = donutData.map((seg) => {
    const pct = m.total ? (seg.count / m.total) * 100 : 0;
    const part = `${seg.color} ${acc}% ${acc + pct}%`;
    acc += pct;
    return part;
  });
  const donutStyle = m.total ? { background: `conic-gradient(${gradParts.join(",")})` } : { background: "var(--slate-100)" };

  const recent = [...dashList].sort((a, b) => parseDT(b.incidentDate) - parseDT(a.incidentDate)).slice(0, 6);

  return (
    <>
      <div className="filterbar">
        <span className="fb-label" style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="calendar" /> Range</span>
        {["today", "yesterday", "week", "month"].map((r) => (
          <button key={r} className={`chip ${dashFilter.range === r ? "active" : ""}`} onClick={() => setDashFilter((f) => ({ ...f, range: r }))}>
            {{ today: "Today", yesterday: "Yesterday", week: "Last 7 Days", month: "This Month" }[r]}
          </button>
        ))}
        <div className="fb-sep"></div>
        <input type="date" className="fb-date" value={dashFilter.from} onChange={(e) => setDashFilter((f) => ({ ...f, from: e.target.value }))} />
        <span style={{ color: "var(--text-400)", fontSize: 12 }}>to</span>
        <input type="date" className="fb-date" value={dashFilter.to} onChange={(e) => setDashFilter((f) => ({ ...f, to: e.target.value }))} />
        <button className={`btn btn-sm ${dashFilter.range === "custom" ? "btn-teal" : ""}`} onClick={() => setDashFilter((f) => ({ ...f, range: "custom" }))}>Apply</button>
        <div className="fb-sep"></div>
        <span className="fb-label">Category</span>
        <select className="fb-select" value={dashFilter.category} onChange={(e) => setDashFilter((f) => ({ ...f, category: e.target.value }))}>
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="metric-row">
        <div className="metric-card"><div className="mi" style={{ background: "var(--slate-100)", color: "var(--teal-700)" }}><Icon name="layers" /></div><div className="mv">{m.total}</div><div className="ml">Total Complaints · {rangeLabel}</div></div>
        <div className="metric-card"><div className="mi" style={{ background: "var(--amber-100)", color: "#8a6614" }}><Icon name="clock" /></div><div className="mv" style={{ color: "#8a6614" }}>{m.pending}</div><div className="ml">Pending Review</div></div>
        <div className="metric-card"><div className="mi" style={{ background: "var(--red-100)", color: "#a12727" }}><Icon name="shield" /></div><div className="mv" style={{ color: "#a12727" }}>{m.fir}</div><div className="ml">FIR Registered</div></div>
        <div className="metric-card"><div className="mi" style={{ background: "var(--green-100)", color: "#1e6e46" }}><Icon name="check" /></div><div className="mv" style={{ color: "#1e6e46" }}>{m.action}</div><div className="ml">Action Taken</div></div>
        <div className="metric-card"><div className="mi" style={{ background: "var(--slate-100)", color: "#48586a" }}><Icon name="x" /></div><div className="mv" style={{ color: "#48586a" }}>{m.noAction}</div><div className="ml">Zero FIR Registered</div></div>
      </div>

      <div className="chart-row">
        <div className="card card-pad">
          <div className="section-title"><Icon name="bars" /> Complaints by Category</div>
          {catCounts.length ? catCounts.map((c) => (
            <div className="cat-bar-row" key={c.cat}>
              <div className="cat-bar-label" title={c.cat}>{c.cat}</div>
              <div className="cat-bar-track"><div className="cat-bar-fill" style={{ width: `${(c.count / maxCat) * 100}%`, background: c.color }}></div></div>
              <div className="cat-bar-count">{c.count}</div>
            </div>
          )) : <div className="empty"><Icon name="layers" /><div>No complaints in this range</div></div>}
        </div>
        <div className="card card-pad">
          <div className="section-title"><Icon name="layers" /> Status Distribution</div>
          <div className="donut-wrap">
            <div className="donut" style={donutStyle}><div className="donut-center"><div className="n">{m.total}</div><div className="l">Total</div></div></div>
            <div className="legend">{donutData.map((s) => <div className="legend-item" key={s.label}><span className="legend-dot" style={{ background: s.color }}></span>{s.label} ({s.count})</div>)}</div>
          </div>
        </div>
      </div>

      <div className="card card-pad">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div className="section-title" style={{ margin: 0 }}><Icon name="alert" /> Recent Complaints</div>
          <button className="btn btn-sm btn-ghost" onClick={() => goTab("complaints")}>View All <Icon name="chevronRight" /></button>
        </div>
        <div className="tbl-wrap"><table>
          <thead><tr><th>Ref No.</th><th>Complainant</th><th>Category</th><th>Train</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {recent.length ? recent.map((c) => (
              <tr className="clickable" key={c.id} onClick={() => viewComplaint(c.id)}>
                <td className="refno">{c.refNo}</td>
                <td>{c.complainantName}<div className="subtext">{c.mobile}</div></td>
                <td>{c.category}</td>
                <td>{c.trainNo ? `${c.trainNo} · ${c.trainName}` : "—"}</td>
                <td>{fmtD(c.incidentDate)}</td>
                <td><StatusBadge status={c.status} /></td>
              </tr>
            )) : <tr><td colSpan={6}><div className="empty"><Icon name="alert" /><div>No complaints found for this filter</div></div></td></tr>}
          </tbody>
        </table></div>
      </div>
    </>
  );
}

/* ================= COMPLAINTS LIST ================= */
function ComplaintsList({ listFilter, setListFilter, allCount, complaints, listResults, viewComplaint, tableRef, onCopy, onCSV, onPrint }) {
  const pageSize = 10;
  const rows = listResults.slice(0, pageSize);
  const counts = {
    all: allCount,
    pending: complaints.filter((c) => c.status === "pending").length,
    fir: complaints.filter((c) => c.status === "fir").length,
    action: complaints.filter((c) => c.status === "action").length,
    "no-action": complaints.filter((c) => c.status === "no-action").length,
  };
  return (
    <>
      <div className="filterbar">
        {["all", "pending", "fir", "action", "no-action"].map((s) => (
          <button key={s} className={`chip ${listFilter.status === s ? "active" : ""}`} onClick={() => setListFilter((f) => ({ ...f, status: s }))}>
            {s === "all" ? "All" : statusLabel(s)} ({counts[s]})
          </button>
        ))}
        <div className="fb-sep"></div>
        <span className="fb-label">Category</span>
        <select className="fb-select" value={listFilter.category} onChange={(e) => setListFilter((f) => ({ ...f, category: e.target.value }))}>
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="card card-pad">
        <div className="table-toolbar">
          <div className="search-box"><Icon name="filter" /><input type="text" placeholder="Search ref no, name, train no, mobile..." value={listFilter.search} onChange={(e) => setListFilter((f) => ({ ...f, search: e.target.value }))} /></div>
          <button className="btn btn-sm" onClick={onCopy}><Icon name="copy" /> Copy</button>
          <button className="btn btn-sm" onClick={onCSV}><Icon name="download" /> Excel</button>
          <button className="btn btn-sm" onClick={onPrint}><Icon name="print" /> PDF</button>
        </div>
        <div className="tbl-wrap"><table ref={tableRef}>
          <thead><tr><th>Ref No.</th><th>Complainant</th><th>Category</th><th>Train / Station</th><th>Zone/Div</th><th>Incident Date</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.length ? rows.map((c) => (
              <tr className="clickable" key={c.id} onClick={() => viewComplaint(c.id)}>
                <td className="refno">{c.refNo}<div className="subtext">{c.department}</div></td>
                <td>{c.complainantName}<div className="subtext">{c.mobile}</div></td>
                <td>{c.category}</td>
                <td>{c.trainNo ? `${c.trainNo} — ${c.trainName}` : "—"}</td>
                <td>{c.zone}/{c.division}</td>
                <td>{fmtD(c.incidentDate)}</td>
                <td><StatusBadge status={c.status} /></td>
                <td><Icon name="chevronRight" /></td>
              </tr>
            )) : <tr><td colSpan={8}><div className="empty"><Icon name="alert" /><div>No complaints match your filters</div></div></td></tr>}
          </tbody>
        </table></div>
        <div className="pagination">
          <span>Showing {rows.length ? "1" : "0"} to {rows.length} of {listResults.length} entries</span>
          <div className="page-btns"><button className="active">1</button>{listResults.length > pageSize && <button>2</button>}</div>
        </div>
      </div>
    </>
  );
}

/* ================= COMPLAINT DETAIL ================= */
function InfoItem({ label, value }) {
  return (
    <div className="info-item">
      <div className="il">{label}</div>
      <div className="iv">{isEmpty(value) ? "—" : value}</div>
    </div>
  );
}

function ComplaintDetail({ complaint: c, goTab, pendingAction, selectAction, cancelAction, remarkText, setRemarkText, confirmAction }) {
  if (!c) return <div className="empty">Complaint not found.</div>;

  const actions = [
    { key: "fir", label: "FIR Registered", icon: "shield", cls: "fir" },
    { key: "action", label: "Action Taken", icon: "check", cls: "action" },
    { key: "no-action", label: "Zero FIR Registered", icon: "x", cls: "no-action" },
  ];
  const isLocked = c.status !== "pending";
  const lastEntry = c.timeline[c.timeline.length - 1];

  // System / reference fields sourced from the raw complaint record
  const sysFields = [
    { label: "Complaint ID", value: c.complaintId },
    { label: "Sub-Complaint ID", value: c.subComplaintId },
    { label: "Complainant Email", value: c.complainantEmail },
    { label: "PNR / UTS No.", value: c.pnr, extra: c.pnrFlag ? ` (${FLAG_MAP[c.pnrFlag] || c.pnrFlag})` : "" },
    { label: "Complaint Mode", value: c.complaintMode ? (MODE_MAP[c.complaintMode] || c.complaintMode) : null },
    { label: "Channel Type", value: c.channelType ? (CHANNEL_CODE_MAP[c.channelType] || c.channelType) : null },
    { label: "Place Type", value: c.placeType ? (PLACE_MAP[c.placeType] || c.placeType) : null },
    { label: "Boarding Station", value: c.boardingStation },
    { label: "Station Name / Code", value: c.stationName ? `${c.stationName}${c.stationCode ? " (" + c.stationCode + ")" : ""}` : null },
    { label: "Complaint Start Date", value: c.startDate },
    { label: "Physical Coach No.", value: c.physicalCoachNo },
    { label: "Physical Coach Type", value: c.physicalCoachType },
    { label: "RPF Operator", value: c.rpfOperatorName },
    { label: "RPF Operator Mobile", value: c.rpfOperatorMobile },
  ].filter((f) => !isEmpty(f.value));

  let actionPanelInner;
  if (isLocked) {
    actionPanelInner = (
      <>
        <div className="locked-summary">
          <StatusBadge status={c.status} />
          <div className="ls-row"><Icon name="users" /><span>Recorded by <b>{lastEntry.by}</b></span></div>
          <div className="ls-row"><Icon name="calendar" /><span>On <b>{fmtDT(lastEntry.at)}</b></span></div>
        </div>
        <div className="lock-note"><Icon name="lock" /><span>This complaint has been resolved. The action is final and cannot be changed.</span></div>
      </>
    );
  } else {
    actionPanelInner = (
      <>
        <div className="action-btn-group">
          {actions.map((a) => (
            <button key={a.key} className={`act-btn ${a.cls} ${pendingAction === a.key ? "selected " + a.cls : ""}`} onClick={() => selectAction(a.key)}>
              <Icon name={a.icon} /><span>{a.label}</span>
            </button>
          ))}
        </div>
        {pendingAction && (
          <div className="confirm-box">
            <label style={{ fontSize: 12, fontWeight: 700, color: "var(--text-600)", display: "block", marginBottom: 6 }}>
              Remark for "{statusLabel(pendingAction)}" <span style={{ color: "var(--red-500)" }}>*</span>
            </label>
            <textarea value={remarkText} onChange={(e) => setRemarkText(e.target.value)} placeholder="Enter remarks / action details..."></textarea>
            <div className="confirm-actions">
              <button className="btn btn-primary btn-sm" onClick={() => confirmAction(c.id)}><Icon name="check" /> Confirm {statusLabel(pendingAction)}</button>
              <button className="btn btn-sm" onClick={cancelAction}>Cancel</button>
            </div>
            <div className="lock-note" style={{ marginTop: 12 }}><Icon name="lock" /><span>This action can only be recorded once and cannot be edited afterward.</span></div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <div className="back-link" onClick={goTab}><Icon name="arrowLeft" /> Back to Complaints</div>
      <div className="page-head">
        <div><h2>{c.category}</h2><div className="crumb">Ref No. <b className="refno" style={{ fontSize: 12.5 }}>{c.refNo}</b> &nbsp;•&nbsp; Filed {fmtDT(c.incidentDate)}</div></div>
        <StatusBadge status={c.status} />
      </div>

      <div className="detail-grid">
        <div>
          <div className="card card-pad" style={{ marginBottom: 16 }}>
            <div className="section-title"><Icon name="userplus" /> Complaint Information</div>
            <div className="info-grid">
              <InfoItem label="Complainant" value={c.complainantName} />
              <InfoItem label="Mobile" value={c.mobile} />
              <InfoItem label="PNR / UTS No." value={c.pnr} />
              <InfoItem label="Channel" value={c.channel} />
              <InfoItem label="Zone / Division" value={`${c.zone} / ${c.division}`} />
              <InfoItem label="Department" value={c.department} />
              <InfoItem label="Train No. / Name" value={c.trainNo ? `${c.trainNo} — ${c.trainName}` : null} />
              <InfoItem label="Coach / Berth" value={c.coach ? `${c.coach}${c.berth ? " · Berth " + c.berth : ""}` : c.berthClass} />
              <InfoItem label="Berth Class" value={c.berthClass} />
              <InfoItem label="Incident Date" value={fmtD(c.incidentDate)} />
            </div>
          </div>

          {sysFields.length > 0 && (
            <div className="card card-pad" style={{ marginBottom: 16 }}>
              <div className="section-title"><Icon name="hash" /> System &amp; Reference Details</div>
              <div className="info-grid">
                {sysFields.map((f) => <InfoItem key={f.label} label={f.label} value={f.value ? `${f.value}${f.extra || ""}` : f.value} />)}
              </div>
            </div>
          )}

          <div className="card card-pad" style={{ marginBottom: 16 }}>
            <div className="section-title"><Icon name="file" /> Complaint Description</div>
            <div className="desc-box">{c.description}</div>
            {c.remark && <><div className="il" style={{ marginTop: 14 }}>Latest Remark</div><div className="desc-box" style={{ background: "#fbf7ef", borderColor: "#f0e2c4" }}>{c.remark}</div></>}
          </div>

          <div className="card card-pad">
            <div className="section-title"><Icon name="clock" /> Action Timeline</div>
            <div className="timeline">
              {c.timeline.map((t, i) => {
                const col = t.status === "pending" ? "var(--amber-500)" : t.status === "fir" ? "var(--red-500)" : t.status === "action" ? "var(--green-600)" : "var(--slate-500)";
                return (
                  <div className="tl-item" key={i}>
                    <div className="tl-dot" style={{ background: col }}></div>
                    <div className="tl-body">
                      <div className="tt">{statusLabel(t.status)}</div>
                      <div className="tm">{t.by} · {fmtDT(t.at)}</div>
                      <div className="tr2">{t.note}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <div className="card card-pad action-panel">
            <div className="section-title" style={{ marginBottom: 10 }}><Icon name={isLocked ? "lock" : "shield"} /> {isLocked ? "Action Recorded" : "Take Action"}</div>
            {actionPanelInner}
          </div>
        </div>
      </div>
    </>
  );
}

/* ================= EDIT USER MODAL ================= */
function EditUserModal({ editDraft, updateEditDraft, saveEditUser, cancelEditUser }) {
  if (!editDraft) return null;
  return (
    <div className="modal-overlay" onClick={cancelEditUser}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="section-title" style={{ margin: 0 }}><Icon name="edit" /> Edit User</div>
          <button className="modal-close" onClick={cancelEditUser}><Icon name="x" /></button>
        </div>
        <div className="modal-body">
          <div className="form-grid">
            <div className="form-group"><label>Full Name <span className="req">*</span></label><input value={editDraft.name} onChange={(e) => updateEditDraft("name", e.target.value)} /></div>
            <div className="form-group"><label>Mobile Number <span className="req">*</span></label><input maxLength={10} value={editDraft.mobile} onChange={(e) => updateEditDraft("mobile", e.target.value)} /></div>
            <div className="form-group"><label>Email ID</label><input type="email" value={editDraft.email} onChange={(e) => updateEditDraft("email", e.target.value)} /></div>
            <div className="form-group"><label>Role <span className="req">*</span></label>
              <select value={editDraft.role} onChange={(e) => updateEditDraft("role", e.target.value)}>
                <option>GRP Inspector</option><option>Sub Inspector</option><option>Control Room Operator</option><option>Constable</option><option>Admin</option>
              </select>
            </div>
            <div className="form-group"><label>Zone <span className="req">*</span></label>
              <select value={editDraft.zone} onChange={(e) => updateEditDraft("zone", e.target.value)}>
                {ZONES.map((z) => <option key={z}>{z}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Division <span className="req">*</span></label><input value={editDraft.division} onChange={(e) => updateEditDraft("division", e.target.value)} /></div>
            <div className="form-group"><label>Status</label>
              <select value={editDraft.status} onChange={(e) => updateEditDraft("status", e.target.value)}>
                <option>Active</option><option>Inactive</option>
              </select>
            </div>
          </div>
          <div className="modal-divider"><Icon name="lock" /><span>Change Password (optional)</span></div>
          <div className="form-grid">
            <div className="form-group"><label>New Password</label><input type="password" value={editDraft.newPassword} onChange={(e) => updateEditDraft("newPassword", e.target.value)} placeholder="Leave blank to keep unchanged" /></div>
            <div className="form-group"><label>Confirm New Password</label><input type="password" value={editDraft.confirmPassword} onChange={(e) => updateEditDraft("confirmPassword", e.target.value)} placeholder="Re-enter new password" /></div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={saveEditUser}><Icon name="check" /> Save Changes</button>
          <button className="btn" onClick={cancelEditUser}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

/* ================= CREATE USER ================= */
function CreateUser({ users, usersSearch, setUsersSearch, onSubmit, tableRef, onCopy, onCSV, onPrint, editingUserId, editDraft, startEditUser, cancelEditUser, updateEditDraft, saveEditUser, deleteUser }) {
  const filtered = users.filter((u) => {
    if (!usersSearch) return true;
    const s = usersSearch.toLowerCase();
    return u.name.toLowerCase().includes(s) || u.mobile.includes(s) || u.email.toLowerCase().includes(s);
  });
  return (
    <>
      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <div className="section-title"><Icon name="userplus" /> New Control Room / GRP User</div>
        <form onSubmit={onSubmit}>
          <div className="form-grid">
            <div className="form-group"><label>Full Name <span className="req">*</span></label><input required name="name" placeholder="e.g. Anil Kumar Verma" /></div>
            <div className="form-group"><label>Mobile Number <span className="req">*</span></label><input required name="mobile" maxLength={10} placeholder="10-digit mobile number" /></div>
            <div className="form-group"><label>Email ID</label><input type="email" name="email" placeholder="name@grp.gov.in" /></div>
            <div className="form-group"><label>Role <span className="req">*</span></label>
              <select required name="role" defaultValue="">
                <option value="">Select role</option>
                <option>GRP Inspector</option><option>Sub Inspector</option><option>Control Room Operator</option><option>Constable</option><option>Admin</option>
              </select>
            </div>
            <div className="form-group"><label>Zone <span className="req">*</span></label>
              <select required name="zone" defaultValue="">
                <option value="">Select zone</option>
                {ZONES.map((z) => <option key={z}>{z}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Division <span className="req">*</span></label><input required name="division" placeholder="e.g. SEE" /></div>
            <div className="form-group"><label>Police Station / Control Room</label><input name="station" placeholder="e.g. Bhubaneswar GRP Outpost" /></div>
            <div className="form-group"><label>Password <span className="req">*</span></label><input required type="password" name="password" placeholder="Set a temporary password" /></div>
            <div className="form-group"><label>Confirm Password <span className="req">*</span></label><input required type="password" name="password2" placeholder="Re-enter password" /></div>
          </div>
          <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary"><Icon name="userplus" /> Create User</button>
            <button type="reset" className="btn">Clear Form</button>
          </div>
        </form>
      </div>

      <div className="card card-pad">
        <div className="table-toolbar">
          <div className="section-title" style={{ margin: 0, flex: 1 }}><Icon name="users" /> Control Room Users ({users.length})</div>
          <div className="search-box" style={{ maxWidth: 220 }}><Icon name="filter" /><input type="text" placeholder="Search users..." value={usersSearch} onChange={(e) => setUsersSearch(e.target.value)} /></div>
          <button className="btn btn-sm" onClick={onCopy}><Icon name="copy" /> Copy</button>
          <button className="btn btn-sm" onClick={onCSV}><Icon name="download" /> Excel</button>
          <button className="btn btn-sm" onClick={onPrint}><Icon name="print" /> PDF</button>
        </div>
        <div className="tbl-wrap"><table ref={tableRef}>
          <thead><tr><th>Name</th><th>Mobile</th><th>Email</th><th>Role</th><th>Zone/Div</th><th>Status</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.length ? filtered.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.mobile}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.zone}/{u.division}</td>
                <td><span className={`badge ${u.status === "Active" ? "action" : "no-action"}`}><span className="badge-dot"></span>{u.status}</span></td>
                <td>{u.created}</td>
                <td style={{ display: "flex", gap: 6 }}>
                  <button className="btn btn-sm btn-ghost" style={{ padding: 5 }} title="Edit user" onClick={() => startEditUser(u)}><Icon name="edit" /></button>
                  <button className="btn btn-sm btn-ghost" style={{ padding: 5, color: "var(--red-500)" }} title="Remove user" onClick={() => deleteUser(u)}><Icon name="x" /></button>
                </td>
              </tr>
            )) : <tr><td colSpan={8}><div className="empty"><Icon name="users" /><div>No users found</div></div></td></tr>}
          </tbody>
        </table></div>
        <div className="pagination"><span>Showing 1 to {filtered.length} of {users.length} entries</span></div>
      </div>

      <EditUserModal editDraft={editDraft} updateEditDraft={updateEditDraft} saveEditUser={saveEditUser} cancelEditUser={cancelEditUser} />
    </>
  );
}

/* ================= REPORTS (no zone breakdown — Control Room is the lowest tier) ================= */
function Reports({ complaints, tableRef, onCopy, onCSV, onPrint }) {
  const total = complaints.length;
  const byCat = CATEGORIES.map((cat, i) => ({ cat, count: complaints.filter((c) => c.category === cat).length, color: CAT_COLORS[i] })).filter((x) => x.count > 0);
  const maxCat = Math.max(1, ...byCat.map((c) => c.count));
  const byStatus = ["pending", "fir", "action", "no-action"].map((s) => ({ status: s, count: complaints.filter((c) => c.status === s).length }));

  return (
    <>
      <div className="filterbar">
        <span className="fb-label" style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="file" /> Report Type</span>
        <select className="fb-select" defaultValue="Complaint Summary">
          <option>Complaint Summary</option>
          <option>Category-wise</option>
          <option>Officer Action Log</option>
        </select>
        <div className="fb-sep"></div>
        <input type="date" className="fb-date" /><span style={{ color: "var(--text-400)", fontSize: 12 }}>to</span><input type="date" className="fb-date" />
        <div className="fb-sep"></div>
        <button className="btn btn-sm" onClick={onCopy}><Icon name="copy" /> Copy</button>
        <button className="btn btn-sm" onClick={onCSV}><Icon name="download" /> Excel</button>
        <button className="btn btn-sm btn-teal" onClick={onPrint}><Icon name="print" /> PDF</button>
      </div>

      <div className="two-col" style={{ marginBottom: 16 }}>
        <div className="card card-pad">
          <div className="section-title"><Icon name="bars" /> Complaints by Category</div>
          {byCat.map((c) => (
            <div className="cat-bar-row" key={c.cat}>
              <div className="cat-bar-label" title={c.cat}>{c.cat}</div>
              <div className="cat-bar-track"><div className="cat-bar-fill" style={{ width: `${(c.count / maxCat) * 100}%`, background: c.color }}></div></div>
              <div className="cat-bar-count">{c.count}</div>
            </div>
          ))}
        </div>
        <div className="card card-pad">
          <div className="section-title"><Icon name="shield" /> Action Summary</div>
          {byStatus.map((s) => (
            <div className="cat-bar-row" key={s.status}>
              <div className="cat-bar-label">{statusLabel(s.status)}</div>
              <div className="cat-bar-track"><div className="cat-bar-fill" style={{ width: `${total ? (s.count / total) * 100 : 0}%`, background: s.status === "pending" ? "var(--amber-500)" : s.status === "fir" ? "var(--red-500)" : s.status === "action" ? "var(--green-600)" : "var(--slate-500)" }}></div></div>
              <div className="cat-bar-count">{s.count}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card card-pad">
        <div className="section-title"><Icon name="layers" /> Category-wise Complaint Report</div>
        <div className="tbl-wrap"><table ref={tableRef}>
          <thead><tr><th>Category</th><th>Total</th><th>Pending</th><th>FIR Registered</th><th>Action Taken</th><th>Zero FIR Registered</th><th>% of Total</th></tr></thead>
          <tbody>
            {byCat.map((c) => {
              const items = complaints.filter((x) => x.category === c.cat);
              const p = items.filter((x) => x.status === "pending").length, f = items.filter((x) => x.status === "fir").length, a = items.filter((x) => x.status === "action").length, n = items.filter((x) => x.status === "no-action").length;
              return (
                <tr key={c.cat}>
                  <td><span style={{ display: "inline-block", width: 9, height: 9, borderRadius: "50%", background: c.color, marginRight: 8 }}></span>{c.cat}</td>
                  <td><b>{items.length}</b></td><td>{p}</td><td>{f}</td><td>{a}</td><td>{n}</td>
                  <td>{total ? (items.length / total * 100).toFixed(1) : "0.0"}%</td>
                </tr>
              );
            })}
          </tbody>
        </table></div>
      </div>
    </>
  );
}

/* ================= STYLES ================= */
function Style() {
  return (
    <style>{`
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap');
.grpc-root, .grpc-root *{box-sizing:border-box;}
.grpc-root{
  --sidebar-bg:#12233b; --sidebar-bg-2:#0d1a2d; --sidebar-text:#b9c8d8; --sidebar-text-dim:#7c90a3;
  --topbar-blue:#2d7dbd; --topbar-blue-dark:#22608f; --orange-500:#e8791e; --orange-600:#c9660f;
  --red-500:#d64545; --red-100:#fbe6e6; --green-600:#2f9161; --green-100:#e4f3ec; --amber-500:#e0a422; --amber-100:#fbf1de;
  --slate-500:#64798a; --slate-100:#eef1f5; --teal-700:#1a6a86; --teal-600:#1f86a8;
  --bg:#f3f5f8; --card:#ffffff; --border:#e4e8ee; --text-900:#182636; --text-600:#5b6b7a; --text-400:#97a5b2;
  font-family:'Noto Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; background:var(--bg); color:var(--text-900); -webkit-font-smoothing:antialiased;
}
.grpc-root h1,.grpc-root h2,.grpc-root h3{font-family:'Noto Sans',sans-serif;font-weight:700;letter-spacing:-.01em;}
.grpc-root .icon{width:18px;height:18px;flex-shrink:0;}
.grpc-root a{color:inherit;text-decoration:none;}
.grpc-root button{font-family:inherit;cursor:pointer;}
.grpc-root input,.grpc-root select,.grpc-root textarea{font-family:inherit;}
.grpc-root #app{display:flex;min-height:100vh;position:relative;}
.grpc-root .sidebar{width:230px;flex-shrink:0;background:linear-gradient(180deg,var(--sidebar-bg),var(--sidebar-bg-2));position:sticky;top:0;align-self:flex-start;height:100vh;display:flex;flex-direction:column;color:var(--sidebar-text);z-index:30;transition:margin .2s ease;}
.grpc-root #app.collapsed .sidebar{margin-left:-230px;}
.grpc-root .side-profile{display:flex;align-items:center;gap:11px;padding:20px 18px;border-bottom:1px solid rgba(255,255,255,.08);}
.grpc-root .side-profile .avatar{width:38px;height:38px;border-radius:50%;background:var(--topbar-blue);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;font-family:'Noto Sans',sans-serif;flex-shrink:0;}
.grpc-root .side-profile .spn{font-size:14px;font-weight:600;color:#fff;line-height:1.3;}
.grpc-root .side-profile .spr{font-size:11.5px;color:#8fdca9;display:flex;align-items:center;gap:5px;margin-top:2px;}
.grpc-root .dot-online{width:7px;height:7px;border-radius:50%;background:#3fbf6f;display:inline-block;}
.grpc-root .nav{padding:14px 10px;flex:1;overflow-y:auto;}
.grpc-root .nav-item{display:flex;align-items:center;gap:12px;padding:11px 13px;border-radius:8px;font-size:14px;font-weight:500;color:var(--sidebar-text);margin-bottom:2px;border-left:3px solid transparent;transition:.15s;cursor:pointer;}
.grpc-root .nav-item:hover{background:rgba(255,255,255,.06);color:#fff;}
.grpc-root .nav-item.active{background:rgba(232,121,30,.14);color:#fff;border-left-color:var(--orange-500);}
.grpc-root .nav-badge{margin-left:auto;background:var(--red-500);color:#fff;font-size:10.5px;font-weight:700;padding:1px 7px;border-radius:20px;}
.grpc-root .main{flex:1;display:flex;flex-direction:column;min-width:0;}
.grpc-root .topbar{height:60px;background:linear-gradient(90deg,var(--topbar-blue),var(--topbar-blue-dark));display:flex;align-items:center;padding:0 22px;gap:16px;position:sticky;top:0;z-index:15;box-shadow:0 1px 4px rgba(10,30,45,.12);}
.grpc-root .tb-menu{background:rgba(255,255,255,.14);border:none;color:#fff;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.grpc-root .tb-menu:hover{background:rgba(255,255,255,.24);}
.grpc-root .topbar h1{color:#fff;font-size:20px;font-weight:700;letter-spacing:0;margin:0;flex-shrink:0;}
.grpc-root .topbar-right{margin-left:auto;display:flex;align-items:center;gap:14px;}
.grpc-root .tb-icon-btn{position:relative;color:#eaf4fb;background:rgba(255,255,255,.12);border:none;width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;}
.grpc-root .tb-icon-btn:hover{background:rgba(255,255,255,.22);}
.grpc-root .tb-dot{position:absolute;top:6px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--orange-500);border:1.5px solid var(--topbar-blue-dark);}
.grpc-root .profile-chip{display:flex;align-items:center;gap:9px;padding-left:14px;border-left:1px solid rgba(255,255,255,.2);}
.grpc-root .avatar-sm{width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;font-family:'Noto Sans',sans-serif;}
.grpc-root .profile-chip .pn{color:#fff;font-size:13px;font-weight:600;line-height:1.2;}
.grpc-root .profile-chip .pr{color:#dcf0fa;font-size:11px;line-height:1.2;}
.grpc-root .content{padding:22px 26px 60px;max-width:1360px;}
.grpc-root .page-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px;}
.grpc-root .page-head h2{font-size:22px;font-weight:700;margin:0;}
.grpc-root .crumb{font-size:12.5px;color:var(--text-600);}
.grpc-root .crumb b{color:var(--text-900);}
.grpc-root .card{background:var(--card);border:1px solid var(--border);border-radius:10px;}
.grpc-root .card-pad{padding:18px 20px;}
.grpc-root .section-title{font-size:14.5px;font-weight:700;color:var(--text-900);display:flex;align-items:center;gap:8px;margin:0 0 14px;}
.grpc-root .section-title .icon{color:var(--teal-600);width:17px;height:17px;}
.grpc-root .filterbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--card);border:1px solid var(--border);border-radius:10px;padding:13px 16px;margin-bottom:18px;}
.grpc-root .chip{padding:7px 14px;border-radius:20px;font-size:12.5px;font-weight:600;border:1px solid var(--border);background:#fff;color:var(--text-600);}
.grpc-root .chip.active{background:var(--teal-700);color:#fff;border-color:var(--teal-700);}
.grpc-root .chip:hover:not(.active){background:var(--slate-100);}
.grpc-root .fb-sep{width:1px;height:22px;background:var(--border);margin:0 2px;}
.grpc-root .fb-date{border:1px solid var(--border);border-radius:8px;padding:7px 10px;font-size:12.5px;color:var(--text-900);}
.grpc-root .fb-select{border:1px solid var(--border);border-radius:8px;padding:7px 12px;font-size:12.5px;color:var(--text-900);background:#fff;}
.grpc-root .fb-label{font-size:11.5px;color:var(--text-400);font-weight:600;text-transform:uppercase;letter-spacing:.4px;}
.grpc-root .btn{display:inline-flex;align-items:center;gap:6px;padding:8px 15px;border-radius:8px;font-size:12.5px;font-weight:700;border:1px solid var(--border);background:#fff;color:var(--text-900);}
.grpc-root .btn:hover{background:var(--slate-100);}
.grpc-root .btn-primary{background:var(--orange-500);border-color:var(--orange-500);color:#fff;}
.grpc-root .btn-primary:hover{background:var(--orange-600);}
.grpc-root .btn-teal{background:var(--teal-700);border-color:var(--teal-700);color:#fff;}
.grpc-root .btn-teal:hover{background:var(--teal-600);}
.grpc-root .btn-ghost{background:transparent;}
.grpc-root .btn-sm{padding:6px 11px;font-size:11.5px;}
.grpc-root .metric-row{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:20px;}
.grpc-root .metric-card{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:16px 18px;position:relative;}
.grpc-root .metric-card .mv{font-size:27px;font-weight:800;font-family:'Noto Sans',sans-serif;line-height:1;letter-spacing:-.01em;}
.grpc-root .metric-card .ml{font-size:11.5px;color:var(--text-600);margin-top:6px;font-weight:600;}
.grpc-root .metric-card .mi{position:absolute;top:15px;right:15px;width:32px;height:32px;border-radius:9px;display:flex;align-items:center;justify-content:center;}
.grpc-root .chart-row{display:grid;grid-template-columns:1.4fr 1fr;gap:14px;margin-bottom:20px;}
.grpc-root .cat-bar-row{display:flex;align-items:center;gap:10px;margin-bottom:12px;}
.grpc-root .cat-bar-label{width:170px;flex-shrink:0;font-size:12.5px;color:var(--text-900);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.grpc-root .cat-bar-track{flex:1;height:8px;background:var(--slate-100);border-radius:5px;overflow:hidden;}
.grpc-root .cat-bar-fill{height:100%;border-radius:5px;}
.grpc-root .cat-bar-count{width:26px;text-align:right;font-size:12.5px;font-weight:700;color:var(--text-600);}
.grpc-root .donut-wrap{display:flex;flex-direction:column;align-items:center;gap:14px;}
.grpc-root .donut{width:140px;height:140px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;}
.grpc-root .donut::after{content:'';position:absolute;width:90px;height:90px;background:var(--card);border-radius:50%;}
.grpc-root .donut-center{position:relative;z-index:2;text-align:center;}
.grpc-root .donut-center .n{font-size:22px;font-weight:800;font-family:'Noto Sans',sans-serif;}
.grpc-root .donut-center .l{font-size:10px;color:var(--text-600);text-transform:uppercase;letter-spacing:.5px;}
.grpc-root .legend{display:flex;flex-wrap:wrap;gap:9px 16px;justify-content:center;}
.grpc-root .legend-item{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--text-600);font-weight:600;}
.grpc-root .legend-dot{width:9px;height:9px;border-radius:50%;}
.grpc-root table{width:100%;border-collapse:collapse;font-size:13px;}
.grpc-root thead th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.5px;color:var(--text-400);font-weight:700;padding:10px 14px;border-bottom:1.5px solid var(--border);white-space:nowrap;}
.grpc-root tbody td{padding:12px 14px;border-bottom:1px solid var(--border);color:var(--text-900);vertical-align:middle;}
.grpc-root tbody tr{transition:.1s;}
.grpc-root tbody tr.clickable:hover{background:#f5f9fb;cursor:pointer;}
.grpc-root .tbl-wrap{overflow-x:auto;}
.grpc-root .refno{font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--teal-700);font-weight:600;}
.grpc-root .subtext{font-size:11.5px;color:var(--text-400);margin-top:2px;}
.grpc-root .badge{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:700;padding:5px 11px;border-radius:20px;text-transform:capitalize;}
.grpc-root .badge-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;}
.grpc-root .badge.pending{background:var(--amber-100);color:#8a6614;}
.grpc-root .badge.pending .badge-dot{background:var(--amber-500);}
.grpc-root .badge.fir{background:var(--red-100);color:#a12727;}
.grpc-root .badge.fir .badge-dot{background:var(--red-500);}
.grpc-root .badge.action{background:var(--green-100);color:#1e6e46;}
.grpc-root .badge.action .badge-dot{background:var(--green-600);}
.grpc-root .badge.no-action{background:var(--slate-100);color:#48586a;}
.grpc-root .badge.no-action .badge-dot{background:var(--slate-500);}
.grpc-root .table-toolbar{display:flex;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap;}
.grpc-root .search-box{display:flex;align-items:center;gap:8px;border:1px solid var(--border);border-radius:8px;padding:8px 12px;flex:1;max-width:280px;background:#fff;}
.grpc-root .search-box input{border:none;outline:none;font-size:12.5px;width:100%;}
.grpc-root .search-box .icon{color:var(--text-400);width:15px;height:15px;}
.grpc-root .pagination{display:flex;align-items:center;justify-content:space-between;margin-top:14px;font-size:12.5px;color:var(--text-600);}
.grpc-root .page-btns{display:flex;gap:4px;}
.grpc-root .page-btns button{width:30px;height:30px;border-radius:7px;border:1px solid var(--border);background:#fff;font-size:12.5px;font-weight:600;color:var(--text-600);}
.grpc-root .page-btns button.active{background:var(--teal-700);color:#fff;border-color:var(--teal-700);}
.grpc-root .detail-grid{display:grid;grid-template-columns:1fr 320px;gap:16px;align-items:start;}
.grpc-root .back-link{display:inline-flex;align-items:center;gap:6px;color:var(--teal-700);font-size:13px;font-weight:700;margin-bottom:14px;cursor:pointer;}
.grpc-root .back-link:hover{text-decoration:underline;}
.grpc-root .info-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 20px;}
.grpc-root .info-item .il{font-size:11px;text-transform:uppercase;letter-spacing:.4px;color:var(--text-400);font-weight:700;margin-bottom:4px;}
.grpc-root .info-item .iv{font-size:14px;color:var(--text-900);font-weight:600;}
.grpc-root .desc-box{background:#f7fafb;border:1px solid var(--border);border-radius:9px;padding:14px 16px;font-size:13.5px;line-height:1.6;color:var(--text-900);margin-top:6px;}
.grpc-root .timeline{margin-top:6px;}
.grpc-root .tl-item{display:flex;gap:12px;padding-bottom:18px;position:relative;}
.grpc-root .tl-item:last-child{padding-bottom:0;}
.grpc-root .tl-item::before{content:'';position:absolute;left:5.5px;top:16px;bottom:0;width:1.5px;background:var(--border);}
.grpc-root .tl-item:last-child::before{display:none;}
.grpc-root .tl-dot{width:13px;height:13px;border-radius:50%;flex-shrink:0;margin-top:2px;border:2px solid #fff;box-shadow:0 0 0 1.5px var(--border);}
.grpc-root .tl-body .tt{font-size:13px;font-weight:700;color:var(--text-900);}
.grpc-root .tl-body .tm{font-size:11.5px;color:var(--text-400);margin:1px 0 4px;}
.grpc-root .tl-body .tr2{font-size:12.5px;color:var(--text-600);line-height:1.5;}
.grpc-root .action-panel .badge{font-size:13px;padding:7px 14px;}
.grpc-root .action-btn-group{display:flex;flex-direction:column;gap:8px;}
.grpc-root .act-btn{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:9px;border:1.5px solid var(--border);background:#fff;font-size:13px;font-weight:700;color:var(--text-900);width:100%;text-align:left;}
.grpc-root .act-btn .icon{width:19px;height:19px;}
.grpc-root .act-btn.fir:hover{border-color:var(--red-500);background:var(--red-100);}
.grpc-root .act-btn.action:hover{border-color:var(--green-600);background:var(--green-100);}
.grpc-root .act-btn.no-action:hover{border-color:var(--slate-500);background:var(--slate-100);}
.grpc-root .act-btn.selected.fir{border-color:var(--red-500);background:var(--red-100);}
.grpc-root .act-btn.selected.action{border-color:var(--green-600);background:var(--green-100);}
.grpc-root .act-btn.selected.no-action{border-color:var(--slate-500);background:var(--slate-100);}
.grpc-root .confirm-box{margin-top:14px;padding-top:14px;border-top:1px dashed var(--border);}
.grpc-root .confirm-box textarea{width:100%;border:1px solid var(--border);border-radius:8px;padding:10px 12px;font-size:13px;resize:vertical;min-height:70px;font-family:inherit;}
.grpc-root .confirm-actions{display:flex;gap:8px;margin-top:10px;}
.grpc-root .locked-summary{background:#f7fafb;border:1px solid var(--border);border-radius:9px;padding:16px;}
.grpc-root .locked-summary .ls-row{display:flex;gap:9px;font-size:12px;color:var(--text-600);margin-top:10px;}
.grpc-root .locked-summary .ls-row b{color:var(--text-900);}
.grpc-root .lock-note{display:flex;gap:8px;align-items:flex-start;margin-top:14px;font-size:11.5px;color:var(--text-400);line-height:1.5;}
.grpc-root .lock-note .icon{width:14px;height:14px;margin-top:1px;flex-shrink:0;}
.grpc-root .form-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px 20px;}
.grpc-root .form-group{display:flex;flex-direction:column;gap:6px;}
.grpc-root .form-group label{font-size:12px;font-weight:700;color:var(--text-600);}
.grpc-root .form-group label .req{color:var(--red-500);}
.grpc-root .form-group input,.grpc-root .form-group select{border:1px solid var(--border);border-radius:8px;padding:10px 12px;font-size:13.5px;color:var(--text-900);outline:none;}
.grpc-root .form-group input:focus,.grpc-root .form-group select:focus{border-color:var(--teal-600);}
.grpc-root .cell-input{border:1px solid var(--border);border-radius:6px;padding:6px 8px;font-size:12.5px;color:var(--text-900);outline:none;width:100%;}
.grpc-root .cell-input:focus{border-color:var(--teal-600);}
.grpc-root tr.edit-row td{background:#f5f9fb;vertical-align:middle;}
.grpc-root #toast-wrap{position:fixed;top:20px;right:20px;z-index:999;display:flex;flex-direction:column;gap:10px;}
.grpc-root .toast{background:var(--sidebar-bg);color:#fff;padding:13px 18px;border-radius:9px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,.25);border-left:4px solid var(--orange-500);}
.grpc-root .two-col{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.grpc-root .empty{text-align:center;padding:46px 20px;color:var(--text-400);}
.grpc-root .empty .icon{width:34px;height:34px;margin-bottom:10px;}
.grpc-root .modal-overlay{position:fixed;inset:0;background:rgba(10,20,32,.55);display:flex;align-items:center;justify-content:center;z-index:200;padding:20px;}
.grpc-root .modal-card{background:var(--card);border-radius:12px;width:100%;max-width:620px;max-height:88vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,.35);}
.grpc-root .modal-header{display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid var(--border);position:sticky;top:0;background:var(--card);z-index:2;}
.grpc-root .modal-close{width:30px;height:30px;border-radius:8px;border:1px solid var(--border);background:#fff;display:flex;align-items:center;justify-content:center;color:var(--text-600);}
.grpc-root .modal-close:hover{background:var(--slate-100);}
.grpc-root .modal-body{padding:20px 22px;}
.grpc-root .modal-divider{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;color:var(--text-600);text-transform:uppercase;letter-spacing:.4px;margin:20px 0 14px;padding-top:16px;border-top:1px dashed var(--border);}
.grpc-root .modal-footer{display:flex;gap:10px;padding:16px 22px;border-top:1px solid var(--border);position:sticky;bottom:0;background:var(--card);}
@media (max-width:900px){
  .grpc-root .metric-row{grid-template-columns:repeat(2,1fr);}
  .grpc-root .chart-row,.grpc-root .detail-grid,.grpc-root .two-col,.grpc-root .form-grid{grid-template-columns:1fr;}
}
    `}</style>
  );
}
