export type FollowSnapshot={status:string;notes:string;date_contact:string;date_relance:string;opposition:boolean};
export type FollowEvent={at:string;actor:string;kind:'creation'|'modification';before:FollowSnapshot|null;after:FollowSnapshot};
export function appendFollowEvent(history:unknown,before:FollowSnapshot|null,after:FollowSnapshot,actor:string,at:string):FollowEvent[]{
 if(history!==undefined&&!Array.isArray(history))throw Error('Historique existant invalide : aucune écriture.');
 const old=(history??[]) as FollowEvent[];
 if(after.notes.length>4000)throw Error('Notes trop longues (4000 caractères maximum).');
 if(!actor||!Number.isFinite(Date.parse(at)))throw Error('Auteur ou date invalide.');
 if(before&&JSON.stringify(before)===JSON.stringify(after))return old;
 const next:FollowEvent[]=[...old,{at,actor,kind:before?'modification':'creation',before,after}];
 if(next.length>100||new TextEncoder().encode(JSON.stringify(next)).length>400000)throw Error('Historique plein : archivage nécessaire, aucune donnée supprimée.');
 return next;
}
