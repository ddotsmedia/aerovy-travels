// Airports popular with UAE travellers (code | city | country | airport).
export type Airport = { code: string; city: string; country: string; name: string };

const RAW = `
AUH|Abu Dhabi|UAE|Zayed International
DXB|Dubai|UAE|Dubai International
SHJ|Sharjah|UAE|Sharjah International
DWC|Dubai|UAE|Al Maktoum International
RKT|Ras Al Khaimah|UAE|Ras Al Khaimah International
FJR|Fujairah|UAE|Fujairah International
AAN|Al Ain|UAE|Al Ain International
COK|Kochi|India|Cochin International
TRV|Thiruvananthapuram|India|Trivandrum International
CCJ|Kozhikode|India|Calicut International
CNN|Kannur|India|Kannur International
BOM|Mumbai|India|Chhatrapati Shivaji Maharaj
DEL|Delhi|India|Indira Gandhi International
HYD|Hyderabad|India|Rajiv Gandhi International
MAA|Chennai|India|Chennai International
BLR|Bengaluru|India|Kempegowda International
CCU|Kolkata|India|Netaji Subhas Chandra Bose
AMD|Ahmedabad|India|Sardar Vallabhbhai Patel
GOI|Goa|India|Dabolim / Manohar International
PNQ|Pune|India|Pune
JAI|Jaipur|India|Jaipur International
LKO|Lucknow|India|Chaudhary Charan Singh
IXC|Chandigarh|India|Chandigarh
ATQ|Amritsar|India|Sri Guru Ram Dass Jee
CJB|Coimbatore|India|Coimbatore
IXE|Mangaluru|India|Mangalore International
PAT|Patna|India|Jay Prakash Narayan International
TRZ|Trichy|India|Tiruchirappalli International
GOP|Gorakhpur|India|Gorakhpur
KHI|Karachi|Pakistan|Jinnah International
LHE|Lahore|Pakistan|Allama Iqbal International
ISB|Islamabad|Pakistan|Islamabad International
PEW|Peshawar|Pakistan|Bacha Khan International
MUX|Multan|Pakistan|Multan International
SKT|Sialkot|Pakistan|Sialkot International
LYP|Faisalabad|Pakistan|Faisalabad International
DAC|Dhaka|Bangladesh|Hazrat Shahjalal International
CGP|Chattogram|Bangladesh|Shah Amanat International
ZYL|Sylhet|Bangladesh|Osmani International
CMB|Colombo|Sri Lanka|Bandaranaike International
KTM|Kathmandu|Nepal|Tribhuvan International
MLE|Malé|Maldives|Velana International
MNL|Manila|Philippines|Ninoy Aquino International
CEB|Cebu|Philippines|Mactan-Cebu International
BKK|Bangkok|Thailand|Suvarnabhumi
HKT|Phuket|Thailand|Phuket International
KUL|Kuala Lumpur|Malaysia|Kuala Lumpur International
SIN|Singapore|Singapore|Changi
CGK|Jakarta|Indonesia|Soekarno-Hatta
DPS|Bali|Indonesia|Ngurah Rai
SGN|Ho Chi Minh City|Vietnam|Tan Son Nhat
HAN|Hanoi|Vietnam|Noi Bai
HKG|Hong Kong|Hong Kong|Hong Kong International
PEK|Beijing|China|Capital International
PVG|Shanghai|China|Pudong International
CAN|Guangzhou|China|Baiyun International
ICN|Seoul|South Korea|Incheon International
NRT|Tokyo|Japan|Narita
HND|Tokyo|Japan|Haneda
SYD|Sydney|Australia|Kingsford Smith
MEL|Melbourne|Australia|Tullamarine
CAI|Cairo|Egypt|Cairo International
HRG|Hurghada|Egypt|Hurghada International
SSH|Sharm El Sheikh|Egypt|Sharm El Sheikh International
ALY|Alexandria|Egypt|Borg El Arab
AMM|Amman|Jordan|Queen Alia International
BEY|Beirut|Lebanon|Rafic Hariri International
TLV|Tel Aviv|Israel|Ben Gurion
BGW|Baghdad|Iraq|Baghdad International
EBL|Erbil|Iraq|Erbil International
BSR|Basra|Iraq|Basra International
IKA|Tehran|Iran|Imam Khomeini International
RUH|Riyadh|Saudi Arabia|King Khalid International
JED|Jeddah|Saudi Arabia|King Abdulaziz International
MED|Madinah|Saudi Arabia|Prince Mohammad bin Abdulaziz
DMM|Dammam|Saudi Arabia|King Fahd International
DOH|Doha|Qatar|Hamad International
KWI|Kuwait City|Kuwait|Kuwait International
BAH|Bahrain|Bahrain|Bahrain International
MCT|Muscat|Oman|Muscat International
SLL|Salalah|Oman|Salalah
IST|Istanbul|Türkiye|Istanbul Airport
SAW|Istanbul|Türkiye|Sabiha Gökçen
AYT|Antalya|Türkiye|Antalya
ESB|Ankara|Türkiye|Esenboğa
TBS|Tbilisi|Georgia|Shota Rustaveli International
BUS|Batumi|Georgia|Batumi International
GYD|Baku|Azerbaijan|Heydar Aliyev International
EVN|Yerevan|Armenia|Zvartnots International
TAS|Tashkent|Uzbekistan|Islam Karimov International
ALA|Almaty|Kazakhstan|Almaty International
LHR|London|UK|Heathrow
LGW|London|UK|Gatwick
MAN|Manchester|UK|Manchester
BHX|Birmingham|UK|Birmingham
EDI|Edinburgh|UK|Edinburgh
DUB|Dublin|Ireland|Dublin
CDG|Paris|France|Charles de Gaulle
NCE|Nice|France|Côte d'Azur
FRA|Frankfurt|Germany|Frankfurt
MUC|Munich|Germany|Munich
BER|Berlin|Germany|Brandenburg
AMS|Amsterdam|Netherlands|Schiphol
BRU|Brussels|Belgium|Brussels
ZRH|Zurich|Switzerland|Zurich
GVA|Geneva|Switzerland|Geneva
VIE|Vienna|Austria|Vienna International
FCO|Rome|Italy|Fiumicino
MXP|Milan|Italy|Malpensa
VCE|Venice|Italy|Marco Polo
MAD|Madrid|Spain|Barajas
BCN|Barcelona|Spain|El Prat
LIS|Lisbon|Portugal|Humberto Delgado
ATH|Athens|Greece|Eleftherios Venizelos
CPH|Copenhagen|Denmark|Kastrup
ARN|Stockholm|Sweden|Arlanda
OSL|Oslo|Norway|Gardermoen
HEL|Helsinki|Finland|Vantaa
WAW|Warsaw|Poland|Chopin
PRG|Prague|Czechia|Václav Havel
BUD|Budapest|Hungary|Ferenc Liszt
SVO|Moscow|Russia|Sheremetyevo
JFK|New York|USA|John F. Kennedy
EWR|New York|USA|Newark Liberty
LAX|Los Angeles|USA|Los Angeles International
ORD|Chicago|USA|O'Hare
IAD|Washington|USA|Dulles
SFO|San Francisco|USA|San Francisco International
IAH|Houston|USA|George Bush Intercontinental
DFW|Dallas|USA|Dallas/Fort Worth
YYZ|Toronto|Canada|Pearson
YVR|Vancouver|Canada|Vancouver International
NBO|Nairobi|Kenya|Jomo Kenyatta
MBA|Mombasa|Kenya|Moi International
ADD|Addis Ababa|Ethiopia|Bole International
JNB|Johannesburg|South Africa|O.R. Tambo
CPT|Cape Town|South Africa|Cape Town International
CMN|Casablanca|Morocco|Mohammed V
ZNZ|Zanzibar|Tanzania|Abeid Amani Karume
MRU|Mauritius|Mauritius|Sir Seewoosagur Ramgoolam
SEZ|Seychelles|Seychelles|Seychelles International
LOS|Lagos|Nigeria|Murtala Muhammed
ACC|Accra|Ghana|Kotoka
`;

export const airports: Airport[] = RAW.trim()
  .split("\n")
  .map((l) => {
    const [code, city, country, name] = l.split("|");
    return { code: code!, city: city!, country: country!, name: name! };
  });

export const airportByCode = (code: string) =>
  airports.find((a) => a.code === code.trim().toUpperCase());

export const airportLabel = (a: Airport) => `${a.city} (${a.code})`;

export function searchAirports(q: string, limit = 8): Airport[] {
  const s = q.trim().toLowerCase();
  if (!s) return airports.slice(0, limit);
  const score = (a: Airport) => {
    if (a.code.toLowerCase() === s) return 0;
    if (a.city.toLowerCase().startsWith(s)) return 1;
    if (a.code.toLowerCase().startsWith(s)) return 2;
    if (`${a.city} ${a.country} ${a.name}`.toLowerCase().includes(s)) return 3;
    return 9;
  };
  return airports
    .map((a) => [score(a), a] as const)
    .filter(([n]) => n < 9)
    .sort((x, y) => x[0] - y[0])
    .slice(0, limit)
    .map(([, a]) => a);
}
