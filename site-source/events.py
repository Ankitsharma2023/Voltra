# Expos and events. Add True at the end of a row to keep that event off the site.
# (sort date, name, city, dates, venue, official link or None, hold)
PAST = [
 ('2026-12-18','Solar & Storage Expo Gujarat','Surat, Gujarat','18–19 December 2026','Anantam The Banquet, Dumas','https://events.firstviewgroup.com/SolarStorageSummitGujarat2026'),
 ('2026-12-16','Solar & Storage Show','Jodhpur, Rajasthan','16 December 2026','Indana Palace','https://events.firstviewgroup.com/SolarStorageSummit2026-Jodhpur'),
 ('2026-12-15','Haryana Green Energy Roadshow','10 cities across Haryana','4 October – 16 December 2026','Grand finale in Panchkula','https://www.hgeroadshow.com/'),
 ('2026-12-11','Bihar Energy Expo','Patna, Bihar','11–12 December 2026','Gyan Bhawan','https://events.firstviewgroup.com/BiharEnergyExpo2026'),
 ('2026-12-04','Maha Renewable Energy Expo','Pune, Maharashtra','4–6 December 2026','Shree Shiva Chhatrapati Sports Complex','https://mahasolarexpo.com/exhibitor-list-2026/'),
 ('2026-12-03','Uttar Pradesh Energy Expo, Varanasi edition','Varanasi, Uttar Pradesh','4–6 December 2026','Deendayal Hastkala Sankul','https://events.firstviewgroup.com/UttarPradeshEnergyExpo-VaranasiEdition2026'),
 ('2026-11-26','KREEPA Green Power Expo','Kochi, Kerala','26–28 November 2026','Adlux Convention Centre, Angamaly','https://kreepaexpo.com/'),
 ('2026-10-22','Renewable Energy India Expo and The Battery Show India','Greater Noida, Uttar Pradesh','22–24 October 2026','India Expo Centre & Mart','https://www.renewableenergyindiaexpo.com/'),
 ('2026-09-30','Global Solar Expo','Indore, Madhya Pradesh','30 September – 1 October 2026','Sheraton Grand Palace','https://globalsolarexpo.com/indore-expo-30-sep-1-oct-2026/'),
 ('2026-09-27','TNSEDA annual meet','Coimbatore, Tamil Nadu','27–29 September 2026','',None),
 ('2026-09-25','Masters Kerala RE Expo 2.0','Thiruvananthapuram, Kerala','25–27 September 2026','Lulu Mall','https://expokerala.com/'),
 ('2026-09-25','Andhra Pradesh Energy Expo','Visakhapatnam, Andhra Pradesh','25–26 September 2026','Gadiraju Palace','https://events.firstviewgroup.com/2ndEditionAndhraPradeshEnergyExpo2026'),
 ('2026-09-11','REV Expo','Lucknow, Uttar Pradesh','11–13 September 2026','Defence Expo Ground','https://revexpo.in/'),
 ('2026-09-09','Solar & Storage Expo Madhya Pradesh','Bhopal, Madhya Pradesh','9–10 September 2026','Enrise by Sayaji','https://solarquarter.com/2026/09/18/solar-storage-expo-madhya-pradesh-2026-concludes-on-a-high-note-in-bhopal/'),
 ('2026-09-06','Anant Urja Solar Expo','Kota, Rajasthan','6–8 September 2026','',None),
 ('2026-08-26','Maharashtra Urja Expo','Pune, Maharashtra','26–27 August 2026','Auto Cluster','https://events.firstviewgroup.com/MaharashtraUrjaExpo2026-PuneEdition1'),
 ('2026-08-23','Solar & Energy Expo','Goa','23–25 August 2026','',None),
 ('2026-07-30','Restart Energy India Expo','Hyderabad, Telangana','30 July – 1 August 2026','',None),
 ('2026-07-29','Solar & Storage Expo Chhattisgarh','Raipur, Chhattisgarh','29–30 July 2026','Sayaji Hotel','https://solarquarter.com/2026/08/13/solar-storage-expo-chhattisgarh-2026-concludes-on-a-high-note-in-raipur-bringing-together-3500-industry-professionals/'),
 ('2026-06-05','Maharashtra Urja Expo','Nagpur, Maharashtra','5–6 June 2026','Le Méridien','https://solarquarter.com/2026/06/08/maharashtras-renewable-energy-ecosystem-convenes-in-nagpur-as-maharashtra-urja-expo-2026-concludes-with-strong-industry-and-government-participation/'),
 ('2026-05-21','Global Solar Expo','Coimbatore, Tamil Nadu','21–22 May 2026','Codissia Trade Fair Complex','https://globalsolarexpo.com/2nd-coimbatore-expo/'),
 ('2026-05-07','Uttar Pradesh Energy Expo','Lucknow, Uttar Pradesh','7–9 May 2026','Indira Gandhi Pratishthan','https://solarquarter.com/2026/05/12/uttar-pradeshs-clean-energy-transformation-gains-strong-industry-momentum-uttar-pradesh-energy-expo-2026-concludes-successfully-in-lucknow/'),
 ('2026-04-27','RenewX','Chennai, Tamil Nadu','27–29 April 2026','Chennai Trade Centre','https://www.renewx.in/exhibitor-list-2026'),
 # Confirmed by Sachin Negi, 29 December 2026
 ('2026-12-23','Global Solar Expo','Navi Mumbai, Maharashtra','23–24 December 2026','CIDCO Exhibition Centre','https://globalsolarexpo.com/mumbai-expo-23-24-dec-2026/'),
 ('2026-12-11','EPS Energy Expo','Pune, Maharashtra','11–13 December 2026','Auto Cluster','https://epsenergyexpo.com/'),
 ('2026-12-09','Global Solar Expo','Chennai, Tamil Nadu','9–10 December 2026','Chennai Trade Centre','https://globalsolarexpo.com/chennai-expo-09-10-dec-2026/'),
 ('2026-08-07','Solar Asia Expo','Nashik, Maharashtra','7–10 August 2026','',None),
]
PAST = sorted([x for x in PAST if len(x) < 7], key=lambda x: x[0], reverse=True)
NEXT = [  # delete a row once the event is over, or move it to PAST
 ('Bharat Renewable Expo','Jaipur, Rajasthan','29–31 January 2027','Jaipur Exhibition & Convention Centre','https://bharatrenewableexpo.com/'),
 ('Renewable Energy Expo','Chennai, Tamil Nadu','11–13 February 2027','Chennai Trade Centre','https://www.tradeindia.com/tradeshows/150521/renewable-energy-expo.html'),
 ('Intersolar India','Gandhinagar, Gujarat','9–11 March 2027','Helipad Exhibition Centre','https://www.thesmartere.in/home'),
 ('RenewX','Chennai, Tamil Nadu','22–24 April 2027','Chennai Trade Centre','https://www.renewx.in/'),
]
# (anchor, heading, [images], text)
FEAT = [
 ('rei-expo-2026','REI Expo 2026, Greater Noida',[('ev-rei1','Voltra stall 7.72 at REI Expo 2026 in Greater Noida'),('ev-rei2','Visitors with the VOLT LINK 261 cabinet at the outdoor Voltra stall, REI Expo 2026')],
  'Voltra had an indoor stall in Hall 7 and an outdoor stall. Visitors saw the hybrid inverter and lithium battery range, and the <a href="/grid-scale-bess/volt-link-261">VOLT LINK 261</a> storage cabinet with 125 kW output and 261 kWh of storage.'),
 ('rev-expo-2026','REV Expo 2026, Lucknow',[('ev-rev1','Voltra stall at REV Expo 2026 in Lucknow'),('ev-rev2','Visitors around a battery rack on the Voltra stall at REV Expo 2026')],
  'Voltra had a stall at Defence Expo Ground for all three days. See Voltra systems already running in the state on the <a href="/installations/uttar-pradesh">Uttar Pradesh installations</a> page.'),
 ('maha-renewable-energy-expo-2026','Maha Renewable Energy Expo 2026, Pune',[('ev-mah1','Hands-on hybrid solar training at the Voltra display in Pune, December 2026'),('ev-mah2','Installers after a Voltra hybrid solar training session in Pune')],
  'Voltra ran free hybrid solar training with Solar Is My Passion. Installers saw how a hybrid inverter, a lithium battery and solar panels connect on an outdoor display.'),
 ('haryana-green-energy-roadshow-2026','Haryana Green Energy Roadshow 2026',[('ev-hge1','Voltra presentation at the Haryana Green Energy Roadshow finale in Panchkula'),('ev-hge2','Voltra on stage at the Haryana Green Energy Roadshow 2026 finale')],
  'The roadshow covered Palwal, Rewari, Bhiwani, Hisar, Sirsa, Rohtak, Yamunanagar, Sonipat and Karnal, with a grand finale in Panchkula where Voltra presented its storage range.'),
 ('solar-storage-show-jodhpur-2026','Solar & Storage Show 2026, Jodhpur',[('ev-jod1','Voltra team at the Solar & Storage Show 2026 stall in Jodhpur'),('ev-jod2','Visitors at the Voltra stall in Jodhpur')],
  'Voltra exhibited at Indana Palace and joined the speaker sessions on 16 December 2026.'),
]
PRESS = [
 ('TaiyangNews','Voltra Energy launches C&I ESS at The Battery Show','30 October 2026','https://taiyangnews.info/storage/voltra-energy-ci-ess-the-battery-show'),
 ('SolarQuarter','Solar & Storage Expo Madhya Pradesh 2026, with Voltra Energy as an exhibition partner','18 September 2026','https://solarquarter.com/2026/09/18/solar-storage-expo-madhya-pradesh-2026-concludes-on-a-high-note-in-bhopal/'),
 ('SolarQuarter','Maharashtra Urja Expo 2026 in Nagpur, naming Voltra Energy among the companies','8 June 2026','https://solarquarter.com/2026/06/08/maharashtras-renewable-energy-ecosystem-convenes-in-nagpur-as-maharashtra-urja-expo-2026-concludes-with-strong-industry-and-government-participation/'),
]
