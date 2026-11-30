-- v19.1: purani kundlis jinka lagna galat saved hai.
-- Wajah: v19 tak jab Swiss Ephemeris service slow/band hoti thi to local fallback (astronomy-engine)
-- chalta tha, aur uska lagna 180 degree ulta (opposite sign) aata tha. Un kundlis me factSheet.engineUsed
-- = 'astronomy-engine' saved hota hai. Sirf padhne wali query hai (kuch badalti nahi).

-- 1) Kitni kundlis affected hain
select
  count(*)                                                        as total_kundlis,
  count(*) filter (where planet_data->'factSheet'->>'engineUsed' = 'astronomy-engine') as fallback_engine_se_bani,
  count(*) filter (where planet_data->'factSheet'->>'engineUsed' = 'pyswisseph')       as swiss_se_bani,
  count(*) filter (where planet_data->'factSheet'->>'engineUsed' is null)              as engine_record_nahi
from saved_kundlis;

-- 2) Unki list (admin panel ke "reanalyze" me ye ids batch me dena)
select id, full_name, dob, birth_time, created_at
from saved_kundlis
where planet_data->'factSheet'->>'engineUsed' = 'astronomy-engine'
order by created_at;
