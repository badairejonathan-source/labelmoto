type Input = {address?: unknown; city?: unknown; postalCode?: unknown; country?: unknown; departement?: unknown};
const text = (v: unknown) => typeof v === 'string' ? v.trim() : '';
const norm = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim().replace(/\bSAINT\b/g,'ST').replace(/\bSAINTE\b/g,'STE');
const countries: Record<string,string> = {'FRANCE':'FR','BELGIQUE':'BE','BELGIUM':'BE','SUISSE':'CH','SWITZERLAND':'CH','ESPAGNE':'ES','SPAIN':'ES','ESPANA':'ES','ITALIE':'IT','ITALIA':'IT','ITALY':'IT','ALLEMAGNE':'DE','GERMANY':'DE','DEUTSCHLAND':'DE','LUXEMBOURG':'LU','MONACO':'MC','ANDORRE':'AD','ANDORRA':'AD','PAYS BAS':'NL','NETHERLANDS':'NL','ROYAUME UNI':'GB','UNITED KINGDOM':'GB'};
export async function resolveProfessionalGeography(input:Input) {
 const address=text(input.address), city=text(input.city), postal=text(input.postalCode), explicit=norm(text(input.country));
 const countryFromField=countries[explicit] || (Object.values(countries).includes(explicit)?explicit:'');
 const suffix=norm(address.split(',').pop()||'');
 const countryFromAddress=countries[suffix] || Object.entries(countries).find(([name])=>norm(address).endsWith(' '+name))?.[1] || '';
 if(explicit&&!countryFromField) throw new Error('Pays non reconnu : préciser le pays.');
 if(countryFromField&&countryFromAddress&&countryFromField!==countryFromAddress) throw new Error('Pays contradictoire avec l’adresse.');
 const country=countryFromAddress||countryFromField;
 if(country&&country!=='FR') return {country,departement:'',postalCode:postal,city};
 const candidates=Array.from(new Set(address.match(/\b\d{5}\b/g)||[]));
 if(postal&&!/^\d{5}$/.test(postal)) throw new Error('Code postal français invalide.');
 const ref=(await import('./geography-postal.json')).default as Record<string,string[][]>;
 const matches: {departement:string;postalCode:string;city:string}[]=[];
 const generic: Record<string,[string,string]> = {'75000':['75','Paris'],'69000':['69','Lyon'],'13000':['13','Marseille']};
 const source=norm(address);const cityNorm=norm(city);
 const declaredDepartment=text(input.departement).toUpperCase();
 if(postal && candidates.length && !candidates.includes(postal)) throw new Error('Code postal contradictoire avec l’adresse.');
 if(!postal && !candidates.length && cityNorm && (country==='FR'||declaredDepartment)) {
   for(const [code,entries] of Object.entries(ref)) for(const [dep,commune,label] of entries) if((!declaredDepartment||dep===declaredDepartment)&&[norm(commune),norm(label)].includes(cityNorm)) matches.push({departement:dep,postalCode:code,city});
   const deps=Array.from(new Set(matches.map(m=>m.departement)));const codes=Array.from(new Set(matches.map(m=>m.postalCode)));
   if(deps.length===1) return {country:'FR',departement:deps[0],postalCode:codes.length===1?codes[0]:'',city};
   throw new Error('Commune ambiguë : préciser le département ou le code postal.');
 }
 for(const code of postal?[postal]:candidates){const extra=generic[code]; const entries=extra?[...(ref[code]||[]),[extra[0],extra[1],extra[1]]]:ref[code]||[];for(const [dep,commune,label] of entries){const names=[norm(commune),norm(label)].filter(Boolean);if(names.some(n=>cityNorm?cityNorm===n:((' '+source+' ').includes(' '+code+' '+n+' ') || (' '+source+' ').includes(' '+n+' '+code+' '))))matches.push({departement:dep,postalCode:code,city:city||commune});}}
 const unique=Array.from(new Map(matches.map(m=>[m.departement+'|'+m.postalCode+'|'+norm(m.city),m])).values());
 if(unique.length!==1) throw new Error('Adresse à vérifier : préciser un code postal et une commune concordants (ou le pays étranger).');
 if(declaredDepartment&&declaredDepartment!=='20'&&declaredDepartment!==unique[0].departement) throw new Error('Département contradictoire avec le code postal et la commune.');
 return {country:'FR',...unique[0]};
}
